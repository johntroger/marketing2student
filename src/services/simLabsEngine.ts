import {
  MARKETING_CHANNELS,
  MARKETING_CRISIS_SCENARIOS,
  computeHillResponse,
  computeMarginalRoas,
  type IndustryPreset,
  type MarketingChannelId,
  type MarketingCrisisId,
} from './marketingModelsService';
import type { SimGrade } from './simEconomyService';

// ============================================================================
// LAB #1 HELPER: 6-Month Multi-Round MMM Campaign with Adstock Carryover
// ============================================================================
export interface MultiRoundMmmMonth {
  month: number;
  crisisId: MarketingCrisisId;
  crisisTitleVi: string;
  budgetM: number;
  revenueM: number;
  grossProfitM: number;
  blendedRoas: number;
  blendedPoas: number;
  seoCarryoverM: number;
  crmCarryoverM: number;
}

export function simulateMmmMonthStep(params: {
  month: number;
  totalBudgetM: number;
  weights: Record<MarketingChannelId, number>;
  industry: IndustryPreset;
  crisisId: MarketingCrisisId;
  voucherPct: number;
  prevCarryover: Record<MarketingChannelId, number>;
}): {
  result: MultiRoundMmmMonth;
  nextCarryover: Record<MarketingChannelId, number>;
} {
  const crisis =
    MARKETING_CRISIS_SCENARIOS.find((c) => c.id === params.crisisId) ||
    MARKETING_CRISIS_SCENARIOS[0];
  const rawSum = MARKETING_CHANNELS.reduce(
    (acc, ch) => acc + Math.max(0, params.weights[ch.id] || 0),
    0,
  );
  const safeSum = rawSum > 0 ? rawSum : 100;

  const netPriceFactor = Math.max(0.25, 1 - params.voucherPct / 100);
  const elasticityLift = Math.pow(
    1 / netPriceFactor,
    Math.min(1.8, params.industry.priceElasticity * 0.45),
  );
  const grossMarginRate = Math.max(0.02, 1 - params.industry.cogsPct / 100 / netPriceFactor);

  let totalRevenueM = 0;
  let totalPlatformFeeM = 0;
  let totalGrossProfitM = 0;
  const nextCarryover = {} as Record<MarketingChannelId, number>;

  for (const ch of MARKETING_CHANNELS) {
    const normW = (Math.max(0, params.weights[ch.id] || 0) / safeSum) * 100;
    const spendM = (params.totalBudgetM * normW) / 100;
    const carryoverIn = params.prevCarryover[ch.id] || 0;
    const effectiveSpendM = spendM + carryoverIn;
    nextCarryover[ch.id] = Number((effectiveSpendM * ch.adstockDecay * 0.45).toFixed(2));

    const shockAlpha = crisis.channelAlphaShock[ch.id] ?? 1.0;
    const effectiveAlpha =
      ch.alphaMultiplier *
      shockAlpha *
      (crisis.cvrMultiplier / Math.pow(crisis.cpmMultiplier, 0.35)) *
      crisis.aovMultiplier *
      elasticityLift;

    const revM = computeHillResponse(effectiveSpendM, effectiveAlpha, ch.halfSaturationM, ch.hillSlope);
    const feePct = ch.platformFeePct + (ch.id === 'marketplace' ? crisis.extraMarketplaceFeePct : 0);
    const feeM = revM * (feePct / 100);
    const gpM = revM * grossMarginRate - feeM - spendM;

    totalRevenueM += revM;
    totalPlatformFeeM += feeM;
    totalGrossProfitM += gpM;
  }

  const blendedRoas = params.totalBudgetM > 0 ? totalRevenueM / params.totalBudgetM : 0;
  const blendedPoas =
    params.totalBudgetM > 0
      ? (totalRevenueM * grossMarginRate - totalPlatformFeeM) / params.totalBudgetM
      : 0;

  return {
    result: {
      month: params.month,
      crisisId: crisis.id,
      crisisTitleVi: crisis.titleVi,
      budgetM: params.totalBudgetM,
      revenueM: Number(totalRevenueM.toFixed(2)),
      grossProfitM: Number(totalGrossProfitM.toFixed(2)),
      blendedRoas: Number(blendedRoas.toFixed(2)),
      blendedPoas: Number(blendedPoas.toFixed(2)),
      seoCarryoverM: nextCarryover.seo || 0,
      crmCarryoverM: nextCarryover.crm || 0,
    },
    nextCarryover,
  };
}

export function gradeMmmCampaign(totalProfitM: number, totalBudgetM: number): {
  grade: SimGrade;
  score: number;
} {
  const roiPct = totalBudgetM > 0 ? (totalProfitM / totalBudgetM) * 100 : 0;
  const score = Math.min(100, Math.max(0, Math.round(50 + roiPct * 0.45)));
  const grade: SimGrade = score >= 85 ? 'S' : score >= 70 ? 'A' : score >= 55 ? 'B' : 'C';
  return { grade, score };
}

// ============================================================================
// LAB #2: SEM Keyword Auction (Ad Rank = Max CPC * Quality Score) & SEO/GEO
// ============================================================================
export interface SemKeywordSpec {
  id: string;
  keyword: string;
  intent: 'Transactional' | 'Commercial' | 'Informational' | 'Brand';
  monthlyVolume: number;
  baseCpcVnd: number;
  rivalTopBidVnd: number;
  rivalAvgQs: number;
  baseCvrPct: number;
  aovVnd: number;
}

export const SEM_KEYWORDS: SemKeywordSpec[] = [
  {
    id: 'kw1',
    keyword: 'mua serum vitamin c chính hãng',
    intent: 'Transactional',
    monthlyVolume: 18500,
    baseCpcVnd: 12500,
    rivalTopBidVnd: 16000,
    rivalAvgQs: 7.5,
    baseCvrPct: 4.8,
    aovVnd: 520000,
  },
  {
    id: 'kw2',
    keyword: 'kem chống nắng kiềm dầu cho da mụn',
    intent: 'Commercial',
    monthlyVolume: 32000,
    baseCpcVnd: 9800,
    rivalTopBidVnd: 13500,
    rivalAvgQs: 7.8,
    baseCvrPct: 3.5,
    aovVnd: 440000,
  },
  {
    id: 'kw3',
    keyword: 'review serum trị thâm giá sinh viên',
    intent: 'Informational',
    monthlyVolume: 27000,
    baseCpcVnd: 4500,
    rivalTopBidVnd: 6200,
    rivalAvgQs: 6.8,
    baseCvrPct: 1.4,
    aovVnd: 390000,
  },
  {
    id: 'kw4',
    keyword: 'skincare routine cho da dầu ban đêm',
    intent: 'Informational',
    monthlyVolume: 41000,
    baseCpcVnd: 3800,
    rivalTopBidVnd: 5500,
    rivalAvgQs: 6.5,
    baseCvrPct: 1.1,
    aovVnd: 480000,
  },
  {
    id: 'kw5',
    keyword: 'bộ dưỡng da m2s official',
    intent: 'Brand',
    monthlyVolume: 9200,
    baseCpcVnd: 2200,
    rivalTopBidVnd: 4500,
    rivalAvgQs: 6.0,
    baseCvrPct: 9.2,
    aovVnd: 680000,
  },
  {
    id: 'kw6',
    keyword: 'tặng quà 20/10 mỹ phẩm cao cấp',
    intent: 'Transactional',
    monthlyVolume: 14500,
    baseCpcVnd: 14800,
    rivalTopBidVnd: 19500,
    rivalAvgQs: 7.2,
    baseCvrPct: 4.1,
    aovVnd: 890000,
  },
];

export interface SemKeywordResult {
  id: string;
  keyword: string;
  intent: SemKeywordSpec['intent'];
  adRank: number;
  position: number;
  actualCpcVnd: number;
  paidClicks: number;
  organicClicks: number;
  conversions: number;
  spendVnd: number;
  revenueVnd: number;
  roas: number;
}

export function simulateSemSeoQuarter(params: {
  bidsVnd: Record<string, number>;
  adCopyRelevanceScore: number; // 1..10
  landingPageSpeedScore: number; // 1..10
  seoClusterBudgetM: number;
  geoAnswerFirstEnabled: boolean;
  quarter: number;
  prevOrganicAuthority: number;
}): {
  rows: SemKeywordResult[];
  qualityScore: number;
  nextOrganicAuthority: number;
  totalSpendM: number;
  totalRevenueM: number;
  netProfitM: number;
  blendedRoas: number;
  organicSharePct: number;
} {
  const qs = Math.min(
    10,
    Math.max(2, Number((0.45 * params.adCopyRelevanceScore + 0.55 * params.landingPageSpeedScore).toFixed(1))),
  );

  // SEO compounds over quarters + GEO boost
  const geoBonus = params.geoAnswerFirstEnabled ? 1.22 : 1.0;
  const nextOrganicAuthority = Math.min(
    100,
    Number((params.prevOrganicAuthority * 0.72 + params.seoClusterBudgetM * 1.45 * geoBonus).toFixed(1)),
  );

  const cogsRate = 0.36;
  let totalPaidSpendVnd = 0;
  let totalRevVnd = 0;
  let totalPaidClicks = 0;
  let totalOrgClicks = 0;

  const rows: SemKeywordResult[] = SEM_KEYWORDS.map((kw) => {
    const bid = Math.max(500, params.bidsVnd[kw.id] || kw.baseCpcVnd);
    const userAdRank = bid * qs;
    const rival1Rank = kw.rivalTopBidVnd * kw.rivalAvgQs;
    const rival2Rank = kw.rivalTopBidVnd * 0.84 * (kw.rivalAvgQs - 0.5);
    const rival3Rank = kw.rivalTopBidVnd * 0.68 * (kw.rivalAvgQs - 1.0);

    const ranks = [
      { who: 'user', rank: userAdRank },
      { who: 'r1', rank: rival1Rank },
      { who: 'r2', rank: rival2Rank },
      { who: 'r3', rank: rival3Rank },
    ].sort((a, b) => b.rank - a.rank);

    const pos = ranks.findIndex((r) => r.who === 'user') + 1;
    const nextBelowRank = ranks[pos]?.rank || rival3Rank * 0.7;
    const actualCpcVnd = Math.min(bid, Math.round(nextBelowRank / qs + 150));

    const posCtrMap: Record<number, number> = { 1: 0.085, 2: 0.052, 3: 0.031, 4: 0.016 };
    const paidCtr = (posCtrMap[pos] || 0.012) * (0.75 + params.adCopyRelevanceScore * 0.035);
    const paidClicks = Math.round(kw.monthlyVolume * 3 * paidCtr);

    // Organic SEO clicks depend on organicAuthority & intent
    const intentSeoFactor = kw.intent === 'Informational' ? 1.5 : kw.intent === 'Commercial' ? 1.0 : 0.65;
    const orgCtr = Math.min(0.18, (nextOrganicAuthority / 100) * 0.14 * intentSeoFactor);
    const organicClicks = Math.round(kw.monthlyVolume * 3 * orgCtr);

    const totalClicks = paidClicks + organicClicks;
    const lpCvrLift = 0.75 + params.landingPageSpeedScore * 0.045;
    const conversions = Math.round(totalClicks * (kw.baseCvrPct / 100) * lpCvrLift);

    const spendVnd = paidClicks * actualCpcVnd;
    const revenueVnd = conversions * kw.aovVnd;

    totalPaidSpendVnd += spendVnd;
    totalRevVnd += revenueVnd;
    totalPaidClicks += paidClicks;
    totalOrgClicks += organicClicks;

    return {
      id: kw.id,
      keyword: kw.keyword,
      intent: kw.intent,
      adRank: Math.round(userAdRank),
      position: pos,
      actualCpcVnd,
      paidClicks,
      organicClicks,
      conversions,
      spendVnd,
      revenueVnd,
      roas: spendVnd > 0 ? Number((revenueVnd / spendVnd).toFixed(2)) : 0,
    };
  });

  const totalSpendM = Number((totalPaidSpendVnd / 1_000_000 + params.seoClusterBudgetM).toFixed(2));
  const totalRevenueM = Number((totalRevVnd / 1_000_000).toFixed(2));
  const netProfitM = Number((totalRevenueM * (1 - cogsRate) - totalSpendM).toFixed(2));
  const blendedRoas = totalSpendM > 0 ? Number((totalRevenueM / totalSpendM).toFixed(2)) : 0;
  const totalClicksAll = totalPaidClicks + totalOrgClicks;
  const organicSharePct = totalClicksAll > 0 ? Number(((totalOrgClicks / totalClicksAll) * 100).toFixed(1)) : 0;

  return {
    rows,
    qualityScore: qs,
    nextOrganicAuthority,
    totalSpendM,
    totalRevenueM,
    netProfitM,
    blendedRoas,
    organicSharePct,
  };
}

// ============================================================================
// LAB #3: Marketplace Mega Sale (Shopee / TikTok Shop) & Livestream P&L
// ============================================================================
export interface EcommerceMegaSaleParams {
  platform: 'shopee' | 'tiktok_shop';
  listPriceVnd: number;
  cogsVnd: number;
  flashSaleDiscountPct: number; // 0..40
  shopVoucherPct: number; // 0..25
  kocCommissionPct: number; // 0..25
  platformAdsBudgetM: number;
  livestreamMode: 'inhouse' | 'mega_agency';
  livestreamFixedCostM: number;
  inventoryUnits: number;
  returnCancelRatePct: number; // 3..25
}

export interface EcommerceMegaSaleResult {
  sellingPriceVnd: number;
  demandedOrders: number;
  fulfilledOrders: number;
  stockoutLostOrders: number;
  grossGmvM: number;
  voucherDiscountM: number;
  returnLossM: number;
  netRevenueM: number;
  cogsTotalM: number;
  platformTakeRatePct: number;
  platformFeeM: number;
  kocCommissionM: number;
  adsAndLiveCostM: number;
  netOperatingProfitM: number;
  netMarginPct: number;
  isVanityGmvTrap: boolean;
}

export function simulateEcommerceMegaSale(params: EcommerceMegaSaleParams): EcommerceMegaSaleResult {
  const afterFlash = params.listPriceVnd * (1 - params.flashSaleDiscountPct / 100);
  const sellingPriceVnd = Math.round(afterFlash * (1 - params.shopVoucherPct / 100));

  const baseFeePct = params.platform === 'shopee' ? 11.5 : 10.0; // cố định + thanh toán + freeship xtra
  const platformTakeRatePct = baseFeePct;

  // Demand driven by discount attractiveness, KOC commission, ads, and livestream mode
  const discountLift = 1 + (params.flashSaleDiscountPct * 0.045 + params.shopVoucherPct * 0.055);
  const kocLift = 1 + Math.min(2.2, params.kocCommissionPct * 0.085);
  const adsOrders = computeHillResponse(params.platformAdsBudgetM, 1900, 28, 1.3);
  const liveBoost = params.livestreamMode === 'mega_agency' ? 1.48 : 1.0;

  const demandedOrders = Math.round((320 + adsOrders) * discountLift * kocLift * liveBoost * 0.35);
  const cappedOrders = Math.min(demandedOrders, params.inventoryUnits);
  const stockoutLostOrders = Math.max(0, demandedOrders - params.inventoryUnits);

  const returnFactor = Math.min(0.4, Math.max(0.02, params.returnCancelRatePct / 100));
  const fulfilledOrders = Math.round(cappedOrders * (1 - returnFactor));

  const grossGmvM = Number(((cappedOrders * params.listPriceVnd) / 1_000_000).toFixed(2));
  const afterDiscountGrossM = (cappedOrders * sellingPriceVnd) / 1_000_000;
  const voucherDiscountM = Number(Math.max(0, grossGmvM - afterDiscountGrossM).toFixed(2));

  const netRevenueM = Number(((fulfilledOrders * sellingPriceVnd) / 1_000_000).toFixed(2));
  const returnLossM = Number(Math.max(0, afterDiscountGrossM - netRevenueM).toFixed(2));

  // Reverse logistics / packaging loss on returned orders (~18,000 VND / returned order)
  const returnedCount = Math.max(0, cappedOrders - fulfilledOrders);
  const reverseLogisticsM = (returnedCount * 18000) / 1_000_000;

  const cogsTotalM = Number(((fulfilledOrders * params.cogsVnd) / 1_000_000).toFixed(2));
  const platformFeeM = Number((netRevenueM * (platformTakeRatePct / 100)).toFixed(2));
  const kocCommissionM = Number((netRevenueM * (params.kocCommissionPct / 100)).toFixed(2));
  const adsAndLiveCostM = Number(
    (params.platformAdsBudgetM + params.livestreamFixedCostM + reverseLogisticsM).toFixed(2),
  );

  const netOperatingProfitM = Number(
    (netRevenueM - cogsTotalM - platformFeeM - kocCommissionM - adsAndLiveCostM).toFixed(2),
  );
  const netMarginPct = netRevenueM > 0 ? Number(((netOperatingProfitM / netRevenueM) * 100).toFixed(1)) : 0;

  return {
    sellingPriceVnd,
    demandedOrders,
    fulfilledOrders,
    stockoutLostOrders,
    grossGmvM,
    voucherDiscountM,
    returnLossM,
    netRevenueM,
    cogsTotalM,
    platformTakeRatePct,
    platformFeeM,
    kocCommissionM,
    adsAndLiveCostM,
    netOperatingProfitM,
    netMarginPct,
    isVanityGmvTrap: grossGmvM >= 150 && netOperatingProfitM <= 0,
  };
}

// ============================================================================
// LAB #4: CRM RFM Retention (10,000 Cohort) & Live 14-Day A/B Test
// ============================================================================
export interface RfmSegmentConfig {
  id: 'champions' | 'loyal' | 'at_risk' | 'hibernating' | 'new_buyers';
  nameVi: string;
  count: number;
  baseAovVnd: number;
  baseRepeatRatePct: number;
}

export const RFM_SEGMENTS: RfmSegmentConfig[] = [
  { id: 'champions', nameVi: 'Champions (VIP mua gần đây)', count: 1200, baseAovVnd: 680000, baseRepeatRatePct: 38 },
  { id: 'loyal', nameVi: 'Potential Loyalists', count: 2400, baseAovVnd: 490000, baseRepeatRatePct: 22 },
  { id: 'at_risk', nameVi: 'At Risk (Sắp rời bỏ)', count: 2100, baseAovVnd: 510000, baseRepeatRatePct: 9 },
  { id: 'hibernating', nameVi: 'Hibernating (Ngủ đông)', count: 2800, baseAovVnd: 420000, baseRepeatRatePct: 3 },
  { id: 'new_buyers', nameVi: 'New Buyers (Mới mua lần 1)', count: 1500, baseAovVnd: 410000, baseRepeatRatePct: 14 },
];

export interface RfmActionPlan {
  channel: 'none' | 'email' | 'zalo_zns' | 'zalo_vip_voucher';
  frequencyPerMonth: number; // 1..12
  voucherPct: number; // 0..25
}

export function simulateCrmRfmCohort(plans: Record<RfmSegmentConfig['id'], RfmActionPlan>): {
  totalRevenueM: number;
  totalCostM: number;
  netProfitM: number;
  avgUnsubscribeRatePct: number;
  retentionLiftPct: number;
  segmentDetails: Array<{
    id: RfmSegmentConfig['id'];
    nameVi: string;
    orders: number;
    revenueM: number;
    costM: number;
    unsubscribePct: number;
  }>;
} {
  const cogsRate = 0.36;
  let totalRevM = 0;
  let totalCostM = 0;
  let totalProfitM = 0;
  let weightedUnsub = 0;
  let totalUsers = 0;

  const segmentDetails = RFM_SEGMENTS.map((seg) => {
    const plan = plans[seg.id];
    const unitMsgCost =
      plan.channel === 'none'
        ? 0
        : plan.channel === 'email'
          ? 80
          : plan.channel === 'zalo_zns'
            ? 350
            : 550;

    // Fatigue / Unsubscribe penalty if frequency > 4/month
    const fatiguePenalty = Math.max(0, plan.frequencyPerMonth - 4) * 2.6;
    const baseUnsub = plan.channel === 'none' ? 0.5 : plan.channel === 'email' ? 1.8 : 2.5;
    const unsubscribePct = Math.min(45, Number((baseUnsub + fatiguePenalty).toFixed(1)));

    const channelLift =
      plan.channel === 'none'
        ? 1.0
        : plan.channel === 'email'
          ? 1.28
          : plan.channel === 'zalo_zns'
            ? 1.62
            : 1.95;

    const freqBoost = Math.min(1.35, 1 + Math.min(4, plan.frequencyPerMonth) * 0.08) * (1 - unsubscribePct / 100);
    const voucherLift = 1 + plan.voucherPct * 0.028;

    const effectiveRepeatPct = Math.min(72, seg.baseRepeatRatePct * channelLift * freqBoost * voucherLift);
    const orders = Math.round(seg.count * (effectiveRepeatPct / 100));
    const netAov = seg.baseAovVnd * (1 - plan.voucherPct / 100);
    const revenueM = Number(((orders * netAov) / 1_000_000).toFixed(2));

    const msgCostM = (seg.count * plan.frequencyPerMonth * unitMsgCost) / 1_000_000;
    const profitM = revenueM * (1 - cogsRate) - msgCostM;

    totalRevM += revenueM;
    totalCostM += msgCostM;
    totalProfitM += profitM;
    weightedUnsub += unsubscribePct * seg.count;
    totalUsers += seg.count;

    return {
      id: seg.id,
      nameVi: seg.nameVi,
      orders,
      revenueM,
      costM: Number(msgCostM.toFixed(2)),
      unsubscribePct,
    };
  });

  const avgUnsubscribeRatePct = totalUsers > 0 ? Number((weightedUnsub / totalUsers).toFixed(1)) : 0;
  const baselineOrders = RFM_SEGMENTS.reduce((s, seg) => s + (seg.count * seg.baseRepeatRatePct) / 100, 0);
  const actualOrders = segmentDetails.reduce((s, d) => s + d.orders, 0);
  const retentionLiftPct = baselineOrders > 0 ? Number((((actualOrders - baselineOrders) / baselineOrders) * 100).toFixed(1)) : 0;

  return {
    totalRevenueM: Number(totalRevM.toFixed(2)),
    totalCostM: Number(totalCostM.toFixed(2)),
    netProfitM: Number(totalProfitM.toFixed(2)),
    avgUnsubscribeRatePct,
    retentionLiftPct,
    segmentDetails,
  };
}

export interface AbDayPoint {
  day: number;
  cumVisitorsA: number;
  cumVisitorsB: number;
  pValue: number;
  powerPct: number;
}

export function generateLiveAbTimeline(params: {
  dailyTrafficPerVariant: number;
  trueCvrAPct: number;
  trueLiftPct: number;
  seed?: number;
}): AbDayPoint[] {
  const pA = params.trueCvrAPct / 100;
  const pB = pA * (1 + params.trueLiftPct / 100);
  const seed = params.seed || 42;
  const points: AbDayPoint[] = [];

  let convA = 0;
  let convB = 0;

  for (let day = 1; day <= 14; day += 1) {
    // Deterministic pseudo-random daily noise
    const noiseA = Math.sin(day * 13.7 + seed) * 0.18;
    const noiseB = Math.cos(day * 17.3 + seed) * 0.18;

    convA += Math.max(0, Math.round(params.dailyTrafficPerVariant * pA * (1 + noiseA)));
    convB += Math.max(0, Math.round(params.dailyTrafficPerVariant * pB * (1 + noiseB)));

    const nA = day * params.dailyTrafficPerVariant;
    const nB = day * params.dailyTrafficPerVariant;
    const obsA = convA / nA;
    const obsB = convB / nB;
    const pooled = (convA + convB) / (nA + nB);
    const se = Math.sqrt(Math.max(1e-12, pooled * (1 - pooled) * (1 / nA + 1 / nB)));
    const z = Math.abs(obsB - obsA) / se;

    // Approximate two-sided p-value
    const pVal = Math.min(1, Math.max(0.0001, Math.exp(-0.717 * z - 0.416 * z * z)));
    const powerPct = Math.min(99.5, Math.max(6, 100 / (1 + Math.exp(-(z - 1.96) * 1.6))));

    points.push({
      day,
      cumVisitorsA: nA,
      cumVisitorsB: nB,
      pValue: Number(pVal.toFixed(4)),
      powerPct: Number(powerPct.toFixed(1)),
    });
  }

  return points;
}

// ============================================================================
// LAB #5: Strategic STP, 2D Perceptual Map & 4Ps Mix (Multinomial Logit)
// ============================================================================
export interface StpSegmentSpec {
  id: string;
  nameVi: string;
  sizeUsers: number;
  idealQuality: number; // 0..100 (Y-axis)
  idealPriceValue: number; // 0..100 (X-axis: 0 = Giá rẻ, 100 = Cao cấp)
  preferredChannel: 'gt' | 'mt' | 'd2c';
  willingnessToPayVnd: number;
}

export const STP_SEGMENTS: StpSegmentSpec[] = [
  {
    id: 'genz_trend',
    nameVi: 'Gen Z Săn Trend',
    sizeUsers: 45000,
    idealQuality: 65,
    idealPriceValue: 35,
    preferredChannel: 'd2c',
    willingnessToPayVnd: 290000,
  },
  {
    id: 'office_minimal',
    nameVi: 'Công sở Tối giản',
    sizeUsers: 32000,
    idealQuality: 80,
    idealPriceValue: 68,
    preferredChannel: 'mt',
    willingnessToPayVnd: 560000,
  },
  {
    id: 'family_saver',
    nameVi: 'Gia đình Tiết kiệm',
    sizeUsers: 58000,
    idealQuality: 52,
    idealPriceValue: 22,
    preferredChannel: 'gt',
    willingnessToPayVnd: 185000,
  },
  {
    id: 'premium_green',
    nameVi: 'Cao cấp Xanh (Eco-Luxury)',
    sizeUsers: 18000,
    idealQuality: 92,
    idealPriceValue: 88,
    preferredChannel: 'd2c',
    willingnessToPayVnd: 920000,
  },
];

export interface StpCompetitor {
  name: string;
  quality: number;
  pricePos: number;
  color: string;
}

export const STP_COMPETITORS: StpCompetitor[] = [
  { name: 'Đối thủ A (Mass Giá rẻ)', quality: 48, pricePos: 24, color: '#64748b' },
  { name: 'Đối thủ B (Trung cấp Siêu thị)', quality: 74, pricePos: 62, color: '#f59e0b' },
  { name: 'Đối thủ C (Luxury Nhập khẩu)', quality: 90, pricePos: 91, color: '#ec4899' },
];

export function simulateStp4pQuarter(params: {
  targetSegmentId: string;
  productQuality: number; // 20..98 (R&D cost scales)
  pricePositioning: number; // 15..98
  channelMix: { gt: number; mt: number; d2c: number }; // sum = 100
  imcBudgetM: number;
}): {
  marketSharePct: number;
  targetSegmentSharePct: number;
  unitsSold: number;
  revenueM: number;
  cogsAndRdM: number;
  tradeMarginCostM: number;
  netProfitM: number;
  brandEquityScore: number;
  stuckInMiddleWarning: boolean;
} {
  const target = STP_SEGMENTS.find((s) => s.id === params.targetSegmentId) || STP_SEGMENTS[0];
  const sellingPriceVnd = Math.round(120000 + params.pricePositioning * 8500);
  const unitCogsVnd = Math.round(45000 + Math.pow(params.productQuality / 10, 2.05) * 2800);

  // Trade margins: GT 18%, MT 26%, D2C 6%
  const rawChSum = Math.max(1, params.channelMix.gt + params.channelMix.mt + params.channelMix.d2c);
  const wGt = params.channelMix.gt / rawChSum;
  const wMt = params.channelMix.mt / rawChSum;
  const wD2c = params.channelMix.d2c / rawChSum;
  const blendedTradeMargin = wGt * 0.18 + wMt * 0.26 + wD2c * 0.06;

  let totalUnits = 0;
  let totalMarketSize = 0;
  let targetSharePct = 0;

  const imcAwareness = Math.min(1.5, 0.55 + computeHillResponse(params.imcBudgetM, 1.0, 45, 1.2));

  for (const seg of STP_SEGMENTS) {
    totalMarketSize += seg.sizeUsers;
    const distUser = Math.hypot(params.productQuality - seg.idealQuality, params.pricePositioning - seg.idealPriceValue);
    const chFit =
      seg.preferredChannel === 'gt' ? 0.7 + wGt * 0.6 : seg.preferredChannel === 'mt' ? 0.7 + wMt * 0.6 : 0.7 + wD2c * 0.6;

    const uUser = Math.exp(-distUser / 26) * imcAwareness * chFit;
    const uRivals = STP_COMPETITORS.reduce((acc, r) => {
      const d = Math.hypot(r.quality - seg.idealQuality, r.pricePos - seg.idealPriceValue);
      return acc + Math.exp(-d / 26);
    }, 0);

    const share = uUser / (uUser + uRivals);
    if (seg.id === target.id) {
      targetSharePct = Number((share * 100).toFixed(1));
    }
    totalUnits += Math.round(seg.sizeUsers * share * 0.28);
  }

  const marketSharePct = Number(((totalUnits / (totalMarketSize * 0.28)) * 100).toFixed(1));
  const revenueM = Number(((totalUnits * sellingPriceVnd) / 1_000_000).toFixed(2));
  const rdFixedM = Number((12 + params.productQuality * 0.25).toFixed(2));
  const cogsAndRdM = Number(((totalUnits * unitCogsVnd) / 1_000_000 + rdFixedM).toFixed(2));
  const tradeMarginCostM = Number((revenueM * blendedTradeMargin).toFixed(2));
  const netProfitM = Number((revenueM - cogsAndRdM - tradeMarginCostM - params.imcBudgetM).toFixed(2));

  const stuckInMiddleWarning =
    params.productQuality >= 45 &&
    params.productQuality <= 68 &&
    params.pricePositioning >= 45 &&
    params.pricePositioning <= 65 &&
    params.imcBudgetM < 35;

  const brandEquityScore = Math.min(
    100,
    Math.round(marketSharePct * 1.4 + (params.productQuality * 0.35) + (params.imcBudgetM * 0.25) - (stuckInMiddleWarning ? 15 : 0)),
  );

  return {
    marketSharePct,
    targetSegmentSharePct: targetSharePct,
    unitsSold: totalUnits,
    revenueM,
    cogsAndRdM,
    tradeMarginCostM,
    netProfitM,
    brandEquityScore,
    stuckInMiddleWarning,
  };
}

// ============================================================================
// LAB #6: Pricing Elasticity (MR=MC), Decoy Effect & Oligopoly Price War
// ============================================================================
export function simulatePriceElasticity(params: {
  priceK: number; // Price in thousand VND (100..600)
  unitCostK: number; // MC in thousand VND
  elasticity: number; // 0.6..2.5
  refPriceK: number;
  baseDemand: number;
}): {
  demandUnits: number;
  revenueM: number;
  profitM: number;
  optimalPriceK: number;
  optimalProfitM: number;
  curve: Array<{ priceK: number; profitM: number; revenueM: number }>;
} {
  const calc = (p: number) => {
    const d = Math.max(0, Math.round(params.baseDemand * Math.pow(params.refPriceK / Math.max(10, p), params.elasticity)));
    const rev = (d * p) / 1000;
    const prof = (d * (p - params.unitCostK)) / 1000;
    return { d, rev, prof };
  };

  let bestP = params.priceK;
  let bestProf = -Infinity;
  const curve: Array<{ priceK: number; profitM: number; revenueM: number }> = [];

  for (let p = 100; p <= 600; p += 25) {
    const r = calc(p);
    if (r.prof > bestProf) {
      bestProf = r.prof;
      bestP = p;
    }
    curve.push({ priceK: p, profitM: Number(r.prof.toFixed(1)), revenueM: Number(r.rev.toFixed(1)) });
  }

  const current = calc(params.priceK);
  return {
    demandUnits: current.d,
    revenueM: Number(current.rev.toFixed(2)),
    profitM: Number(current.prof.toFixed(2)),
    optimalPriceK: bestP,
    optimalProfitM: Number(bestProf.toFixed(2)),
    curve,
  };
}

export function simulateDecoyPricing(params: {
  basicPriceK: number;
  decoyPriceK: number;
  proPriceK: number;
  decoyEnabled: boolean;
}): {
  shareBasicPct: number;
  shareDecoyPct: number;
  shareProPct: number;
  avgArpuK: number;
  monthlyRevenueM: number;
} {
  const totalCustomers = 1000;
  if (!params.decoyEnabled) {
    // Without decoy, price gap makes ~68% pick Basic, 32% pick Pro
    const gapFactor = Math.max(0.15, Math.min(0.5, 1 - (params.proPriceK - params.basicPriceK) / 400));
    const shareProPct = Number((gapFactor * 100).toFixed(1));
    const shareBasicPct = Number((100 - shareProPct).toFixed(1));
    const avgArpuK = Math.round((shareBasicPct * params.basicPriceK + shareProPct * params.proPriceK) / 100);
    return {
      shareBasicPct,
      shareDecoyPct: 0,
      shareProPct,
      avgArpuK,
      monthlyRevenueM: Number(((totalCustomers * avgArpuK) / 1000).toFixed(2)),
    };
  }

  // Asymmetric dominance: when Decoy is close to Pro price (e.g. 90-105% of Pro), Pro looks like a steal!
  const proximityRatio = params.decoyPriceK / Math.max(1, params.proPriceK);
  const decoyPower = proximityRatio >= 0.88 && proximityRatio <= 1.05 ? 1.0 : 0.35;

  const shareProPct = decoyPower === 1.0 ? 64.0 : 38.0;
  const shareDecoyPct = decoyPower === 1.0 ? 6.0 : 12.0;
  const shareBasicPct = Number((100 - shareProPct - shareDecoyPct).toFixed(1));

  const avgArpuK = Math.round(
    (shareBasicPct * params.basicPriceK + shareDecoyPct * params.decoyPriceK + shareProPct * params.proPriceK) / 100,
  );

  return {
    shareBasicPct,
    shareDecoyPct,
    shareProPct,
    avgArpuK,
    monthlyRevenueM: Number(((totalCustomers * avgArpuK) / 1000).toFixed(2)),
  };
}

export type PriceWarMove = 'hold_value' | 'mild_promo' | 'slash_price';

export function simulatePriceWarRound(params: {
  playerMove: PriceWarMove;
  prevRivalMove: PriceWarMove;
}): {
  rivalMove: PriceWarMove;
  playerProfitM: number;
  rivalProfitM: number;
  explanationVi: string;
} {
  // Tit-for-tat AI rival
  const rivalMove: PriceWarMove = params.prevRivalMove;

  const payoffMatrix: Record<PriceWarMove, Record<PriceWarMove, [number, number]>> = {
    hold_value: {
      hold_value: [48, 48], // Cooperative equilibrium
      mild_promo: [32, 54],
      slash_price: [18, 56],
    },
    mild_promo: {
      hold_value: [54, 32],
      mild_promo: [34, 34],
      slash_price: [16, 42],
    },
    slash_price: {
      hold_value: [56, 18],
      mild_promo: [42, 16],
      slash_price: [14, 14], // Prisoners' dilemma mutual destruction
    },
  };

  const [playerProfitM, rivalProfitM] = payoffMatrix[params.playerMove][rivalMove];
  const explanationVi =
    params.playerMove === 'slash_price' && rivalMove === 'slash_price'
      ? 'Chiến tranh giá toàn diện! Cả hai bên cùng phá nát biên lợi nhuận (chỉ còn 14 Tr/kỳ).'
      : params.playerMove === 'hold_value' && rivalMove === 'hold_value'
        ? 'Cân bằng hợp tác: Cả hai giữ giá trị thương hiệu, biên lợi nhuận ngành đạt đỉnh (48 Tr/kỳ).'
        : 'Đối thủ đang phản ứng theo chiến lược Tit-for-Tat ở vòng kế tiếp.';

  return { rivalMove, playerProfitM, rivalProfitM, explanationVi };
}

export function computeSingleMroasUnusedGuard(): number {
  return computeMarginalRoas(10, 200, 30, 1.3);
}
