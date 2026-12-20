import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../i18n';
import { handleBookCoverError, resolveBookCover, type MarketingBook } from '../services/booksCatalogService';
import { getCurrentUserHandle } from '../services/bookshelfService';
import {
  formatShortWallet,
  formatWalletError,
  getBookNftBySlug,
  mintExclusiveBookNft,
  type BookNftRecord,
} from '../services/bookNftRegistryService';
import { detectCardanoWallets } from '../services/web3Service';

interface BookNftMintModalProps {
  book: MarketingBook | null;
  isOpen: boolean;
  onClose: () => void;
  onClaimed?: (record: BookNftRecord) => void;
}

export const BookNftMintModal: React.FC<BookNftMintModalProps> = ({
  book,
  isOpen,
  onClose,
  onClaimed,
}) => {
  const { user } = useAuth();
  const { tx } = useTranslation();
  const [ownerName, setOwnerName] = useState(() => (user?.displayName || '').slice(0, 28));
  const [mintingMode, setMintingMode] = useState<'evm' | 'cardano' | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [mintedRecord, setMintedRecord] = useState<BookNftRecord | null>(null);
  const [existingOwner, setExistingOwner] = useState<BookNftRecord | null>(null);
  const [cardanoWallets] = useState<string[]>(() => detectCardanoWallets());

  useEffect(() => {
    if (!isOpen || !book) {
      setErrorMsg('');
      setMintingMode(null);
      setMintedRecord(null);
      setExistingOwner(null);
      return;
    }
    const currentOwner = getBookNftBySlug(book.slug);
    setExistingOwner(currentOwner || null);
    setMintedRecord(null);
    setErrorMsg('');
    setOwnerName((user?.displayName || '').slice(0, 28));
  }, [isOpen, book, user?.displayName]);

  if (!isOpen || !book) return null;

  const { src: coverSrc, isFallbackLogo } = resolveBookCover(book.cover_image);
  const activeRecord = mintedRecord || existingOwner;

  const handleMint = async (mode: 'evm' | 'cardano', cardanoWalletId?: string) => {
    setErrorMsg('');
    setMintingMode(mode);
    try {
      const res = await mintExclusiveBookNft({
        bookSlug: book.slug,
        bookTitle: book.title,
        coverImage: book.cover_image || undefined,
        mode,
        cardanoWalletId,
        customOwnerName: ownerName,
        ownerHandle: getCurrentUserHandle(),
      });

      if (!res.ok) {
        setErrorMsg(res.message);
        if (res.existingOwner) {
          setExistingOwner(res.existingOwner);
        }
        return;
      }

      if (res.record) {
        setMintedRecord(res.record);
        setExistingOwner(res.record);
        onClaimed?.(res.record);
      }
    } catch (err) {
      setErrorMsg(
        formatWalletError(
          err,
          tx({
            vi: 'Không thể đúc NFT Sách trên ví Testnet.',
            en: 'Could not mint Book NFT on Testnet wallet.',
            zh: '无法在测试网钱包上铸造图书 NFT。',
          }),
        ),
      );
    } finally {
      setMintingMode(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-xl shadow-2xl border border-slate-200 overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1c244b] via-[#1e3a8a] to-brand-600 text-white p-5 sm:p-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-amber-300" />
            </div>
            <div className="min-w-0">
              <h2 className="font-extrabold text-base sm:text-lg truncate">
                {tx({
                  vi: 'Studio Đúc NFT Sách Marketing Độc bản (1-of-1)',
                  en: 'Exclusive 1-of-1 Book NFT Minting Studio',
                  zh: '独版 1/1 营销图书 NFT 铸造工作室',
                })}
              </h2>
              <p className="text-xs text-sky-100/90 truncate">
                {tx({
                  vi: 'Ai đúc NFT trước, người đó sở hữu sách trước • 0đ tiền thật (Testnet)',
                  en: 'First to mint owns the unique on-chain edition • $0 real cost (Testnet)',
                  zh: '先铸造者先拥有链上独版 • 零真实费用（测试网）',
                })}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white shrink-0 cursor-pointer"
            aria-label={tx({ vi: 'Đóng', en: 'Close', zh: '关闭' })}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Book Preview */}
          <div className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="w-14 h-20 rounded-lg bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={coverSrc}
                alt={book.title}
                onError={handleBookCoverError}
                className={isFallbackLogo ? 'w-full h-full object-contain p-1.5' : 'w-full h-full object-cover'}
              />
            </div>
            <div className="min-w-0 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
                {book.category_name}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-ink-900 line-clamp-2">
                {book.title}
              </h3>
              <div className="text-[11px] font-semibold text-emerald-700">
                {tx({
                  vi: '0đ tiền thật • Thưởng ngay +15 VNE Points',
                  en: '$0 real cost • Earn +15 VNE Points immediately',
                  zh: '零真实费用 • 立即奖励 +15 VNE Points',
                })}
              </div>
            </div>
          </div>

          {/* Exclusivity Rule Banner */}
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              {tx({
                vi: (
                  <>
                    <strong>Nguyên tắc Độc bản 1-of-1:</strong> Mỗi cuốn sách trên Marketing2Student chỉ có DUY NHẤT 1 NFT gốc (mã khóa <code className="font-mono bg-amber-100/80 px-1 rounded">m2s:{book.slug}</code>). Người đúc đầu tiên sẽ đứng tên chủ sở hữu vĩnh viễn trên Sổ cái Công cộng.
                  </>
                ),
                en: (
                  <>
                    <strong>1-of-1 Exclusivity Rule:</strong> Each book on Marketing2Student has ONLY ONE genesis NFT (key <code className="font-mono bg-amber-100/80 px-1 rounded">m2s:{book.slug}</code>). The first student to mint is recorded permanently on the Public Registry.
                  </>
                ),
                zh: (
                  <>
                    <strong>独版 1-of-1 规则：</strong> Marketing2Student 上的每本书仅对应唯一 1 枚创世 NFT（密钥 <code className="font-mono bg-amber-100/80 px-1 rounded">m2s:{book.slug}</code>）。首位铸造者将永久记录在公共登记册上。
                  </>
                ),
              })}
            </span>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {activeRecord ? (
            <div className="rounded-2xl border border-emerald-300 bg-emerald-50/70 p-5 space-y-4">
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  {mintedRecord
                    ? tx({
                        vi: 'Bạn đã đúc thành công NFT Sách Marketing Độc bản!',
                        en: 'Successfully minted the Exclusive 1-of-1 Book NFT!',
                        zh: '成功铸造独版 1/1 营销图书 NFT！',
                      })
                    : tx({
                        vi: 'Cuốn sách này đã có Chủ sở hữu NFT Độc bản',
                        en: 'This book already has an Exclusive NFT owner',
                        zh: '本书已被其他用户铸造持有',
                      })}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white p-3.5 rounded-xl border border-emerald-200">
                <div>
                  <dt className="text-ink-500">{tx({ vi: 'Chủ sở hữu đầu tiên', en: 'Original Owner', zh: '首位持有者' })}</dt>
                  <dd className="font-bold text-ink-900 mt-0.5 flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-brand-600" />
                    <span>{activeRecord.owner_name}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-500">{tx({ vi: 'Địa chỉ ví', en: 'Wallet Address', zh: '钱包地址' })}</dt>
                  <dd className="font-mono font-semibold text-ink-900 mt-0.5">
                    {formatShortWallet(activeRecord.owner_address)}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-500">{tx({ vi: 'Mã xác thực', en: 'Verification Code', zh: '验证码' })}</dt>
                  <dd className="font-mono font-bold text-brand-700 mt-0.5">{activeRecord.verify_code}</dd>
                </div>
                <div>
                  <dt className="text-ink-500">{tx({ vi: 'Mạng lưới', en: 'Network', zh: '网络' })}</dt>
                  <dd className="font-semibold text-ink-900 mt-0.5">{activeRecord.network}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  {activeRecord.contract_address.startsWith('0x') &&
                    activeRecord.contract_address.length === 42 && (
                      <a
                        href={
                          activeRecord.network.toLowerCase().includes('base')
                            ? `https://base-sepolia.blockscout.com/token/${activeRecord.contract_address}/instance/${activeRecord.token_id}`
                            : `https://eth-sepolia.blockscout.com/token/${activeRecord.contract_address}/instance/${activeRecord.token_id}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                      >
                        <span>{tx({ vi: 'Xem NFT trên Blockscout', en: 'View NFT on Blockscout', zh: '在 Blockscout 查看 NFT' })}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  <Link
                    to={`/verify/${activeRecord.verify_code}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-colors"
                  >
                    <span>{tx({ vi: 'Xem Chứng nhận Độc bản', en: 'View Exclusive Certificate', zh: '查看独版证书' })}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-ink-700 cursor-pointer"
                >
                  {tx({ vi: 'Đóng', en: 'Close', zh: '关闭' })}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-ink-700">
                    {tx({
                      vi: 'Tên chủ sở hữu khắc lên Chứng nhận NFT Sách',
                      en: 'Owner Name Engraved on Book NFT Certificate',
                      zh: '镌刻于图书 NFT 证书上的持有者名称',
                    })}
                  </label>
                  <span className="text-[11px] tabular-nums text-ink-400">{ownerName.length}/28</span>
                </div>
                <input
                  type="text"
                  maxLength={28}
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value.slice(0, 28))}
                  placeholder={tx({
                    vi: 'Nhập tên hiển thị (tối đa 28 ký tự)',
                    en: 'Enter display name (max 28 chars)',
                    zh: '输入显示名称（最多 28 个字符）',
                  })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm text-ink-900 focus:outline-none focus:border-brand-600"
                />
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  disabled={mintingMode !== null}
                  onClick={() => void handleMint('evm')}
                  className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  {mintingMode === 'evm' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Wallet className="w-4 h-4 text-amber-300" />
                  )}
                  <span>
                    {mintingMode === 'evm'
                      ? tx({
                          vi: 'Đang xác nhận đúc On-Chain trên ví Testnet...',
                          en: 'Confirming on-chain mint in Testnet wallet...',
                          zh: '正在测试网钱包中确认链上铸造...',
                        })
                      : tx({
                          vi: 'Đúc NFT Sách On-Chain qua Ví EVM Testnet (Sepolia)',
                          en: 'Mint Book NFT On-Chain via EVM Testnet (Sepolia)',
                          zh: '通过 EVM 测试网 (Sepolia) 链上铸造图书 NFT',
                        })}
                  </span>
                </button>

                {cardanoWallets.length > 0 ? (
                  <button
                    type="button"
                    disabled={mintingMode !== null}
                    onClick={() => void handleMint('cardano', cardanoWallets[0])}
                    className="w-full py-2.5 px-3 rounded-xl border border-slate-300 bg-slate-50 hover:border-brand-600 text-xs font-semibold text-ink-800 inline-flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                    <span>
                      {tx({
                        vi: `Đúc qua Ví Cardano Preprod (${cardanoWallets[0].toUpperCase()})`,
                        en: `Mint via Cardano Preprod (${cardanoWallets[0].toUpperCase()})`,
                        zh: `通过 Cardano Preprod 钱包铸造（${cardanoWallets[0].toUpperCase()}）`,
                      })}
                    </span>
                  </button>
                ) : (
                  <Link
                    to="/web3"
                    onClick={onClose}
                    className="w-full py-2.5 px-3 rounded-xl border border-slate-300 bg-slate-50 hover:border-brand-600 text-xs font-semibold text-ink-800 inline-flex items-center justify-center gap-1.5"
                  >
                    <Wallet className="w-3.5 h-3.5 text-brand-600" />
                    <span>
                      {tx({
                        vi: 'Hướng dẫn kết nối Ví EVM / Cardano Testnet (0đ)',
                        en: 'Guide: Connect EVM / Cardano Testnet Wallet ($0)',
                        zh: '指南：连接 EVM / Cardano 测试网钱包（免费）',
                      })}
                    </span>
                  </Link>
                )}

                <p className="text-[11px] text-ink-500 text-center">
                  {tx({
                    vi: 'Đúc thật trên mạng Ethereum Sepolia ERC-721 (0đ tiền thật). Ảnh bìa & siêu dữ liệu sách hiển thị trực tiếp trên Blockscout.',
                    en: 'Live ERC-721 mint on Ethereum Sepolia ($0 real cost). Cover art & metadata appear directly on Blockscout.',
                    zh: '在 Ethereum Sepolia ERC-721 测试网真实铸造（零费用），封面与元数据可在 Blockscout 直接查看。',
                  })}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
