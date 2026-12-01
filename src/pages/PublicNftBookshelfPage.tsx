import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from '../i18n';
import { Link } from 'react-router-dom';
import {
  Award,
  BookMarked,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Filter,
  Globe,
  RotateCcw,
  Search,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWalletSession } from '../hooks/useWalletSession';
import {
  getMarketingBookBySlug,
  handleBookCoverError,
  resolveBookCover,
} from '../services/booksCatalogService';
import {
  BOOK_NFTS_UPDATED_EVENT,
  formatShortWallet,
  getAllBookNfts,
  syncBookNftsFromFirestore,
  type BookNftRecord,
} from '../services/bookNftRegistryService';
import { getCurrentUserHandle, getPublicBookshelfPath } from '../services/bookshelfService';
import { useSEO } from '../utils/useSEO';

type NftChainFilter = 'all' | 'eth-sepolia' | 'base-sepolia' | 'cardano';
type NftSortMode = 'newest' | 'token_asc' | 'title_asc';

function classifyNftNetwork(nft: BookNftRecord): Exclude<NftChainFilter, 'all'> {
  const net = (nft.network || '').toLowerCase();
  if (nft.chain_family === 'cardano' || net.includes('cardano')) {
    return 'cardano';
  }
  if (net.includes('base')) return 'base-sepolia';
  return 'eth-sepolia';
}

function resolveExplorerLinks(nft: BookNftRecord) {
  const net = (nft.network || '').toLowerCase();
  const hasRealContract = nft.contract_address.startsWith('0x') && nft.contract_address.length === 42;
  const isBase = net.includes('base');
  const isCardano = nft.chain_family === 'cardano' || net.includes('cardano');

  if (isCardano) {
    return {
      blockscoutUrl: null,
      txUrl: nft.tx_hash ? `https://preprod.cardanoscan.io/transaction/${nft.tx_hash}` : null,
      explorerLabel: 'Cardanoscan',
    };
  }

  return {
    blockscoutUrl: hasRealContract
      ? isBase
        ? `https://base-sepolia.blockscout.com/token/${nft.contract_address}/instance/${nft.token_id}`
        : `https://eth-sepolia.blockscout.com/token/${nft.contract_address}/instance/${nft.token_id}`
      : null,
    txUrl:
      hasRealContract && nft.tx_hash.startsWith('0x')
        ? isBase
          ? `https://sepolia.basescan.org/tx/${nft.tx_hash}`
          : `https://sepolia.etherscan.io/tx/${nft.tx_hash}`
        : null,
    explorerLabel: isBase ? 'Basescan' : 'Etherscan',
  };
}

export const PublicNftBookshelfPage: React.FC = () => {
  const { isEn } = useTranslation();
  const { user } = useAuth();
  const { evm, cardano } = useWalletSession();

  useSEO({
    title: isEn
      ? 'Public 1/1 Book NFT Registry | Marketing2Student'
      : 'Tủ Sách Công Cộng • Sổ Cái Sách Marketing NFT 1/1 | Marketing2Student',
    description: isEn
      ? 'Explore all Marketing books minted as 1-of-1 Testnet NFT Editions by students, complete with SHA-256 proofs and owner bookshelf links.'
      : 'Khám phá toàn bộ các đầu sách Marketing đã được cộng đồng sinh viên đúc NFT Độc bản 1/1 trên Marketing2Student kèm bằng chứng SHA-256 và liên kết Tủ sách Cá nhân của chủ sở hữu.',
    canonicalUrl: 'https://marketing2student.com/tu-sach-cong-cong',
  });

  const [bookNfts, setBookNfts] = useState<BookNftRecord[]>(() => getAllBookNfts());
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [chainFilter, setChainFilter] = useState<NftChainFilter>('all');
  const [onlyMine, setOnlyMine] = useState(false);
  const [sortMode, setSortMode] = useState<NftSortMode>('newest');
  const [copiedSha, setCopiedSha] = useState<string | null>(null);

  const myHandle = getCurrentUserHandle();

  useEffect(() => {
    void syncBookNftsFromFirestore().then(setBookNfts);
    const sync = () => setBookNfts(getAllBookNfts());
    window.addEventListener(BOOK_NFTS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(BOOK_NFTS_UPDATED_EVENT, sync);
  }, []);

  const enrichedNfts = useMemo(() => {
    return bookNfts.map((nft) => {
      const book = getMarketingBookBySlug(nft.book_slug);
      const category = book?.category_name || 'Sách Chuyên ngành Marketing';
      const displayTitle = book?.title || nft.book_title;
      const netGroup = classifyNftNetwork(nft);
      const cover = book?.cover_image || nft.cover_image || null;
      return {
        nft,
        book,
        category,
        displayTitle,
        cover,
        netGroup,
      };
    });
  }, [bookNfts]);

  const categoriesWithCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of enrichedNfts) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [enrichedNfts]);

  const chainCounts = useMemo(() => {
    const counts: Record<NftChainFilter, number> = {
      all: enrichedNfts.length,
      'eth-sepolia': 0,
      'base-sepolia': 0,
      cardano: 0,
    };
    for (const item of enrichedNfts) {
      counts[item.netGroup]++;
    }
    return counts;
  }, [enrichedNfts]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const myEvm = (evm?.address || '').toLowerCase();
    const myAda = (cardano?.addressHex || '').toLowerCase();
    const myName = (user?.displayName || '').trim().toLowerCase();

    const list = enrichedNfts.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (chainFilter !== 'all' && item.netGroup !== chainFilter) return false;
      if (onlyMine) {
        const ownerAddr = (item.nft.owner_address || '').toLowerCase();
        const ownerName = (item.nft.owner_name || '').trim().toLowerCase();
        const matchWallet = (myEvm && ownerAddr === myEvm) || (myAda && ownerAddr === myAda);
        const matchIdentity =
          (myName && ownerName === myName) ||
          (myHandle && item.nft.owner_handle === myHandle);
        if (!matchWallet && !matchIdentity) return false;
      }
      if (q) {
        const hay = `${item.displayTitle} ${item.nft.verify_code} ${item.nft.owner_name} ${item.nft.owner_address} ${item.nft.token_id}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'token_asc') {
        return (Number(a.nft.token_id) || 0) - (Number(b.nft.token_id) || 0);
      }
      if (sortMode === 'title_asc') {
        return a.displayTitle.localeCompare(b.displayTitle, 'vi');
      }
      return Date.parse(b.nft.minted_at) - Date.parse(a.nft.minted_at);
    });
  }, [
    enrichedNfts,
    categoryFilter,
    chainFilter,
    onlyMine,
    searchQuery,
    sortMode,
    evm?.address,
    cardano?.addressHex,
    user?.displayName,
    myHandle,
  ]);

  const uniqueOwnersCount = useMemo(() => {
    const set = new Set(bookNfts.map((n) => (n.owner_address || n.owner_name).toLowerCase()));
    return set.size;
  }, [bookNfts]);

  const onChainCount = useMemo(() => bookNfts.filter((n) => n.is_onchain).length, [bookNfts]);

  const handleCopySha = (sha: string) => {
    void navigator.clipboard?.writeText(sha);
    setCopiedSha(sha);
    setTimeout(() => setCopiedSha(null), 1800);
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-6 space-y-6 bg-surface-100 min-h-screen pb-14">
      {/* HERO HEADER */}
      <section className="rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-brand-600 text-white p-6 sm:p-8 space-y-5 shadow-soft">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                <Globe className="w-3.5 h-3.5 text-amber-300" />
                {isEn ? 'Public Bookshelf • 1/1 Marketing Book NFT Ledger' : 'Tủ Sách Công Cộng • Sổ Cái Sách Marketing NFT 1/1'}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold text-sky-100">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                {isEn ? 'First-to-Mint Ownership (Write-Once)' : 'Ai đúc trước sở hữu trước (Write-Once)'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              {isEn
                ? 'Public Bookshelf (1-of-1 Minted Marketing Book NFTs)'
                : 'Tủ Sách Công Cộng (Sách Marketing Đã Đúc NFT 1/1)'}
            </h1>
            <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
              {isEn
                ? 'Showcases every Marketing book minted as a unique 1-of-1 Testnet NFT by our student community. Filter by blockchain network, topic, and visit owners’ personal shelves.'
                : 'Trưng bày toàn bộ các đầu sách Marketing đã được cộng đồng đúc NFT Độc bản 1/1 trên mạng Testnet. Lọc theo mạng lưới Blockchain, chủ đề chuyên môn và ghé thăm Tủ sách Cá nhân của chủ sở hữu để đọc cảm nhận thực chiến.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/tu-sach-cua-toi"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-ink-900 text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
            >
              <BookMarked className="w-4 h-4" />
              <span>{isEn ? 'My Personal Bookshelf' : 'Tủ sách Cá nhân của tôi'}</span>
            </Link>
            <Link
              to="/thu-vien-sach"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <BookOpen className="w-4 h-4 text-sky-200" />
              <span>{isEn ? 'Mint More Book NFTs →' : 'Đúc thêm Sách NFT →'}</span>
            </Link>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{isEn ? 'Total Minted Books' : 'Tổng Sách đã NFT'}</div>
            <div className="text-xl font-black tabular-nums text-amber-300">{bookNfts.length}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{isEn ? 'Verified On-Chain' : 'Xác thực On-Chain'}</div>
            <div className="text-xl font-black tabular-nums text-emerald-300">{onChainCount}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{isEn ? 'Unique Collectors' : 'Nhà Sưu tầm Độc bản'}</div>
            <div className="text-xl font-black tabular-nums text-white">{uniqueOwnersCount}</div>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
            <div className="text-[11px] text-sky-100/80">{isEn ? 'Active Topics' : 'Chủ đề có Sách NFT'}</div>
            <div className="text-xl font-black tabular-nums text-sky-200">{categoriesWithCounts.length}</div>
          </div>
        </div>
      </section>

      {/* MOBILE FILTER TOGGLE */}
      <div className="flex lg:hidden items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setMobileFilterOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-ink-900"
        >
          <Filter className="w-3.5 h-3.5 text-brand-600" />
          <span>{mobileFilterOpen ? 'Thu gọn Bộ lọc' : 'Bộ lọc Sách NFT'}</span>
        </button>
        <span className="text-xs font-semibold text-ink-500">
          {filteredItems.length} / {bookNfts.length} sách NFT
        </span>
      </div>

      {/* MAIN LAYOUT */}
      <div className="flex flex-col lg:flex-row items-start gap-6">
        <aside
          className={`${
            mobileFilterOpen ? 'block' : 'hidden'
          } lg:block w-full lg:w-72 shrink-0 rounded-2xl border border-slate-200 bg-white p-4 space-y-5 lg:sticky lg:top-24 shadow-soft`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-brand-600" />
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-ink-900">
                Bộ lọc Sổ cái NFT
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
                setChainFilter('all');
                setOnlyMine(false);
                setSortMode('newest');
              }}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-500 hover:text-brand-600 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Đặt lại</span>
            </button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tên sách, chủ sở hữu, mã M2S..."
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-ink-900 focus:outline-none focus:border-brand-600"
            />
          </div>

          {/* Blockchain Network Filter */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
              Mạng lưới Blockchain
            </div>
            {(
              [
                ['all', 'Tất cả mạng lưới', chainCounts.all],
                ['eth-sepolia', 'Ethereum Sepolia (ERC-721)', chainCounts['eth-sepolia']],
                ['base-sepolia', 'Base Sepolia Testnet', chainCounts['base-sepolia']],
                ['cardano', 'Cardano Preprod (CIP-30)', chainCounts.cardano],
              ] as Array<[NftChainFilter, string, number]>
            ).map(([id, label, count]) => (
              <button
                key={id}
                type="button"
                onClick={() => setChainFilter(id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  chainFilter === id
                    ? 'bg-brand-600 text-white'
                    : 'hover:bg-slate-100 text-ink-700'
                }`}
              >
                <span>{label}</span>
                <span className="tabular-nums opacity-85">{count}</span>
              </button>
            ))}
          </div>

          {/* Category Filter */}
          {categoriesWithCounts.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                Chuyên đề Sách
              </div>
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                  categoryFilter === 'all'
                    ? 'bg-brand-50 text-brand-700 border border-brand-200'
                    : 'hover:bg-slate-100 text-ink-700'
                }`}
              >
                <span>Tất cả chuyên đề</span>
                <span>{bookNfts.length}</span>
              </button>
              {categoriesWithCounts.map(([cat, cnt]) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-left cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-brand-50 text-brand-700 border border-brand-200'
                      : 'hover:bg-slate-100 text-ink-700'
                  }`}
                >
                  <span className="line-clamp-1">{cat}</span>
                  <span>{cnt}</span>
                </button>
              ))}
            </div>
          )}

          {/* Mine Toggle */}
          <div className="pt-2 border-t border-slate-100">
            <label className="flex items-center gap-2.5 text-xs font-semibold text-ink-800 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyMine}
                onChange={(e) => setOnlyMine(e.target.checked)}
                className="rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
              <span>Chỉ hiện Sách NFT của tôi</span>
            </label>
          </div>
        </aside>

        {/* Right Gallery */}
        <div className="flex-1 min-w-0 space-y-4 w-full">
          <div className="bg-white rounded-2xl border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-soft">
            <div className="text-xs font-semibold text-ink-600">
              Hiển thị <strong className="text-ink-900">{filteredItems.length}</strong> chứng nhận Sách NFT 1/1
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-ink-500">Sắp xếp:</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as NftSortMode)}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold text-ink-800"
              >
                <option value="newest">Mới đúc gần nhất</option>
                <option value="token_asc">Token ID tăng dần</option>
                <option value="title_asc">Tên sách A → Z</option>
              </select>
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 shadow-soft">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto">
                <Award className="w-7 h-7 text-amber-500" />
              </div>
              <h3 className="text-lg font-extrabold text-ink-900">
                {bookNfts.length === 0
                  ? 'Sổ cái Tủ sách Công cộng đang chờ Nhà sưu tầm Tiên phong đầu tiên!'
                  : 'Không tìm thấy Sách NFT nào khớp bộ lọc'}
              </h3>
              <p className="text-xs sm:text-sm text-ink-500 max-w-lg mx-auto">
                {bookNfts.length === 0
                  ? 'Mỗi cuốn sách Marketing chỉ có duy nhất 1 NFT gốc (0đ tiền thật). Hãy mở Thư viện Sách để trở thành chủ sở hữu Độc bản 1/1 đầu tiên và nhận +15 VNE Points!'
                  : 'Hãy thử đặt lại bộ lọc để xem toàn bộ Sách NFT của cộng đồng.'}
              </p>
              <Link
                to="/thu-vien-sach"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Khám phá Thư viện Sách & Đúc NFT 1/1 →</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredItems.map(({ nft, category, displayTitle, cover }) => {
                const { src: coverSrc, isFallbackLogo } = resolveBookCover(cover);
                const explorer = resolveExplorerLinks(nft);

                return (
                  <article
                    key={nft.book_key}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-brand-600 hover:shadow-card-hover transition-all flex flex-col overflow-hidden"
                  >
                    <Link
                      to={`/sach/${nft.book_slug}`}
                      className="aspect-[4/3] bg-slate-900 relative flex items-center justify-center p-4 overflow-hidden"
                    >
                      <img
                        src={coverSrc}
                        alt={displayTitle}
                        onError={handleBookCoverError}
                        className={
                          isFallbackLogo
                            ? 'w-24 h-24 object-contain rounded-xl'
                            : 'h-full object-contain drop-shadow-xl rounded'
                        }
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-400 text-ink-900 text-[10px] font-black">
                        1/1 • #{nft.token_id}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-xs text-white text-[10px] font-semibold border border-white/20">
                        {nft.network.split(' ')[0]}
                      </span>
                    </Link>

                    <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
                          {category}
                        </span>
                        <Link
                          to={`/sach/${nft.book_slug}`}
                          className="block text-sm font-extrabold text-ink-900 hover:text-brand-600 line-clamp-2"
                        >
                          {displayTitle}
                        </Link>

                        {/* Owner Box */}
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1 text-xs">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-ink-500 text-[11px]">Chủ sở hữu 1/1:</span>
                            {nft.owner_handle ? (
                              <Link
                                to={getPublicBookshelfPath(nft.owner_handle)}
                                className="font-bold text-brand-700 hover:underline inline-flex items-center gap-1"
                              >
                                <User className="w-3 h-3" />
                                <span>{nft.owner_name}</span>
                              </Link>
                            ) : (
                              <span className="font-bold text-ink-900">{nft.owner_name}</span>
                            )}
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-ink-500">
                            <span>Ví:</span>
                            <span className="font-mono font-semibold text-ink-700">
                              {formatShortWallet(nft.owner_address)}
                            </span>
                          </div>
                        </div>

                        {/* SHA-256 Proof */}
                        <div className="flex items-center justify-between gap-2 text-[11px] bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200/70">
                          <span className="font-mono text-ink-500 truncate">
                            SHA256: {nft.sha256_proof.slice(0, 16)}...
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopySha(nft.sha256_proof)}
                            className="text-brand-600 hover:text-brand-700 font-semibold shrink-0 inline-flex items-center gap-1 cursor-pointer"
                          >
                            {copiedSha === nft.sha256_proof ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-700">Đã chép</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Chép</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
                        <Link
                          to={`/verify/${nft.verify_code}`}
                          className="flex-1 py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold text-center transition-colors"
                        >
                          Chứng nhận
                        </Link>
                        {explorer.blockscoutUrl && (
                          <a
                            href={explorer.blockscoutUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 text-xs font-bold inline-flex items-center gap-1 transition-colors"
                          >
                            <span>Blockscout</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {!explorer.blockscoutUrl && explorer.txUrl && (
                          <a
                            href={explorer.txUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-ink-700 text-xs font-bold inline-flex items-center gap-1 transition-colors"
                          >
                            <span>{explorer.explorerLabel}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
