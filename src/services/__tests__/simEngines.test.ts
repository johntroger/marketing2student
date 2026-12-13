/**
 * Kiểm tra tự động cho 6 engine mô phỏng: chạy với nhiều seed và mọi ngành để bắt lỗi
 * khi ai đó chỉnh tham số hoặc công thức. Chạy: npm test
 */
import { describe, expect, it } from 'vitest';
import * as budget from '../budgetMmm/campaign';
import { INDUSTRIES as BUDGET_INDUSTRIES, BRAND_SCALES } from '../budgetMmm/presets';
import * as sem from '../semSeo/campaign';
import { INDUSTRIES as SEM_INDUSTRIES } from '../semSeo/presets';
import * as ecom from '../ecomLive/campaign';
import { CATEGORIES } from '../ecomLive/presets';
import { defaultPlan as ecomDefaultPlan } from '../ecomLive/engine';
import * as crm from '../crmRetention/campaign';
import { INDUSTRIES as CRM_INDUSTRIES } from '../crmRetention/presets';
import { defaultPlan as crmDefaultPlan } from '../crmRetention/engine';
import * as stp from '../stp4p/campaign';
import { INDUSTRIES as STP_INDUSTRIES } from '../stp4p/presets';
import * as pricing from '../pricingPsych/campaign';
import { INDUSTRIES as PRICING_INDUSTRIES } from '../pricingPsych/presets';
import { applyCampaignRules, OPTIMIZER_CAP_SCORE } from '../simEconomyService';

const SEEDS = [1, 42, 20261213];
const finite = (x: number) => expect(Number.isFinite(x)).toBe(true);

/** Thang điểm chung: tham chiếu = S, phương án gốc = C, điểm tăng theo kết quả. */
function checkGrader(grade: (s: number, o: number, b: number) => { grade: string; score: number }, oracleM: number, baseM: number) {
  expect(grade(oracleM, oracleM, baseM).grade).toBe('S');
  expect(grade(baseM, oracleM, baseM).grade).toBe('C');
  const mid = grade((oracleM + baseM) / 2, oracleM, baseM).score;
  const hi = grade(oracleM * 0.98 + baseM * 0.02, oracleM, baseM).score;
  expect(hi).toBeGreaterThanOrEqual(mid);
  const s = grade(baseM - 1e6, oracleM, baseM).score;
  expect(s).toBeGreaterThanOrEqual(0);
  expect(grade(oracleM + 1e6, oracleM, baseM).score).toBeLessThanOrEqual(100);
}

describe('Ngân sách đa kênh (MMM)', () => {
  it('lịch bối cảnh ổn định theo seed', () => {
    expect(budget.buildCalendar(42)).toEqual(budget.buildCalendar(42));
    expect(budget.buildCalendar(42)).toHaveLength(budget.CAMPAIGN_MONTHS);
  });
  for (const industry of BUDGET_INDUSTRIES) {
    it(`tham chiếu thắng phương án 0 đồng: ${industry.id}`, () => {
      const scaleMult = BRAND_SCALES[1].mult;
      for (const seed of SEEDS.slice(0, 2)) {
        const calendar = budget.buildCalendar(seed);
        const poolM = Math.round(industry.defaultBudgetM * scaleMult * budget.CAMPAIGN_MONTHS);
        const oracle = budget.computeOracle({ industry, scaleMult, calendar, poolM });
        const zeroM = budget.zeroPlanValue(industry, scaleMult, calendar);
        finite(oracle.expectedContributionM);
        finite(zeroM);
        expect(oracle.poolUsedM).toBeLessThanOrEqual(poolM + 1e-6);
        expect(oracle.expectedContributionM).toBeGreaterThan(zeroM);
        const replay = budget.simulateHorizon({
          industry,
          scaleMult,
          calendar,
          decisions: oracle.spends.map((spend, i) => ({ spend, voucherPct: oracle.vouchers[i] })),
        });
        expect(budget.gradeCampaign(replay.expectedContributionM, oracle.expectedContributionM, zeroM).grade).toBe('S');
        checkGrader(budget.gradeCampaign, oracle.expectedContributionM, zeroM);
      }
    });
  }
});

describe('Đấu thầu tìm kiếm & SEO', () => {
  for (const ind of SEM_INDUSTRIES) {
    it(`tham chiếu thắng phương án không làm gì: ${ind.id}`, () => {
      for (const seed of SEEDS.slice(0, 2)) {
        const calendar = sem.buildCalendar(seed);
        expect(calendar).toEqual(sem.buildCalendar(seed));
        const oracle = sem.computeOracle(ind, calendar);
        const zeroM = sem.zeroPlanValue(ind, calendar);
        finite(oracle.result.totalM);
        expect(oracle.result.totalM).toBeGreaterThan(zeroM);
        const replay = sem.simulateCampaign({ ind, calendar, decisions: oracle.decisions });
        expect(Math.abs(replay.totalM - oracle.result.totalM)).toBeLessThan(1e-6 + Math.abs(oracle.result.totalM) * 1e-9);
        const noisy = sem.simulateCampaign({ ind, calendar, decisions: oracle.decisions, noiseSeed: seed });
        finite(noisy.totalM);
        checkGrader(sem.gradeCampaign, oracle.result.totalM, zeroM);
      }
    });
  }
});

describe('Sàn TMĐT & livestream', () => {
  for (const cat of CATEGORIES) {
    it(`tham chiếu thắng phương án gốc: ${cat.id}`, () => {
      for (const seed of SEEDS.slice(0, 2)) {
        const shocks = ecom.buildShocks(seed);
        expect(shocks).toEqual(ecom.buildShocks(seed));
        const start = ecomDefaultPlan(cat, 'shopee');
        const oracle = ecom.computeOracle(cat, shocks, start);
        const zeroM = ecom.zeroPlanValue(cat, shocks);
        finite(oracle.result.totalM);
        expect(oracle.result.totalM).toBeGreaterThan(zeroM);
        const replay = ecom.simulateCampaign({ cat, shocks, decisions: oracle.decisions });
        expect(ecom.gradeCampaign(replay.totalM, oracle.result.totalM, zeroM).grade).toBe('S');
        // Giữ nguyên phương án mặc định suốt 4 đợt không được hạng S.
        const lazy = ecom.simulateCampaign({ cat, shocks, decisions: Array.from({ length: ecom.WAVES }, () => start) });
        finite(lazy.totalM);
        expect(lazy.totalM).toBeLessThanOrEqual(oracle.result.totalM + 1e-6);
        checkGrader(ecom.gradeCampaign, oracle.result.totalM, zeroM);
      }
    });
  }
});

describe('CRM giữ chân & A/B test', () => {
  for (const ind of CRM_INDUSTRIES) {
    it(`tham chiếu thắng không làm CRM: ${ind.id}`, () => {
      for (const seed of SEEDS.slice(0, 2)) {
        const setup = crm.buildCampaign(seed);
        expect(setup).toEqual(crm.buildCampaign(seed));
        expect(setup.ab.every((a) => crm.AB_MONTHS.includes(a.month))).toBe(true);
        const oracle = crm.computeOracle(ind, setup, crmDefaultPlan());
        const zeroM = crm.zeroValue(ind, setup);
        finite(oracle.result.valueM);
        expect(oracle.result.valueM).toBeGreaterThan(zeroM);
        const blast = crm.simulateCampaign({
          ind,
          setup,
          decisions: Array.from({ length: crm.MONTHS }, () => ({ plan: crmDefaultPlan(), ship: false })),
          noHoldout: true,
        });
        finite(blast.valueM);
        expect(blast.valueM).toBeLessThanOrEqual(oracle.result.valueM + 1e-6);
        checkGrader(crm.gradeCampaign, oracle.result.valueM, zeroM);
      }
    });
  }
});

describe('Chiến lược STP & 4P', () => {
  for (const ind of STP_INDUSTRIES) {
    it(`tham chiếu thắng chiến lược cũ: ${ind.id}`, () => {
      const setup = stp.buildCampaign(ind, SEEDS[0]);
      expect(setup).toEqual(stp.buildCampaign(ind, SEEDS[0]));
      expect(setup.events).toHaveLength(stp.QUARTERS);
      const oracle = stp.computeOracle(ind, setup);
      const baseM = stp.statusQuoValue(ind, setup);
      finite(oracle.result.valueM);
      expect(oracle.result.valueM).toBeGreaterThan(baseM);
      const replay = stp.simulateCampaign(ind, setup, oracle.plans);
      expect(stp.gradeCampaign(replay.valueM, oracle.result.valueM, baseM).grade).toBe('S');
      checkGrader(stp.gradeCampaign, oracle.result.valueM, baseM);
    });
  }
});

describe('Định giá tâm lý', () => {
  it('chiến dịch luôn có tăng chi phí và đối thủ giảm giá', () => {
    for (const seed of SEEDS) {
      const { events } = pricing.buildCampaign(seed);
      expect(events).toContain('cost');
      expect(events).toContain('rivalcut');
    }
  });
  for (const ind of PRICING_INDUSTRIES) {
    it(`tham chiếu thắng bảng giá cũ: ${ind.id}`, () => {
      const setup = pricing.buildCampaign(SEEDS[1]);
      const oracle = pricing.computeOracle(ind, setup);
      const baseM = pricing.statusQuoValue(ind, setup);
      finite(oracle.result.valueM);
      expect(oracle.result.valueM).toBeGreaterThan(baseM);
      const replay = pricing.simulateCampaign(ind, setup, oracle.plans);
      expect(pricing.gradeCampaign(replay.valueM, oracle.result.valueM, baseM).grade).toBe('S');
      checkGrader(pricing.gradeCampaign, oracle.result.valueM, baseM);
    });
  }
});

describe('Luật chiến dịch chung', () => {
  const grade = budget.gradeCampaign;
  it('không dùng trợ giúp: giữ nguyên điểm', () => {
    const r = applyCampaignRules(grade, 100, 100, 0, { optimizer: false, research: false });
    expect(r.grade).toBe('S');
    expect(r.capped).toBe(false);
  });
  it('dùng Tối ưu tham chiếu trước chiến dịch: tối đa hạng B', () => {
    const r = applyCampaignRules(grade, 100, 100, 0, { optimizer: true, research: false });
    expect(r.score).toBeLessThanOrEqual(OPTIMIZER_CAP_SCORE);
    expect(r.grade).toBe('B');
  });
  it('mở Nghiên cứu thị trường: trừ chi phí nghiên cứu', () => {
    const r = applyCampaignRules(grade, 100, 100, 0, { optimizer: false, research: true });
    expect(r.researchCostM).toBeGreaterThan(0);
    expect(r.score).toBeLessThan(100);
  });
});
