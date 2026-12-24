import { describe, expect, it } from 'vitest';
import { analyze, DEFAULT_INPUT, hhiBounds, matchTrends, triangular, validate, verdict, type AnalysisInput } from '../model';

const make = (p: Partial<AnalysisInput> = {}): AnalysisInput => ({ ...DEFAULT_INPUT, ...p });

describe('phân tích thị trường', () => {
  it('tính quy mô đúng theo phép nhân từng bước', () => {
    const a = analyze(make({ sales: 'offline', ages: ['18-24'], region: 50 }), null);
    // 102 triệu x 9,4% = 9,588 triệu người; x15% có nhu cầu x3 lần x250.000 đ
    expect(a.peopleM).toBeCloseTo(9.588, 6);
    expect(a.base.tamM).toBeCloseTo(9.588 * 0.15 * 3 * 250_000, 3);
    expect(a.base.samM).toBeCloseTo(a.base.tamM / 2, 3);
    expect(a.base.somM).toBeCloseTo(a.base.samM * 0.002, 3);
    expect(a.base.customers * 3 * 250_000).toBeCloseTo(a.base.somM * 1e6, 0);
  });

  it('mức hòa vốn đưa lãi ròng về 0', () => {
    const a = analyze(make(), null);
    const share = a.sensitivity.find((s) => s.id === 'share')!;
    const b = analyze(make({ assumptions: { ...DEFAULT_INPUT.assumptions, share: { value: share.required, certainty: 'guess' } } }), null);
    expect(b.base.netM).toBeCloseTo(0, 6);
  });

  it('cùng đầu vào ra cùng kết quả, giả định kém chắc chắn cho khoảng rộng hơn', () => {
    const a = analyze(make(), null);
    expect(analyze(make(), null).simulation).toEqual(a.simulation);
    const sure = Object.fromEntries(Object.entries(DEFAULT_INPUT.assumptions).map(([k, x]) => [k, { ...x, certainty: 'measured' }])) as AnalysisInput['assumptions'];
    const b = analyze(make({ assumptions: sure }), null);
    const width = (x: typeof a) => x.simulation.som.p90 - x.simulation.som.p10;
    expect(width(b)).toBeLessThan(width(a) / 2);
    expect(b.simulation.som.p50 / b.base.somM).toBeCloseTo(1, 1);
  });

  it('phân phối tam giác nằm trong khoảng', () => {
    expect(triangular(0, 1, 2, 5)).toBe(1);
    expect(triangular(1, 1, 2, 5)).toBe(5);
    expect(triangular(0.25, 1, 2, 5)).toBeCloseTo(2, 9);
  });

  it('chặn hai đầu HHI', () => {
    expect(hhiBounds([50, 50])).toEqual({ low: 5000, high: 5000, known: 100 });
    // Còn lại 40%: tệ nhất là hai doanh nghiệp 20%
    expect(hhiBounds([40, 20])).toEqual({ low: 2000, high: 2800, known: 60 });
  });

  it('so tăng trưởng với đúng mốc của ngành và kênh', () => {
    expect(analyze(make({ growth: 45.16 }), null).shareShift).toBeCloseTo(0, 9);
    expect(analyze(make({ sales: 'offline' }), null).benchmark).toBe(13.2);
    expect(analyze(make({ industry: 'travel' }), null).benchmark).toBe(18.5);
    expect(analyze(make({ industry: 'dining' }), null).categoryYearM).toBeNull();
    expect(analyze(make({ industry: 'womenswear' }), null).leader?.platform).toBe('TikTok Shop');
  });

  it('khớp từ khóa trọn từ, phân biệt dấu khi người dùng gõ có dấu', () => {
    const item = (keyword: string, traffic: number) => ({ keyword, traffic, firstSeen: '', news: [] });
    const trends = { updatedAt: '', weeks: [], days: [{ date: '2026-12-24', total: 3, items: [item('kem chống nắng', 500), item('bạn thân', 200), item('chống nóng', 100)] }] };
    expect(matchTrends('chống nắng', trends).hits.map((h) => h.keyword)).toEqual(['kem chống nắng']);
    expect(matchTrends('ban than', trends).hits).toHaveLength(1);
    expect(matchTrends('bán', trends).hits).toHaveLength(0);
    expect(matchTrends(' , ', trends).hits).toHaveLength(0);
  });

  it('tỷ trọng ngân sách cộng đủ 100 và kết luận theo xác suất', () => {
    for (const goal of ['awareness', 'sales', 'leads', 'retention'] as const) {
      expect(analyze(make({ goal }), null).split.reduce((x, y) => x + y, 0)).toBe(100);
    }
    expect(verdict(analyze(make({ budgetM: 1_000_000 }), null))).toBe('rework');
    expect(verdict(analyze(make({ budgetM: 10, fixedM: 0 }), null))).toBe('test');
  });

  it('báo lỗi đầu vào', () => {
    expect(validate(make())).toEqual([]);
    expect(validate(make({ ages: [], price: NaN }))).toEqual(['ages', 'price']);
    expect(validate(make({ competitors: [{ name: '', price: null, share: 70 }, { name: '', price: 0, share: 40 }] }))).toEqual(['competitorPrice', 'competitorShare']);
  });
});
