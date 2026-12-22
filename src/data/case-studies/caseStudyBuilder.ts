import type {
  CaseStudyAcademicCategoryId,
  CaseStudyDilemmaOption,
  CaseStudyMetric,
  CaseStudyOutcome,
  CaseStudyScope,
  MarketingCaseStudy,
} from '../../types';

export interface LocalizedText {
  vi: string;
  en: string;
  zh: string;
}

export interface CaseStudySeedMetric {
  label: LocalizedText;
  value: string;
  note?: LocalizedText;
}

export interface CaseStudySeed {
  id: number;
  slug: string;
  brand: string;
  scope: CaseStudyScope;
  outcome: CaseStudyOutcome;
  eraOrYear: string;
  milestoneYear: number;
  academicCategorySlug: CaseStudyAcademicCategoryId;
  country: LocalizedText;
  industry: LocalizedText;
  title: LocalizedText;
  headlineMetric: LocalizedText;
  summary: LocalizedText;
  frameworks: string[];
  metrics: [CaseStudySeedMetric, CaseStudySeedMetric, CaseStudySeedMetric];
  context: LocalizedText;
  insight: LocalizedText;
  strategy: LocalizedText;
  impact: LocalizedText;
  lesson: LocalizedText;
  source: {
    title: string;
    publisher: string;
    year: string;
    url: string;
  };
  verifiedAt?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildMetrics(metrics: CaseStudySeedMetric[], lang: 'vi' | 'en' | 'zh'): CaseStudyMetric[] {
  return metrics.map((m) => ({
    label: m.label[lang],
    value: m.value,
    ...(m.note ? { note: m.note[lang] } : {}),
  }));
}

function buildDilemma(seed: CaseStudySeed, lang: 'vi' | 'en' | 'zh'): {
  situationPrompt: string;
  options: CaseStudyDilemmaOption[];
} {
  const isFailure = seed.outcome === 'classic_failure';
  const fw = seed.frameworks.slice(0, 2).join(', ');
  const brand = seed.brand;

  if (lang === 'en') {
    if (isFailure) {
      return {
        situationPrompt: `As CMO of ${brand} during ${seed.eraOrYear}, pressure mounts to accelerate growth or defend market position under intense scrutiny. Which strategic path do you choose?`,
        options: [
          {
            id: 'A',
            label: `Double down on aggressive rollout without validating core customer fit or risk controls (${fw}).`,
            rationale: `This mirrors the actual misstep documented in this case: ${seed.lesson.en}`,
            isActualChoice: true,
          },
          {
            id: 'B',
            label: `Run disciplined market testing, protect brand equity and trust, and validate unit economics before scaling.`,
            rationale: `Preventive discipline avoids irreversible reputational or financial fallout by grounding strategy in verified customer behavior.`,
            isActualChoice: false,
          },
          {
            id: 'C',
            label: `Freeze all strategic adaptation and cut brand communication entirely.`,
            rationale: `Complete inaction surrenders momentum to agile rivals while leaving underlying structural issues unresolved.`,
            isActualChoice: false,
          },
        ],
      };
    }
    return {
      situationPrompt: `Imagine leading Marketing for ${brand} in ${seed.eraOrYear} inside the ${seed.industry.en} category. Which strategic bet best unlocks durable competitive advantage?`,
      options: [
        {
          id: 'A',
          label: `Compete primarily through short-term price discounts and generic category claims.`,
          rationale: `Price wars erode margin and fail to build distinctive brand equity or lasting customer loyalty.`,
          isActualChoice: false,
        },
        {
          id: 'B',
          label: `Execute a differentiated strategy anchored in ${fw}: ${seed.strategy.en}`,
          rationale: `Actual choice executed by ${brand}. ${seed.impact.en}`,
          isActualChoice: true,
        },
        {
          id: 'C',
          label: `Copy the market leader's messaging and channel mix without adapting to customer tension.`,
          rationale: `Me-too execution makes a brand invisible and reinforces the incumbent's existing advantage.`,
          isActualChoice: false,
        },
      ],
    };
  }

  if (lang === 'zh') {
    if (isFailure) {
      return {
        situationPrompt: `假设你在 ${seed.eraOrYear} 担任 ${brand} 的 CMO，面对增长压力与行业剧变，你会选择哪条战略路径？`,
        options: [
          {
            id: 'A',
            label: `在未充分验证核心客群契合度与风控机制前激进推进（涉及 ${fw}）。`,
            rationale: `这正是本案例中的实际失误：${seed.lesson.zh}`,
            isActualChoice: true,
          },
          {
            id: 'B',
            label: `先开展严谨的小范围市场验证，守住品牌信任与 Unit Economics，再逐步放量。`,
            rationale: `稳健验证能够避免不可逆的声誉与财务损失，让决策回归真实消费者行为。`,
            isActualChoice: false,
          },
          {
            id: 'C',
            label: `完全暂停所有战略调整并大幅削减品牌沟通。`,
            rationale: `消极停滞会把市场份额拱手让给灵活的竞争对手，也无法解决根本问题。`,
            isActualChoice: false,
          },
        ],
      };
    }
    return {
      situationPrompt: `假设你在 ${seed.eraOrYear} 负责 ${brand}（${seed.industry.zh}）的市场战略。哪项决策最能建立长期竞争壁垒？`,
      options: [
        {
          id: 'A',
          label: `主要依靠短期降价促销与同质化的品类宣传来争夺流量。`,
          rationale: `价格战会侵蚀利润率，难以沉淀独特的品牌资产与长期忠诚度。`,
          isActualChoice: false,
        },
        {
          id: 'B',
          label: `围绕 ${fw} 执行差异化战略：${seed.strategy.zh}`,
          rationale: `${brand} 的实际选择。${seed.impact.zh}`,
          isActualChoice: true,
        },
        {
          id: 'C',
          label: `直接复制行业领导者的信息与渠道组合，不做本土化或洞察区隔。`,
          rationale: `模仿策略难以突破消费者心智，反而强化了龙头品牌的既有优势。`,
          isActualChoice: false,
        },
      ],
    };
  }

  // vi
  if (isFailure) {
    return {
      situationPrompt: `Giả sử bạn là CMO của ${brand} trong giai đoạn ${seed.eraOrYear}, chịu áp lực tăng trưởng nóng hoặc khủng hoảng truyền thông. Bạn chọn hướng xử lý nào?`,
      options: [
        {
          id: 'A',
          label: `Triển khai ồ ạt thiếu kiểm chứng nhu cầu lõi hoặc bỏ qua quản trị rủi ro (${fw}).`,
          rationale: `Đây chính là sai lầm thực tế trong case study này: ${seed.lesson.vi}`,
          isActualChoice: true,
        },
        {
          id: 'B',
          label: `Thử nghiệm thị trường có kiểm soát, bảo vệ niềm tin thương hiệu và kiểm chứng Unit Economics trước khi mở rộng.`,
          rationale: `Kỷ luật kiểm chứng giúp ngăn ngừa thiệt hại lớn về uy tín lẫn tài chính.`,
          isActualChoice: false,
        },
        {
          id: 'C',
          label: `Đóng băng toàn bộ chiến lược và ngừng giao tiếp với khách hàng.`,
          rationale: `Thụ động hoàn toàn làm mất thị phần vào tay đối thủ mà không giải quyết gốc rễ vấn đề.`,
          isActualChoice: false,
        },
      ],
    };
  }

  return {
    situationPrompt: `Bạn giữ vai trò Giám đốc Marketing của ${brand} (${seed.industry.vi}) giai đoạn ${seed.eraOrYear}. Phương án nào tạo ra lợi thế cạnh tranh bền vững nhất?`,
    options: [
      {
        id: 'A',
        label: `Chạy đua giảm giá ngắn hạn và dùng thông điệp chung chung giống đối thủ.`,
        rationale: `Cuộc chiến giá bào mòn biên lợi nhuận và không xây dựng được tài sản thương hiệu dài hạn.`,
        isActualChoice: false,
      },
      {
        id: 'B',
        label: `Thực thi chiến lược khác biệt dựa trên ${fw}: ${seed.strategy.vi}`,
        rationale: `Lựa chọn thực tế của ${brand}. ${seed.impact.vi}`,
        isActualChoice: true,
      },
      {
        id: 'C',
        label: `Sao chép nguyên mẫu thông điệp và kênh phân phối của thương hiệu dẫn đầu.`,
        rationale: `Cách làm bắt chước khiến thương hiệu mờ nhạt và vô tình củng cố vị thế của người dẫn đầu.`,
        isActualChoice: false,
      },
    ],
  };
}

function buildApaReference(seed: CaseStudySeed): string {
  return `${seed.source.publisher}. (${seed.source.year}). ${seed.source.title}. ${seed.source.url}`;
}

export function buildCaseStudy(seed: CaseStudySeed): MarketingCaseStudy {
  const verifiedAt = seed.verifiedAt ?? '2026-12-22';
  const fwListVi = seed.frameworks.map((f) => `<li><strong>${escapeHtml(f)}</strong></li>`).join('');
  const fwListEn = seed.frameworks.map((f) => `<li><strong>${escapeHtml(f)}</strong></li>`).join('');
  const fwListZh = seed.frameworks.map((f) => `<li><strong>${escapeHtml(f)}</strong></li>`).join('');

  const keyMetricsVi = buildMetrics(seed.metrics, 'vi');
  const keyMetricsEn = buildMetrics(seed.metrics, 'en');
  const keyMetricsZh = buildMetrics(seed.metrics, 'zh');

  const apa = buildApaReference(seed);

  return {
    id: seed.id,
    slug: seed.slug,
    title: seed.title.vi,
    titleEn: seed.title.en,
    titleZh: seed.title.zh,
    brand: seed.brand,
    countryOrRegion: seed.country.vi,
    countryOrRegionEn: seed.country.en,
    countryOrRegionZh: seed.country.zh,
    industry: seed.industry.vi,
    industryEn: seed.industry.en,
    industryZh: seed.industry.zh,
    scope: seed.scope,
    outcome: seed.outcome,
    eraOrYear: seed.eraOrYear,
    milestoneYear: seed.milestoneYear,
    academicCategorySlug: seed.academicCategorySlug,
    frameworksUsed: seed.frameworks,
    headlineMetric: seed.headlineMetric.vi,
    headlineMetricEn: seed.headlineMetric.en,
    headlineMetricZh: seed.headlineMetric.zh,
    keyMetrics: keyMetricsVi,
    keyMetricsEn,
    keyMetricsZh,
    executiveSummary: seed.summary.vi,
    executiveSummaryEn: seed.summary.en,
    executiveSummaryZh: seed.summary.zh,
    contextHtml: `<p>${escapeHtml(seed.context.vi)}</p><p><strong>Thị trường &amp; Giai đoạn:</strong> ${escapeHtml(seed.country.vi)} (${escapeHtml(seed.eraOrYear)}) — Ngành <strong>${escapeHtml(seed.industry.vi)}</strong>.</p>`,
    insightAnatomy: {
      observation: seed.context.vi,
      tension: seed.insight.vi,
      consumerTruth: `<strong>${escapeHtml(seed.brand)}:</strong> ${escapeHtml(seed.lesson.vi)}`,
    },
    cmoDilemma: buildDilemma(seed, 'vi'),
    strategyAndExecutionHtml: `<p>${escapeHtml(seed.strategy.vi)}</p><h3>Mô hình học thuật &amp; đòn bẩy chính</h3><ul>${fwListVi}</ul>`,
    resultsAndImpactHtml: `<p>${escapeHtml(seed.impact.vi)}</p><ul>${keyMetricsVi
      .map((m) => `<li><strong>${escapeHtml(m.label)}:</strong> ${escapeHtml(m.value)}${m.note ? ` — ${escapeHtml(m.note)}` : ''}</li>`)
      .join('')}</ul>`,
    criticalReviewHtml: `<p><strong>Bài học cốt lõi &amp; phản biện:</strong> ${escapeHtml(seed.lesson.vi)}</p>`,
    studentToolkit: {
      slideOutline: [
        `Slide 1: Bối cảnh ${seed.brand} (${seed.eraOrYear}) & Bài toán tại ${seed.country.vi}`,
        `Slide 2: Giải phẫu Insight & Điểm nghẽn thị trường ngành ${seed.industry.vi}`,
        `Slide 3: Chiến lược trọng tâm (${seed.frameworks.slice(0, 2).join(' + ')})`,
        `Slide 4: Kết quả đo lường — ${seed.headlineMetric.vi}`,
        `Slide 5: Phản biện & Ứng dụng cho doanh nghiệp Việt Nam`,
      ],
      discussionQuestions: [
        `Yếu tố nào trong chiến lược của ${seed.brand} (${seed.frameworks[0]}) mang tính quyết định nhất và có thể nhân bản sang ngành khác?`,
        `Nếu đặt bối cảnh ${seed.brand} vào thị trường cạnh tranh hiện nay, bạn sẽ điều chỉnh điểm gì để tránh rủi ro hoặc tối ưu hiệu quả?`,
      ],
      apaReference: apa,
    },
    localizedBody: {
      en: {
        title: seed.title.en,
        executiveSummary: seed.summary.en,
        industry: seed.industry.en,
        countryOrRegion: seed.country.en,
        frameworksUsed: seed.frameworks,
        keyMetrics: keyMetricsEn,
        contextHtml: `<p>${escapeHtml(seed.context.en)}</p><p><strong>Market &amp; Period:</strong> ${escapeHtml(seed.country.en)} (${escapeHtml(seed.eraOrYear)}) — <strong>${escapeHtml(seed.industry.en)}</strong>.</p>`,
        insightAnatomy: {
          observation: seed.context.en,
          tension: seed.insight.en,
          consumerTruth: `<strong>${escapeHtml(seed.brand)}:</strong> ${escapeHtml(seed.lesson.en)}`,
        },
        cmoDilemma: buildDilemma(seed, 'en'),
        strategyAndExecutionHtml: `<p>${escapeHtml(seed.strategy.en)}</p><h3>Core Marketing Frameworks &amp; Levers</h3><ul>${fwListEn}</ul>`,
        resultsAndImpactHtml: `<p>${escapeHtml(seed.impact.en)}</p><ul>${keyMetricsEn
          .map((m) => `<li><strong>${escapeHtml(m.label)}:</strong> ${escapeHtml(m.value)}${m.note ? ` — ${escapeHtml(m.note)}` : ''}</li>`)
          .join('')}</ul>`,
        criticalReviewHtml: `<p><strong>Critical Takeaway:</strong> ${escapeHtml(seed.lesson.en)}</p>`,
        studentToolkit: {
          slideOutline: [
            `Slide 1: ${seed.brand} (${seed.eraOrYear}) Context & ${seed.country.en} Market Challenge`,
            `Slide 2: Consumer Insight & Tension in ${seed.industry.en}`,
            `Slide 3: Core Strategy (${seed.frameworks.slice(0, 2).join(' + ')})`,
            `Slide 4: Key Results — ${seed.headlineMetric.en}`,
            `Slide 5: Critical Review & Playbook Takeaways`,
          ],
          discussionQuestions: [
            `Which element of ${seed.brand}'s ${seed.frameworks[0]} approach drove the biggest competitive edge, and can it transfer to other industries?`,
            `How would you adapt ${seed.brand}'s playbook for today's digital-first market conditions?`,
          ],
          apaReference: apa,
        },
      },
      zh: {
        title: seed.title.zh,
        executiveSummary: seed.summary.zh,
        industry: seed.industry.zh,
        countryOrRegion: seed.country.zh,
        frameworksUsed: seed.frameworks,
        keyMetrics: keyMetricsZh,
        contextHtml: `<p>${escapeHtml(seed.context.zh)}</p><p><strong>市场与时期：</strong>${escapeHtml(seed.country.zh)}（${escapeHtml(seed.eraOrYear)}）— <strong>${escapeHtml(seed.industry.zh)}</strong>。</p>`,
        insightAnatomy: {
          observation: seed.context.zh,
          tension: seed.insight.zh,
          consumerTruth: `<strong>${escapeHtml(seed.brand)}：</strong>${escapeHtml(seed.lesson.zh)}`,
        },
        cmoDilemma: buildDilemma(seed, 'zh'),
        strategyAndExecutionHtml: `<p>${escapeHtml(seed.strategy.zh)}</p><h3>核心营销模型与执行杠杆</h3><ul>${fwListZh}</ul>`,
        resultsAndImpactHtml: `<p>${escapeHtml(seed.impact.zh)}</p><ul>${keyMetricsZh
          .map((m) => `<li><strong>${escapeHtml(m.label)}：</strong>${escapeHtml(m.value)}${m.note ? ` — ${escapeHtml(m.note)}` : ''}</li>`)
          .join('')}</ul>`,
        criticalReviewHtml: `<p><strong>核心启示与反思：</strong>${escapeHtml(seed.lesson.zh)}</p>`,
        studentToolkit: {
          slideOutline: [
            `Slide 1：${seed.brand}（${seed.eraOrYear}）背景与 ${seed.country.zh} 市场挑战`,
            `Slide 2：${seed.industry.zh} 行业消费者洞察与核心痛点`,
            `Slide 3：核心战略（${seed.frameworks.slice(0, 2).join(' + ')}）`,
            `Slide 4：关键结果 — ${seed.headlineMetric.zh}`,
            `Slide 5：批判性复盘与可复用方法论`,
          ],
          discussionQuestions: [
            `${seed.brand} 运用 ${seed.frameworks[0]} 的哪一环最具决定性？是否可以迁移至其他行业？`,
            `若将 ${seed.brand} 的案例置于当下的数字化竞争环境中，你会做哪些关键调整？`,
          ],
          apaReference: apa,
        },
      },
    },
    sources: [seed.source],
    verifiedAt,
  };
}

export function buildCaseStudies(seeds: CaseStudySeed[]): MarketingCaseStudy[] {
  return seeds.map(buildCaseStudy);
}
