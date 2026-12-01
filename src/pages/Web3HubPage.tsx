import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  Award,
  Check,
  Coins,
  Copy,
  Download,
  ExternalLink,
  Gift,
  Lock,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';
import { useWalletSession } from '../hooks/useWalletSession';
import {
  claimDailyCheckin,
  DAILY_SWAP_CAP_VNE,
  getPointEvents,
  getPointsState,
  getSwapHistory,
  getTodaySwappedVne,
  hasCheckedInToday,
  isItemUnlocked,
  POINTS_UPDATED_EVENT,
  recordTestnetSwapPoints,
  unlockItemWithPoints,
} from '../services/vnePointsService';
import {
  connectCardanoWallet,
  connectEvmTestnetWallet,
  detectCardanoWallets,
  getMintedNfts,
  mintTestnetNft,
  switchToBaseSepolia,
  type M2sUserNft,
} from '../services/web3Service';
import {
  TESTNET_SWAP_PACKAGES,
  VNE_CARDANO_TESTNET_TREASURY,
  VNE_EVM_TREASURY_ADDRESS,
} from '../services/web3Contracts';

interface PromptPack {
  key: string;
  title: string;
  cost: number;
  category: string;
  desc: string;
  content: string;
}

const MARKETING_PROMPT_PACKS: PromptPack[] = [
  {
    key: 'pack_insight_fb',
    title: 'Bộ 10 Prompt Nghiên cứu Customer Insight & Social Listening',
    cost: 10,
    category: 'Nghiên cứu & Insight',
    desc: 'Phân tích bình luận TikTok/Shopee, tìm Pain Point ẩn và xây dựng Persona chuẩn đồ án.',
    content: `# BỘ PROMPT NGHIÊN CỨU CUSTOMER INSIGHT (MARKETING2STUDENT)\n\n## 1. Khai thác Pain Point từ Review khách hàng\n"Hãy đóng vai Chuyên gia Nghiên cứu Thị trường. Dựa trên danh sách các bình luận/đánh giá sau của khách hàng về [Tên sản phẩm], hãy phân loại thành 3 nhóm: (1) Nỗi đau chưa được giải quyết, (2) Rào cản ra quyết định mua, (3) Ngôn từ tự nhiên khách hàng hay dùng để mô tả vấn đề."\n\n## 2. Chuyển hóa Fact thành Customer Insight\n"Từ dữ liệu quan sát: [Fact]. Hãy đề xuất 3 giả thuyết Customer Insight theo cấu trúc: Sự thật ngầm hiểu (Why) -> Mâu thuẫn tâm lý (Tension) -> Cơ hội truyền thông cho thương hiệu."\n`,
  },
  {
    key: 'pack_media_plan_utm',
    title: 'Template Media Plan Đa Kênh & Quy ước đặt tên UTM chuẩn GA4',
    cost: 10,
    category: 'Đo lường GA4 & Ads',
    desc: 'Công thức phân bổ ngân sách phễu TOFU/MOFU/BOFU và bộ quy tắc đặt utm_campaign không bị phân mảnh.',
    content: `# TEMPLATE MEDIA PLAN & QUY ƯỚC UTM CHUẨN GA4\n\n## Quy tắc đặt UTM (Bắt buộc viết thường, dùng dấu gạch dưới)\n- utm_source: facebook | tiktok | google | zalo | email\n- utm_medium: paid_social | cpc | kol_affiliate | crm\n- utm_campaign: [nam]_[thang]_[ten_chien_dich]_[muc_tieu] (vd: 2026_12_back_to_school_conv)\n\n## Tỷ trọng phân bổ ngân sách gợi ý (SME / Đồ án)\n- Awareness (TOFU): 30% (Paid Social + KOL)\n- Consideration (MOFU): 30% (SEO/Content + Retargeting)\n- Conversion (BOFU): 40% (Search SEM + Sàn TMĐT + CRM)\n`,
  },
  {
    key: 'pack_seo_geo_checklist',
    title: 'Checklist Audit SEO & GEO (AI Search) 25 Điểm cho Website Đồ án',
    cost: 10,
    category: 'SEO & Content',
    desc: 'Kiểm tra kỹ thuật On-page, Topic Cluster, Schema JSON-LD và tối ưu trích dẫn trên AI Overviews.',
    content: `# CHECKLIST AUDIT SEO & GEO 25 ĐIỂM\n1. Mỗi URL chỉ nhắm 1 Primary Search Intent duy nhất (tránh Cannibalization).\n2. Có hộp Answer-First 40–60 từ ngay đầu bài để AI Search dễ trích dẫn.\n3. Thẻ Title <= 60 ký tự, Meta Description <= 155 ký tự.\n4. Khai báo đầy đủ Schema Article + FAQPage + BreadcrumbList.\n5. Kiểm tra Internal Link 2 chiều giữa Pillar Page và các bài Cluster.\n`,
  },
];

export const Web3HubPage: React.FC = () => {
  const { isEn } = useTranslation();
  useSEO({
    title: isEn
      ? 'VNE Points Wallet, Prompt Packs & Testnet NFT Certificates | Marketing2Student'
      : 'Ví VNE Points, Học liệu & Chứng chỉ NFT Testnet | Marketing2Student',
    description: isEn
      ? 'Manage your Marketing2Student VNE Points, claim daily check-ins, unlock Prompt Packs, swap Testnet tokens, and mint NFT Certificates.'
      : 'Quản lý VNE Points riêng của Marketing2Student, điểm danh nhận thưởng, mở khóa Prompt Pack, đổi Token Testnet và đúc Chứng chỉ NFT.',
    canonicalUrl: 'https://marketing2student.com/web3',
  });

  const [pointsState, setPointsState] = useState(() => getPointsState());
  const [events, setEvents] = useState(() => getPointEvents());
  const [checkedIn, setCheckedIn] = useState(() => hasCheckedInToday());
  const [todaySwapped, setTodaySwapped] = useState(() => getTodaySwappedVne());
  const [swapHistory, setSwapHistory] = useState(() => getSwapHistory());
  const [nfts, setNfts] = useState<M2sUserNft[]>(() => getMintedNfts());

  const { evm, cardano, setEvm, setCardano } = useWalletSession();
  const [cardanoWallets] = useState<string[]>(() => detectCardanoWallets());
  const [selectedPkgId, setSelectedPkgId] = useState<string>('evm_starter');
  const [manualTxHash, setManualTxHash] = useState('');
  const [certTitle, setCertTitle] = useState('Chứng nhận Thực hành Digital Marketing & AI');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const [copiedAddr, setCopiedAddr] = useState(false);

  const refreshAll = () => {
    setPointsState(getPointsState());
    setEvents(getPointEvents());
    setCheckedIn(hasCheckedInToday());
    setTodaySwapped(getTodaySwappedVne());
    setSwapHistory(getSwapHistory());
    setNfts(getMintedNfts());
  };

  useEffect(() => {
    window.addEventListener(POINTS_UPDATED_EVENT, refreshAll);
    return () => window.removeEventListener(POINTS_UPDATED_EVENT, refreshAll);
  }, []);

  const selectedPkg =
    TESTNET_SWAP_PACKAGES.find((p) => p.id === selectedPkgId) || TESTNET_SWAP_PACKAGES[0];

  const handleCheckin = () => {
    const res = claimDailyCheckin();
    setNotice({ ok: res.ok, msg: res.message });
    refreshAll();
  };

  const handleUnlockPack = (pack: PromptPack) => {
    const res = unlockItemWithPoints(pack.key, pack.cost, pack.title);
    setNotice({ ok: res.ok, msg: res.message });
    refreshAll();
  };

  const downloadPack = (pack: PromptPack) => {
    const blob = new Blob([pack.content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pack.key}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleConnectEvm = async () => {
    try {
      const state = await connectEvmTestnetWallet();
      setEvm(state);
      setNotice({
        ok: !state.isMainnetDanger,
        msg: state.isMainnetDanger
          ? 'CẢNH BÁO MAINNET: Hãy chuyển ví sang Base Sepolia hoặc Ethereum Sepolia Testnet!'
          : `Đã kết nối ${state.walletName} (${state.networkName}).`,
      });
    } catch (err) {
      setNotice({ ok: false, msg: err instanceof Error ? err.message : 'Lỗi kết nối ví EVM.' });
    }
  };

  const handleConnectCardano = async (walletId: string) => {
    try {
      const state = await connectCardanoWallet(walletId);
      setCardano(state);
      setNotice({
        ok: state.isTestnet,
        msg: state.isMainnetDanger
          ? 'Ví Cardano đang ở Mainnet. Vui lòng chuyển sang Preprod Testnet.'
          : `Đã kết nối Cardano ${walletId.toUpperCase()} (Preprod Testnet).`,
      });
    } catch (err) {
      setNotice({ ok: false, msg: err instanceof Error ? err.message : 'Lỗi kết nối ví Cardano.' });
    }
  };

  const handleDirectEvmSwap = async () => {
    if (!evm || evm.isMainnetDanger || !evm.isTestnet || !window.ethereum) {
      setNotice({ ok: false, msg: 'Vui lòng kết nối ví EVM Testnet (Base/Ethereum Sepolia) trước.' });
      return;
    }
    setBusy(true);
    try {
      const txHash = (await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [
          {
            from: evm.address,
            to: VNE_EVM_TREASURY_ADDRESS,
            value: selectedPkg.amountWeiHex || '0x38d7ea4c68000',
          },
        ],
      })) as string;

      const res = recordTestnetSwapPoints({
        pkgId: selectedPkg.id,
        network: evm.networkName,
        txHash,
        points: selectedPkg.vnePoints,
        amountLabel: selectedPkg.amountLabel,
      });
      setNotice({ ok: res.ok, msg: res.message });
      refreshAll();
    } catch (err) {
      setNotice({ ok: false, msg: err instanceof Error ? err.message : 'Giao dịch đã bị hủy.' });
    } finally {
      setBusy(false);
    }
  };

  const handleManualSwap = (e: React.FormEvent) => {
    e.preventDefault();
    const res = recordTestnetSwapPoints({
      pkgId: selectedPkg.id,
      network: selectedPkg.chainFamily === 'evm' ? 'EVM Testnet' : 'Cardano Preprod',
      txHash: manualTxHash,
      points: selectedPkg.vnePoints,
      amountLabel: selectedPkg.amountLabel,
    });
    setNotice({ ok: res.ok, msg: res.message });
    if (res.ok) setManualTxHash('');
    refreshAll();
  };

  const handleMintCertificate = async (chainFamily: 'evm' | 'cardano') => {
    if (pointsState.totalPoints < 50) {
      setNotice({ ok: false, msg: 'Cần tối thiểu 50 VNE Points để đúc Chứng chỉ NFT Testnet.' });
      return;
    }
    setBusy(true);
    try {
      const nft = await mintTestnetNft({
        nftType: 'certificate',
        title: certTitle.trim() || 'Chứng nhận Thực hành Digital Marketing & AI',
        milestoneStage: pointsState.tierLevel,
        chainFamily,
        evmState: evm,
        cardanoState: cardano,
      });
      setNotice({
        ok: true,
        msg: `Đúc Chứng chỉ NFT thành công! Mã kiểm chứng: ${nft.verifyCode}`,
      });
      refreshAll();
    } catch (err) {
      setNotice({ ok: false, msg: err instanceof Error ? err.message : 'Không thể đúc NFT.' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-surface-100 min-h-screen py-8 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10 space-y-6">
        {/* Top Wallet & Check-in Banner */}
        <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold">
              <Coins className="w-3.5 h-3.5 text-amber-500" />
              <span>
                {isEn
                  ? 'Marketing2Student VNE Points Wallet • Zero Real Money'
                  : 'Ví VNE Points riêng của Marketing2Student • 0đ Tiền thật'}
              </span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">
              {pointsState.totalPoints} VNE Points — {pointsState.tierTitle}
            </h1>
            <p className="text-xs sm:text-sm text-ink-600">
              {isEn ? (
                <>
                  Tier Lv.{pointsState.tierLevel}/4 • Daily Streak: <strong>{pointsState.dailyStreak} days</strong> • Auto-replenishes up to 100 VNE daily.
                </>
              ) : (
                <>
                  Cấp bậc Lv.{pointsState.tierLevel}/4 • Chuỗi điểm danh: <strong>{pointsState.dailyStreak} ngày</strong> • Tự động nạp tối thiểu 100 VNE mỗi ngày.
                </>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={checkedIn}
              onClick={handleCheckin}
              className={`px-5 py-3 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors ${
                checkedIn
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-brand-600 hover:bg-brand-700 text-white shadow-xs'
              }`}
            >
              <Gift className="w-4 h-4" />
              <span>
                {checkedIn
                  ? isEn
                    ? 'Checked in today'
                    : 'Đã điểm danh hôm nay'
                  : isEn
                    ? 'Daily Check-in (+20 VNE)'
                    : 'Điểm danh nhận +20 VNE'}
              </span>
            </button>
            <Link
              to="/luyen-tap"
              className="px-4 py-3 rounded-xl border border-slate-300 bg-white hover:border-brand-600 text-xs font-bold"
            >
              {isEn ? 'Earn more in Practice Arena →' : 'Kiếm thêm tại Đấu trường →'}
            </Link>
          </div>
        </div>

        {notice && (
          <div
            className={`p-4 rounded-xl border text-xs font-bold flex items-center justify-between ${
              notice.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            <span>{notice.msg}</span>
            <button type="button" onClick={() => setNotice(null)} className="underline">
              Đóng
            </button>
          </div>
        )}

        {/* Section 1: Unlockable Marketing Prompt Packs */}
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-ink-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-600" />
              <span>
                {isEn
                  ? 'Redeem VNE Points for Applied Prompt Packs & Templates (10 VNE/pack)'
                  : 'Đổi VNE Points lấy Kho Prompt & Template Thực chiến (10 VNE/bộ)'}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MARKETING_PROMPT_PACKS.map((pack) => {
              const unlocked = isItemUnlocked(pack.key);
              return (
                <div
                  key={pack.key}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full border border-brand-200">
                        {pack.category}
                      </span>
                      <span className="font-black text-amber-600">{pack.cost} VNE</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-ink-900">{pack.title}</h3>
                    <p className="text-xs text-ink-600 leading-relaxed">{pack.desc}</p>
                  </div>

                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => downloadPack(pack)}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Tải xuống (.MD)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleUnlockPack(pack)}
                      className="w-full py-2.5 px-4 rounded-xl bg-ink-900 hover:bg-ink-800 text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                    >
                      <Lock className="w-4 h-4 text-amber-300" />
                      <span>Mở khóa bằng {pack.cost} VNE</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: Web3 Testnet Wallet, Swap & Certificate NFT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Connect Wallet + Testnet Swap */}
          <section className="lg:col-span-6 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-ink-900 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-brand-600" />
                <span>Kết nối Ví Web3 (100% Testnet)</span>
              </h2>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Chặn Mainnet
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <div className="text-xs font-bold text-ink-900">Ví EVM (MetaMask / Rabby)</div>
                {evm?.connected ? (
                  <div className="space-y-1.5 text-xs">
                    <div className="font-mono text-ink-700 truncate">{evm.address}</div>
                    <div className={evm.isMainnetDanger ? 'text-rose-600 font-bold' : 'text-emerald-600 font-bold'}>
                      {evm.networkName}
                    </div>
                    {evm.isMainnetDanger && (
                      <button
                        type="button"
                        onClick={() => void switchToBaseSepolia()}
                        className="px-3 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold"
                      >
                        Chuyển sang Base Sepolia
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleConnectEvm()}
                    className="w-full py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
                  >
                    Kết nối ví EVM
                  </button>
                )}
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <div className="text-xs font-bold text-ink-900">Ví Cardano (Preprod CIP-30)</div>
                {cardano?.connected ? (
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-emerald-600">Đã kết nối {cardano.walletId.toUpperCase()}</div>
                    <div className="font-mono text-ink-600 truncate">{cardano.addressHex}</div>
                  </div>
                ) : cardanoWallets.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {cardanoWallets.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => void handleConnectCardano(w)}
                        className="px-3 py-1.5 rounded-lg bg-ink-900 text-white text-xs font-bold uppercase"
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-ink-500">Chưa phát hiện ví Lace / Eternl / Vespr.</p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-1.5">
                  <ArrowLeftRight className="w-4 h-4 text-brand-600" />
                  <span>Đổi Token Testnet → VNE Points</span>
                </h3>
                <span className="text-[11px] font-bold text-ink-500">
                  Hôm nay: {todaySwapped}/{DAILY_SWAP_CAP_VNE} VNE
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {TESTNET_SWAP_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkgId(pkg.id)}
                    className={`p-3 rounded-xl border text-left transition-colors ${
                      selectedPkgId === pkg.id
                        ? 'border-brand-600 bg-brand-50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="text-xs font-extrabold text-ink-900">+{pkg.vnePoints} VNE</div>
                    <div className="text-[11px] text-brand-700 font-semibold">{pkg.amountLabel}</div>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-1">
                <div className="font-bold text-ink-700">Địa chỉ Treasury Testnet:</div>
                <div className="flex items-center justify-between gap-2 font-mono text-ink-600">
                  <span className="truncate">
                    {selectedPkg.chainFamily === 'evm' ? VNE_EVM_TREASURY_ADDRESS : VNE_CARDANO_TESTNET_TREASURY}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        selectedPkg.chainFamily === 'evm' ? VNE_EVM_TREASURY_ADDRESS : VNE_CARDANO_TESTNET_TREASURY,
                      );
                      setCopiedAddr(true);
                      setTimeout(() => setCopiedAddr(false), 1500);
                    }}
                    className="p-1 rounded border border-slate-300 bg-white shrink-0"
                  >
                    {copiedAddr ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {selectedPkg.chainFamily === 'evm' && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleDirectEvmSwap()}
                  className="w-full py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold disabled:opacity-50"
                >
                  {busy ? 'Đang gửi giao dịch...' : `Gửi ${selectedPkg.amountLabel} & Nhận +${selectedPkg.vnePoints} VNE`}
                </button>
              )}

              <form onSubmit={handleManualSwap} className="flex gap-2">
                <input
                  type="text"
                  value={manualTxHash}
                  onChange={(e) => setManualTxHash(e.target.value)}
                  placeholder="Hoặc dán mã txHash Testnet (tETH / tADA) để xác nhận..."
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold shrink-0"
                >
                  Xác nhận
                </button>
              </form>
            </div>
          </section>

          {/* Right: Mint NFT Certificate + History */}
          <section className="lg:col-span-6 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-extrabold text-ink-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>Đúc Chứng chỉ Thực hành NFT (ERC-721 / CIP-8 Testnet)</span>
              </h2>
              <p className="text-xs text-ink-600">
                Yêu cầu tối thiểu <strong>50 VNE Points</strong>. Chứng chỉ lưu kèm mã SHA-256 và đường dẫn xác minh công khai để sinh viên đính kèm vào CV.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-ink-600">Tên chứng chỉ hiển thị trên On-chain</label>
              <input
                type="text"
                value={certTitle}
                onChange={(e) => setCertTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleMintCertificate('evm')}
                className="py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold disabled:opacity-50"
              >
                Đúc NFT trên EVM Testnet
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleMintCertificate('cardano')}
                className="py-2.5 px-4 rounded-xl bg-ink-900 hover:bg-ink-800 text-white text-xs font-bold disabled:opacity-50"
              >
                Ký Chứng chỉ Cardano Preprod
              </button>
            </div>

            {nfts.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-500">
                  Chứng chỉ đã đúc ({nfts.length})
                </h3>
                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {nfts.map((n) => (
                    <div
                      key={n.verifyCode}
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-ink-900 truncate">{n.title}</div>
                        <div className="text-[11px] text-ink-500 font-mono">
                          {n.verifyCode} • {n.network}
                        </div>
                      </div>
                      <Link
                        to={`/verify/${n.verifyCode}`}
                        className="px-3 py-1.5 rounded-lg bg-white border border-brand-200 text-brand-700 font-bold text-[11px] shrink-0 inline-flex items-center gap-1"
                      >
                        <span>Xác minh</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {events.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-500">
                  Nhật ký VNE Points gần nhất
                </h3>
                <div className="space-y-1.5 max-h-44 overflow-y-auto text-xs">
                  {events.slice(0, 10).map((ev) => (
                    <div key={ev.id} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                      <span className="text-ink-700 truncate pr-3">{ev.reason}</span>
                      <span className={`font-black shrink-0 ${ev.delta >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {ev.delta >= 0 ? `+${ev.delta}` : ev.delta} VNE
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>

        {swapHistory.length > 0 && (
          <div className="bg-white rounded-2xl shadow-soft border border-slate-200 p-5 text-xs">
            <h3 className="font-extrabold text-ink-900 mb-2">Lịch sử Quy đổi Testnet</h3>
            <div className="space-y-1.5">
              {swapHistory.slice(0, 5).map((s) => (
                <div key={s.id} className="flex items-center justify-between text-ink-600 font-mono text-[11px]">
                  <span className="truncate max-w-md">{s.network} • {s.txHash}</span>
                  <span className="font-bold text-emerald-600">+{s.pointsAdded} VNE</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
