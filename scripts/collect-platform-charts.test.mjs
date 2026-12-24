import { describe, expect, it } from 'vitest';
import { parseApps, parseVideos, rankApps } from './collect-platform-charts.mjs';

const app = (id) => ({ id, name: `App ${id}`, artist: 'A', url: `https://apps.apple.com/vn/app/x/id${id}` });
const ranks = (r) => r.items.map((i) => [i.id, i.rank, i.previousRank]);

describe('collect-platform-charts', () => {
  it('bỏ mục thiếu dữ liệu hoặc liên kết lạ, báo lỗi khi rỗng', () => {
    const good = { id: 1, name: 'Zalo', artistName: 'VNG', url: 'https://apps.apple.com/vn/app/zalo/id1' };
    expect(parseApps({ feed: { results: [good, { ...good, url: 'javascript:1' }] } })).toHaveLength(1);
    expect(() => parseApps({})).toThrow();
    expect(parseVideos({ items: [{ id: 'abcDEF12345', snippet: { title: 'T', channelTitle: 'C' }, statistics: { viewCount: '12' } }] })[0].views).toBe(12);
    expect(() => parseVideos({ error: {} })).toThrow();
  });

  it('so hạng với ngày trước, giữ nguyên mốc so sánh trong cùng ngày', () => {
    const first = rankApps(undefined, [app('1'), app('2')], Date.parse('2026-12-23T12:00:00Z'));
    expect(ranks(first)).toEqual([['1', 1, null], ['2', 2, null]]);
    const morning = rankApps(first, [app('2'), app('3')], Date.parse('2026-12-24T00:30:00Z'));
    expect(ranks(morning)).toEqual([['2', 1, 2], ['3', 2, 0]]);
    const evening = rankApps(morning, [app('3'), app('1')], Date.parse('2026-12-24T12:30:00Z'));
    expect(ranks(evening)).toEqual([['3', 1, 0], ['1', 2, 1]]);
  });
});
