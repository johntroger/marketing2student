import React, { useCallback, useEffect, useMemo } from 'react';
import { useParams, Link, Navigate, useSearchParams, useLocation } from 'react-router-dom';
import {
  articleFormats,
  categories,
  resolveCategoryBySlugOrName,
  resolveFormatBySlugOrName,
} from '../data/categories';
import articles from 'virtual:m2s/article-list';
import { ArticleCard } from '../components/ArticleCard';
import { CategoryTopicMap } from '../components/CategoryTopicMap';
import { articleMatchesLeaf, findTopicLeaf, getTopicMap, TopicMapLeaf } from '../data/topicMaps';
import { useSEO } from '../utils/useSEO';
import { matchArticle } from '../utils/search';
import {
  ArticleSortOption,
  getPublishedArticles,
  matchesCategoryFilter,
  matchesFormatFilter,
  matchesLegacyTopicFilter,
  sortArticles,
} from '../utils/blog';
import {
  useTranslation,
  localizeCategory,
  localizeArticleFormatInfo,
  localizeArticle,
} from '../i18n';
import { 
  Filter, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw, 
  Check, 
  ShieldCheck, 
  BookOpen, 
  FileCheck2, 
  Award,
  Sparkles
} from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { lang, isEn, tx } = useTranslation();
  const { slug } = useParams<{ slug: string }>();
  const { hash } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const itemsPerPage = 16;

  const isUncategorized = slug?.toLowerCase() === 'uncategorized';
  const publishedArticles = useMemo(() => getPublishedArticles(articles), []);
  const localizedCategories = useMemo(
    () => (isEn ? categories.map((c) => localizeCategory(c, lang)) : categories),
    [isEn, lang],
  );
  const localizedFormats = useMemo(
    () => (isEn ? articleFormats.map((f) => localizeArticleFormatInfo(f, lang)) : articleFormats),
    [isEn, lang],
  );

  const searchTerm = searchParams.get('q') || '';
  const selectedFormat = searchParams.get('format') || '';
  const selectedTopic = searchParams.get('topic') || '';
  const onlyExercise = searchParams.get('exercise') === '1';
  const sortParam = searchParams.get('sort');
  const sortBy: ArticleSortOption =
    sortParam === 'practical' || sortParam === 'academic' ? sortParam : 'latest';
  const parsedPage = Number.parseInt(searchParams.get('page') || '1', 10);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const updateParams = (
    updates: Record<string, string | null>,
    options: { resetPage?: boolean } = {}
  ) => {
    const { resetPage = true } = options;
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === '') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    if (resetPage) {
      next.delete('page');
    }
    if (next.get('sort') === 'latest') {
      next.delete('sort');
    }
    setSearchParams(next);
  };

  const rawCategory = useMemo(() => resolveCategoryBySlugOrName(slug), [slug]);
  const category = useMemo(
    () => (rawCategory ? localizeCategory(rawCategory, lang) : undefined),
    [rawCategory, lang],
  );

  const categoryArticles = useMemo(() => {
    if (!rawCategory) return [];
    return publishedArticles.filter((a) => matchesCategoryFilter(a, rawCategory.slug));
  }, [rawCategory, publishedArticles]);

  // Bản đồ chủ đề (topic map): chỉ có ở chuyên mục được khai báo trong src/data/topicMaps.ts
  const topicMap = useMemo(() => getTopicMap(rawCategory?.slug), [rawCategory]);
  useEffect(() => {
    const branch = topicMap?.branches.find((item) => hash === `#nhanh-${item.id}`);
    if (!branch) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(`nhanh-${branch.id}`)?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, topicMap]);
  const selectedLeafId = searchParams.get('chu-de');
  const activeTopic = useMemo(
    () => (topicMap ? findTopicLeaf(topicMap, selectedLeafId) : undefined),
    [topicMap, selectedLeafId],
  );
  const countForLeaf = useCallback(
    (leaf: TopicMapLeaf) => publishedArticles.filter((a) => articleMatchesLeaf(a, leaf)).length,
    [publishedArticles],
  );
  const baseArticles = useMemo(
    () =>
      activeTopic
        ? publishedArticles.filter((a) => articleMatchesLeaf(a, activeTopic.leaf))
        : categoryArticles,
    [activeTopic, publishedArticles, categoryArticles],
  );
  const handleSelectLeaf = (leafId: string | null) => {
    updateParams({ 'chu-de': leafId });
  };
  useEffect(() => {
    if (!activeTopic) return;
    document.getElementById('chu-de-dang-chon')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [activeTopic]);

  const filteredArticles = useMemo(() => {
    const filtered = baseArticles.filter((item) => {
      const localizedItem = isEn ? localizeArticle(item, lang) : item;
      const matchesSearch = matchArticle(item, searchTerm) || (isEn && matchArticle(localizedItem, searchTerm));
      const matchesFormat = matchesFormatFilter(item, selectedFormat);
      const matchesTopic = matchesLegacyTopicFilter(item, selectedTopic);
      const matchesExercise = !onlyExercise || item.hasPracticalExercise;
      return matchesSearch && matchesFormat && matchesTopic && matchesExercise;
    });
    return sortArticles(filtered, sortBy);
  }, [baseArticles, isEn, lang, searchTerm, selectedFormat, selectedTopic, onlyExercise, sortBy]);

  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage) || 1;
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return filteredArticles.slice(start, start + itemsPerPage);
  }, [filteredArticles, safePage]);

  const setPage = (pageNum: number) => {
    const clamped = Math.max(1, Math.min(totalPages, pageNum));
    updateParams({ page: clamped > 1 ? String(clamped) : null }, { resetPage: false });
  };

  const handleClearFilters = () => {
    setSearchParams({});
  };

  const rawFormatObj = resolveFormatBySlugOrName(selectedFormat);
  const activeFormatObj = rawFormatObj ? localizeArticleFormatInfo(rawFormatObj, lang) : undefined;
  const hasActiveFilters = Boolean(searchTerm || selectedFormat || selectedTopic || onlyExercise || selectedLeafId);
  const practicalCount = useMemo(
    () => categoryArticles.filter((a) => a.hasPracticalExercise).length,
    [categoryArticles]
  );

  useSEO({
    title: category
      ? tx({
          vi: `${category.name} — Kiến Thức & Tình Huống Thực Chiến | Marketing2Student`,
          en: `${category.name} — Applied Marketing & Case Studies | Marketing2Student`,
          zh: `${category.name} — 营销知识与实战案例 | Marketing2Student`,
        })
      : tx({
          vi: 'Chuyên mục Marketing',
          en: 'Marketing Topic | Marketing2Student',
          zh: '营销专题 | Marketing2Student',
        }),
    description:
      category?.description ||
      tx({
        vi: 'Khám phá bài viết chuyên sâu theo chuyên mục tại Marketing2Student.',
        en: 'Explore in-depth marketing articles by topic.',
        zh: '按专题浏览 Marketing2Student 深度营销文章。',
      }),
    canonicalUrl: category ? `https://marketing2student.com/category/${category.slug}` : 'https://marketing2student.com/blog',
    keywords: category ? [category.name, 'marketing2student', 'Tung Tran MBA', 'digital marketing'] : [],
    jsonLdSchemas: category ? [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': category.name,
        'description': category.description,
        'url': `https://marketing2student.com/category/${category.slug}`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' }), 'item': 'https://marketing2student.com/' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': 'https://marketing2student.com/blog' },
          { '@type': 'ListItem', 'position': 3, 'name': category.name, 'item': `https://marketing2student.com/category/${category.slug}` }
        ]
      },
      ...(topicMap ? [{
        '@context': 'https://schema.org',
        '@type': 'DefinedTermSet',
        'name': tx({ vi: topicMap.title, en: topicMap.titleEn, zh: topicMap.titleZh || topicMap.titleEn }),
        'url': `https://marketing2student.com/category/${category.slug}`,
        'hasDefinedTerm': topicMap.branches.flatMap((b) => b.leaves.map((l) => ({
          '@type': 'DefinedTerm',
          'name': tx({ vi: l.name, en: l.nameEn, zh: l.nameZh || l.nameEn }),
          'description': tx({ vi: l.summary, en: l.summaryEn, zh: l.summaryZh || l.summaryEn }),
          'url': `https://marketing2student.com/category/${category.slug}?chu-de=${l.id}`,
        }))),
      }] : []),
    ] : []
  });

  if (isUncategorized) {
    return <Navigate to="/blog" replace />;
  }

  if (!category) {
    return (
      <div className="bg-surface-100 min-h-[70vh] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white p-12 rounded-xl shadow-soft border border-slate-200">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-ink-900">
              {tx({ vi: 'Không tìm thấy chuyên mục yêu cầu', en: 'Topic Not Found', zh: '未找到该专题' })}
            </h2>
            <p className="mt-2 text-sm text-ink-500">
              {tx({
                vi: 'Chuyên mục bạn tìm kiếm không tồn tại hoặc đã được chuyển đường dẫn.',
                en: 'The topic you requested does not exist or has moved.',
                zh: '您访问的专题不存在或已迁移。',
              })}
            </p>
            <Link
              to="/blog"
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-brand-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-700 transition-colors shadow-xs"
            >
              <span>{tx({ vi: 'Về Thư Viện Bài Viết', en: 'Back to Articles Library', zh: '返回文章库' })}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-100 min-h-screen pb-16 text-ink-900">
      {/* Category Header Banner */}
      <div className="bg-white border-b border-slate-200/90 py-7 shadow-xs">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-2 text-xs text-ink-500 mb-3">
            <Link to="/" className="text-brand-600 hover:underline">{tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}</Link>
            <span>›</span>
            <Link to="/blog" className="text-brand-600 hover:underline">{tx({ vi: 'Thư viện Blog', en: 'Articles Library', zh: '文章库' })}</Link>
            <span>›</span>
            <span className="text-ink-900 font-bold">{category.name}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-brand-100 text-ink-900 border border-brand-200">
                  {tx({ vi: 'CHUYÊN MỤC MARKETING', en: 'MARKETING PILLAR', zh: '营销核心专栏' })}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-900">
                {category.name}
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1 max-w-2xl leading-relaxed">
                {category.description}
              </p>
            </div>

            <div className="flex items-center gap-3 bg-brand-50/70 p-3.5 rounded-xl border border-brand-200 self-start md:self-auto shadow-2xs">
              <div className="text-center px-2">
                <div className="text-lg font-black text-ink-900">{categoryArticles.length}</div>
                <div className="text-[10px] uppercase text-ink-600 font-bold">
                  {tx({ vi: 'Bài viết', en: 'Articles', zh: '文章' })}
                </div>
              </div>
              <div className="w-px h-8 bg-brand-200" />
              <div className="text-center px-2">
                <div className="text-lg font-black text-brand-600">{practicalCount}</div>
                <div className="text-[10px] uppercase text-ink-600 font-bold">
                  {tx({ vi: 'Bài thực hành', en: 'Hands-on Labs', zh: '实操练习' })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Body */}
      <div className="w-full px-4 sm:px-6 lg:px-10 pt-6">
        {topicMap && (
          <div className="mb-6">
            <CategoryTopicMap
              map={topicMap}
              isEn={isEn}
              activeLeafId={activeTopic ? activeTopic.leaf.id : null}
              countForLeaf={countForLeaf}
              onSelectLeaf={handleSelectLeaf}
            />
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-1 hidden lg:block bg-white p-4 rounded-xl shadow-soft border border-slate-200 h-fit space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-200 font-extrabold text-xs uppercase tracking-wider text-ink-900">
              <Filter className="w-4 h-4 text-brand-600" />
              <span>{tx({ vi: 'CHUYÊN MỤC', en: 'TOPICS', zh: '专栏分类' })}</span>
            </div>

            <div className="space-y-1 text-xs">
              <Link
                to="/blog"
                className="w-full flex items-center justify-between py-1.5 px-2 rounded text-left transition-colors text-ink-600 hover:text-brand-600 hover:bg-slate-50"
              >
                <span>
                  {tx({
                    vi: `Tất Cả Bài Viết (${publishedArticles.length})`,
                    en: `All Articles (${publishedArticles.length})`,
                    zh: `全部文章（${publishedArticles.length}）`,
                  })}
                </span>
              </Link>
              {localizedCategories.map((c) => {
                const isCurrent = c.slug === category.slug;
                return (
                  <Link
                    key={c.id}
                    to={`/category/${c.slug}`}
                    className={`w-full flex items-center justify-between py-1.5 px-2 rounded text-left transition-colors ${
                      isCurrent ? 'text-brand-600 font-bold bg-brand-50' : 'text-ink-600 hover:text-brand-600 hover:bg-slate-50'
                    }`}
                  >
                    <span className="truncate pr-1">• {c.shortName}</span>
                    {isCurrent && <ChevronRight className="w-3.5 h-3.5 text-brand-600 shrink-0" />}
                  </Link>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-200">
              <h4 className="text-xs font-bold uppercase mb-2 text-ink-900">
                {tx({ vi: 'Định Dạng Học Tập', en: 'Learning Mode', zh: '学习模式' })}
              </h4>
              <label
                onClick={() => updateParams({ exercise: onlyExercise ? null : '1' })}
                className="flex items-center gap-2 py-1 px-1.5 rounded cursor-pointer text-xs text-ink-700 hover:text-brand-600"
              >
                <span className={`w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 ${
                  onlyExercise ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300'
                }`}>
                  {onlyExercise && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </span>
                <span>{tx({ vi: 'Có Bài Tập Thực Hành', en: 'Includes Hands-on Exercise', zh: '含实操练习' })}</span>
              </label>
            </div>

            <div className="pt-3 border-t border-slate-200">
              <h4 className="text-xs font-bold uppercase mb-2 text-ink-900">
                {tx({ vi: 'Dạng Bài Viết', en: 'Article Format', zh: '文章体裁' })}
              </h4>
              <div className="space-y-1 text-xs">
                {localizedFormats.map((f) => {
                  const isSelected = activeFormatObj?.slug === f.slug;
                  return (
                    <label
                      key={f.id}
                      onClick={() => updateParams({ format: isSelected ? null : f.slug })}
                      className={`flex items-center gap-2 py-1 px-1.5 rounded cursor-pointer transition-colors ${
                        isSelected ? 'text-brand-600 font-bold bg-brand-50' : 'text-ink-600 hover:text-brand-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300'
                      }`}>
                        {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </span>
                      <span className="truncate">{f.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {hasActiveFilters && (
              <div className="pt-3 border-t border-slate-200">
                <button
                  onClick={handleClearFilters}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-ink-900 text-white text-xs font-bold rounded-lg shadow-xs hover:bg-ink-800 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'XÓA BỘ LỌC', en: 'RESET FILTERS', zh: '重置筛选' })}</span>
                </button>
              </div>
            )}
          </aside>

          {/* RIGHT CONTENT */}
          <main className="lg:col-span-4 space-y-4">
            {activeTopic && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-extrabold text-ink-900">
                  {tx({
                    vi: `Bài viết về ${activeTopic.leaf.name} (${baseArticles.length})`,
                    en: `Articles on ${activeTopic.leaf.nameEn} (${baseArticles.length})`,
                    zh: `关于 ${activeTopic.leaf.nameEn} 的文章（${baseArticles.length}）`,
                  })}
                </h2>
                <button
                  onClick={() => handleSelectLeaf(null)}
                  className="text-xs font-bold text-brand-600 hover:underline"
                >
                  {tx({
                    vi: `Xem tất cả bài trong ${category.name}`,
                    en: `All ${category.name} articles`,
                    zh: `查看 ${category.name} 全部文章`,
                  })}
                </button>
              </div>
            )}
            <div className="bg-slate-200/70 p-3 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-ink-600 font-medium">{tx({ vi: 'Sắp xếp theo:', en: 'Sort by:', zh: '排序：' })}</span>
                <button
                  onClick={() => updateParams({ sort: null })}
                  className={`px-4 py-1.5 rounded font-semibold transition-all ${
                    sortBy === 'latest'
                      ? 'bg-brand-600 text-white shadow-xs'
                      : 'bg-white text-ink-800 hover:bg-slate-50'
                  }`}
                >
                  {tx({ vi: 'Mới nhất', en: 'Latest', zh: '最新' })}
                </button>
                <button
                  onClick={() => updateParams({ sort: 'practical' })}
                  className={`px-4 py-1.5 rounded font-semibold transition-all flex items-center gap-1 ${
                    sortBy === 'practical'
                      ? 'bg-brand-600 text-white shadow-xs'
                      : 'bg-white text-ink-800 hover:bg-slate-50'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Có bài tập thực hành', en: 'Hands-on Labs', zh: '含实操练习' })}</span>
                </button>
                <button
                  onClick={() => updateParams({ sort: 'academic' })}
                  className={`px-4 py-1.5 rounded font-semibold transition-all ${
                    sortBy === 'academic'
                      ? 'bg-brand-600 text-white shadow-xs'
                      : 'bg-white text-ink-800 hover:bg-slate-50'
                  }`}
                >
                  {tx({ vi: 'Trích dẫn nghiên cứu', en: 'Cited Research', zh: '含学术引用' })}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-ink-700">
                  <span className="text-brand-600 font-bold">{safePage}</span>/{totalPages}
                </span>
                <div className="flex items-center">
                  <button
                    disabled={safePage <= 1}
                    onClick={() => setPage(safePage - 1)}
                    className="w-8 h-8 bg-white border border-slate-300 rounded-l flex items-center justify-center disabled:opacity-40"
                  >
                    <ChevronLeft className="w-4 h-4 text-ink-600" />
                  </button>
                  <button
                    disabled={safePage >= totalPages}
                    onClick={() => setPage(safePage + 1)}
                    className="w-8 h-8 bg-white border border-l-0 border-slate-300 rounded-r flex items-center justify-center disabled:opacity-40"
                  >
                    <ChevronRight className="w-4 h-4 text-ink-600" />
                  </button>
                </div>
              </div>
            </div>

            {paginatedArticles.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
                {paginatedArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 text-center rounded-xl border border-slate-200 shadow-soft">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-ink-800">
                  {activeTopic && baseArticles.length === 0
                    ? tx({ vi: 'Chưa có bài viết cho chủ đề này', en: 'No articles for this topic yet', zh: '该主题暂无文章' })
                    : tx({ vi: 'Không tìm thấy bài viết phù hợp', en: 'No matching articles found', zh: '未找到匹配文章' })}
                </h3>
                {activeTopic && baseArticles.length === 0 && Boolean(activeTopic.leaf.tools?.length) && (
                  <p className="text-xs text-ink-600 mt-1">
                    {tx({
                      vi: 'Trong lúc chờ bài, bạn có thể thử các công cụ thực hành ở phía trên.',
                      en: 'In the meantime, try the practice tools listed above.',
                      zh: '等待文章发布期间，您可以先体验上方的实操工具。',
                    })}
                  </p>
                )}
                {activeTopic && baseArticles.length === 0 && !activeTopic.leaf.tools?.length && (
                  <p className="text-xs text-ink-600 mt-1">
                    {tx({
                      vi: 'Đọc phần giới thiệu phía trên hoặc chọn chủ đề có hiển thị số bài.',
                      en: 'Read the topic introduction above or choose a topic with an article count.',
                      zh: '请阅读上方主题简介，或选择标注文章数量的主题。',
                    })}
                  </p>
                )}
                <button
                  onClick={handleClearFilters}
                  className="mt-4 px-4 py-2 bg-brand-600 text-white text-xs font-bold rounded uppercase tracking-wider"
                >
                  {tx({ vi: 'XÓA BỘ LỌC', en: 'RESET FILTERS', zh: '重置筛选' })}
                </button>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-6">
                <button
                  disabled={safePage <= 1}
                  onClick={() => setPage(safePage - 1)}
                  className="w-10 h-8 rounded border border-slate-300 bg-white text-ink-700 text-xs font-bold flex items-center justify-center disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {[...Array(totalPages)].map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`w-9 h-8 rounded text-xs font-bold transition-all ${
                        pageNum === safePage
                          ? 'bg-brand-600 text-white shadow-xs'
                          : 'bg-white border border-slate-300 text-ink-700 hover:bg-slate-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  disabled={safePage >= totalPages}
                  onClick={() => setPage(safePage + 1)}
                  className="w-10 h-8 rounded border border-slate-300 bg-white text-ink-700 text-xs font-bold flex items-center justify-center disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* EEAT & Academic Summary Block */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-slate-200 mt-8 space-y-6 text-ink-800 shadow-soft">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-brand-700 bg-brand-50 px-2.5 py-1 rounded border border-brand-200">
                  {tx({ vi: 'PHƯƠNG PHÁP HỌC THUẬT & THỰC CHIẾN', en: 'ACADEMIC & APPLIED METHODOLOGY', zh: '学术与实战方法论' })}
                </span>
                <h2 className="text-lg font-bold text-ink-900 mt-2">
                  {tx({
                    vi: `Định hướng học tập chuyên mục ${category.name}`,
                    en: `Learning Roadmap for ${category.name}`,
                    zh: `「${category.name}」学习路线图`,
                  })}
                </h2>
                <p className="text-xs text-ink-600 mt-1 leading-relaxed">
                  {tx({
                    vi: <>Các bài viết thuộc chuyên mục <strong>{category.name}</strong> trên Marketing2Student được biên soạn nhằm thu hẹp khoảng cách giữa lý thuyết học thuật trên giảng đường và quyết định tối ưu chiến dịch hàng ngày của Marketer.</>,
                    en: <>Articles under <strong>{category.name}</strong> on Marketing2Student are designed to bridge academic marketing frameworks with day-to-day campaign optimization decisions.</>,
                    zh: <>Marketing2Student 的 <strong>{category.name}</strong> 专栏旨在连接课堂学术理论与营销从业者的日常投放优化决策。</>,
                  })}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center gap-1.5 font-bold text-ink-900 mb-1">
                    <FileCheck2 className="w-4 h-4 text-brand-600" />
                    <span>{tx({ vi: 'Trích Dẫn Nghiên Cứu (DOI)', en: 'DOI Research Citations', zh: '学术研究引用（DOI）' })}</span>
                  </div>
                  <p className="text-ink-600 leading-normal">
                    {tx({
                      vi: 'Mỗi nguyên lý về hành vi khách hàng, định giá hay thử nghiệm quảng cáo đều đối chiếu với các công bố khoa học quốc tế uy tín.',
                      en: 'Core principles of consumer behavior, pricing, and ad experimentation are cross-referenced with peer-reviewed international publications.',
                      zh: '消费者行为、定价与广告实验的核心原则均交叉核对国际同行评审学术期刊。',
                    })}
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center gap-1.5 font-bold text-ink-900 mb-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>{tx({ vi: 'Bài Tập Tình Huống Thực Tế', en: 'Applied Case Exercises', zh: '实战案例练习' })}</span>
                  </div>
                  <p className="text-ink-600 leading-normal">
                    {tx({
                      vi: 'Đi kèm bài tập thực hành từng bước với dữ liệu giả lập (GA4, UTM, A/B Testing, Prompt AI) để sinh viên rèn kỹ năng ra quyết định.',
                      en: 'Includes step-by-step hands-on tasks with realistic datasets (GA4, UTM, A/B Testing, AI Prompts) to sharpen decision-making.',
                      zh: '附带基于模拟数据（GA4、UTM、A/B Testing、AI Prompts）的分步实操任务，强化决策能力。',
                    })}
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center gap-1.5 font-bold text-ink-900 mb-1">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>{tx({ vi: 'Chuẩn SEO, AEO & GEO', en: 'SEO, AEO & GEO Standards', zh: 'SEO、AEO 与 GEO 标准' })}</span>
                  </div>
                  <p className="text-ink-600 leading-normal">
                    {tx({
                      vi: 'Cấu trúc nội dung tường minh, trả lời trực diện câu hỏi chuyên môn kèm Schema JSON-LD chuẩn hóa.',
                      en: 'Structured answer-first explanations paired with standardized JSON-LD schemas.',
                      zh: '结构清晰的答案优先讲解，配合标准化 JSON-LD 结构化数据。',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};
