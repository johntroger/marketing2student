import { encodeFunctionData } from 'viem';
import { collection, doc, getDocs, runTransaction, setDoc } from 'firebase/firestore';
import { tx as t } from '../i18n/i18nService';
import { auth, db } from './firebase';
import { claimPracticePoints } from './vnePointsService';
import { VNE_CERTIFICATE_NFT_ABI, VNE_CONTRACT_ADDRESSES } from './web3Contracts';
import {
  computeSha256Hex,
  connectCardanoWallet,
  connectEvmTestnetWallet,
  type CardanoWalletState,
  type EvmWalletState,
  type M2sUserNft,
} from './web3Service';

export const BOOK_NFTS_UPDATED_EVENT = 'm2s:book-nfts-updated';
const KEY_BOOK_NFT_REGISTRY = 'm2s_book_nft_registry_v1';
const COLLECTION_BOOK_NFTS = 'm2s_book_nfts';

export interface BookNftRecord {
  book_key: string;
  onchain_book_key: string;
  book_slug: string;
  book_title: string;
  cover_image?: string;
  verify_code: string;
  token_id: string;
  owner_address: string;
  owner_name: string;
  owner_handle?: string;
  creator_wallet: string;
  chain_family: 'evm' | 'cardano';
  network: string;
  contract_address: string;
  tx_hash: string;
  sha256_proof: string;
  minted_at: string;
  is_onchain: boolean;
  status: 'ACTIVE_ORIGINAL';
}

export function normalizeBookKey(slug: string): string {
  return slug
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function deduplicateBookNfts(items: BookNftRecord[]): BookNftRecord[] {
  const sorted = [...items].sort((a, b) => Date.parse(a.minted_at) - Date.parse(b.minted_at));
  const map = new Map<string, BookNftRecord>();
  for (const item of sorted) {
    const key = normalizeBookKey(item.book_key || item.book_slug);
    if (!key || item.status !== 'ACTIVE_ORIGINAL') continue;
    if (!map.has(key)) {
      map.set(key, { ...item, book_key: key });
    }
  }
  return Array.from(map.values());
}

function safeReadRegistry(): BookNftRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(KEY_BOOK_NFT_REGISTRY);
    const parsed = raw ? (JSON.parse(raw) as BookNftRecord[]) : [];
    return Array.isArray(parsed) ? deduplicateBookNfts(parsed) : [];
  } catch {
    return [];
  }
}

function safeWriteRegistry(items: BookNftRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEY_BOOK_NFT_REGISTRY, JSON.stringify(deduplicateBookNfts(items)));
    window.dispatchEvent(new CustomEvent(BOOK_NFTS_UPDATED_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function getAllBookNfts(): BookNftRecord[] {
  return safeReadRegistry();
}

export function getBookNftBySlug(slug: string): BookNftRecord | undefined {
  const key = normalizeBookKey(slug);
  return safeReadRegistry().find((b) => b.book_key === key && b.status === 'ACTIVE_ORIGINAL');
}

export function getBookNftByVerifyCode(code: string): BookNftRecord | undefined {
  const clean = code.trim().toLowerCase();
  if (!clean) return undefined;
  return safeReadRegistry().find((b) => b.verify_code.toLowerCase() === clean);
}

export function formatShortWallet(addr: string): string {
  if (!addr || addr.length < 14) return addr;
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export function formatWalletError(err: unknown, fallback: string): string {
  if (err && typeof err === 'object' && 'message' in err) {
    const msg = String((err as { message: unknown }).message || '');
    if (msg.toLowerCase().includes('user rejected') || msg.toLowerCase().includes('user denied')) {
      return t({
        vi: 'Bạn đã từ chối xác nhận giao dịch trên ví Testnet.',
        en: 'You rejected the transaction in your Testnet wallet.',
        zh: '您已在测试网钱包中拒绝该交易。',
      });
    }
    if (msg.toLowerCase().includes('already claimed by first minter')) {
      return t({
        vi: 'Cuốn sách này đã được một độc giả khác đúc NFT Độc bản trên Smart Contract!',
        en: 'Another reader has already minted the 1-of-1 NFT for this book on the Smart Contract!',
        zh: '此书的独版 NFT 已被其他读者在智能合约上铸造！',
      });
    }
    if (msg.toLowerCase().includes('insufficient funds')) {
      return t({
        vi: 'Ví Testnet chưa đủ phí gas (0đ tiền thật). Hãy nhận ETH Sepolia miễn phí từ Faucet rồi thử lại.',
        en: 'Your Testnet wallet does not have enough gas (no real money needed). Get free Sepolia ETH from a Faucet and try again.',
        zh: '测试网钱包 Gas 不足（无需真实资金）。请从 Faucet 免费领取 Sepolia ETH 后重试。',
      });
    }
    return msg.slice(0, 220);
  }
  return fallback;
}

export async function syncBookNftsFromFirestore(): Promise<BookNftRecord[]> {
  const local = safeReadRegistry();
  try {
    const snap = await getDocs(collection(db, COLLECTION_BOOK_NFTS));
    const remote: BookNftRecord[] = [];
    snap.forEach((d) => {
      const data = d.data() as BookNftRecord;
      if (data && (data.book_key || data.book_slug)) {
        remote.push(data);
      }
    });
    if (remote.length > 0) {
      const merged = deduplicateBookNfts([...remote, ...local]);
      safeWriteRegistry(merged);
      return merged;
    }
  } catch {
    // Offline fallback uses local cache
  }
  return local;
}

export async function mintExclusiveBookNft(params: {
  bookSlug: string;
  bookTitle: string;
  coverImage?: string;
  mode: 'evm' | 'cardano';
  cardanoWalletId?: string;
  customOwnerName?: string;
  ownerHandle?: string;
}): Promise<{
  ok: boolean;
  message: string;
  record?: BookNftRecord;
  existingOwner?: BookNftRecord;
}> {
  // Sổ cái chung chỉ nhận lượt ghi đã đăng nhập, nên kiểm tra trước khi mở ví.
  if (!auth.currentUser) {
    return {
      ok: false,
      message: t({
        vi: 'Vui lòng đăng nhập Google trước khi đúc để ghi tên bạn lên sổ cái chung.',
        en: 'Please sign in with Google before minting so your name can be recorded on the public ledger.',
        zh: '铸造前请先使用 Google 登录，以便将您的名字记入公共账本。',
      }),
    };
  }

  const bookKey = normalizeBookKey(params.bookSlug);
  const onChainBookKey = `m2s:${bookKey}`;

  // 1. Pre-flight check against latest Firestore state
  await syncBookNftsFromFirestore();
  const existing = getBookNftBySlug(bookKey);
  if (existing) {
    return {
      ok: false,
      existingOwner: existing,
      message: t({
        vi: `Cuốn sách này đã thuộc sở hữu Độc bản 1/1 của ${existing.owner_name} (${formatShortWallet(existing.owner_address)}).`,
        en: `The 1-of-1 edition of this book already belongs to ${existing.owner_name} (${formatShortWallet(existing.owner_address)}).`,
        zh: `此书的 1/1 独版已归 ${existing.owner_name}（${formatShortWallet(existing.owner_address)}）所有。`,
      }),
    };
  }

  const currentUser = auth.currentUser;
  const ownerName = (
    params.customOwnerName?.trim() ||
    currentUser?.displayName ||
    t({ vi: 'Sinh viên Marketing2Student', en: 'Marketing2Student Student', zh: 'Marketing2Student 学生' })
  ).slice(0, 28);

  let evmState: EvmWalletState | null = null;
  let cardanoState: CardanoWalletState | null = null;
  let ownerAddress = '';
  let network = '';
  let contractAddress = '';
  let isOnchain = false;
  let sentToContract = false;

  if (params.mode === 'evm') {
    evmState = await connectEvmTestnetWallet();
    if (evmState.isMainnetDanger || !evmState.isTestnet) {
      return {
        ok: false,
        message: t({
          vi: 'AN TOÀN TESTNET: Vui lòng chuyển ví EVM sang Ethereum Sepolia hoặc Base Sepolia (hệ thống chặn tuyệt đối Mainnet).',
          en: 'TESTNET SAFETY: Please switch your EVM wallet to Ethereum Sepolia or Base Sepolia (Mainnet is always blocked).',
          zh: '测试网安全提示：请将 EVM 钱包切换至 Ethereum Sepolia 或 Base Sepolia（已拦截主网）。',
        }),
      };
    }
    ownerAddress = evmState.address;
    network = evmState.networkName;
    contractAddress = VNE_CONTRACT_ADDRESSES[evmState.chainId]?.nft || '';
  } else {
    const walletId = params.cardanoWalletId || 'eternl';
    cardanoState = await connectCardanoWallet(walletId);
    if (cardanoState.isMainnetDanger) {
      return {
        ok: false,
        message: t({
          vi: 'AN TOÀN TESTNET: Ví Cardano đang ở Mainnet. Vui lòng chuyển sang Preprod Testnet.',
          en: 'TESTNET SAFETY: Your Cardano wallet is on Mainnet. Please switch to the Preprod Testnet.',
          zh: '测试网安全提示：Cardano 钱包当前位于主网，请切换至 Preprod 测试网。',
        }),
      };
    }
    ownerAddress = cardanoState.addressHex;
    network = `Cardano Preprod Testnet (${walletId.toUpperCase()})`;
    contractAddress = `cardano-cip30-preprod-${walletId}`;
  }

  const mintedAt = new Date().toISOString();
  const verifyCode = `M2S-BOOK-${Date.now().toString(36).toUpperCase()}`;
  const sha256Proof = await computeSha256Hex(`m2s-book-1of1|${onChainBookKey}|${ownerAddress}|${mintedAt}`);

  const absoluteCoverUrl =
    params.coverImage && params.coverImage.startsWith('http')
      ? params.coverImage
      : params.coverImage && !params.coverImage.startsWith('data:')
        ? `https://marketing2student.com${params.coverImage.startsWith('/') ? '' : '/'}${params.coverImage}`
        : 'https://marketing2student.com/logo-vneconomics.png';

  const metadataJson = {
    name: `${params.bookTitle} (${verifyCode})`,
    description: `Chứng nhận Sở hữu Sách Marketing Độc bản 1-of-1 On-chain - Marketing2Student.com. Chủ sở hữu: ${ownerName}. Bằng chứng SHA-256: ${sha256Proof}`,
    image: absoluteCoverUrl,
    external_url: `https://marketing2student.com/verify/${encodeURIComponent(verifyCode)}`,
    attributes: [
      { trait_type: 'Tựa Sách Marketing', value: params.bookTitle },
      { trait_type: 'Chủ Sở Hữu Độc Bản', value: ownerName },
      { trait_type: 'Mã Xác Thực', value: verifyCode },
      { trait_type: 'Namespace Key', value: onChainBookKey },
      { trait_type: 'Bằng Chứng SHA-256', value: sha256Proof },
      { trait_type: 'Sổ Cái', value: network },
    ],
  };

  const metadataUtf8Bytes = new TextEncoder().encode(JSON.stringify(metadataJson));
  let bin = '';
  for (let i = 0; i < metadataUtf8Bytes.length; i += 1) {
    bin += String.fromCharCode(metadataUtf8Bytes[i]);
  }
  const metadataUri = `data:application/json;base64,${btoa(bin)}`;

  let txHash = '';
  let tokenId = String(getAllBookNfts().length + 1);

  if (params.mode === 'evm') {
    if (!evmState || !window.ethereum) {
      return {
        ok: false,
        message: t({
          vi: 'Vui lòng kết nối ví EVM Testnet (MetaMask / Rabby / OKX) trước.',
          en: 'Please connect an EVM Testnet wallet (MetaMask / Rabby / OKX) first.',
          zh: '请先连接 EVM 测试网钱包（MetaMask / Rabby / OKX）。',
        }),
      };
    }
    const realContract = VNE_CONTRACT_ADDRESSES[evmState.chainId]?.nft || '';

    if (realContract.startsWith('0x') && realContract.length === 42) {
      const data = encodeFunctionData({
        abi: VNE_CERTIFICATE_NFT_ABI,
        functionName: 'claimBookNFT',
        args: [
          evmState.address as `0x${string}`,
          onChainBookKey,
          params.bookTitle,
          sha256Proof,
          metadataUri,
        ],
      });

      txHash = (await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [{ from: evmState.address, to: realContract, data }],
      })) as string;
      contractAddress = realContract;
      isOnchain = true;
      sentToContract = true;

      // Extract ERC-721 tokenId from Transfer event log topic[3]
      const transferTopic = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
      for (let attempt = 0; attempt < 9; attempt += 1) {
        await new Promise((r) => setTimeout(r, 2000));
        try {
          const receipt = (await window.ethereum.request({
            method: 'eth_getTransactionReceipt',
            params: [txHash],
          })) as { status?: string; logs?: Array<{ topics?: string[] }> } | null;
          if (receipt?.status === '0x0') {
            return {
              ok: false,
              message: t({
                vi: 'Giao dịch bị hợp đồng từ chối, có thể sách đã có người đúc trước.',
                en: 'The contract rejected the transaction; the book may already have been minted.',
                zh: '合约拒绝了该交易，此书可能已被他人铸造。',
              }),
            };
          }
          if (receipt?.logs) {
            const transferLog = receipt.logs.find(
              (l) => l.topics && l.topics[0]?.toLowerCase() === transferTopic && l.topics.length >= 4,
            );
            if (transferLog?.topics?.[3]) {
              tokenId = BigInt(transferLog.topics[3]).toString();
            }
            break;
          }
        } catch {
          // Keep polling quietly
        }
      }
    } else {
      // Testnet chains without deployed ERC-721 contract (e.g. Base Sepolia / Polygon Amoy) use EIP-191 personal_sign proof
      const signHex = `0x${Array.from(
        new TextEncoder().encode(
          `Marketing2Student 1-of-1 Book NFT\nBook: ${params.bookTitle}\nKey: ${onChainBookKey}\nCode: ${verifyCode}\nSHA256: ${sha256Proof}`,
        ),
      )
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')}`;
      const sig = (await window.ethereum.request({
        method: 'personal_sign',
        params: [signHex, evmState.address],
      })) as string;
      txHash = `0x${await computeSha256Hex(`${sig}|${verifyCode}`)}`;
      contractAddress = `evm-signed-${evmState.chainId}`;
      isOnchain = true;
    }
  } else if (params.mode === 'cardano' && cardanoState) {
    const provider = window.cardano?.[cardanoState.walletId];
    if (provider) {
      const api = await provider.enable();
      if (typeof api.signData === 'function') {
        const payloadHex = Array.from(
          new TextEncoder().encode(`M2S-BOOK:${onChainBookKey}:${verifyCode}:${sha256Proof}`),
        )
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
        const signed = await api.signData(cardanoState.addressHex, payloadHex);
        txHash = `0x${await computeSha256Hex(`${signed.signature}|${verifyCode}`)}`;
      }
    }
    if (!txHash) {
      txHash = `0x${sha256Proof.slice(0, 64)}`;
    }
    isOnchain = true;
  }

  const derivedHandle =
    params.ownerHandle ||
    (currentUser?.email ? currentUser.email.split('@')[0].toLowerCase().replace(/[^a-z0-9_-]/g, '') : '');

  const record: BookNftRecord = {
    book_key: bookKey,
    onchain_book_key: onChainBookKey,
    book_slug: params.bookSlug,
    book_title: params.bookTitle,
    cover_image: params.coverImage,
    verify_code: verifyCode,
    token_id: tokenId,
    owner_address: ownerAddress,
    owner_name: ownerName,
    owner_handle: derivedHandle || undefined,
    creator_wallet: ownerAddress,
    chain_family: params.mode,
    network,
    contract_address: contractAddress,
    tx_hash: txHash,
    sha256_proof: sha256Proof,
    minted_at: mintedAt,
    is_onchain: isOnchain,
    status: 'ACTIVE_ORIGINAL',
  };

  // 2. Ghi một lần duy nhất vào sổ cái chung. Thử lại vài lần vì ví có thể đã ký xong.
  const bookNftRef = doc(db, COLLECTION_BOOK_NFTS, bookKey);
  let ledgerSaved = false;
  for (let attempt = 0; attempt < 3 && !ledgerSaved; attempt += 1) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, 1500 * attempt));
    try {
      await runTransaction(db, async (tx) => {
        const existingSnap = await tx.get(bookNftRef);
        if (existingSnap.exists()) {
          // Lần thử trước có thể đã ghi xong nhưng mất phản hồi.
          if (existingSnap.data().verify_code === verifyCode) return;
          throw new Error('FIRESTORE_ALREADY_CLAIMED');
        }
        tx.set(bookNftRef, record);
      });
      ledgerSaved = true;
    } catch (err) {
      if (err instanceof Error && err.message === 'FIRESTORE_ALREADY_CLAIMED') {
        await syncBookNftsFromFirestore();
        const winner = getBookNftBySlug(bookKey);
        return {
          ok: false,
          existingOwner: winner,
          message: t({
            vi: 'Một độc giả khác vừa đúc NFT cuốn sách này trước bạn vài giây! Nguyên tắc ai đúc trước sở hữu trước.',
            en: 'Another reader minted this book NFT a few seconds before you! The first to mint is the owner.',
            zh: '另一位读者比您早几秒铸造了此书的 NFT！先铸造者先拥有。',
          }),
        };
      }
      console.warn('Chưa ghi được sổ cái NFT sách:', err);
    }
  }

  if (!ledgerSaved) {
    return {
      ok: false,
      message: sentToContract
        ? t({
            vi: `Giao dịch đã gửi lên mạng Testnet (${txHash}) nhưng chưa ghi được vào sổ cái chung của web. Hãy giữ mã giao dịch này và liên hệ quản trị viên để được ghi nhận; đừng đúc lại.`,
            en: `The transaction was sent to the Testnet (${txHash}) but could not be recorded on the site's public ledger. Keep this hash and contact the admin to have it recorded; do not mint again.`,
            zh: `交易已发送至测试网（${txHash}），但未能写入网站公共账本。请保存此哈希并联系管理员登记，请勿重复铸造。`,
          })
        : t({
            vi: 'Chưa ghi được vào sổ cái chung nên cuốn sách chưa thuộc về bạn. Hãy kiểm tra kết nối mạng rồi đúc lại.',
            en: 'Could not write to the public ledger, so the book is not yours yet. Check your connection and mint again.',
            zh: '未能写入公共账本，因此此书尚未归您所有。请检查网络后重新铸造。',
          }),
    };
  }

  // Bản ghi để tra cứu ở /verify/:code. Lỗi ở đây không làm mất quyền sở hữu đã ghi trên sổ cái.
  const verifyDoc: M2sUserNft = {
    verifyCode,
    nftType: 'book',
    title: `Sách NFT Độc bản 1/1: ${params.bookTitle}`,
    chainFamily: params.mode,
    network,
    tokenId,
    txHash,
    sha256Proof,
    ownerName,
    walletAddress: ownerAddress,
    contractAddress,
    bookSlug: params.bookSlug,
    coverImage: absoluteCoverUrl,
    mintedAt,
  };
  try {
    await setDoc(doc(db, 'm2s_user_nfts', verifyCode.toUpperCase()), verifyDoc);
  } catch (err) {
    console.warn('Chưa lưu được chứng nhận tra cứu:', err);
  }

  const current = safeReadRegistry();
  safeWriteRegistry([...current, record]);
  claimPracticePoints(15, t({
    vi: `Sở hữu NFT Sách Độc bản 1/1: ${params.bookTitle.slice(0, 44)}`,
    en: `Minted 1-of-1 Book NFT: ${params.bookTitle.slice(0, 44)}`,
    zh: `拥有 1/1 独版图书 NFT：${params.bookTitle.slice(0, 44)}`,
  }));

  return {
    ok: true,
    record,
    message: t({
      vi: `Chúc mừng! Bạn đã trở thành Chủ sở hữu NFT Độc bản 1/1 đầu tiên của cuốn "${params.bookTitle}" (+15 VNE Points).`,
      en: `Congratulations! You are the first owner of the 1-of-1 NFT edition of "${params.bookTitle}" (+15 VNE Points).`,
      zh: `恭喜！您已成为《${params.bookTitle}》1/1 独版 NFT 的首位所有者（+15 VNE Points）。`,
    }),
  };
}
