import { encodeFunctionData } from 'viem';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import {
  BASE_SEPOLIA_CHAIN_ID_HEX,
  KNOWN_MAINNET_CHAIN_IDS,
  NETWORK_METADATA,
  SUPPORTED_TESTNET_CHAIN_IDS,
  VNE_CERTIFICATE_NFT_ABI,
  VNE_CONTRACT_ADDRESSES,
} from './web3Contracts';

export interface Eip1193Provider {
  isMetaMask?: boolean;
  isCoinbaseWallet?: boolean;
  isRabby?: boolean;
  isOkxWallet?: boolean;
  isBraveWallet?: boolean;
  request: (args: { method: string; params?: unknown[] | Record<string, unknown> }) => Promise<unknown>;
}

interface Cip30Api {
  getNetworkId: () => Promise<number>;
  getUsedAddresses: () => Promise<string[]>;
  getChangeAddress: () => Promise<string>;
  getBalance: () => Promise<string>;
  signData?: (addr: string, payloadHex: string) => Promise<{ signature: string; key: string }>;
}

interface CardanoWalletProvider {
  name?: string;
  icon?: string;
  isEnabled?: () => Promise<boolean>;
  enable: () => Promise<Cip30Api>;
}

declare global {
  interface Window {
    ethereum?: Eip1193Provider;
    cardano?: Record<string, CardanoWalletProvider>;
  }
}

export interface EvmWalletState {
  connected: boolean;
  address: string;
  chainId: string;
  networkName: string;
  walletName: string;
  isTestnet: boolean;
  isMainnetDanger: boolean;
}

export interface CardanoWalletState {
  connected: boolean;
  walletId: string;
  addressHex: string;
  networkId: number; // 0 = Testnet, 1 = Mainnet
  isTestnet: boolean;
  isMainnetDanger: boolean;
}

export interface M2sUserNft {
  verifyCode: string;
  nftType: 'passport' | 'certificate' | 'proof' | 'book';
  title: string;
  chainFamily: 'evm' | 'cardano';
  network: string;
  tokenId: string;
  txHash: string;
  sha256Proof: string;
  ownerName?: string;
  walletAddress?: string;
  contractAddress?: string;
  bookSlug?: string;
  coverImage?: string;
  mintedAt: string;
}

const KEY_MINTED_NFTS = 'm2s_minted_nfts_v1';

export async function computeSha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function describeEvmWallet(eth: Eip1193Provider, address: string): Promise<EvmWalletState> {
  const chainId = String(await eth.request({ method: 'eth_chainId' })).toLowerCase();
  const isMainnetDanger = KNOWN_MAINNET_CHAIN_IDS.includes(chainId);
  const isTestnet = SUPPORTED_TESTNET_CHAIN_IDS.includes(chainId);

  const walletName = eth.isRabby
    ? 'Rabby Wallet'
    : eth.isOkxWallet
      ? 'OKX Wallet'
      : eth.isCoinbaseWallet
        ? 'Coinbase Wallet'
        : eth.isMetaMask
          ? 'MetaMask'
          : 'EVM Wallet';

  return {
    connected: true,
    address,
    chainId,
    networkName:
      NETWORK_METADATA[chainId]?.name ||
      (isMainnetDanger ? 'MAINNET (CHẶN GIAO DỊCH)' : `Chain ${chainId}`),
    walletName,
    isTestnet,
    isMainnetDanger,
  };
}

export async function connectEvmTestnetWallet(): Promise<EvmWalletState> {
  const eth = window.ethereum;
  if (!eth) {
    throw new Error('Không phát hiện ví EVM (MetaMask, Rabby, OKX, Coinbase Wallet).');
  }
  const accounts = (await eth.request({ method: 'eth_requestAccounts' })) as string[];
  const address = accounts?.[0];
  if (!address) throw new Error('Không lấy được địa chỉ ví EVM.');
  return describeEvmWallet(eth, address);
}

export async function restoreEvmWallet(): Promise<EvmWalletState | null> {
  const eth = window.ethereum;
  if (!eth) return null;
  try {
    const accounts = (await eth.request({ method: 'eth_accounts' })) as string[];
    if (!accounts?.[0]) return null;
    return await describeEvmWallet(eth, accounts[0]);
  } catch {
    return null;
  }
}

export function subscribeEvmWalletEvents(onChange: () => void): () => void {
  const eth = window.ethereum as
    | (Eip1193Provider & {
        on?: (event: string, cb: () => void) => void;
        removeListener?: (event: string, cb: () => void) => void;
      })
    | undefined;
  if (!eth?.on) return () => {};
  eth.on('accountsChanged', onChange);
  eth.on('chainChanged', onChange);
  return () => {
    eth.removeListener?.('accountsChanged', onChange);
    eth.removeListener?.('chainChanged', onChange);
  };
}

export async function switchToBaseSepolia(): Promise<void> {
  const eth = window.ethereum;
  if (!eth) throw new Error('Chưa phát hiện ví EVM.');
  try {
    await eth.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: BASE_SEPOLIA_CHAIN_ID_HEX }],
    });
  } catch (err: unknown) {
    const code = typeof err === 'object' && err && 'code' in err ? (err as { code: number }).code : 0;
    if (code === 4902) {
      await eth.request({
        method: 'wallet_addEthereumChain',
        params: [
          {
            chainId: BASE_SEPOLIA_CHAIN_ID_HEX,
            chainName: 'Base Sepolia Testnet',
            nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
            rpcUrls: ['https://sepolia.base.org'],
            blockExplorerUrls: ['https://sepolia.basescan.org'],
          },
        ],
      });
    } else {
      throw err;
    }
  }
}

export function detectCardanoWallets(): string[] {
  if (typeof window === 'undefined' || !window.cardano) return [];
  const preferred = ['eternl', 'lace', 'vespr', 'nami', 'typhon', 'yoroi'];
  return preferred.filter((id) => Boolean(window.cardano?.[id]?.enable));
}

export async function connectCardanoWallet(walletId: string): Promise<CardanoWalletState> {
  const provider = window.cardano?.[walletId];
  if (!provider) {
    throw new Error(`Không tìm thấy ví Cardano (${walletId}). Hãy cài Eternl, Lace hoặc Vespr.`);
  }
  const api = await provider.enable();
  const networkId = await api.getNetworkId();
  const used = await api.getUsedAddresses();
  const addressHex = used?.[0] || (await api.getChangeAddress());

  return {
    connected: true,
    walletId,
    addressHex,
    networkId,
    isTestnet: networkId === 0,
    isMainnetDanger: networkId === 1,
  };
}

export async function restoreCardanoWallet(walletId: string): Promise<CardanoWalletState | null> {
  const provider = window.cardano?.[walletId];
  if (!provider) return null;
  try {
    if (typeof provider.isEnabled === 'function' && !(await provider.isEnabled())) return null;
    return await connectCardanoWallet(walletId);
  } catch {
    return null;
  }
}

export function getMintedNfts(): M2sUserNft[] {
  try {
    return JSON.parse(localStorage.getItem(KEY_MINTED_NFTS) || '[]') as M2sUserNft[];
  } catch {
    return [];
  }
}

export async function fetchNftByVerifyCode(code: string): Promise<M2sUserNft | null> {
  const local = getMintedNfts().find((n) => n.verifyCode.toLowerCase() === code.toLowerCase());
  if (local) return local;
  try {
    const snap = await getDoc(doc(db, 'm2s_user_nfts', code.toUpperCase()));
    if (snap.exists()) {
      return snap.data() as M2sUserNft;
    }
  } catch {
    // Offline fallback
  }
  return null;
}

export async function mintTestnetNft(params: {
  nftType: 'passport' | 'certificate' | 'proof';
  title: string;
  milestoneStage: number;
  chainFamily: 'evm' | 'cardano';
  evmState?: EvmWalletState | null;
  cardanoState?: CardanoWalletState | null;
}): Promise<M2sUserNft> {
  if (params.chainFamily === 'evm') {
    if (!params.evmState?.connected) {
      throw new Error('Vui lòng kết nối ví EVM Testnet trước.');
    }
    if (params.evmState.isMainnetDanger || !params.evmState.isTestnet) {
      throw new Error('AN TOÀN TESTNET: Vui lòng chuyển ví sang Base Sepolia hoặc Ethereum Sepolia (chặn Mainnet).');
    }
  } else {
    if (!params.cardanoState?.connected) {
      throw new Error('Vui lòng kết nối ví Cardano (CIP-30) trước.');
    }
    if (params.cardanoState.isMainnetDanger) {
      throw new Error('AN TOÀN TESTNET: Ví Cardano đang ở Mainnet. Vui lòng chuyển sang Preprod Testnet.');
    }
  }

  const verifyCode = `M2S-${params.nftType.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
  const sha256Proof = await computeSha256Hex(`${verifyCode}|${params.title}|${params.milestoneStage}`);
  const metadataUri = `https://marketing2student.com/verify/${encodeURIComponent(verifyCode)}`;

  let txHash = `0x${sha256Proof.slice(0, 64)}`;
  const tokenId = String(Math.floor(1000 + Math.random() * 8999));

  if (params.chainFamily === 'evm' && params.evmState && window.ethereum) {
    const contractAddr = VNE_CONTRACT_ADDRESSES[params.evmState.chainId]?.nft;
    if (contractAddr && contractAddr.startsWith('0x')) {
      const data = encodeFunctionData({
        abi: VNE_CERTIFICATE_NFT_ABI,
        functionName: 'mintCertificate',
        args: [
          params.evmState.address as `0x${string}`,
          params.nftType,
          params.title,
          params.milestoneStage,
          sha256Proof,
          metadataUri,
        ],
      });
      txHash = (await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [{ from: params.evmState.address, to: contractAddr, data }],
      })) as string;
    } else {
      const signPayload = `0x${Array.from(
        new TextEncoder().encode(`Marketing2Student Certificate\nCode: ${verifyCode}\nTitle: ${params.title}\nSHA256: ${sha256Proof}`),
      )
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')}`;
      const sig = (await window.ethereum.request({
        method: 'personal_sign',
        params: [signPayload, params.evmState.address],
      })) as string;
      txHash = `0x${await computeSha256Hex(`${sig}|${verifyCode}`)}`;
    }
  } else if (params.chainFamily === 'cardano' && params.cardanoState) {
    const provider = window.cardano?.[params.cardanoState.walletId];
    if (provider) {
      const api = await provider.enable();
      if (typeof api.signData === 'function') {
        const payloadHex = Array.from(
          new TextEncoder().encode(`M2S:${verifyCode}:${sha256Proof}`),
        )
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
        const signed = await api.signData(params.cardanoState.addressHex, payloadHex);
        txHash = await computeSha256Hex(`${signed.signature}|${verifyCode}`);
      }
    }
  }

  const record: M2sUserNft = {
    verifyCode,
    nftType: params.nftType,
    title: params.title,
    chainFamily: params.chainFamily,
    network:
      params.chainFamily === 'evm'
        ? params.evmState?.networkName || 'Base Sepolia Testnet'
        : `Cardano Preprod Testnet (${params.cardanoState?.walletId})`,
    tokenId,
    txHash,
    sha256Proof,
    ownerName: auth.currentUser?.displayName || 'Sinh viên Marketing2Student',
    walletAddress:
      params.chainFamily === 'evm' ? params.evmState?.address : params.cardanoState?.addressHex,
    mintedAt: new Date().toISOString(),
  };

  const list = getMintedNfts();
  list.unshift(record);
  try {
    localStorage.setItem(KEY_MINTED_NFTS, JSON.stringify(list));
  } catch {
    // Ignore
  }

  try {
    await setDoc(doc(db, 'm2s_user_nfts', verifyCode.toUpperCase()), record);
  } catch {
    // Ignore Firestore offline errors
  }

  return record;
}
