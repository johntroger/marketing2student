import { describe, expect, it } from 'vitest';
import {
  buildBalancedRelatedGraph,
  buildCrossSiloLinks,
  buildEntityLexicon,
  buildEntityTrie,
  linkifyHtml,
  type GraphNode,
  type LexiconSourceData,
} from '../internalLinkEngine';

const SAMPLE_SOURCES: LexiconSourceData = {
  categories: [
    { slug: 'seo-content-marketing', name: 'SEO & Content Marketing', nameEn: 'SEO & Content Marketing', nameZh: 'SEO 与内容营销' },
    { slug: 'do-luong-marketing', name: 'Đo lường & Phân tích dữ liệu', nameEn: 'Marketing Analytics', nameZh: '营销数据分析' },
  ],
  tools: [
    { slug: 'semrush', name: 'Semrush: All-in-one SEO Suite', isAiTool: false, featured: true },
    { slug: 'ahrefs', name: 'Ahrefs', isAiTool: false, featured: true },
    { slug: 'n8n', name: 'n8n', isAiTool: true, featured: true },
    { slug: 'word-trap', name: 'Word', isAiTool: false, featured: true },
    { slug: 'continue-trap', name: 'Continue', isAiTool: true, featured: true },
    { slug: 'google-analytics-4', name: 'GA4', isAiTool: false, featured: true },
  ],
  caseStudies: [
    { slug: 'vinamilk-rebrand', brand: 'Vinamilk', outcome: 'iconic_success' },
  ],
  agencies: [
    { slug: 'ogilvy-vietnam', name: 'Ogilvy Vietnam', featured: true },
  ],
};

describe('Tầng 1: HTML AST Safe Auto-Linker, Stoplist & Thuần ngôn ngữ', () => {
  it('chỉ gắn link trong <p>/<li>, bỏ qua heading/code/strong/URL/tên miền/stoplist và tuân thủ ngân sách', () => {
    const entries = buildEntityLexicon(SAMPLE_SOURCES, 'vi');
    const trie = buildEntityTrie(entries);

    const html = [
      '<h2>Hướng dẫn Semrush và GA4 chuẩn SEO</h2>',
      '<p><strong>Semrush:</strong> truy cập https://semrush.com hoặc chạy lệnh <code>--n8n</code> và mở file ahrefs.com để xem dữ liệu.</p>',
      '<p>Đội ngũ dùng Semrush để nghiên cứu từ khóa, kết hợp GA4 và Semantic SEO &amp; Topic Cluster. Từ Continue và Word không được gắn link. Lặp lại Semrush lần hai cũng không gắn thêm.</p>',
      '<ul><li><strong>Ghi chú:</strong> Nên thử nghiệm thêm Ahrefs, Vinamilk và Ogilvy Vietnam khi học.</li></ul>',
    ].join('');

    const res = linkifyHtml(html, trie, {
      selfPath: '/bai-viet-test',
      lang: 'vi',
      maxLinksPerDoc: 4,
      maxLinksPerBlock: 2,
    });

    // Không gắn link trong <h2>, <code>, <strong>
    expect(res.html).toContain('<h2>Hướng dẫn Semrush và GA4 chuẩn SEO</h2>');
    expect(res.html).toContain('<strong>Semrush:</strong>');
    expect(res.html).toContain('<code>--n8n</code>');
    // Không gắn link vào URL hoặc tên miền
    expect(res.html).toContain('https://semrush.com');
    expect(res.html).toContain('ahrefs.com');
    // Không gắn từ stoplist (Continue, Word)
    expect(res.html).not.toContain('word-trap');
    expect(res.html).not.toContain('continue-trap');
    // Giữ nguyên HTML entity
    expect(res.html).toContain('&amp;');
    // Không vượt ngân sách
    expect(res.linksAdded).toBeLessThanOrEqual(4);
    expect(res.linksAdded).toBeGreaterThanOrEqual(2);
    // First-occurrence-only: mỗi đích chỉ xuất hiện tối đa 1 lần
    expect(new Set(res.targets).size).toBe(res.targets.length);
  });

  it('không bao giờ tự trỏ về chính mình (No Self-Link) và bỏ qua đích đã có <a> sẵn', () => {
    const entries = buildEntityLexicon(SAMPLE_SOURCES, 'vi');
    const trie = buildEntityTrie(entries);
    const html = '<p>Xem thêm <a href="/cong-cu/ahrefs">tài liệu này</a> trước khi dùng Ahrefs và Semrush.</p>';

    const res = linkifyHtml(html, trie, {
      selfPath: '/cong-cu/semrush',
      lang: 'vi',
      maxLinksPerDoc: 4,
    });

    expect(res.targets).not.toContain('/cong-cu/semrush');
    expect(res.targets).not.toContain('/cong-cu/ahrefs');
    expect(res.linksAdded).toBe(0);
  });

  it('đảm bảo thuần ngôn ngữ cho VI, EN và ZH + gắn đúng tiền tố URL', () => {
    const vnRe = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
    const cjkRe = /[\u4e00-\u9fff]/;

    const enLexicon = buildEntityLexicon(SAMPLE_SOURCES, 'en');
    for (const e of enLexicon) {
      expect(vnRe.test(e.term)).toBe(false);
      expect(cjkRe.test(e.term)).toBe(false);
    }

    const zhLexicon = buildEntityLexicon(SAMPLE_SOURCES, 'zh');
    for (const e of zhLexicon) {
      expect(vnRe.test(e.term)).toBe(false);
    }

    const enRes = linkifyHtml('<p>Use Semrush and Semantic SEO for growth.</p>', buildEntityTrie(enLexicon), {
      selfPath: '/test',
      lang: 'en',
    });
    expect(enRes.html).toContain('href="/en/cong-cu/semrush"');

    const zhRes = linkifyHtml('<p>使用内容营销和 Semrush 提升自然流量。</p>', buildEntityTrie(zhLexicon), {
      selfPath: '/test',
      lang: 'zh',
    });
    expect(zhRes.html).toContain('href="/zh/category/seo-content-marketing"');
  });
});

describe('Tầng 2: Cân bằng Đồ thị, Zero-Orphan & Mở rộng Tương lai', () => {
  function makeSampleNodes(count: number): GraphNode[] {
    const groups = ['seo', 'ads', 'brand', 'analytics'];
    const topics = [
      'keyword backlink onpage technical crawl schema',
      'facebook tiktok roas cpa bidding campaign creative',
      'positioning awareness storytelling identity consumer insight',
      'ga4 gtm conversion funnel attribution cohort retention',
    ];
    return Array.from({ length: count }, (_, i) => {
      const g = i % groups.length;
      return {
        id: `doc-${i}`,
        group: groups[g],
        facets: [groups[g], `tier-${i % 3}`],
        quality: i < 3 ? 1.0 : 0.2,
        fields: [
          { text: `Guide ${i} ${groups[g]} ${topics[g]}`, weight: 3.0 },
          { text: `Detailed playbook ${topics[g]} variant-${i % 7}`, weight: 1.5 },
        ],
      };
    });
  }

  it('đạt 0 trang mồ côi (minInDegree >= 2), không self-link và 100% tất định giữa 2 lần chạy', () => {
    const nodes = makeSampleNodes(40);
    const run1 = buildBalancedRelatedGraph(nodes, { k: 4, minInDegree: 2, lambda: 2.0 });
    const run2 = buildBalancedRelatedGraph(nodes, { k: 4, minInDegree: 2, lambda: 2.0 });

    expect(run1.stats.zeroInDegreeCount).toBe(0);
    expect(run1.stats.minInDegree).toBeGreaterThanOrEqual(2);
    expect(run1.stats.totalEdges).toBe(40 * 4);

    for (const node of nodes) {
      const list1 = run1.links.get(node.id)!;
      const list2 = run2.links.get(node.id)!;
      expect(list1).toEqual(list2);
      expect(list1).not.toContain(node.id);
      expect(new Set(list1).size).toBe(list1.length);
    }
  });

  it('Future Content Test: thêm 1 trang ngách mới sẽ tự động có đủ K link ra VÀ nhận >= 2 link vào', () => {
    const nodes = makeSampleNodes(30);
    const nicheNode: GraphNode = {
      id: 'brand-new-niche-2027',
      group: 'analytics',
      facets: ['analytics', 'quantum-attribution'],
      quality: 0.1,
      fields: [
        { text: 'Quantum Attribution Modeling with GA4 Server-Side Tracking', weight: 3.0 },
        { text: 'Experimental cohort measurement and conversion telemetry', weight: 1.5 },
      ],
    };

    const res = buildBalancedRelatedGraph([...nodes, nicheNode], { k: 4, minInDegree: 2, lambda: 2.0 });

    expect(res.links.get(nicheNode.id)?.length).toBe(4);
    expect(res.inDegree.get(nicheNode.id)).toBeGreaterThanOrEqual(2);
    expect(res.stats.zeroInDegreeCount).toBe(0);
  });

  it('Cross-Silo Bridges ưu tiên liên kết thủ công và tự động điền đủ số lượng bằng Unified TF-IDF', () => {
    const sources = [
      { id: 'case-1', mappedGroup: 'seo', fields: [{ text: 'Case study Semantic SEO with Semrush', weight: 3 }] },
      { id: 'case-2', mappedGroup: 'ads', fields: [{ text: 'Performance ROAS campaign on Meta Ads', weight: 3 }] },
    ];
    const targets = [
      { id: 'tool-semrush', shortName: 'Semrush', mappedGroup: 'seo', fields: [{ text: 'Semrush SEO keyword tool', weight: 3 }] },
      { id: 'tool-ahrefs', shortName: 'Ahrefs', mappedGroup: 'seo', fields: [{ text: 'Ahrefs backlink SEO tool', weight: 3 }] },
      { id: 'tool-meta', shortName: 'Meta Ads Manager', mappedGroup: 'ads', fields: [{ text: 'Meta Ads ROAS bidding tool', weight: 3 }] },
    ];

    const map = buildCrossSiloLinks(sources, targets, {
      k: 2,
      manualIds: (id) => (id === 'case-1' ? ['tool-ahrefs'] : undefined),
    });

    expect(map.get('case-1')?.[0]).toBe('tool-ahrefs');
    expect(map.get('case-1')).toContain('tool-semrush');
    expect(map.get('case-2')?.[0]).toBe('tool-meta');
  });
});
