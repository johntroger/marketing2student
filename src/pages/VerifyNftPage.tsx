import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  getBookNftByVerifyCode,
  syncBookNftsFromFirestore,
} from '../services/bookNftRegistryService';
import { getStaticMarketingBooks, handleBookCoverError, resolveBookCover } from '../services/booksCatalogCore';
import { fetchNftByVerifyCode, type M2sUserNft } from '../services/web3Service';
import { useSEO } from '../utils/useSEO';
import { localizeBook } from '../i18n/catalogEnService';
import { useTranslation } from '../i18n/LanguageContext';

export const VerifyNftPage: React.FC = () => {
  const { tx, lang } = useTranslation();
  const { code = '' } = useParams<{ code: string }>();
  const [nft, setNft] = useState<M2sUserNft | null>(null);
  const [loading, setLoading] = useState(true);

  useSEO({
    title: tx({
      vi: `Xác minh Chứng nhận ${code} | Marketing2Student`,
      en: `Verify Certificate ${code} | Marketing2Student`,
      zh: `验证证书 ${code} | Marketing2Student`,
    }),
    description: tx({
      vi: 'Tra cứu và xác thực tính hợp lệ của Chứng nhận Sách NFT Độc bản 1/1 & Chứng chỉ Thực hành Digital Marketing trên Testnet.',
      en: 'Look up and verify the authenticity of 1-of-1 Book NFT Certificates and Digital Marketing Practice Credentials on Testnet.',
      zh: '查询并验证测试网上的 1/1 限量图书 NFT 证书与数字营销实践凭证真伪。',
    }),
    canonicalUrl: `https://marketing2student.com/verify/${code}`,
  });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    void (async () => {
      const direct = await fetchNftByVerifyCode(code);
      if (direct) {
        if (!cancelled) {
          setNft(direct);
          setLoading(false);
        }
        return;
      }

      // Fallback check against 1-of-1 Book NFT registry
      await syncBookNftsFromFirestore();
      const bookRec = getBookNftByVerifyCode(code);
      if (!cancelled) {
        if (bookRec) {
          setNft({
            verifyCode: bookRec.verify_code,
            nftType: 'book',
            title: tx({
              vi: `Sách NFT Độc bản 1/1: ${bookRec.book_title}`,
              en: `1-of-1 Book NFT: ${bookRec.book_title}`,
              zh: `1/1 限量图书 NFT：${bookRec.book_title}`,
            }),
            chainFamily: bookRec.chain_family,
            network: bookRec.network,
            tokenId: bookRec.token_id,
            txHash: bookRec.tx_hash,
            sha256Proof: bookRec.sha256_proof,
            ownerName: bookRec.owner_name,
            walletAddress: bookRec.owner_address,
            contractAddress: bookRec.contract_address,
            bookSlug: bookRec.book_slug,
            coverImage: bookRec.cover_image,
            mintedAt: bookRec.minted_at,
          });
        } else {
          setNft(null);
        }
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [code]);

  // Tên trên chứng nhận lưu theo ngôn ngữ lúc đúc; sách trong thư viện hiển thị theo ngôn ngữ đang xem.
  const catalogBook = nft?.bookSlug ? getStaticMarketingBooks().find((b) => b.slug === nft.bookSlug) : undefined;
  const bookTitle = catalogBook && localizeBook(catalogBook, lang).title;
  const nftTitle = bookTitle
    ? tx({ vi: `Sách NFT Độc bản 1/1: ${bookTitle}`, en: `1-of-1 Book NFT: ${bookTitle}`, zh: `1/1 限量图书 NFT：${bookTitle}` })
    : nft?.title;
  const isBookNft = nft?.nftType === 'book' || code.toUpperCase().startsWith('M2S-BOOK-');
  const { src: coverSrc, isFallbackLogo } = resolveBookCover(nft?.coverImage);
  const hasErc721Contract =
    Boolean(nft?.contractAddress) &&
    nft!.contractAddress!.startsWith('0x') &&
    nft!.contractAddress!.length === 42;

  return (
    <div className="bg-surface-100 min-h-[75vh] py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-soft border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={isBookNft ? '/tu-sach-cong-cong' : '/web3'}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {isBookNft
                ? tx({ vi: 'Về Tủ sách Công cộng NFT', en: 'Back to Public Book NFT Ledger', zh: '返回公共图书 NFT 书架' })
                : tx({ vi: 'Quay lại Ví VNE Points & NFT', en: 'Back to VNE Points & NFT Wallet', zh: '返回 VNE Points 与 NFT 钱包' })}
            </span>
          </Link>

          {nft?.bookSlug && (
            <Link
              to={`/sach/${nft.bookSlug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-700 hover:text-brand-600"
            >
              <BookOpen className="w-4 h-4 text-brand-600" />
              <span>{tx({ vi: 'Xem trang cuốn sách →', en: 'View book page →', zh: '查看图书详情 →' })}</span>
            </Link>
          )}
        </div>

        {loading ? (
          <p className="text-sm text-ink-500">
            {tx({
              vi: 'Đang kiểm tra chứng nhận trên hệ thống...',
              en: 'Verifying certificate on the registry...',
              zh: '正在系统账本中核验证书...',
            })}
          </p>
        ) : nft ? (
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              {isBookNft ? (
                <div className="w-20 h-28 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-1.5 shrink-0">
                  <img
                    src={coverSrc}
                    alt={nftTitle}
                    onError={handleBookCoverError}
                    className={isFallbackLogo ? 'w-full h-full object-contain p-2' : 'w-full h-full object-contain'}
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                </div>
              )}

              <div className="space-y-1">
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {isBookNft
                      ? tx({
                          vi: 'Chứng nhận Sở hữu Sách Độc bản 1/1 Hợp lệ',
                          en: 'Valid 1-of-1 Book NFT Ownership Certificate',
                          zh: '有效的 1/1 限量图书 NFT 所有权证书',
                        })
                      : tx({
                          vi: 'Chứng chỉ Hợp lệ (Testnet Verified)',
                          en: 'Valid Certificate (Testnet Verified)',
                          zh: '有效证书（测试网已验证）',
                        })}
                  </span>
                </span>
                <h1 className="text-lg sm:text-xl font-extrabold text-ink-900 leading-snug">
                  {nftTitle}
                </h1>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <span className="text-ink-400 block">{tx({ vi: 'Mã xác minh', en: 'Verification code', zh: '验证码' })}</span>
                <span className="font-mono font-bold text-brand-700">{nft.verifyCode}</span>
              </div>
              <div>
                <span className="text-ink-400 block">{tx({ vi: 'Mạng lưới', en: 'Network', zh: '网络' })}</span>
                <span className="font-bold text-ink-900">{nft.network}</span>
              </div>
              <div>
                <span className="text-ink-400 block">{tx({ vi: 'Chủ sở hữu', en: 'Owner', zh: '所有者' })}</span>
                <span className="font-bold text-ink-900">{nft.ownerName || tx({ vi: 'Sinh viên Marketing2Student', en: 'Marketing2Student Learner', zh: 'Marketing2Student 学员' })}</span>
              </div>
              <div>
                <span className="text-ink-400 block">{tx({ vi: 'Token ID • Ngày cấp', en: 'Token ID • Issued Date', zh: 'Token ID • 签发日期' })}</span>
                <span className="font-bold text-ink-900">
                  #{nft.tokenId} • {nft.mintedAt.slice(0, 10)}
                </span>
              </div>
              {nft.walletAddress && (
                <div className="sm:col-span-2">
                  <span className="text-ink-400 block">{tx({ vi: 'Ví Chủ sở hữu', en: 'Owner Wallet', zh: '所有者钱包' })}</span>
                  <span className="font-mono text-[11px] break-all text-ink-800">{nft.walletAddress}</span>
                </div>
              )}
              <div className="sm:col-span-2">
                <span className="text-ink-400 block">SHA-256 Proof</span>
                <span className="font-mono text-[11px] break-all text-ink-700">{nft.sha256Proof}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-ink-400 block">Transaction / Signature Hash</span>
                <span className="font-mono text-[11px] break-all text-brand-700">{nft.txHash}</span>
              </div>
            </div>

            {hasErc721Contract && (
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={
                    nft.network.toLowerCase().includes('base')
                      ? `https://base-sepolia.blockscout.com/token/${nft.contractAddress}/instance/${nft.tokenId}`
                      : `https://eth-sepolia.blockscout.com/token/${nft.contractAddress}/instance/${nft.tokenId}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                >
                  <span>{tx({ vi: 'Xem NFT trực tiếp trên Blockscout', en: 'View NFT live on Blockscout', zh: '在 Blockscout 上实时查看 NFT' })}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-ink-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {tx({
                  vi: 'Chứng nhận số thuộc hệ sinh thái học thuật Marketing2Student × VNEconomics (0đ tiền thật).',
                  en: 'Digital credential issued by the Marketing2Student × VNEconomics academic ecosystem (0 real money).',
                  zh: '由 Marketing2Student × VNEconomics 学术生态签发的数字凭证（零真实货币消耗）。',
                })}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-center py-8 space-y-3">
            <XCircle className="w-12 h-12 text-rose-500 mx-auto" />
            <h2 className="text-lg font-extrabold text-ink-900">
              {tx({
                vi: `Không tìm thấy chứng nhận "${code}"`,
                en: `Certificate "${code}" not found`,
                zh: `未找到证书 “${code}”`,
              })}
            </h2>
            <p className="text-xs text-ink-500">
              {tx({
                vi: 'Mã xác minh không tồn tại hoặc chưa được đồng bộ lên sổ cái Cloud Firestore.',
                en: 'This verification code does not exist or has not been synced to the Cloud Firestore ledger yet.',
                zh: '该验证码不存在，或尚未同步至 Cloud Firestore 账本。',
              })}
            </p>
            <Award className="w-5 h-5 text-slate-300 mx-auto" />
          </div>
        )}
      </div>
    </div>
  );
};
