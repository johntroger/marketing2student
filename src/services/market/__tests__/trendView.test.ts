import { describe, expect, it } from 'vitest';
import type { PlaceTrends, TrendItem } from '../searchTrends';
import { newer } from '../searchTrends';
import { SEASONS, upcomingSeasons } from '../seasons';
import { classify, TOPICS } from '../trendTopics';
import { buildRows, defaultPeriod, embedUrl, filterRows, parseTerms, toCsv } from '../trendView';

const news = (...titles: string[]) => titles.map((title) => ({ title, url: 'https://a.vn', source: 'A' }));
const item = (keyword: string, traffic: number, n: TrendItem['news'] = []): TrendItem => ({ keyword, traffic, firstSeen: '2026-12-24T01:00:00Z', news: n });

describe('phân loại từ khóa', () => {
  it.each([
    ['xăng', [], 'money', 'ok'],
    ['al-ahli saudi đấu với al-nassr', [], 'sports', 'ok'],
    ['xsmb', [], 'lottery', 'avoid'],
    ['lời chúc giáng sinh', [], 'festival', 'ok'],
    ['rs-28 sarmat', ['Tên lửa hạt nhân Sarmat'], 'accident', 'avoid'],
    ['phương mỹ chi', [], 'entertainment', 'ok'],
    ['mỹ phẩm', [], 'shopping', 'ok'],
    ['tuấn hưng', ['Ca sĩ Tuấn Hưng qua đời'], 'accident', 'avoid'],
    ['ai là triệu phú', [], 'other', 'care'],
    ['x', [], 'other', 'care'],
  ])('%s', (keyword, titles, topic, safety) => {
    expect(classify({ keyword, news: news(...titles) })).toEqual({ topic, safety });
  });

  it('mỗi từ điển không trùng lặp trong cùng chủ đề', () => {
    TOPICS.forEach((t) => expect(new Set(t.terms).size, t.id).toBe(t.terms.length));
  });
});

describe('danh sách xu hướng', () => {
  const place: PlaceTrends = {
    updatedAt: '2026-12-24T02:00:00Z',
    days: [
      { date: '2026-12-24', total: 1, items: [item('Noel', 500)] },
      { date: '2026-12-23', total: 2, items: [item('noel', 200, news('Giáng sinh ở Hà Nội')), item('giá vàng', 1000)] },
    ],
    weeks: [{ start: '2026-12-21', end: '2026-12-27', daysCovered: 2, comparable: false, total: 1, items: [{ keyword: 'noel', days: 2, traffic: 500, previousTraffic: null }] }],
  };

  it('ngày mới còn ít từ khóa thì mở ngày trước', () => {
    expect(defaultPeriod(place)).toEqual({ kind: 'day', date: '2026-12-23' });
    expect(defaultPeriod({ ...place, days: place.days.slice(0, 1) })).toEqual({ kind: 'day', date: '2026-12-24' });
  });

  it('gộp lịch sử và tin qua các ngày, kể cả khi xem theo tuần', () => {
    const [row] = buildRows(place, { kind: 'day', date: '2026-12-24' });
    expect(row.history).toEqual([{ date: '2026-12-23', traffic: 200 }, { date: '2026-12-24', traffic: 500 }]);
    expect(row.news).toHaveLength(1);
    expect(buildRows(place, { kind: 'week', start: '2026-12-21' })[0]).toMatchObject({ topic: 'festival', firstSeen: null });
  });

  it('lọc không dấu, có dấu và theo mức an toàn', () => {
    const rows = buildRows(place, { kind: 'day', date: '2026-12-23' });
    const f = { topic: null, usableOnly: false, query: '', sort: 'traffic' as const };
    expect(filterRows(rows, f).map((r) => r.keyword)).toEqual(['giá vàng', 'noel']);
    expect(filterRows(rows, { ...f, query: 'gia vang' })).toHaveLength(1);
    expect(filterRows(rows, { ...f, query: 'giã vàng' })).toHaveLength(0);
    expect(filterRows(rows, { ...f, query: 'ha noi' })).toHaveLength(1);
  });

  it('chọn bản dữ liệu mới hơn', () => {
    const old = { ...place, updatedAt: '2026-12-24T01:00:00Z' };
    expect(newer(old, place)).toBe(place);
    expect(newer(place, old)).toBe(place);
    expect(newer(null, old)).toBe(old);
  });
});

it('CSV thoát dấu và chặn công thức', () => {
  expect(toCsv([['=1+1', 'a,b', 'c"d', 5]])).toBe("\ufeff'=1+1,\"a,b\",\"c\"\"d\",5");
});

it('tách từ khóa và tạo liên kết nhúng', () => {
  expect(parseTerms(' a , A;b\nc,d,e,f')).toEqual(['a', 'b', 'c', 'd', 'e']);
  const url = new URL(embedUrl('TIMESERIES', ['trà & sữa'], 'VN-HN', 'today 12-m', 'zh'));
  expect(JSON.parse(url.searchParams.get('req')!).comparisonItem).toEqual([{ keyword: 'trà & sữa', geo: 'VN-HN', time: 'today 12-m' }]);
  expect(url.searchParams.get('hl')).toBe('zh-CN');
});

it('lịch mùa vụ: đúng thứ tự, qua năm mới, đánh dấu dịp cần làm ngay', () => {
  const list = upcomingSeasons('2026-12-26', 20);
  expect(list).toHaveLength(SEASONS.length);
  expect(list[0]).toMatchObject({ date: '2027-02-06', start: '2026-12-12', started: true, daysLeft: 42 });
  expect(list[list.length - 1]).toMatchObject({ date: '2027-12-25', started: false });
  expect(upcomingSeasons('2026-12-25', 1)[0]).toMatchObject({ daysLeft: 0 });
});
