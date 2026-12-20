import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Award, BookMarked, ChevronRight } from 'lucide-react';
import { useTranslation, localizeBook } from '../../i18n';
import {
  getMarketingBooks,
  handleBookCoverError,
  resolveBookCover,
} from '../../services/booksCatalogService';

/** Khối Thư viện sách trên trang chủ (giữ nguyên giao diện cũ, tách thành component). */
export const HomeBooks: React.FC = () => {
  const { lang, tx } = useTranslation();
  const allMarketingBooks = useMemo(() => getMarketingBooks(), []);
  const featuredMarketingBooks = useMemo(
    () =>
      allMarketingBooks
        .filter((b) => b.cover_image)
        .slice(0, 6)
        .map((b) => localizeBook(b, lang)),
    [allMarketingBooks, lang],
  );

  return (
    <section className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 mb-5 gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-ink-900 bg-amber-300 px-2.5 py-0.5 rounded">
              {tx({ vi: 'THƯ VIỆN SÁCH & NFT 1/1', en: 'BOOK LIBRARY & 1/1 NFT', zh: '图书库与 1/1 NFT' })}
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight">
              {tx({
                vi: `Thư Viện Sách Marketing Thực Chiến (${allMarketingBooks.length}+ Đầu Sách 0đ)`,
                en: `Essential Marketing Book Library (${allMarketingBooks.length}+ Zero-Cost Titles)`,
                zh: `实战市场营销图书库（${allMarketingBooks.length}+ 本免费书目）`,
              })}
            </h2>
          </div>
          <p className="text-xs text-ink-500 mt-1">
            {tx({
              vi: 'Mở khóa hồ sơ sách bằng VNE Points, lưu Tủ sách Cá nhân ghi chú đọc sâu và đúc Chứng nhận NFT Độc bản 1-of-1 trên Testnet.',
              en: 'Unlock book dossiers with VNE Points, log reading notes on your Personal Shelf, and mint 1-of-1 Testnet NFT Editions.',
              zh: '使用 VNE Points 解锁书籍档案、在个人书架记录阅读笔记并铸造测试网独版 1/1 NFT 证书。',
            })}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            to="/tu-sach-cong-cong"
            className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-200 transition-colors"
          >
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>{tx({ vi: 'Tủ sách Công cộng NFT', en: 'Public NFT Shelf', zh: '公共 NFT 书架' })}</span>
          </Link>
          <Link
            to="/tu-sach-cua-toi"
            className="inline-flex items-center gap-1 text-xs font-bold text-ink-800 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
          >
            <BookMarked className="w-3.5 h-3.5 text-brand-600" />
            <span>{tx({ vi: 'Tủ sách của tôi', en: 'My Bookshelf', zh: '我的书架' })}</span>
          </Link>
          <Link
            to="/thu-vien-sach"
            className="inline-flex items-center gap-1 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 px-3.5 py-1.5 rounded-lg transition-colors"
          >
            <span>
              {tx({
                vi: `Xem cả ${allMarketingBooks.length} cuốn`,
                en: `Browse all ${allMarketingBooks.length} books`,
                zh: `查看全部 ${allMarketingBooks.length} 本`,
              })}
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {featuredMarketingBooks.map((book) => {
          const { src, isFallbackLogo } = resolveBookCover(book.cover_image);
          return (
            <Link
              key={book.slug}
              to={`/sach/${book.slug}`}
              className="group rounded-xl border border-slate-200 hover:border-brand-600 bg-slate-50/40 p-3 flex flex-col justify-between transition-all hover:shadow-card-hover"
            >
              <div>
                <div className="aspect-[3/4] rounded-lg bg-white border border-slate-100 overflow-hidden mb-2.5 flex items-center justify-center p-2 relative">
                  <img
                    src={src}
                    alt={book.title}
                    loading="lazy"
                    onError={handleBookCoverError}
                    className={
                      isFallbackLogo
                        ? 'w-full h-full object-contain p-4'
                        : 'w-full h-full object-contain group-hover:scale-105 transition-transform'
                    }
                  />
                  <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-brand-600 text-white text-[9px] font-extrabold">
                    {book.points_cost === 0 ? tx({ vi: '0đ Mở', en: 'Free', zh: '免费' }) : `${book.points_cost} VNE`}
                  </span>
                </div>
                <h3 className="text-xs font-extrabold text-ink-900 group-hover:text-brand-600 line-clamp-2 leading-snug">
                  {book.title}
                </h3>
              </div>
              <p className="text-[10px] text-ink-500 mt-1.5 line-clamp-1">{book.author}</p>
            </Link>
          );
        })}
      </div>
    </section>

  );
};
