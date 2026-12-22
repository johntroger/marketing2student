import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw, 
  SlidersHorizontal, 
  X, 
  Check,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import articles from 'virtual:m2s/article-list';
import { digitalMarketingStrategyMap } from '../data/digitalMarketingStrategyMap';
import {
  articleFormats,
  categories,
  resolveCategoryBySlugOrName,
  resolveFormatBySlugOrName,
} from '../data/categories';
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

export const BlogCatalogPage: React.FC = () => {
  const { lang, isEn, tx } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const itemsPerPage = 20;

  const publishedArticles = useMemo(() => getPublishedArticles(articles), []);
  const localizedCategories = useMemo(
    () => (isEn ? categories.map((c) => localizeCategory(c, lang)) : categories),
    [isEn, lang],
  );
  const localizedFormats = useMemo(
    () => (isEn ? articleFormats.map((f) => localizeArticleFormatInfo(f, lang)) : articleFormats),
    [isEn, lang],
  );

  const searchTerm = searchParams.get('q') || searchParams.get('s') || '';
  const selectedCategory = searchParams.get('category') || '';
  const selectedFormat = searchParams.get('format') || '';
  const selectedTopic = searchParams.get('topic') || '';
  const selectedTag = searchParams.get('tag') || '';
  const onlyExercise = searchParams.get('exercise') === '1';
  const sortParam = searchParams.get('sort');
  const sortBy: ArticleSortOption =
    sortParam === 'practical' || sortParam === 'academic' ? sortParam : 'latest';
  const parsedPage = Number.parseInt(searchParams.get('page') || '1', 10);
  const currentPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const [searchInput, setSearchInput] = useState(searchTerm);

  useEffect(() => {
    setSearchInput(searchTerm);
  }, [searchTerm]);

  const updateParams = (
    updates: Record<string, string | null>,
    options: { resetPage?: boolean; replace?: boolean } = {}
  ) => {
    const { resetPage = true, replace = false } = options;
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
    setSearchParams(next, { replace });
  };

  useSEO({
    title: tx({
      vi: 'Thư Viện Bài Viết Marketing Thực Chiến — Marketing2Student',
      en: 'Applied Marketing Articles Library — Marketing2Student',
      zh: '实战市场营销文章库 — Marketing2Student',
    }),
    description: tx({
      vi: `Tra cứu và học tập từ hơn ${publishedArticles.length} bài viết chuyên sâu về AI Marketing, SEO, Content, Đo lường GA4 và Chiến lược Thương hiệu trên Marketing2Student.`,
      en: `Browse and practice with ${publishedArticles.length}+ EEAT-verified articles on AI Marketing, SEO, Content, GA4 Analytics, and Brand Strategy on Marketing2Student.`,
      zh: `浏览并学习 ${publishedArticles.length}+ 篇经 EEAT 审核的 AI 营销、SEO、内容、GA4 数据分析与品牌战略深度文章。`,
    }),
    canonicalUrl: 'https://marketing2student.com/blog',
    keywords: ['blog marketing2student', 'marketing library', 'AI marketing', 'applied SEO', 'marketing analytics'],
  });

  const filteredArticles = useMemo(() => {
    const filtered = publishedArticles.filter((item) => {
      const localizedItem = isEn ? localizeArticle(item, lang) : item;
      const matchesSearch = matchArticle(item, searchTerm) || (isEn && matchArticle(localizedItem, searchTerm));
      const matchesCategory = matchesCategoryFilter(item, selectedCategory);
      const matchesFormat = matchesFormatFilter(item, selectedFormat);
      const matchesTopic = matchesLegacyTopicFilter(item, selectedTopic);
      const matchesTag =
        !selectedTag ||
        item.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase());
      const matchesExercise = !onlyExercise || item.hasPracticalExercise;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesFormat &&
        matchesTopic &&
        matchesTag &&
        matchesExercise
      );
    });
    return sortArticles(filtered, sortBy);
  }, [
    publishedArticles,
    isEn,
    lang,
    searchTerm,
    selectedCategory,
    selectedFormat,
    selectedTopic,
    selectedTag,
    onlyExercise,
    sortBy,
  ]);

  const totalPages = Math.ceil(filteredArticles.length / itemsPerPage) || 1;
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return filteredArticles.slice(start, start + itemsPerPage);
  }, [filteredArticles, safePage]);

  const handleClearFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const handleRemoveSearchTerm = () => {
    setSearchInput('');
    updateParams({ q: null, s: null });
  };

  const setPage = (pageNum: number) => {
    const clamped = Math.max(1, Math.min(totalPages, pageNum));
    updateParams({ page: clamped > 1 ? String(clamped) : null }, { resetPage: false });
  };

  const rawCategoryObj = resolveCategoryBySlugOrName(selectedCategory);
  const activeCategoryObj = rawCategoryObj ? localizeCategory(rawCategoryObj, lang) : undefined;
  const rawFormatObj = resolveFormatBySlugOrName(selectedFormat);
  const activeFormatObj = rawFormatObj ? localizeArticleFormatInfo(rawFormatObj, lang) : undefined;

  const hasActiveFilters = Boolean(
    searchTerm || selectedCategory || selectedFormat || selectedTopic || selectedTag || onlyExercise
  );

  const FilterSidebar = (
    <div className="space-y-5 text-ink-800">
      <div className="flex items-center gap-2 pb-3 border-b border-slate-200 font-extrabold text-xs uppercase tracking-wider text-ink-900">
        <Filter className="w-4 h-4 text-brand-600" />
        <span>{tx({ vi: 'BỘ LỌC KIẾN THỨC', en: 'KNOWLEDGE FILTERS', zh: '知识筛选' })}</span>
      </div>

      {/* 1. Categories */}
      <div>
        <h4 className="text-xs font-bold uppercase mb-2 text-ink-900">
          {tx({
            vi: `Theo Chuyên Mục (${localizedCategories.length})`,
            en: `By Topic (${localizedCategories.length})`,
            zh: `按专栏筛选（${localizedCategories.length}）`,
          })}
        </h4>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => updateParams({ category: null })}
            className={`w-full flex items-center justify-between py-1.5 px-2 rounded text-left transition-colors ${
              !selectedCategory ? 'text-brand-600 font-bold bg-brand-50' : 'text-ink-600 hover:text-brand-600 hover:bg-slate-50'
            }`}
          >
            <span>
              {tx({
                vi: `Tất Cả Chuyên Mục (${publishedArticles.length})`,
                en: `All Topics (${publishedArticles.length})`,
                zh: `全部专栏（${publishedArticles.length}）`,
              })}
            </span>
            {!selectedCategory && <ChevronRight className="w-3.5 h-3.5 text-brand-600" />}
          </button>
          {localizedCategories.map((c) => {
            const isSelected = activeCategoryObj?.slug === c.slug;
            return (
              <button
                key={c.id}
                onClick={() => updateParams({ category: c.slug })}
                className={`w-full flex items-center justify-between py-1.5 px-2 rounded text-left transition-colors ${
                  isSelected
                    ? 'text-brand-600 font-bold bg-brand-50'
                    : 'text-ink-600 hover:text-brand-600 hover:bg-slate-50'
                }`}
              >
                <span className="truncate pr-1">• {c.shortName}</span>
                {isSelected && <ChevronRight className="w-3.5 h-3.5 text-brand-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Learning Features */}
      <div className="pt-3 border-t border-slate-200">
        <h4 className="text-xs font-bold uppercase mb-2 text-ink-900">
          {tx({ vi: 'Định Dạng Học Tập', en: 'Learning Mode', zh: '学习模式' })}
        </h4>
        <div className="space-y-2 text-xs text-ink-700">
          <label
            onClick={() => updateParams({ exercise: onlyExercise ? null : '1' })}
            className="flex items-center gap-2 cursor-pointer hover:text-brand-600"
          >
            <span className={`w-3.5 h-3.5 border rounded flex items-center justify-center shrink-0 ${
              onlyExercise ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300'
            }`}>
              {onlyExercise && <Check className="w-2.5 h-2.5 stroke-[3]" />}
            </span>
            <span>{tx({ vi: 'Có Bài Tập Thực Hành', en: 'Includes Hands-on Exercise', zh: '含实操练习' })}</span>
          </label>
        </div>
      </div>

      {/* 3. Article Format */}
      <div className="pt-3 border-t border-slate-200">
        <h4 className="text-xs font-bold uppercase mb-2 text-ink-900">
          {tx({ vi: 'Dạng Bài Viết', en: 'Article Format', zh: '文章体裁' })}
        </h4>
        <div className="space-y-1 text-xs max-h-56 overflow-y-auto pr-1">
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
        <div className="pt-2">
          <button
            onClick={handleClearFilters}
            className="w-full py-2 bg-ink-900 hover:bg-ink-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{tx({ vi: 'XÓA TẤT CẢ BỘ LỌC', en: 'CLEAR ALL FILTERS', zh: '清除全部筛选' })}</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-surface-100 min-h-screen py-5 text-ink-900">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        {/* Breadcrumbs */}
        <div className="text-xs text-ink-500 mb-4 flex items-center gap-1.5">
          <Link to="/" className="text-brand-600 hover:underline">{tx({ vi: 'Trang chủ', en: 'Home', zh: '首页' })}</Link>
          <ChevronRight className="w-3 h-3 text-ink-400" />
          <span className="text-ink-700 font-semibold">
            {tx({ vi: 'Thư Viện Bài Viết Marketing', en: 'Marketing Articles Library', zh: '营销文章库' })}
          </span>
          {selectedCategory && (
            <>
              <ChevronRight className="w-3 h-3 text-ink-400" />
              <span className="text-ink-900 font-bold">{activeCategoryObj?.name || selectedCategory}</span>
            </>
          )}
        </div>

        <section aria-labelledby="digital-strategy-title" className="mb-5 rounded-xl border border-brand-200 bg-white p-4 sm:p-5 shadow-soft">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 id="digital-strategy-title" className="text-lg font-extrabold text-ink-900">
                Digital Marketing Strategy
              </h2>
              <p className="mt-1 text-sm text-ink-600 max-w-3xl">
                {tx({
                  vi: 'Khám phá 39 chủ đề, từ mục tiêu kinh doanh đến đánh giá chiến lược.',
                  en: 'Explore 39 topics, from business objectives to strategy evaluation.',
                  zh: '探索 39 个主题，覆盖从商业目标到战略评估的完整链路。',
                })}
              </p>
            </div>
            <Link
              to="/category/chien-luoc-marketing"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              {tx({ vi: 'Xem bản đồ chủ đề', en: 'Explore topic map', zh: '查看主题地图' })}
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2">
            {digitalMarketingStrategyMap.branches.map((branch) => (
              <li key={branch.id}>
                <Link
                  to={`/category/chien-luoc-marketing#nhanh-${branch.id}`}
                  className="inline-flex items-center gap-1 py-1 text-sm font-semibold text-brand-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
                >
                  {tx({ vi: branch.name, en: branch.nameEn, zh: branch.nameZh || branch.nameEn })}
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 2-COLUMN LAYOUT */}
        <div className="flex flex-col lg:flex-row items-start gap-4 sm:gap-6">
          {/* LEFT SIDEBAR */}
          <aside className="hidden lg:block w-60 shrink-0 bg-white border border-slate-200/90 p-4 rounded-xl shadow-soft">
            {FilterSidebar}
          </aside>

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden w-full flex items-center justify-between bg-white border border-slate-200/90 p-3 rounded-xl shadow-soft">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-600 text-white font-bold text-xs rounded-lg"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>
                {tx({
                  vi: `BỘ LỌC CHỦ ĐỀ ${hasActiveFilters ? '(Đang lọc)' : ''}`,
                  en: `FILTERS ${hasActiveFilters ? '(Active)' : ''}`,
                  zh: `主题筛选${hasActiveFilters ? '（已启用）' : ''}`,
                })}
              </span>
            </button>
            <span className="text-xs text-ink-600 font-semibold">
              {tx({
                vi: `${filteredArticles.length} bài viết`,
                en: `${filteredArticles.length} articles`,
                zh: `${filteredArticles.length} 篇文章`,
              })}
            </span>
          </div>

          {mobileFilterOpen && (
            <div className="fixed inset-0 z-50 bg-black/60 flex justify-end">
              <div className="w-full max-w-xs bg-white h-full p-5 overflow-y-auto shadow-2xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
                    <span className="font-bold text-sm text-brand-600">
                      {tx({ vi: 'BỘ LỌC BÀI VIẾT', en: 'ARTICLE FILTERS', zh: '文章筛选' })}
                    </span>
                    <button onClick={() => setMobileFilterOpen(false)} className="p-1">
                      <X className="w-5 h-5 text-slate-500" />
                    </button>
                  </div>
                  {FilterSidebar}
                </div>
                <div className="pt-3 border-t mt-4">
                  <button
                    onClick={() => setMobileFilterOpen(false)}
                    className="w-full py-2.5 bg-brand-600 text-white font-bold text-xs uppercase rounded-lg"
                  >
                    {tx({
                      vi: `Xem ${filteredArticles.length} bài viết`,
                      en: `Show ${filteredArticles.length} articles`,
                      zh: `查看 ${filteredArticles.length} 篇文章`,
                    })}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* RIGHT COLUMN */}
          <section className="flex-1 min-w-0 w-full space-y-3">
            {/* In-Catalog Search Bar */}
            <div className="bg-white border border-slate-200/90 rounded-xl p-3 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-96">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSearchInput(val);
                    updateParams({ q: val.trim() || null, s: null }, { replace: true });
                  }}
                  placeholder={tx({
                    vi: 'Tìm kiếm nhanh bài viết theo từ khóa (có dấu hoặc không dấu)...',
                    en: 'Quickly search articles by keyword...',
                    zh: '按关键词快速搜索文章...',
                  })}
                  className="w-full pl-9 pr-8 py-2 text-xs border border-slate-200 rounded-lg text-ink-900 focus:outline-none focus:border-brand-600 focus:ring-1 focus:ring-brand-600"
                />
                {searchInput && (
                  <button
                    onClick={handleRemoveSearchTerm}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <div className="text-xs text-ink-500 font-medium w-full sm:w-auto text-right flex items-center justify-between sm:justify-end gap-2">
                <span>{tx({ vi: 'Đang hiển thị:', en: 'Showing:', zh: '当前显示：' })}</span>
                <span className="font-bold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-md border border-brand-200/60">
                  {tx({
                    vi: `${filteredArticles.length} bài viết`,
                    en: `${filteredArticles.length} articles`,
                    zh: `${filteredArticles.length} 篇文章`,
                  })}
                </span>
              </div>
            </div>

            {/* Sort Bar */}
            <div className="bg-slate-200/70 p-3 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-ink-600 font-medium mr-1">{tx({ vi: 'Sắp xếp theo:', en: 'Sort by:', zh: '排序：' })}</span>
                <button
                  onClick={() => updateParams({ sort: null })}
                  className={`px-4 py-2 rounded font-semibold shadow-xs transition-all ${
                    sortBy === 'latest'
                      ? 'bg-brand-600 text-white'
                      : 'bg-white text-ink-800 hover:bg-white/80'
                  }`}
                >
                  {tx({ vi: 'Mới nhất', en: 'Latest', zh: '最新' })}
                </button>
                <button
                  onClick={() => updateParams({ sort: 'practical' })}
                  className={`px-4 py-2 rounded font-semibold shadow-xs transition-all flex items-center gap-1 ${
                    sortBy === 'practical'
                      ? 'bg-brand-600 text-white'
                      : 'bg-white text-ink-800 hover:bg-white/80'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Ưu tiên Bài tập thực hành', en: 'Hands-on Labs First', zh: '实操练习优先' })}</span>
                </button>
                <button
                  onClick={() => updateParams({ sort: 'academic' })}
                  className={`px-4 py-2 rounded font-semibold shadow-xs transition-all flex items-center gap-1 ${
                    sortBy === 'academic'
                      ? 'bg-brand-600 text-white'
                      : 'bg-white text-ink-800 hover:bg-white/80'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{tx({ vi: 'Có trích dẫn nghiên cứu', en: 'Cited Research', zh: '含学术引用' })}</span>
                </button>
              </div>

              {/* Mini Pagination */}
              <div className="flex items-center gap-2">
                <span className="text-brand-600 font-bold">{safePage}</span>
                <span className="text-ink-400">/{totalPages}</span>
                <div className="flex items-center border border-slate-300 rounded overflow-hidden bg-white">
                  <button
                    disabled={safePage <= 1}
                    onClick={() => setPage(safePage - 1)}
                    className="p-1.5 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <div className="w-[1px] h-4 bg-slate-200"></div>
                  <button
                    disabled={safePage >= totalPages}
                    onClick={() => setPage(safePage + 1)}
                    className="p-1.5 hover:bg-slate-100 disabled:opacity-40"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-1.5 bg-white p-2.5 rounded-lg border border-slate-200 text-xs">
                <span className="text-ink-500 font-medium">{tx({ vi: 'Đang lọc:', en: 'Active filters:', zh: '当前筛选：' })}</span>
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1 border border-brand-200 text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                    <span>{activeCategoryObj?.name || selectedCategory}</span>
                    <X className="w-3 h-3 cursor-pointer" onClick={() => updateParams({ category: null })} />
                  </span>
                )}
                {selectedFormat && (
                  <span className="inline-flex items-center gap-1 border border-brand-200 text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                    <span>{tx({ vi: 'Dạng bài:', en: 'Format:', zh: '体裁：' })} {activeFormatObj?.name || selectedFormat}</span>
                    <X className="w-3 h-3 cursor-pointer" onClick={() => updateParams({ format: null })} />
                  </span>
                )}
                {selectedTopic && (
                  <span className="inline-flex items-center gap-1 border border-brand-200 text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                    <span>{tx({ vi: 'Chủ đề:', en: 'Topic:', zh: '主题：' })} {selectedTopic}</span>
                    <X className="w-3 h-3 cursor-pointer" onClick={() => updateParams({ topic: null })} />
                  </span>
                )}
                {selectedTag && (
                  <span className="inline-flex items-center gap-1 border border-brand-200 text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                    <span>{tx({ vi: 'Thẻ:', en: 'Tag:', zh: '标签：' })} {selectedTag}</span>
                    <X className="w-3 h-3 cursor-pointer" onClick={() => updateParams({ tag: null })} />
                  </span>
                )}
                {onlyExercise && (
                  <span className="inline-flex items-center gap-1 border border-brand-200 text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                    <span>{tx({ vi: 'Có bài tập thực hành', en: 'Hands-on Exercise', zh: '含实操练习' })}</span>
                    <X className="w-3 h-3 cursor-pointer" onClick={() => updateParams({ exercise: null })} />
                  </span>
                )}
                {searchTerm && (
                  <span className="inline-flex items-center gap-1 border border-slate-300 text-ink-800 bg-slate-50 px-2 py-0.5 rounded">
                    <span>"{searchTerm}"</span>
                    <X className="w-3 h-3 cursor-pointer" onClick={handleRemoveSearchTerm} />
                  </span>
                )}
              </div>
            )}

            {/* Articles Grid */}
            {paginatedArticles.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 2xl:grid-cols-5 gap-3.5">
                {paginatedArticles.map((item) => (
                  <ArticleCard key={item.id} article={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white border border-slate-200 rounded-xl p-8 shadow-soft">
                <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto text-brand-600 mb-4">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-bold text-ink-900">
                  {tx({ vi: 'Không tìm thấy bài viết phù hợp', en: 'No matching articles found', zh: '未找到匹配文章' })}
                </h3>
                <p className="mt-1 text-xs text-ink-500 max-w-sm mx-auto">
                  {tx({
                    vi: 'Hãy thử tìm bằng từ khóa chung hơn hoặc xóa bớt bộ lọc bên trái.',
                    en: 'Try broader search keywords or clear active filters on the left.',
                    zh: '请尝试使用更通用的关键词，或清除左侧筛选条件。',
                  })}
                </p>
                <button
                  onClick={handleClearFilters}
                  className="mt-4 px-6 py-2 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold uppercase rounded-lg shadow-xs"
                >
                  {tx({ vi: 'Xóa toàn bộ bộ lọc', en: 'Clear all filters', zh: '清除全部筛选' })}
                </button>
              </div>
            )}

            {/* Bottom Pagination */}
            {totalPages > 1 && (
              <div className="py-8 flex items-center justify-center gap-2 flex-wrap">
                <button
                  disabled={safePage <= 1}
                  onClick={() => { setPage(safePage - 1); window.scrollTo(0, 0); }}
                  className="p-2 border border-slate-300 bg-white text-ink-600 rounded hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: totalPages }).map((_, i) => {
                  const pNum = i + 1;
                  return (
                    <button
                      key={pNum}
                      onClick={() => { setPage(pNum); window.scrollTo(0, 0); }}
                      className={`w-9 h-9 text-xs font-bold rounded transition-all ${
                        safePage === pNum
                          ? 'bg-brand-600 text-white shadow-xs'
                          : 'bg-white border border-slate-300 text-ink-700 hover:bg-slate-50'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}

                <button
                  disabled={safePage >= totalPages}
                  onClick={() => { setPage(safePage + 1); window.scrollTo(0, 0); }}
                  className="p-2 border border-slate-300 bg-white text-ink-600 rounded hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
