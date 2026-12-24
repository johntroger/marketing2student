import { describe, expect, it } from 'vitest';
import { buildPublished, mergeIntoStore, parseFeed, vnDate, weekStart } from './collect-search-trends.mjs';

const xml = `<rss><channel><title>Daily Search Trends</title>
<item><title>chúc giáng sinh</title><ht:approx_traffic>2,000+</ht:approx_traffic><pubDate>Wed, 23 Dec 2026 17:40:00 -0800</pubDate>
<ht:news_item><ht:news_item_title>L&#7901;i ch&uacute;c &amp; thi&#x1EC7;p</ht:news_item_title><ht:news_item_url>https://example.com/a</ht:news_item_url><ht:news_item_source>Báo A</ht:news_item_source></ht:news_item></item>
<item><title><![CDATA[a & b]]></title><ht:approx_traffic>100+</ht:approx_traffic><pubDate>Wed, 23 Dec 2026 06:00:00 -0800</pubDate>
<ht:news_item><ht:news_item_title>x</ht:news_item_title><ht:news_item_url>javascript:alert(1)</ht:news_item_url></ht:news_item></item>
<item><title>no date</title></item></channel></rss>`;

const item = (keyword, traffic, firstSeen) => ({ keyword, traffic, firstSeen, news: [] });

describe('collect-search-trends', () => {
  it('đọc RSS, giải mã ký tự và bỏ liên kết không an toàn', () => {
    const items = parseFeed(xml);
    expect(items.map((i) => [i.keyword, i.traffic])).toEqual([['chúc giáng sinh', 2000], ['a & b', 100]]);
    expect(items[0].news[0].title).toContain('Lời ch');
    expect(items[0].news[0].title).toContain('& thiệp');
    expect(items[1].news).toEqual([]);
  });

  it('tính ngày và tuần theo giờ Việt Nam', () => {
    expect(vnDate('2026-12-23T17:00:00Z')).toBe('2026-12-24');
    expect(weekStart('2026-12-27')).toBe('2026-12-21');
    expect(weekStart('2026-12-28')).toBe('2026-12-28');
  });

  it('gộp từ khóa trùng, giữ lượng tìm kiếm cao nhất, bỏ ngày quá cũ', () => {
    const now = Date.parse('2026-12-24T05:00:00Z');
    const first = mergeIntoStore({ days: { '2026-01-01': [item('cũ', 1, '2026-01-01T00:00:00Z')] } }, [item('Noel', 500, '2026-12-24T01:00:00Z')], now);
    const second = mergeIntoStore(first, [item('noel', 200, '2026-12-24T03:00:00Z')], now);
    expect(Object.keys(second.days)).toEqual(['2026-12-24']);
    expect(second.days['2026-12-24']).toEqual([item('Noel', 500, '2026-12-24T01:00:00Z')]);
  });

  it('chỉ so sánh khi tuần trước đủ dữ liệu', () => {
    const days = {};
    for (let d = 14; d <= 18; d++) days[`2026-12-${d}`] = [item('noel', 100, `2026-12-${d}T01:00:00Z`)];
    days['2026-12-21'] = [item('noel', 1000, '2026-12-21T01:00:00Z'), item('tết', 200, '2026-12-21T01:00:00Z')];
    const [week, before] = buildPublished({ updatedAt: 'x', days }).weeks;
    expect(week.items.map((i) => [i.keyword, i.previousTraffic])).toEqual([['noel', 100], ['tết', 0]]);
    expect(before).toMatchObject({ comparable: false, daysCovered: 5 });
    expect(before.items[0].previousTraffic).toBeNull();
  });

  it('bỏ từ khóa người lớn nhưng giữ từ gần giống', () => {
    const feed = ['phim sex', 'javascript', 'essex'].map((k) => `<item><title>${k}</title><pubDate>Wed, 23 Dec 2026 06:00:00 -0800</pubDate></item>`).join('');
    expect(parseFeed(feed).map((i) => i.keyword)).toEqual(['javascript', 'essex']);
  });

  it('xuất số liệu từng thành phố và bỏ nơi chưa có dữ liệu', () => {
    const news = [1, 2, 3].map((n) => ({ title: `t${n}`, url: 'https://a.vn', source: 'A' }));
    const day = (d) => [{ ...item('noel', 100, `${d}T01:00:00Z`), news }];
    const store = {
      updatedAt: 'x',
      days: { '2026-12-22': day('2026-12-22'), '2026-12-23': day('2026-12-23'), '2026-12-24': day('2026-12-24') },
      regions: { 'VN-HN': { updatedAt: 'y', days: { '2026-12-24': day('2026-12-24') } }, 'VN-DN': { days: {} } },
    };
    const out = buildPublished(store);
    expect(out.days.map((d) => d.items[0].news.length)).toEqual([3, 3, 1]);
    expect(out.weeks[0].items[0].news).toHaveLength(1);
    expect(Object.keys(out.regions)).toEqual(['VN-HN']);
    expect(out.regions['VN-HN']).toMatchObject({ updatedAt: 'y', days: [{ total: 1 }] });
  });

  it('gộp số liệu mới không làm mất số liệu thành phố đã lưu', () => {
    const regions = { 'VN-SG': { days: {} } };
    expect(mergeIntoStore({ days: {}, regions }, [], Date.now()).regions).toBe(regions);
  });
});
