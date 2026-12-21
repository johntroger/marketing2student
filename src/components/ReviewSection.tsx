import React, { useState, useEffect, useMemo } from 'react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  serverTimestamp,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../context/AuthContext';
import { Star, MessageSquare, Send, CheckCircle2, User as UserIcon, LogIn, AlertCircle } from 'lucide-react';
import { useTranslation } from '../i18n';

interface Review {
  id: string;
  productSlug: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  createdAt: Timestamp | null;
}

interface ReviewSectionProps {
  articleSlug: string;
  articleTitle: string;
  variant?: 'article' | 'agency';
}

export const ReviewSection: React.FC<ReviewSectionProps> = ({
  articleSlug,
  articleTitle,
  variant = 'article',
}) => {
  const isAgency = variant === 'agency';
  const { user, signInWithGoogle } = useAuth();
  const { isEn, isZh, tx } = useTranslation();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRating, setSelectedRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const storageSlug = `m2s_${articleSlug}`;

  useEffect(() => {
    setLoading(true);
    setErrorMessage(null);

    try {
      const reviewsRef = collection(db, 'reviews');
      const q = query(
        reviewsRef,
        where('productSlug', '==', storageSlug)
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const items: Review[] = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          items.push({
            id: doc.id,
            productSlug: data.productSlug,
            userId: data.userId,
            userName: data.userName || tx({ vi: 'Sinh viên / Độc giả', en: 'Student / Reader', zh: '学生 / 读者' }),
            userAvatar: data.userAvatar || '',
            rating: data.rating || 5,
            comment: data.comment || '',
            createdAt: data.createdAt || null,
          });
        });

        items.sort((a, b) => {
          const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : ((a.createdAt as any)?.seconds ? (a.createdAt as any).seconds * 1000 : 0);
          const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : ((b.createdAt as any)?.seconds ? (b.createdAt as any).seconds * 1000 : 0);
          return tB - tA;
        });

        setReviews(items);
        setLoading(false);
      }, (error) => {
        console.warn('Firestore reviews fetch notice:', error.message);
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (err: any) {
      console.warn('Firestore setup error:', err);
      setLoading(false);
    }
  }, [storageSlug, isEn]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 5.0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const ratingDescriptions: { [key: number]: string } = isAgency
    ? isZh
      ? {
          1: '体验欠佳 — 需谨慎参考',
          2: '一般 — 仍有改进空间',
          3: '环境与服务较为稳定',
          4: '非常好 — 专业且值得推荐',
          5: '极佳 — 口碑与团队氛围出色！',
        }
      : isEn
        ? {
            1: 'Below expectations — proceed with caution',
            2: 'Fair — several areas to improve',
            3: 'Solid environment and services',
            4: 'Very good — professional and recommended',
            5: 'Outstanding — great reputation & team culture!',
          }
        : {
            1: 'Trải nghiệm chưa tốt — cần lưu ý',
            2: 'Tạm ổn — còn điểm cần cải thiện',
            3: 'Môi trường / dịch vụ khá ổn',
            4: 'Rất tốt — chuyên nghiệp & đáng cân nhắc',
            5: 'Xuất sắc — uy tín và môi trường tuyệt vời!',
          }
    : isZh
      ? {
          1: '需要更多具体案例',
          2: '一般 — 可以讲解得更深入',
          3: '对学习与参考有帮助',
          4: '非常好 — 实用且可落地',
          5: '极佳 — 高价值的实战洞见！',
        }
      : isEn
        ? {
            1: 'Needs more concrete examples',
            2: 'Fair — Could use deeper explanation',
            3: 'Helpful for study & reference',
            4: 'Very good — Practical & actionable',
            5: 'Excellent — High-value applied insight!',
          }
        : {
            1: 'Cần bổ sung thêm ví dụ',
            2: 'Tạm ổn — Cần giải thích sâu hơn',
            3: 'Khá hữu ích cho việc học',
            4: 'Rất tốt — Dễ áp dụng thực tế',
            5: 'Tuyệt vời — Kiến thức thực chiến rất giá trị!',
          };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!user) {
      await signInWithGoogle();
      return;
    }

    if (!commentText.trim()) {
      alert(
        isAgency
          ? tx({
              vi: 'Vui lòng nhập nội dung đánh giá hoặc thảo luận về công ty.',
              en: 'Please enter your review or discussion note about this agency.',
              zh: '请输入您对该公司的评价或讨论内容。',
            })
          : tx({
              vi: 'Vui lòng nhập nội dung thảo luận hoặc câu hỏi của bạn.',
              en: 'Please enter your discussion note or question.',
              zh: '请输入您的讨论内容或问题。',
            }),
      );
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'reviews'), {
        productSlug: storageSlug,
        productTitle: articleTitle,
        userId: user.uid,
        userName: user.displayName || user.email?.split('@')[0] || tx({ vi: 'Sinh viên Marketing', en: 'Marketing Student', zh: '市场营销学生' }),
        userAvatar: user.photoURL || '',
        rating: selectedRating,
        comment: commentText.trim(),
        createdAt: serverTimestamp(),
      });

      setCommentText('');
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error: any) {
      console.error('Error adding review:', error);
      setErrorMessage(
        tx({
          vi: `Không thể gửi bình luận lúc này: ${error.message}`,
          en: `Unable to submit comment right now: ${error.message}`,
          zh: `暂时无法提交评论：${error.message}`,
        }),
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-soft p-6 sm:p-8 mt-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-brand-600" />
            <h2 className="text-lg sm:text-xl font-bold text-ink-900 tracking-tight">
              {isAgency
                ? tx({
                    vi: 'Thảo Luận & Đánh Giá Về Công Ty',
                    en: 'Company Reviews & Discussion',
                    zh: '公司评价与讨论',
                  })
                : tx({
                    vi: 'Thảo Luận Học Thuật & Giải Bài Tập Thực Hành',
                    en: 'Academic Discussion & Exercise Submissions',
                    zh: '学术讨论与实战练习交流',
                  })}
            </h2>
          </div>
          <p className="text-xs text-ink-500 mt-1">
            {isAgency
              ? tx({
                  vi: `Chia sẻ trải nghiệm thực tập, làm việc, hợp tác dự án hoặc đặt câu hỏi về ${articleTitle}`,
                  en: `Share your internship, work, or client experience, or ask questions about ${articleTitle}`,
                  zh: `分享您在 ${articleTitle} 的实习、工作或合作体验，或提出问题`,
                })
              : tx({
                  vi: 'Đặt câu hỏi, nộp kết quả bài tập thực hành hoặc chia sẻ góc nhìn của bạn về chủ đề này',
                  en: 'Ask questions, submit your practical exercise results, or share your analytical perspective',
                  zh: '提出问题、提交练习结果或分享您的分析观点',
                })}
          </p>
        </div>

        {/* Rating Badge */}
        <div className="flex items-center gap-3 bg-brand-50/80 border border-brand-200 px-4 py-2 rounded-xl shrink-0">
          <div className="text-2xl font-black text-brand-600">
            {averageRating}
          </div>
          <div>
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-3.5 h-3.5 ${
                    star <= Math.round(Number(averageRating))
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
            <div className="text-[11px] font-medium text-ink-600 mt-0.5">
              {isAgency
                ? tx({
                    vi: `${reviews.length} đánh giá & thảo luận từ cộng đồng`,
                    en: `${reviews.length} community reviews & discussions`,
                    zh: `${reviews.length} 条社区评价与讨论`,
                  })
                : tx({
                    vi: `${reviews.length} thảo luận từ sinh viên & độc giả`,
                    en: `${reviews.length} discussions from students & readers`,
                    zh: `${reviews.length} 条来自学生与读者的讨论`,
                  })}
            </div>
          </div>
        </div>
      </div>

      {/* Submission Box */}
      <div className="my-6 p-5 bg-slate-50/70 border border-slate-200/80 rounded-xl">
        <h3 className="text-sm font-bold text-ink-900 mb-3 flex items-center gap-2">
          <span>
            {isAgency
              ? tx({
                  vi: 'Gửi đánh giá hoặc thảo luận về công ty',
                  en: 'Write a review or start a discussion',
                  zh: '发布公司评价或参与讨论',
                })
              : tx({
                  vi: 'Gửi thảo luận hoặc bài giải thực hành của bạn',
                  en: 'Post your discussion or exercise solution',
                  zh: '发布您的讨论或练习解答',
                })}
          </span>
          {user && (
            <span className="text-[11px] font-normal text-ink-500">
              ({tx({ vi: 'Đang đăng nhập:', en: 'Signed in as:', zh: '当前登录：' })} <strong>{user.displayName || user.email}</strong>)
            </span>
          )}
        </h3>

        <div className="mb-4">
          <label className="block text-xs font-medium text-ink-700 mb-1.5">
            {isAgency
              ? tx({
                  vi: 'Đánh giá mức độ hài lòng / uy tín của công ty:',
                  en: 'Rate this agency:',
                  zh: '评价该公司综合表现：',
                })
              : tx({
                  vi: 'Đánh giá mức độ hữu ích của bài viết:',
                  en: 'Rate the usefulness of this resource:',
                  zh: '评价本篇内容的实用程度：',
                })}
          </label>
          <div className="flex items-center gap-1.5 flex-wrap">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => setSelectedRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="p-1 hover:scale-110 transition-transform focus:outline-none"
              >
                <Star
                  className={`w-5 h-5 transition-colors ${
                    star <= (hoverRating || selectedRating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
            <span className="text-xs font-semibold text-brand-700 ml-2">
              {ratingDescriptions[hoverRating || selectedRating]}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <textarea
              rows={3}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={
                isAgency
                  ? tx({
                      vi: 'Chia sẻ cảm nhận về văn hóa công ty, môi trường thực tập, chất lượng dịch vụ, quy trình phỏng vấn hoặc đặt câu hỏi...',
                      en: 'Share thoughts on company culture, internship experience, service quality, interview process, or ask a question...',
                      zh: '分享对公司文化、实习环境、服务质量、面试流程的真实看法，或提出问题...',
                    })
                  : tx({
                      vi: 'Chia sẻ câu trả lời cho phần Bài tập thực hành, đặt câu hỏi cho giảng viên hoặc ghi chú bài học tâm đắc...',
                      en: 'Share your answer to the practical exercise, ask a question, or note key takeaways...',
                      zh: '分享您的实战练习答案、向讲师提问或记录学习心得...',
                    })
              }
              className="w-full text-xs sm:text-sm p-3.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-600 focus:outline-none placeholder:text-ink-400 text-ink-900 transition-all resize-y"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="text-[11px] text-ink-500">
              {isAgency
                ? tx({
                    vi: '* Đánh giá khách quan, văn minh và tôn trọng. Không đăng thông tin nhạy cảm hoặc công kích cá nhân.',
                    en: '* Please keep reviews objective, constructive, and respectful — avoid sensitive info or personal attacks.',
                    zh: '* 请保持评价客观、理性与尊重，请勿发布敏感信息或人身攻击。',
                  })
                : tx({
                    vi: '* Thảo luận văn minh, khuyến khích trích dẫn số liệu và tình huống thực tế.',
                    en: '* Constructive academic discussion encouraged — cite metrics and real-world cases.',
                    zh: '* 鼓励理性学术讨论，欢迎引用真实数据与营销案例。',
                  })}
            </div>

            {user ? (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs transition-colors shadow-xs disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>
                  {submitting
                    ? tx({ vi: 'Đang gửi...', en: 'Posting...', zh: '正在发布...' })
                    : isAgency
                      ? tx({ vi: 'Gửi đánh giá', en: 'Post Review', zh: '发布评价' })
                      : tx({ vi: 'Gửi thảo luận', en: 'Post Discussion', zh: '发布讨论' })}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={signInWithGoogle}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-ink-900 font-semibold text-xs transition-colors shadow-2xs cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-brand-600" />
                <span>
                  {isAgency
                    ? tx({ vi: 'Đăng nhập Google để đánh giá', en: 'Sign in with Google to review', zh: '使用 Google 登录以发表评价' })
                    : tx({ vi: 'Đăng nhập Google để thảo luận', en: 'Sign in with Google to comment', zh: '使用 Google 登录以参与讨论' })}
                </span>
              </button>
            )}
          </div>

          {errorMessage && (
            <div className="mt-3 p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {submitSuccess && (
            <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>
                {isAgency
                  ? tx({
                      vi: 'Cảm ơn bạn! Đánh giá của bạn đã được đăng thành công.',
                      en: 'Thank you! Your review has been posted.',
                      zh: '感谢！您的评价已成功发布。',
                    })
                  : tx({
                      vi: 'Cảm ơn bạn! Thảo luận của bạn đã được đăng thành công.',
                      en: 'Thank you! Your discussion has been posted.',
                      zh: '感谢！您的讨论已成功发布。',
                    })}
              </span>
            </div>
          )}
        </form>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-ink-800">
          {isAgency
            ? tx({
                vi: `Tất cả đánh giá & thảo luận (${reviews.length})`,
                en: `All Reviews & Discussions (${reviews.length})`,
                zh: `全部评价与讨论（${reviews.length}）`,
              })
            : tx({
                vi: `Tất cả thảo luận (${reviews.length})`,
                en: `All Discussions (${reviews.length})`,
                zh: `全部讨论（${reviews.length}）`,
              })}
        </h3>

        {loading ? (
          <div className="py-8 text-center text-xs text-ink-400">
            {isAgency
              ? tx({ vi: 'Đang tải đánh giá...', en: 'Loading reviews...', zh: '正在加载评价...' })
              : tx({ vi: 'Đang tải thảo luận...', en: 'Loading discussions...', zh: '正在加载讨论...' })}
          </div>
        ) : reviews.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {reviews.map((rev) => (
              <div key={rev.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    {rev.userAvatar ? (
                      <img
                        src={rev.userAvatar}
                        alt={rev.userName}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center text-brand-700 font-bold text-xs">
                        {rev.userName.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-ink-900">{rev.userName}</span>
                        <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-1.5 py-0.2 rounded font-medium">
                          {tx({ vi: 'Đã xác thực', en: 'Verified', zh: '已验证' })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3 h-3 ${
                                s <= rev.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        {rev.createdAt && (
                          <span className="text-[10px] text-ink-400">
                            • {new Date(rev.createdAt.toDate ? rev.createdAt.toDate() : (rev.createdAt as any).seconds ? (rev.createdAt as any).seconds * 1000 : Date.now()).toLocaleDateString(isZh ? 'zh-CN' : isEn ? 'en-US' : 'vi-VN')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-2 text-xs text-ink-700 leading-relaxed pl-10">
                  {rev.comment}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center bg-slate-50/50 rounded-xl border border-dashed border-slate-200 p-6">
            <UserIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs font-medium text-ink-700">
              {isAgency
                ? tx({
                    vi: 'Chưa có đánh giá nào cho công ty này.',
                    en: 'No reviews yet for this agency.',
                    zh: '该公司暂无评价。',
                  })
                : tx({
                    vi: 'Chưa có thảo luận nào cho bài viết này.',
                    en: 'No discussions yet for this entry.',
                    zh: '本篇内容暂无讨论。',
                  })}
            </p>
            <p className="text-[11px] text-ink-500 mt-1">
              {isAgency
                ? tx({
                    vi: `Hãy là người đầu tiên chia sẻ trải nghiệm thực tập, làm việc hoặc hợp tác với ${articleTitle}!`,
                    en: `Be the first to share your internship, work, or collaboration experience with ${articleTitle}!`,
                    zh: `成为第一个分享与 ${articleTitle} 实习、工作或合作体验的人！`,
                  })
                : tx({
                    vi: 'Hãy là người đầu tiên chia sẻ lời giải bài tập thực hành hoặc góc nhìn Marketing của bạn!',
                    en: 'Be the first to share your practical exercise solution or marketing perspective!',
                    zh: '成为第一个分享练习解答或营销观点的人！',
                  })}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
