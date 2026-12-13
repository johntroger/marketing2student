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

export function computeSingleMroasUnusedGuard(): number {
  return computeMarginalRoas(10, 200, 30, 1.3);
}
