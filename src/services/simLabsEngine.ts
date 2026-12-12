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
