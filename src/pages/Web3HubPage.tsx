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
  title: { vi: string; en: string; zh: string };
  cost: number;
  category: { vi: string; en: string; zh: string };
  desc: { vi: string; en: string; zh: string };
  content: string;
}

const MARKETING_PROMPT_PACKS: PromptPack[] = [
  {
    key: 'pack_insight_fb',
    title: {
      vi: 'Bộ 10 Prompt Nghiên cứu Customer Insight & Social Listening',
      en: '10 Prompts for Customer Insight & Social Listening',
      zh: '10 个用户洞察与社交聆听提示词模板',
    },
    cost: 10,
    category: { vi: 'Nghiên cứu & Insight', en: 'Research & Insight', zh: '市场调研与洞察' },
    desc: {
      vi: 'Phân tích bình luận TikTok/Shopee, tìm Pain Point ẩn và xây dựng Persona chuẩn đồ án.',
      en: 'Analyze TikTok/Shopee reviews, uncover hidden pain points, and build thesis-ready personas.',
      zh: '分析 TikTok/Shopee 评论，挖掘隐性痛点并构建符合学术标准的消费者画像。',
    },
    content: `# BỘ PROMPT NGHIÊN CỨU CUSTOMER INSIGHT (MARKETING2STUDENT)\n\n## 1. Khai thác Pain Point từ Review khách hàng\n"Hãy đóng vai Chuyên gia Nghiên cứu Thị trường. Dựa trên danh sách các bình luận/đánh giá sau của khách hàng về [Tên sản phẩm], hãy phân loại thành 3 nhóm: (1) Nỗi đau chưa được giải quyết, (2) Rào cản ra quyết định mua, (3) Ngôn từ tự nhiên khách hàng hay dùng để mô tả vấn đề."\n\n## 2. Chuyển hóa Fact thành Customer Insight\n"Từ dữ liệu quan sát: [Fact]. Hãy đề xuất 3 giả thuyết Customer Insight theo cấu trúc: Sự thật ngầm hiểu (Why) -> Mâu thuẫn tâm lý (Tension) -> Cơ hội truyền thông cho thương hiệu."\n`,
  },
  {
    key: 'pack_media_plan_utm',
    title: {
      vi: 'Template Media Plan Đa Kênh & Quy ước đặt tên UTM chuẩn GA4',
      en: 'Omnichannel Media Plan Template & GA4 UTM Naming Convention',
      zh: '全渠道媒介计划模板与 GA4 UTM 命名规范',
    },
    cost: 10,
    category: { vi: 'Đo lường GA4 & Ads', en: 'GA4 Analytics & Ads', zh: 'GA4 数据与广告' },
    desc: {
      vi: 'Công thức phân bổ ngân sách phễu TOFU/MOFU/BOFU và bộ quy tắc đặt utm_campaign không bị phân mảnh.',
      en: 'TOFU/MOFU/BOFU funnel budget allocation formula and clean utm_campaign taxonomy.',
      zh: 'TOFU/MOFU/BOFU 漏斗预算分配公式与统一的 utm_campaign 命名规范。',
    },
    content: `# TEMPLATE MEDIA PLAN & QUY ƯỚC UTM CHUẨN GA4\n\n## Quy tắc đặt UTM (Bắt buộc viết thường, dùng dấu gạch dưới)\n- utm_source: facebook | tiktok | google | zalo | email\n- utm_medium: paid_social | cpc | kol_affiliate | crm\n- utm_campaign: [nam]_[thang]_[ten_chien_dich]_[muc_tieu] (vd: 2026_12_back_to_school_conv)\n\n## Tỷ trọng phân bổ ngân sách gợi ý (SME / Đồ án)\n- Awareness (TOFU): 30% (Paid Social + KOL)\n- Consideration (MOFU): 30% (SEO/Content + Retargeting)\n- Conversion (BOFU): 40% (Search SEM + Sàn TMĐT + CRM)\n`,
  },
  {
    key: 'pack_seo_geo_checklist',
    title: {
      vi: 'Checklist Audit SEO & GEO (AI Search) 25 Điểm cho Website Đồ án',
      en: '25-Point SEO & GEO (AI Search) Audit Checklist',
      zh: '25 项 SEO 与 GEO（AI 搜索）网站审计清单',
    },
    cost: 10,
    category: { vi: 'SEO & Content', en: 'SEO & Content', zh: 'SEO 与内容' },
    desc: {
      vi: 'Kiểm tra kỹ thuật On-page, Topic Cluster, Schema JSON-LD và tối ưu trích dẫn trên AI Overviews.',
      en: 'Audit on-page tech, topic clusters, JSON-LD schema, and AI Overviews citation readiness.',
      zh: '检查站内技术优化、主题集群、JSON-LD 结构化数据与 AI 搜索引用适配。',
    },
    content: `# CHECKLIST AUDIT SEO & GEO 25 ĐIỂM\n1. Mỗi URL chỉ nhắm 1 Primary Search Intent duy nhất (tránh Cannibalization).\n2. Có hộp Answer-First 40–60 từ ngay đầu bài để AI Search dễ trích dẫn.\n3. Thẻ Title <= 60 ký tự, Meta Description <= 155 ký tự.\n4. Khai báo đầy đủ Schema Article + FAQPage + BreadcrumbList.\n5. Kiểm tra Internal Link 2 chiều giữa Pillar Page và các bài Cluster.\n`,
  },
];

export const Web3HubPage: React.FC = () => {
  const { tx } = useTranslation();
  useSEO({
    title: tx({
      vi: 'Ví VNE Points, Học liệu & Chứng chỉ NFT Testnet | Marketing2Student',
      en: 'VNE Points Wallet, Prompt Packs & Testnet NFT Certificates | Marketing2Student',
      zh: 'VNE Points 钱包、提示词包与测试网 NFT 证书 | Marketing2Student',
    }),
    description: tx({
      vi: 'Quản lý VNE Points riêng của Marketing2Student, điểm danh nhận thưởng, mở khóa Prompt Pack, đổi Token Testnet và đúc Chứng chỉ NFT.',
      en: 'Manage your Marketing2Student VNE Points, claim daily check-ins, unlock Prompt Packs, swap Testnet tokens, and mint NFT Certificates.',
      zh: '管理您的 Marketing2Student VNE Points、每日签到领奖、解锁提示词包、兑换测试网代币并铸造 NFT 证书。',
    }),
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
  const [certTitle, setCertTitle] = useState(() =>
    tx({
      vi: 'Chứng nhận Thực hành Digital Marketing & AI',
      en: 'Digital Marketing & AI Practice Certificate',
      zh: '数字营销与 AI 实践证书',
    }),
  );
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
    const res = unlockItemWithPoints(pack.key, pack.cost, tx(pack.title));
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
          ? tx({
              vi: 'CẢNH BÁO MAINNET: Hãy chuyển ví sang Base Sepolia hoặc Ethereum Sepolia Testnet!',
              en: 'MAINNET WARNING: Please switch your wallet to Base Sepolia or Ethereum Sepolia Testnet!',
              zh: '主网风险警告：请将钱包切换至 Base Sepolia 或 Ethereum Sepolia 测试网！',
            })
          : tx({
              vi: `Đã kết nối ${state.walletName} (${state.networkName}).`,
              en: `Connected ${state.walletName} (${state.networkName}).`,
              zh: `已连接 ${state.walletName}（${state.networkName}）。`,
            }),
      });
    } catch (err) {
      setNotice({
        ok: false,
        msg:
          err instanceof Error
            ? err.message
            : tx({ vi: 'Lỗi kết nối ví EVM.', en: 'Failed to connect EVM wallet.', zh: '连接 EVM 钱包失败。' }),
      });
    }
  };

  const handleConnectCardano = async (walletId: string) => {
    try {
      const state = await connectCardanoWallet(walletId);
      setCardano(state);
      setNotice({
        ok: state.isTestnet,
        msg: state.isMainnetDanger
          ? tx({
              vi: 'Ví Cardano đang ở Mainnet. Vui lòng chuyển sang Preprod Testnet.',
              en: 'Cardano wallet is on Mainnet. Please switch to Preprod Testnet.',
              zh: 'Cardano 钱包当前位于主网，请切换至 Preprod 测试网。',
            })
          : tx({
              vi: `Đã kết nối Cardano ${walletId.toUpperCase()} (Preprod Testnet).`,
              en: `Connected Cardano ${walletId.toUpperCase()} (Preprod Testnet).`,
              zh: `已连接 Cardano ${walletId.toUpperCase()}（Preprod 测试网）。`,
            }),
      });
    } catch (err) {
      setNotice({
        ok: false,
        msg:
          err instanceof Error
            ? err.message
            : tx({ vi: 'Lỗi kết nối ví Cardano.', en: 'Failed to connect Cardano wallet.', zh: '连接 Cardano 钱包失败。' }),
      });
    }
  };

  const handleDirectEvmSwap = async () => {
    if (!evm || evm.isMainnetDanger || !evm.isTestnet || !window.ethereum) {
      setNotice({
        ok: false,
        msg: tx({
          vi: 'Vui lòng kết nối ví EVM Testnet (Base/Ethereum Sepolia) trước.',
          en: 'Please connect an EVM Testnet wallet (Base/Ethereum Sepolia) first.',
          zh: '请先连接 EVM 测试网钱包（Base/Ethereum Sepolia）。',
        }),
      });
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
      setNotice({
        ok: false,
        msg:
          err instanceof Error
            ? err.message
            : tx({ vi: 'Giao dịch đã bị hủy.', en: 'Transaction was cancelled.', zh: '交易已取消。' }),
      });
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
      setNotice({
        ok: false,
        msg: tx({
          vi: 'Cần tối thiểu 50 VNE Points để đúc Chứng chỉ NFT Testnet.',
          en: 'At least 50 VNE Points are required to mint a Testnet NFT Certificate.',
          zh: '铸造测试网 NFT 证书至少需要 50 VNE Points。',
        }),
      });
      return;
    }
    setBusy(true);
    try {
      const nft = await mintTestnetNft({
        nftType: 'certificate',
        title:
          certTitle.trim() ||
          tx({
            vi: 'Chứng nhận Thực hành Digital Marketing & AI',
            en: 'Digital Marketing & AI Practice Certificate',
            zh: '数字营销与 AI 实践证书',
          }),
        milestoneStage: pointsState.tierLevel,
        chainFamily,
        evmState: evm,
        cardanoState: cardano,
      });
      setNotice({
        ok: true,
        msg: tx({
          vi: `Đúc Chứng chỉ NFT thành công! Mã kiểm chứng: ${nft.verifyCode}`,
          en: `NFT Certificate minted successfully! Verify code: ${nft.verifyCode}`,
          zh: `NFT 证书铸造成功！验证码：${nft.verifyCode}`,
        }),
      });
      refreshAll();
    } catch (err) {
      setNotice({
        ok: false,
        msg:
          err instanceof Error
            ? err.message
            : tx({ vi: 'Không thể đúc NFT.', en: 'Could not mint NFT.', zh: '无法铸造 NFT。' }),
      });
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
                {tx({
                  vi: 'Ví VNE Points riêng của Marketing2Student • 0đ Tiền thật',
                  en: 'Marketing2Student VNE Points Wallet • Zero Real Money',
                  zh: 'Marketing2Student 专属 VNE Points 钱包 • 零真实货币消耗',
                })}
              </span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">
              {pointsState.totalPoints} VNE Points — {pointsState.tierTitle}
            </h1>
            <p className="text-xs sm:text-sm text-ink-600">
              {tx({
                vi: <>Cấp bậc Lv.{pointsState.tierLevel}/4 • Chuỗi điểm danh: <strong>{pointsState.dailyStreak} ngày</strong> • Tự động nạp tối thiểu 100 VNE mỗi ngày.</>,
                en: <>Tier Lv.{pointsState.tierLevel}/4 • Daily Streak: <strong>{pointsState.dailyStreak} days</strong> • Auto-replenishes up to 100 VNE daily.</>,
                zh: <>等级 Lv.{pointsState.tierLevel}/4 • 连续签到：<strong>{pointsState.dailyStreak} 天</strong> • 每日自动补足至 100 VNE。</>,
              })}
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
                  ? tx({ vi: 'Đã điểm danh hôm nay', en: 'Checked in today', zh: '今日已签到' })
                  : tx({ vi: 'Điểm danh nhận +20 VNE', en: 'Daily Check-in (+20 VNE)', zh: '每日签到领 +20 VNE' })}
              </span>
            </button>
            <Link
              to="/luyen-tap"
              className="px-4 py-3 rounded-xl border border-slate-300 bg-white hover:border-brand-600 text-xs font-bold"
            >
              {tx({ vi: 'Kiếm thêm tại Đấu trường →', en: 'Earn more in Practice Arena →', zh: '前往练习竞技场赚取积分 →' })}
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
              {tx({ vi: 'Đóng', en: 'Close', zh: '关闭' })}
            </button>
          </div>
        )}

        {/* Section 1: Unlockable Marketing Prompt Packs */}
        <section className="bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-ink-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-600" />
              <span>
                {tx({
                  vi: 'Đổi VNE Points lấy Kho Prompt & Template Thực chiến (10 VNE/bộ)',
                  en: 'Redeem VNE Points for Applied Prompt Packs & Templates (10 VNE/pack)',
                  zh: '使用 VNE Points 兑换实战提示词包与模板（10 VNE/套）',
                })}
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
                        {tx(pack.category)}
                      </span>
                      <span className="font-black text-amber-600">{pack.cost} VNE</span>
                    </div>
                    <h3 className="text-sm font-extrabold text-ink-900">{tx(pack.title)}</h3>
                    <p className="text-xs text-ink-600 leading-relaxed">{tx(pack.desc)}</p>
                  </div>

                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => downloadPack(pack)}
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>{tx({ vi: 'Tải xuống (.MD)', en: 'Download (.MD)', zh: '下载 (.MD)' })}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleUnlockPack(pack)}
                      className="w-full py-2.5 px-4 rounded-xl bg-ink-900 hover:bg-ink-800 text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                    >
                      <Lock className="w-4 h-4 text-amber-300" />
                      <span>
                        {tx({
                          vi: `Mở khóa bằng ${pack.cost} VNE`,
                          en: `Unlock for ${pack.cost} VNE`,
                          zh: `使用 ${pack.cost} VNE 解锁`,
                        })}
                      </span>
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
                <span>{tx({ vi: 'Kết nối Ví Web3 (100% Testnet)', en: 'Connect Web3 Wallet (100% Testnet)', zh: '连接 Web3 钱包（100% 测试网）' })}</span>
              </h2>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {tx({ vi: 'Chặn Mainnet', en: 'Mainnet Blocked', zh: '已拦截主网' })}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <div className="text-xs font-bold text-ink-900">{tx({ vi: 'Ví EVM (MetaMask / Rabby)', en: 'EVM Wallet (MetaMask / Rabby)', zh: 'EVM 钱包（MetaMask / Rabby）' })}</div>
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
                        {tx({ vi: 'Chuyển sang Base Sepolia', en: 'Switch to Base Sepolia', zh: '切换至 Base Sepolia' })}
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleConnectEvm()}
                    className="w-full py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold"
                  >
                    {tx({ vi: 'Kết nối ví EVM', en: 'Connect EVM Wallet', zh: '连接 EVM 钱包' })}
                  </button>
                )}
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5">
                <div className="text-xs font-bold text-ink-900">{tx({ vi: 'Ví Cardano (Preprod CIP-30)', en: 'Cardano Wallet (Preprod CIP-30)', zh: 'Cardano 钱包（Preprod CIP-30）' })}</div>
                {cardano?.connected ? (
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-emerald-600">
                      {tx({
                        vi: `Đã kết nối ${cardano.walletId.toUpperCase()}`,
                        en: `Connected ${cardano.walletId.toUpperCase()}`,
                        zh: `已连接 ${cardano.walletId.toUpperCase()}`,
                      })}
                    </div>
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
                  <p className="text-[11px] text-ink-500">
                    {tx({
                      vi: 'Chưa phát hiện ví Lace / Eternl / Vespr.',
                      en: 'No Lace / Eternl / Vespr wallet detected.',
                      zh: '未检测到 Lace / Eternl / Vespr 钱包。',
                    })}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-ink-900 flex items-center gap-1.5">
                  <ArrowLeftRight className="w-4 h-4 text-brand-600" />
                  <span>{tx({ vi: 'Đổi Token Testnet → VNE Points', en: 'Swap Testnet Token → VNE Points', zh: '测试网代币兑换 → VNE Points' })}</span>
                </h3>
                <span className="text-[11px] font-bold text-ink-500">
                  {tx({ vi: 'Hôm nay:', en: 'Today:', zh: '今日：' })} {todaySwapped}/{DAILY_SWAP_CAP_VNE} VNE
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
                <div className="font-bold text-ink-700">{tx({ vi: 'Địa chỉ Treasury Testnet:', en: 'Testnet Treasury Address:', zh: '测试网国库地址：' })}</div>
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
                  {busy
                    ? tx({ vi: 'Đang gửi giao dịch...', en: 'Sending transaction...', zh: '正在发送交易...' })
                    : tx({
                        vi: `Gửi ${selectedPkg.amountLabel} & Nhận +${selectedPkg.vnePoints} VNE`,
                        en: `Send ${selectedPkg.amountLabel} & Get +${selectedPkg.vnePoints} VNE`,
                        zh: `发送 ${selectedPkg.amountLabel} 并领取 +${selectedPkg.vnePoints} VNE`,
                      })}
                </button>
              )}

              <form onSubmit={handleManualSwap} className="flex gap-2">
                <input
                  type="text"
                  value={manualTxHash}
                  onChange={(e) => setManualTxHash(e.target.value)}
                  placeholder={tx({
                    vi: 'Hoặc dán mã txHash Testnet (tETH / tADA) để xác nhận...',
                    en: 'Or paste a Testnet txHash (tETH / tADA) to verify...',
                    zh: '或粘贴测试网 txHash（tETH / tADA）进行确认...',
                  })}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-ink-900 text-white text-xs font-bold shrink-0"
                >
                  {tx({ vi: 'Xác nhận', en: 'Verify', zh: '确认' })}
                </button>
              </form>
            </div>
          </section>

          {/* Right: Mint NFT Certificate + History */}
          <section className="lg:col-span-6 bg-white rounded-2xl shadow-soft border border-slate-200 p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-extrabold text-ink-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>{tx({ vi: 'Đúc Chứng chỉ Thực hành NFT (ERC-721 / CIP-8 Testnet)', en: 'Mint Practice Certificate NFT (ERC-721 / CIP-8 Testnet)', zh: '铸造实践证书 NFT（ERC-721 / CIP-8 测试网）' })}</span>
              </h2>
              <p className="text-xs text-ink-600">
                {tx({
                  vi: <>Yêu cầu tối thiểu <strong>50 VNE Points</strong>. Chứng chỉ lưu kèm mã SHA-256 và đường dẫn xác minh công khai để sinh viên đính kèm vào CV.</>,
                  en: <>Requires at least <strong>50 VNE Points</strong>. Includes SHA-256 proof and a public verification link for your CV or LinkedIn.</>,
                  zh: <>至少需要 <strong>50 VNE Points</strong>。证书附带 SHA-256 校验码和公开验证链接，方便添加到简历或 LinkedIn。</>,
                })}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-ink-600">
                {tx({ vi: 'Tên chứng chỉ hiển thị trên On-chain', en: 'Certificate title displayed on-chain', zh: '链上显示的证书名称' })}
              </label>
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
                {tx({ vi: 'Đúc NFT trên EVM Testnet', en: 'Mint NFT on EVM Testnet', zh: '在 EVM 测试网铸造 NFT' })}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleMintCertificate('cardano')}
                className="py-2.5 px-4 rounded-xl bg-ink-900 hover:bg-ink-800 text-white text-xs font-bold disabled:opacity-50"
              >
                {tx({ vi: 'Ký Chứng chỉ Cardano Preprod', en: 'Sign Cardano Preprod Cert', zh: '签发 Cardano Preprod 证书' })}
              </button>
            </div>

            {nfts.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-ink-500">
                  {tx({ vi: `Chứng chỉ đã đúc (${nfts.length})`, en: `Minted Certificates (${nfts.length})`, zh: `已铸造证书（${nfts.length}）` })}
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
                        <span>{tx({ vi: 'Xác minh', en: 'Verify', zh: '验证' })}</span>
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
                  {tx({ vi: 'Nhật ký VNE Points gần nhất', en: 'Recent VNE Points Activity', zh: '最近 VNE Points 记录' })}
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
            <h3 className="font-extrabold text-ink-900 mb-2">
              {tx({ vi: 'Lịch sử Quy đổi Testnet', en: 'Testnet Swap History', zh: '测试网兑换记录' })}
            </h3>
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
