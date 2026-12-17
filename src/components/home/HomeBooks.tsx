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
  const { lang, isEn } = useTranslation();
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
              {isEn ? 'BOOK LIBRARY & 1/1 NFT' : 'THƯ VIỆN SÁCH & NFT 1/1'}
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-ink-900 tracking-tight">
              {isEn
                ? `Essential Marketing Book Library (${allMarketingBooks.length}+ Zero-Cost Titles)`
                : `Thư Viện Sách Marketing Thực Chiến (${allMarketingBooks.length}+ Đầu Sách 0đ)`}
            </h2>
          </div>
          <p className="text-xs text-ink-500 mt-1">
            {isEn
              ? 'Unlock book dossiers with VNE Points, log reading notes on your Personal Shelf, and mint 1-of-1 Testnet NFT Editions.'
              : 'Mở khóa hồ sơ sách bằng VNE Points, lưu Tủ sách Cá nhân ghi chú đọc sâu và đúc Chứng nhận NFT Độc bản 1-of-1 trên Testnet.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            to="/tu-sach-cong-cong"
            className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-200 transition-colors"
          >
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span>{isEn ? 'Public NFT Shelf' : 'Tủ sách Công cộng NFT'}</span>
          </Link>
          <Link
            to="/tu-sach-cua-toi"
            className="inline-flex items-center gap-1 text-xs font-bold text-ink-800 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
          >
            <BookMarked className="w-3.5 h-3.5 text-brand-600" />
            <span>{isEn ? 'My Bookshelf' : 'Tủ sách của tôi'}</span>
          </Link>
          <Link
            to="/thu-vien-sach"
            className="inline-flex items-center gap-1 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 px-3.5 py-1.5 rounded-lg transition-colors"
          >
            <span>{isEn ? `Browse all ${allMarketingBooks.length} books` : `Xem cả ${allMarketingBooks.length} cuốn`}</span>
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
                    {book.points_cost === 0 ? (isEn ? 'Free' : '0đ Mở') : `${book.points_cost} VNE`}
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
