/**
 * Kiểm tra thuật toán của Báo cáo phân tích: phép chia Shapley phải cộng đúng bằng khoảng cách tới tham chiếu,
 * và cả 6 lab phải ra được báo cáo hoàn chỉnh ở cả 3 ngôn ngữ.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { afterAll, describe, expect, it } from 'vitest';
import { setLanguage, type SupportedLanguage } from '../../../../i18n/i18nService';
import { SIM_LAB_CATALOG } from '../../../../services/simEconomyService';
import * as budget from '../../../../services/budgetMmm/campaign';
import { EVENT_MAP as MMM_EVENTS, INDUSTRIES as MMM_INDUSTRIES, CHANNEL_IDS } from '../../../../services/budgetMmm/presets';
import { zeroVector } from '../../../../services/budgetMmm/engine';
import * as sem from '../../../../services/semSeo/campaign';
import * as semEngine from '../../../../services/semSeo/engine';
import { INDUSTRIES as SEM_INDUSTRIES } from '../../../../services/semSeo/presets';
import * as ecom from '../../../../services/ecomLive/campaign';
import * as ecomEngine from '../../../../services/ecomLive/engine';
import { CATEGORIES } from '../../../../services/ecomLive/presets';
import * as crm from '../../../../services/crmRetention/campaign';
import * as crmEngine from '../../../../services/crmRetention/engine';
import { INDUSTRIES as CRM_INDUSTRIES } from '../../../../services/crmRetention/presets';
import * as stp from '../../../../services/stp4p/campaign';
import * as stpEngine from '../../../../services/stp4p/engine';
import { INDUSTRIES as STP_INDUSTRIES } from '../../../../services/stp4p/presets';
import * as pricing from '../../../../services/pricingPsych/campaign';
import * as pricingEngine from '../../../../services/pricingPsych/engine';
import { INDUSTRIES as PRICING_INDUSTRIES } from '../../../../services/pricingPsych/presets';
import { analyzeCampaign, shapley } from '../analyze';
import { buildMmmReport, mmmCampaign } from '../adapters/mmm';
import { buildSemReport, semCampaign } from '../adapters/sem';
import { buildEcomReport, ecomCampaign } from '../adapters/ecom';
import { buildCrmReport, crmCampaign } from '../adapters/crm';
import { buildStpReport, stpCampaign } from '../adapters/stp';
import { buildPricingReport, pricingCampaign } from '../adapters/pricing';
import { buildDocx } from '../docx';
import { buildXlsx } from '../xlsx';
import { reportHtmlFile, withAuthor } from '../html';
import type { CampaignInput, ProcessInfo, SimReportDoc } from '../types';

const SEED = 42;
const process: ProcessInfo = { optimizer: false, research: true, campaignFlags: { optimizer: false, research: true }, missionsDone: 3, missionsTotal: 8, quizSolved: true };
const lab = (slug: string) => SIM_LAB_CATALOG.find((l) => l.slug === slug)!;
/** Bài lưu trong localStorage đi qua JSON; phân tích phải chạy được trên bản đó. */
const saved = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
const rule = { grade: 'C', score: 40, rewardVne: 0 };

/** Đặt biến SIM_REPORT_OUT để ghi file mẫu ra đĩa và mở thử bằng Word/Excel. */
const OUT = globalThis.process?.env.SIM_REPORT_OUT;
const FULL = /^(mmm-d2c_beauty|sem-d2c_beauty|ecom-beauty|crm-beauty|stp-rtd_tea|pricing-coffee)-vi$|^crm-beauty/;
const samples: { name: string; lang: SupportedLanguage; doc: SimReportDoc }[] = [];
afterAll(async () => {
  if (!OUT) return;
  mkdirSync(OUT, { recursive: true });
  const { Resvg } = await import('@resvg/resvg-js');
  for (const { name, lang, doc } of samples) {
    setLanguage(lang);
    writeFileSync(`${OUT}/${name}.html`, reportHtmlFile(doc));
    if (!FULL.test(name)) continue;
    writeFileSync(`${OUT}/${name}.docx`, await buildDocx(doc, async (svg, w) => new Uint8Array(new Resvg(svg, { fitTo: { mode: 'width', value: w * 2 } }).render().asPng())));
    writeFileSync(`${OUT}/${name}.xlsx`, buildXlsx(doc));
  }
}, 60_000);

function checkCampaign<D>(c: CampaignInput<D> | null) {
  expect(c).not.toBeNull();
  const input = c!;
  const a = analyzeCampaign(input, { optimizer: false, research: true });
  const tol = 1e-6 * Math.max(1, Math.abs(a.refM));
  expect(Math.abs(a.mineM - input.simulate(input.mine))).toBeLessThan(tol);
  // Tráo hết mọi nhóm quyết định phải ra đúng kế hoạch tham chiếu, và các phần chia phải cộng đúng khoảng cách.
  expect(Math.abs(a.refM - input.simulate(input.ref))).toBeLessThan(tol);
  expect(Math.abs(a.phi.reduce((s, x) => s + x, 0) - a.gapM)).toBeLessThan(tol);
  expect(a.luck.p10).toBeLessThanOrEqual(a.luck.p90);
  if (a.next) expect(a.next.levers.length).toBeGreaterThan(0);
}

function checkDoc(doc: SimReportDoc) {
  const html = reportHtmlFile(doc);
  expect(html).not.toMatch(/undefined|NaN|Infinity|\[object/);
  expect(html).not.toMatch(/<(script|img|link)\b/);
  doc.blocks.forEach((b) => {
    if (b.t === 'table') b.table.rows.forEach((r) => expect(r).toHaveLength(b.table.cols.length));
  });
}

/** Dựng báo cáo ở 3 ngôn ngữ, và bản đang trong chiến dịch (không được lộ hướng chỉnh). */
function checkLab(name: string, build: (active: boolean) => SimReportDoc) {
  (['vi', 'en', 'zh'] as SupportedLanguage[]).forEach((l) => {
    setLanguage(l);
    const doc = build(false);
    checkDoc(doc);
    samples.push({ name: `${name}-${l}`, lang: l, doc });
  });
  setLanguage('vi');
  const active = build(true);
  checkDoc(active);
  expect(active.blocks.some((b) => b.t === 'h' && b.text.startsWith('Độ nhạy'))).toBe(false);
  expect(active.blocks.some((b) => b.t === 'finding' && b.finding.action)).toBe(false);
}

describe('Shapley', () => {
  it('chia đều phần cộng hưởng, bỏ qua nhóm không ảnh hưởng', () => {
    // v = 10·a + 6·(a và b); c không có tác dụng.
    const { phi } = shapley(3, (m) => (m & 1 ? 10 : 0) + ((m & 3) === 3 ? 6 : 0));
    expect(phi[0]).toBeCloseTo(13);
    expect(phi[1]).toBeCloseTo(3);
    expect(phi[2]).toBeCloseTo(0);
  });
});

describe('Báo cáo phân tích theo lab', () => {
  MMM_INDUSTRIES.forEach((industry, k) =>
    it(`ngân sách: ${industry.id}`, () => {
      const scaleMult = 1;
      const calendar = budget.buildCalendar(SEED);
      const poolM = industry.defaultBudgetM * budget.CAMPAIGN_MONTHS;
      const w = CHANNEL_IDS.reduce((s, id) => s + industry.defaultWeights[id], 0);
      const decisions = calendar.map((_, i) => {
        const spend = zeroVector();
        // Tháng đầu không chi gì để thử trường hợp tổng chi bằng 0.
        if (i > 0) CHANNEL_IDS.forEach((id) => (spend[id] = (industry.defaultWeights[id] / w) * industry.defaultBudgetM));
        return { spend, voucherPct: industry.defaultVoucherPct };
      });
      const oracle = budget.computeOracle({ industry, scaleMult, calendar, poolM });
      const report = saved({
        ...rule,
        student: budget.simulateHorizon({ industry, scaleMult, calendar, decisions, noiseSeed: 7 }),
        oracle,
        oracleHorizon: budget.simulateHorizon({ industry, scaleMult, calendar, decisions: oracle.spends.map((spend, i) => ({ spend, voucherPct: oracle.vouchers[i] })) }),
        zeroM: budget.zeroPlanValue(industry, scaleMult, calendar),
      });
      // Người dùng đã đổi sang ngành khác sau chiến dịch: vẫn phải dò ra đúng ngành cũ.
      checkCampaign(mmmCampaign(MMM_INDUSTRIES[(k + 1) % MMM_INDUSTRIES.length], 3, report));
      checkLab(`mmm-${industry.id}`, (active) =>
        buildMmmReport(lab('ngan-sach-da-kenh'), { industry, scaleId: 'sme', scaleMult, event: MMM_EVENTS.normal, voucherPct: 10, spend: decisions[1].spend, campaignActive: active, report: active ? null : report, process }));
    }));

  SEM_INDUSTRIES.forEach((ind) =>
    it(`SEM/SEO: ${ind.id}`, () => {
      const calendar = sem.buildCalendar(SEED);
      const paid = semEngine.defaultPaid(ind);
      const seo = semEngine.defaultSeo(ind);
      const decisions = calendar.map(() => ({ paid, seo }));
      const expected = sem.simulateCampaign({ ind, calendar, decisions });
      const report = saved({ ...rule, expected, realized: sem.simulateCampaign({ ind, calendar, decisions, noiseSeed: 7 }), oracle: sem.computeOracle(ind, calendar), zeroM: sem.zeroPlanValue(ind, calendar) });
      checkCampaign(semCampaign(SEM_INDUSTRIES[0], report));
      const args = { ind, paid, seo, auth: expected.finalAuth, market: semEngine.neutralMarket('normal'), evalMonth: 6, process };
      checkLab(`sem-${ind.id}`, (active) => buildSemReport(lab('dau-thau-tim-kiem-seo'), { ...args, campaignActive: active, report: active ? null : report }));
      // Bài lưu từ bản cũ không có quyết định theo quý: vẫn ra báo cáo, kèm lời giải thích.
      const old = { ...report, expected: { ...report.expected, quarters: report.expected.quarters.map((q) => ({ ...q, decision: undefined })) } };
      const doc = buildSemReport(lab('dau-thau-tim-kiem-seo'), { ...args, campaignActive: false, report: old });
      expect(reportHtmlFile(doc)).toContain('phiên bản cũ');
    }));

  CATEGORIES.forEach((cat) =>
    it(`TMĐT: ${cat.id}`, () => {
      const shocks = ecom.buildShocks(SEED);
      const plan = ecomEngine.defaultPlan(cat, 'shopee');
      const decisions = shocks.map(() => plan);
      const report = saved({
        ...rule,
        expected: ecom.simulateCampaign({ cat, shocks, decisions }),
        realized: ecom.simulateCampaign({ cat, shocks, decisions, noiseSeed: 7 }),
        oracle: ecom.computeOracle(cat, shocks, plan),
        zeroM: ecom.zeroPlanValue(cat, shocks),
      });
      checkCampaign(ecomCampaign(CATEGORIES[0], report));
      const ctx = { cat, plan, state: ecomEngine.startState(), market: ecomEngine.neutralMarket('d1111'), leftover: 'clearance' as const };
      checkLab(`ecom-${cat.id}`, (active) => buildEcomReport(lab('san-tmdt-livestream'), { ctx, campaignActive: active, report: active ? null : report, process }));
    }));

  CRM_INDUSTRIES.forEach((ind) =>
    it(`CRM: ${ind.id}`, () => {
      const setup = crm.buildCampaign(SEED);
      const plan = { ...crmEngine.defaultPlan(), holdoutPct: 10 };
      const decisions = setup.events.map((_, m) => ({ plan, ship: m === 1 && setup.ab.some((x) => x.month === m) }));
      const report = saved({
        ...rule,
        expected: crm.simulateCampaign({ ind, setup, decisions }),
        realized: crm.simulateCampaign({ ind, setup, decisions, noiseSeed: 7 }),
        graded: crm.simulateCampaign({ ind, setup, decisions, noHoldout: true }),
        oracle: crm.computeOracle(ind, setup, plan),
        zeroM: crm.zeroValue(ind, setup),
      });
      checkCampaign(crmCampaign(CRM_INDUSTRIES[0], report));
      const ctx = { ind, plan, state: crmEngine.startState(ind), market: crmEngine.neutralMarket() };
      checkLab(`crm-${ind.id}`, (active) => buildCrmReport(lab('crm-giu-chan-ab-test'), { ctx, campaignActive: active, report: active ? null : report, process }));
    }));

  STP_INDUSTRIES.forEach((ind) =>
    it(`STP & 4P: ${ind.id}`, () => {
      const setup = stp.buildCampaign(ind, SEED);
      const plan = stpEngine.legacyPlan(ind);
      const focus = { ...plan, targeting: 'focus' as const, primary: 1, secondary: 2 };
      const plans = setup.events.map((_, q) => (q === 0 ? plan : focus));
      const report = saved({ ...rule, expected: stp.simulateCampaign(ind, setup, plans), realized: stp.simulateCampaign(ind, setup, plans, 7), oracle: stp.computeOracle(ind, setup), baseM: stp.statusQuoValue(ind, setup) });
      checkCampaign(stpCampaign(STP_INDUSTRIES[0], report));
      const ctx = { ind, plan: focus, state: stpEngine.startState(ind), market: stpEngine.neutralMarket(ind, 'normal'), steady: true };
      checkLab(`stp-${ind.id}`, (active) => buildStpReport(lab('chien-luoc-stp-4p'), { ctx, campaignActive: active, report: active ? null : report, process }));
    }));

  PRICING_INDUSTRIES.forEach((ind) =>
    it(`định giá: ${ind.id}`, () => {
      const setup = pricing.buildCampaign(SEED);
      const plan = pricingEngine.legacyPlan(ind);
      const plans = setup.events.map((_, m) => (m === 0 ? plan : { ...plan, promoPct: 0 }));
      const report = saved({ ...rule, rawScore: 40, capped: false, expected: pricing.simulateCampaign(ind, setup, plans), realized: pricing.simulateCampaign(ind, setup, plans, 7), oracle: pricing.computeOracle(ind, setup), baseM: pricing.statusQuoValue(ind, setup) });
      checkCampaign(pricingCampaign(PRICING_INDUSTRIES[0], report));
      const ctx = { ind, plan, state: pricingEngine.startState(ind), market: pricingEngine.neutralMarket(), steady: true };
      checkLab(`pricing-${ind.id}`, (active) => buildPricingReport(lab('dinh-gia-tam-ly'), { ctx, campaignActive: active, report: active ? null : report, process }));
    }));
});

describe('Xuất file', () => {
  const doc: SimReportDoc = {
    title: 'Báo cáo <thử> & "nháy"',
    subtitle: 'x',
    meta: [['a', 'b']],
    fileBase: 'thu',
    lang: 'vi',
    blocks: [
      { t: 'h', text: 'Mục & 1' },
      { t: 'table', table: { title: 'T/[1]*?:', cols: [{ label: 'A' }, { label: 'B', num: true }], rows: [['=1+1', { n: 1.5, s: '1,5 tr' }]] } },
    ],
  };
  it('thoát ký tự đặc biệt trong nội dung người dùng tự nhập', () => {
    const html = reportHtmlFile(withAuthor(doc, { name: '<script>alert(1)</script>', studentId: '', className: '', reflection: 'dòng 1\ndòng 2' }));
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
    expect(html).toContain('dòng 2');
  });
  it('Word và Excel là gói ZIP hợp lệ, có ký tự điều khiển vẫn không hỏng', async () => {
    const odd = withAuthor(doc, { name: 'A\u0000\u000bB', studentId: '', className: '', reflection: '' });
    for (const bytes of [await buildDocx(odd, async () => new Uint8Array()), buildXlsx(odd)]) {
      const text = new TextDecoder().decode(bytes);
      expect(text.startsWith('PK\u0003\u0004')).toBe(true);
      expect(text).toContain('[Content_Types].xml');
      expect(text).not.toMatch(/[\u0000\u000b]B<\//);
    }
  });
});
