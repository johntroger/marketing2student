import { Agency, AgencyListItem, ArticleListItem, CaseStudyListItem, ToolListItem } from '../types';

/**
 * Remove Vietnamese accents and normalize for flexible search
 */
export function normalizeVietnamese(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .trim();
}

/**
 * Check if an article matches a search query with accent-insensitive and word-by-word matching
 */
export function matchArticle(item: ArticleListItem, query: string): boolean {
  if (!query || !query.trim()) return true;

  const rawQuery = query.toLowerCase().trim();
  const normQuery = normalizeVietnamese(query);

  const rawTitle = (item.title || '').toLowerCase();
  const rawExcerpt = (item.excerpt || '').toLowerCase();
  const rawCategory = (item.category || '').toLowerCase();
  const rawTopic = (item.topic || '').toLowerCase();
  const rawTags = (item.tags || []).join(' ').toLowerCase();
  const rawSlug = (item.slug || '').toLowerCase();

  if (
    rawTitle.includes(rawQuery) ||
    rawExcerpt.includes(rawQuery) ||
    rawCategory.includes(rawQuery) ||
    rawTopic.includes(rawQuery) ||
    rawTags.includes(rawQuery) ||
    rawSlug.includes(rawQuery)
  ) {
    return true;
  }

  const normTitle = normalizeVietnamese(item.title);
  const normExcerpt = normalizeVietnamese(item.excerpt);
  const normCategory = normalizeVietnamese(item.category);
  const normTopic = normalizeVietnamese(item.topic);
  const normTags = normalizeVietnamese(rawTags);
  const normSlug = normalizeVietnamese(item.slug);

  const fullNormalizedContent = `${normTitle} ${normExcerpt} ${normCategory} ${normTopic} ${normTags} ${normSlug}`;

  if (fullNormalizedContent.includes(normQuery)) {
    return true;
  }

  const queryTokens = normQuery.split(/\s+/).filter(Boolean);
  if (queryTokens.length > 1) {
    return queryTokens.every((token) => fullNormalizedContent.includes(token));
  }

  return false;
}

/**
 * Score and rank matching articles for quick search dropdown / autocomplete
 */
export function searchArticles(items: ArticleListItem[], query: string, limit = 8): ArticleListItem[] {
  if (!query || !query.trim()) return [];

  const normQuery = normalizeVietnamese(query);
  const queryTokens = normQuery.split(/\s+/).filter(Boolean);

  const scored: { item: ArticleListItem; score: number }[] = [];

  for (const item of items) {
    const normTitle = normalizeVietnamese(item.title);
    const normExcerpt = normalizeVietnamese(item.excerpt);
    const normCategory = normalizeVietnamese(item.category);
    const normTopic = normalizeVietnamese(item.topic);
    const normTags = normalizeVietnamese((item.tags || []).join(' '));
    const fullNormalizedContent = `${normTitle} ${normExcerpt} ${normCategory} ${normTopic} ${normTags} ${item.slug}`;

    let score = 0;

    if (normTitle === normQuery) {
      score += 100;
    } else if (normTitle.startsWith(normQuery)) {
      score += 65;
    } else if (normTitle.includes(normQuery)) {
      score += 45;
    }

    if (item.slug.includes(normQuery) || normTags.includes(normQuery)) {
      score += 30;
    }

    if (normCategory.includes(normQuery) || normTopic.includes(normQuery)) {
      score += 25;
    }

    if (normExcerpt.includes(normQuery)) {
      score += 15;
    }

    if (score === 0 && queryTokens.length > 1) {
      const allTokensMatch = queryTokens.every((token) => fullNormalizedContent.includes(token));
      if (allTokensMatch) {
        score += 20;
      }
    }

    if (score > 0) {
      const recencyBonus = item.hasPracticalExercise ? 10 : 0;
      scored.push({ item, score: score + recencyBonus });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}

/**
 * Check if a marketing tool matches a search query
 */
export function matchTool(tool: ToolListItem, query: string): boolean {
  if (!query || !query.trim()) return true;
  const normQuery = normalizeVietnamese(query);
  const full = normalizeVietnamese(
    `${tool.name} ${tool.tagline} ${tool.excerpt} ${tool.category} ${tool.pricing} ${tool.tags.join(' ')} ${tool.slug}`
  );
  if (full.includes(normQuery)) return true;
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  return tokens.length > 1 && tokens.every((t) => full.includes(t));
}

/**
 * Score and rank matching marketing tools for quick search
 */
export function searchTools(items: ToolListItem[], query: string, limit = 6): ToolListItem[] {
  if (!query || !query.trim()) return [];
  const normQuery = normalizeVietnamese(query);
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  const scored: { item: ToolListItem; score: number }[] = [];

  for (const item of items) {
    const normName = normalizeVietnamese(item.name);
    const normTagline = normalizeVietnamese(item.tagline);
    const normCat = normalizeVietnamese(item.category);
    const normTags = normalizeVietnamese(item.tags.join(' '));
    const full = `${normName} ${normTagline} ${normCat} ${normTags} ${item.slug}`;

    let score = 0;
    if (normName === normQuery) score += 100;
    else if (normName.startsWith(normQuery)) score += 65;
    else if (normName.includes(normQuery)) score += 45;

    if (normTags.includes(normQuery) || item.slug.includes(normQuery)) score += 30;
    if (normCat.includes(normQuery) || normTagline.includes(normQuery)) score += 20;

    if (score === 0 && tokens.length > 1 && tokens.every((t) => full.includes(t))) {
      score += 18;
    }

    if (score > 0) {
      scored.push({ item, score: score + (item.featured ? 8 : 0) });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}

export function matchCaseStudy(item: CaseStudyListItem, query: string): boolean {
  if (!query || !query.trim()) return true;
  const normQuery = normalizeVietnamese(query);
  const full = normalizeVietnamese(
    `${item.title} ${item.titleEn || ''} ${item.titleZh || ''} ${item.brand} ${item.industry} ${item.industryEn || ''} ${item.industryZh || ''} ${item.countryOrRegion} ${item.countryOrRegionEn || ''} ${item.countryOrRegionZh || ''} ${item.executiveSummary} ${item.executiveSummaryEn || ''} ${item.executiveSummaryZh || ''} ${item.frameworksUsed.join(' ')} ${item.slug}`
  );
  if (full.includes(normQuery)) return true;
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  return tokens.length > 1 && tokens.every((t) => full.includes(t));
}

export function searchCaseStudies(
  items: CaseStudyListItem[],
  query: string,
  limit = 6
): CaseStudyListItem[] {
  if (!query || !query.trim()) return [];
  const normQuery = normalizeVietnamese(query);
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  const scored: { item: CaseStudyListItem; score: number }[] = [];

  for (const item of items) {
    const normTitle = normalizeVietnamese(`${item.title} ${item.titleEn || ''} ${item.titleZh || ''}`);
    const normBrand = normalizeVietnamese(item.brand);
    const normSummary = normalizeVietnamese(
      `${item.executiveSummary} ${item.executiveSummaryEn || ''} ${item.executiveSummaryZh || ''}`
    );
    const normFrameworks = normalizeVietnamese(item.frameworksUsed.join(' '));
    const normIndustry = normalizeVietnamese(`${item.industry} ${item.industryEn || ''} ${item.industryZh || ''}`);
    const full = `${normTitle} ${normBrand} ${normSummary} ${normFrameworks} ${normIndustry} ${item.slug}`;

    let score = 0;
    if (normBrand === normQuery || normTitle === normQuery) score += 100;
    else if (normBrand.includes(normQuery)) score += 65;
    else if (normTitle.includes(normQuery)) score += 50;

    if (normFrameworks.includes(normQuery) || item.slug.includes(normQuery)) score += 30;
    if (normSummary.includes(normQuery) || normIndustry.includes(normQuery)) score += 18;

    if (score === 0 && tokens.length > 1 && tokens.every((t) => full.includes(t))) {
      score += 15;
    }

    if (score > 0) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}

export function matchAgency(agency: Agency, query: string): boolean {
  if (!query || !query.trim()) return true;
  const normQuery = normalizeVietnamese(query);
  const full = normalizeVietnamese(
    `${agency.name} ${agency.tagline} ${agency.taglineEn} ${agency.excerpt} ${agency.excerptEn} ${agency.category} ${agency.categoryEn} ${agency.agencyType} ${agency.cities.join(' ')} ${agency.services.join(' ')} ${agency.servicesEn.join(' ')} ${agency.notableClients.join(' ')} ${agency.parentGroup || ''} ${agency.tags.join(' ')} ${agency.slug}`
  );
  if (full.includes(normQuery)) return true;
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  return tokens.length > 1 && tokens.every((t) => full.includes(t));
}

export function searchAgencies(items: AgencyListItem[], query: string, limit = 6): AgencyListItem[] {
  if (!query || !query.trim()) return [];
  const normQuery = normalizeVietnamese(query);
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  const scored: { item: AgencyListItem; score: number }[] = [];

  for (const item of items) {
    const normName = normalizeVietnamese(item.name);
    const normTagline = normalizeVietnamese(`${item.tagline || ''} ${item.taglineEn || ''}`);
    const normCat = normalizeVietnamese(`${item.category} ${item.categoryEn || ''}`);
    const normServices = normalizeVietnamese(`${item.services.join(' ')} ${(item.servicesEn || []).join(' ')}`);
    const normTags = normalizeVietnamese(`${(item.tags || []).join(' ')} ${item.cities.join(' ')} ${item.parentGroup || ''}`);
    const full = `${normName} ${normTagline} ${normCat} ${normServices} ${normTags} ${item.slug}`;

    let score = 0;
    if (normName === normQuery) score += 100;
    else if (normName.startsWith(normQuery)) score += 65;
    else if (normName.includes(normQuery)) score += 45;

    if (normTags.includes(normQuery) || item.slug.includes(normQuery)) score += 30;
    if (normCat.includes(normQuery) || normServices.includes(normQuery) || normTagline.includes(normQuery)) score += 20;

    if (score === 0 && tokens.length > 1 && tokens.every((t) => full.includes(t))) {
      score += 18;
    }

    if (score > 0) {
      scored.push({ item, score: score + (item.featured ? 8 : 0) });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}

