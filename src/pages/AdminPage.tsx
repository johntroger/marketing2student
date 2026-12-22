import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Bot,
  CheckCircle2,
  ExternalLink,
  FileText,
  KeyRound,
  LayoutDashboard,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Plus,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Wrench,
} from 'lucide-react';
import { AdminLibraryManager } from '../components/AdminLibraryManager';
import { useAuth } from '../context/AuthContext';
import { aiTools } from '../data/aiTools';
import { articles } from '../data/articles';
import { marketingTools } from '../data/tools';
import { SUPER_ADMIN_EMAILS } from '../services/adminEmails';
import {
  fetchAdminConfig,
  getSavedAdminPasscodeSession,
  isEmailWhitelistedAdmin,
  setSavedAdminPasscodeSession,
  updateAdminConfig,
  verifyAdminPasscode,
} from '../services/adminAuthService';
import {
  formatShortWallet,
  getAllBookNfts,
  syncBookNftsFromFirestore,
  type BookNftRecord,
} from '../services/bookNftRegistryService';
import { getMarketingBooks, syncBooksOverridesFromFirestore } from '../services/booksCatalogService';
import { useSEO } from '../utils/useSEO';
import { useTranslation } from '../i18n';

type AdminTabId = 'dashboard' | 'library' | 'nfts' | 'settings';

export const AdminPage: React.FC = () => {
  const { user, signInWithGoogle, logout } = useAuth();
  const { tx } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  useSEO({
    title: tx({
      vi: 'Admin CMS • Quản Trị Thư Viện Sách Marketing & Sổ Cái NFT | Marketing2Student',
      en: 'Admin CMS • Book Library & NFT Registry | Marketing2Student',
      zh: '后台管理 CMS • 图书库与 NFT 账本 | Marketing2Student',
    }),
    description: tx({
      vi: 'Bảng quản trị trung tâm dành cho Ban biên tập Marketing2Student: quản lý đầu sách Marketing, ảnh bìa, sổ cái NFT Độc bản 1/1 và phân quyền Admin.',
      en: 'Editorial management console for Marketing2Student: manage marketing books, covers, 1/1 NFT ledger, and admin permissions.',
      zh: 'Marketing2Student 编辑管理后台：管理营销图书、封面、1/1 NFT 账本与管理员权限。',
    }),
    canonicalUrl: 'https://marketing2student.com/admin',
  });

  const initialTab = (searchParams.get('tab') as AdminTabId) || 'library';
  const [activeTab, setActiveTab] = useState<AdminTabId>(
    ['dashboard', 'library', 'nfts', 'settings'].includes(initialTab) ? initialTab : 'library',
  );

  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  const [isUnlocked, setIsUnlocked] = useState<boolean>(
    () => isLocalhost || getSavedAdminPasscodeSession(),
  );
  const [authMethod, setAuthMethod] = useState<'localhost' | 'google' | 'passcode' | null>(() =>
    isLocalhost ? 'localhost' : getSavedAdminPasscodeSession() ? 'passcode' : null,
  );
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [booksCount, setBooksCount] = useState(() => getMarketingBooks({ includeDrafts: true }).length);
  const [missingCoverCount, setMissingCoverCount] = useState(
    () => getMarketingBooks({ includeDrafts: true }).filter((b) => !b.cover_image).length,
  );
  const [bookNfts, setBookNfts] = useState<BookNftRecord[]>(() => getAllBookNfts());

  // Settings tab states
  const [extraEmails, setExtraEmails] = useState<string[]>([]);
  const [newEmailInput, setNewEmailInput] = useState('');
  const [newPasscodeInput, setNewPasscodeInput] = useState('');
  const [settingsNotice, setSettingsNotice] = useState<string | null>(null);

  useEffect(() => {
    void syncBooksOverridesFromFirestore().then(() => {
      const all = getMarketingBooks({ includeDrafts: true });
      setBooksCount(all.length);
      setMissingCoverCount(all.filter((b) => !b.cover_image).length);
    });
    void syncBookNftsFromFirestore().then(setBookNfts);
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    let cancelled = false;
    void isEmailWhitelistedAdmin(user.email).then((allowed) => {
      if (cancelled) return;
      if (allowed) {
        setIsUnlocked(true);
        setAuthMethod('google');
        setAuthError(null);
      } else if (!isLocalhost && !getSavedAdminPasscodeSession()) {
        setAuthError(
          tx({
            vi: `Email "${user.email}" chưa nằm trong danh sách Admin được cấp quyền. Hãy đăng nhập bằng email Quản trị viên hoặc nhập mã Admin Passcode dự phòng.`,
            en: `Email "${user.email}" is not on the authorized Admin whitelist. Sign in with an admin account or use the backup passcode.`,
            zh: `邮箱“${user.email}”不在授权管理员白名单中，请使用管理员账号登录或输入备用口令。`,
          }),
        );
      }
    });
    return () => {
      cancelled = true;
    };
  }, [user?.email, isLocalhost]);

  useEffect(() => {
    if (!isUnlocked) return;
    void fetchAdminConfig().then((cfg) => setExtraEmails(cfg.extraAdminEmails));
  }, [isUnlocked]);

  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    setAuthError(null);
    try {
      const ok = await verifyAdminPasscode(passcodeInput);
      if (!ok) {
        setAuthError(tx({ vi: 'Mã Admin Passcode không chính xác.', en: 'Incorrect Admin Passcode.', zh: '管理员口令不正确。' }));
        return;
      }
      setSavedAdminPasscodeSession(true);
      setIsUnlocked(true);
      setAuthMethod('passcode');
      setPasscodeInput('');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleAdminLock = async () => {
    setSavedAdminPasscodeSession(false);
    if (authMethod === 'google') {
      await logout();
    }
    if (!isLocalhost) {
      setIsUnlocked(false);
      setAuthMethod(null);
    }
  };

  const selectTab = (tab: AdminTabId) => {
    setActiveTab(tab);
    setSearchParams({ tab }, { replace: true });
  };

  const handleAddAdminEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newEmailInput.trim().toLowerCase();
    if (!clean || !clean.includes('@')) return;
    const next = Array.from(new Set([...extraEmails, clean]));
    await updateAdminConfig({ extraAdminEmails: next });
    setExtraEmails(next);
    setNewEmailInput('');
    setSettingsNotice(tx({
      vi: `Đã cấp quyền Admin cho email ${clean}!`,
      en: `Granted Admin access to ${clean}!`,
      zh: `已授予 ${clean} 管理员权限！`,
    }));
  };

  const handleRemoveAdminEmail = async (emailToRemove: string) => {
    const next = extraEmails.filter((e) => e !== emailToRemove);
    await updateAdminConfig({ extraAdminEmails: next });
    setExtraEmails(next);
    setSettingsNotice(tx({
      vi: `Đã thu hồi quyền Admin của ${emailToRemove}.`,
      en: `Revoked Admin access for ${emailToRemove}.`,
      zh: `已撤销 ${emailToRemove} 的管理员权限。`,
    }));
  };

  const handleChangePasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPasscodeInput.trim().length < 6) {
      setSettingsNotice(tx({
        vi: 'Mã Passcode mới cần tối thiểu 6 ký tự.',
        en: 'New passcode must be at least 6 characters.',
        zh: '新口令至少需要 6 个字符。',
      }));
      return;
    }
    await updateAdminConfig({ newPasscode: newPasscodeInput.trim() });
    setNewPasscodeInput('');
    setSettingsNotice(tx({
      vi: 'Đã cập nhật mã Admin Passcode dự phòng (lưu băm SHA-256 trên Firestore)!',
      en: 'Updated backup Admin Passcode (stored as SHA-256 hash on Firestore)!',
      zh: '已更新备用管理员口令（以 SHA-256 哈希存储于 Firestore）！',
    }));
  };

  const totalPlatformAssets = useMemo(
    () => booksCount + articles.length + marketingTools.length + aiTools.length,
    [booksCount],
  );

  // ============================================================================
  // LOCKED GATE
  // ============================================================================
  if (!isUnlocked) {
    return (
      <div className="min-h-[80vh] bg-surface-100 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-soft space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-brand-50 border border-brand-200 text-brand-600 flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-extrabold text-ink-900">
              {tx({ vi: 'Cổng Quản Trị Admin — Marketing2Student', en: 'Admin Portal — Marketing2Student', zh: '管理员入口 — Marketing2Student' })}
            </h1>
            <p className="text-xs text-ink-500 leading-relaxed">
              {tx({
                vi: 'Đăng nhập bằng tài khoản Google Admin được cấp quyền (whitelist) hoặc nhập mã Admin Passcode dự phòng để quản lý Thư viện Sách Marketing.',
                en: 'Sign in with a whitelisted Google Admin account or enter the backup Admin Passcode to manage the book library.',
                zh: '请使用白名单内的 Google 管理员账号登录，或输入备用口令以管理营销图书库。',
              })}
            </p>
          </div>

          {authError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>{tx({ vi: 'Đăng nhập bằng Google Admin', en: 'Sign in with Google Admin', zh: '使用 Google 管理员登录' })}</span>
          </button>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200" />
            <span className="shrink mx-3 text-[11px] font-semibold text-ink-400 uppercase">
              {tx({ vi: 'Hoặc dùng Mã Passcode dự phòng', en: 'Or use backup passcode', zh: '或使用备用口令' })}
            </span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <form onSubmit={(e) => void handlePasscodeSubmit(e)} className="space-y-3">
            <div className="relative">
              <KeyRound className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                name="admin-passcode"
                autoComplete="current-password"
                required
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder={tx({ vi: 'Nhập mã Admin Passcode...', en: 'Enter Admin Passcode...', zh: '输入管理员口令...' })}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm text-ink-900 focus:outline-none focus:border-brand-600"
              />
            </div>
            <button
              type="submit"
              disabled={authBusy}
              className="w-full py-2.5 rounded-xl bg-ink-900 hover:bg-ink-800 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {authBusy && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{tx({ vi: 'Mở khóa Bảng Quản Trị', en: 'Unlock Admin Panel', zh: '解锁管理后台' })}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ============================================================================
  // UNLOCKED ADMIN CMS
  // ============================================================================
  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-6 bg-surface-100 min-h-screen space-y-6 pb-16">
      {/* Top Admin Header */}
      <div className="bg-gradient-to-r from-[#1c244b] to-brand-700 text-white rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-soft">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            <ShieldCheck className="w-4 h-4" />
            <span>
              {tx({
                vi: `Admin CMS Đã Xác Thực (${authMethod === 'google' ? user?.email : authMethod === 'localhost' ? 'Localhost Dev' : 'Admin Passcode'})`,
                en: `Admin CMS Authenticated (${authMethod === 'google' ? user?.email : authMethod === 'localhost' ? 'Localhost Dev' : 'Admin Passcode'})`,
                zh: `已验证管理员身份（${authMethod === 'google' ? user?.email : authMethod === 'localhost' ? 'Localhost Dev' : 'Admin Passcode'}）`,
              })}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold">
            {tx({
              vi: 'Trung Tâm Quản Trị Thư Viện Sách Marketing & Sổ Cái NFT',
              en: 'Marketing Book Library & NFT Ledger CMS',
              zh: '营销图书库与 NFT 账本管理中心',
            })}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => selectTab('dashboard')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'dashboard' ? 'bg-white text-ink-900' : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>{tx({ vi: 'Tổng quan', en: 'Overview', zh: '概览' })}</span>
          </button>
          <button
            type="button"
            onClick={() => selectTab('library')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'library' ? 'bg-white text-ink-900' : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{tx({ vi: `Thư viện Sách (${booksCount})`, en: `Book Library (${booksCount})`, zh: `图书库 (${booksCount})` })}</span>
          </button>
          <button
            type="button"
            onClick={() => selectTab('nfts')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'nfts' ? 'bg-white text-ink-900' : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            <Award className="w-3.5 h-3.5 text-amber-300" />
            <span>{tx({ vi: `Sổ cái NFT (${bookNfts.length})`, en: `NFT Ledger (${bookNfts.length})`, zh: `NFT 账本 (${bookNfts.length})` })}</span>
          </button>
          <button
            type="button"
            onClick={() => selectTab('settings')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'settings' ? 'bg-white text-ink-900' : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>{tx({ vi: 'Phân quyền', en: 'Permissions', zh: '权限设置' })}</span>
          </button>
          {!isLocalhost && (
            <button
              type="button"
              onClick={() => void handleAdminLock()}
              className="px-3 py-2 rounded-xl bg-rose-500/25 hover:bg-rose-500/40 text-rose-100 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{tx({ vi: 'Khóa', en: 'Lock', zh: '锁定' })}</span>
            </button>
          )}
        </div>
      </div>

      {/* TAB CONTENT */}
      {activeTab === 'library' && <AdminLibraryManager />}

      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-1">
              <div className="flex items-center justify-between text-ink-500 text-xs font-semibold">
                <span>{tx({ vi: 'Đầu sách Marketing', en: 'Marketing Books', zh: '营销图书' })}</span>
                <BookOpen className="w-4 h-4 text-brand-600" />
              </div>
              <div className="text-2xl font-black text-ink-900">{booksCount}</div>
              <div className="text-[11px] text-amber-700">
                {missingCoverCount > 0
                  ? tx({
                      vi: `${missingCoverCount} cuốn đang dùng logo dự phòng`,
                      en: `${missingCoverCount} books using fallback cover`,
                      zh: `${missingCoverCount} 本图书使用默认封面`,
                    })
                  : tx({ vi: '100% đầu sách đã có ảnh bìa', en: '100% of books have covers', zh: '100% 图书均已配置封面' })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-1">
              <div className="flex items-center justify-between text-ink-500 text-xs font-semibold">
                <span>{tx({ vi: 'Sách NFT Độc bản 1/1', en: 'Unique 1/1 NFT Books', zh: '1/1 唯一 NFT 图书' })}</span>
                <Award className="w-4 h-4 text-amber-500" />
              </div>
              <div className="text-2xl font-black text-ink-900">{bookNfts.length}</div>
              <div className="text-[11px] text-emerald-700">
                {tx({ vi: 'Khóa Write-Once trên Cloud Firestore', en: 'Write-once lock on Cloud Firestore', zh: 'Cloud Firestore 一次写入锁定' })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-1">
              <div className="flex items-center justify-between text-ink-500 text-xs font-semibold">
                <span>{tx({ vi: 'Bài viết Học thuật Blog', en: 'Blog Academic Articles', zh: '博客学术文章' })}</span>
                <FileText className="w-4 h-4 text-brand-600" />
              </div>
              <div className="text-2xl font-black text-ink-900">{articles.length}</div>
              <div className="text-[11px] text-ink-500">
                {tx({ vi: `Tổng tài nguyên toàn sàn: ${totalPlatformAssets}`, en: `Total platform assets: ${totalPlatformAssets}`, zh: `全站资源总数：${totalPlatformAssets}` })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-1">
              <div className="flex items-center justify-between text-ink-500 text-xs font-semibold">
                <span>{tx({ vi: 'Công cụ MarTech & AI', en: 'MarTech & AI Tools', zh: 'MarTech 与 AI 工具' })}</span>
                <div className="flex items-center gap-1">
                  <Wrench className="w-3.5 h-3.5 text-brand-600" />
                  <Bot className="w-3.5 h-3.5 text-brand-600" />
                </div>
              </div>
              <div className="text-2xl font-black text-ink-900">
                {marketingTools.length + aiTools.length}
              </div>
              <div className="text-[11px] text-ink-500">
                {marketingTools.length} MarTech • {aiTools.length} AI Tools
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-extrabold text-ink-900">
                {tx({ vi: 'Quản trị nhanh Thư viện Sách Marketing', en: 'Quick Library Management', zh: '快速管理营销图书库' })}
              </h2>
              <p className="text-xs text-ink-500 mt-1">
                {tx({
                  vi: 'Chỉnh sửa ảnh bìa, thêm giáo trình mới hoặc kiểm tra các chứng nhận NFT 1/1 vừa được sinh viên đúc.',
                  en: 'Edit book covers, add new textbooks, or review recently minted 1/1 NFT certificates.',
                  zh: '编辑封面、新增教材或审核学生新铸造的 1/1 NFT 证书。',
                })}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => selectTab('library')}
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold cursor-pointer"
              >
                {tx({ vi: 'Mở Quản lý Thư viện Sách →', en: 'Open Library Manager →', zh: '打开图书管理 →' })}
              </button>
              <Link
                to="/tu-sach-cong-cong"
                className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-ink-800"
              >
                {tx({ vi: 'Xem Tủ sách Công cộng', en: 'View Public Shelf', zh: '查看公共书架' })}
              </Link>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'nfts' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-ink-900">
                {tx({
                  vi: `Sổ Cái Chứng Nhận Sách NFT Độc Bản 1/1 (${bookNfts.length})`,
                  en: `1/1 Unique Book NFT Ledger (${bookNfts.length})`,
                  zh: `1/1 唯一图书 NFT 账本 (${bookNfts.length})`,
                })}
              </h2>
              <p className="text-xs text-ink-500">
                {tx({
                  vi: 'Danh sách toàn bộ các cuốn sách đã có chủ sở hữu độc bản trên Smart Contract Sepolia (`m2s:*`) và Cardano Preprod.',
                  en: 'All books claimed uniquely on Sepolia Smart Contract (`m2s:*`) and Cardano Preprod.',
                  zh: '在 Sepolia 智能合约（`m2s:*`）与 Cardano Preprod 上已完成唯一铸造的全部图书。',
                })}
              </p>
            </div>
            <Link
              to="/tu-sach-cong-cong"
              target="_blank"
              className="text-xs font-bold text-brand-600 hover:underline inline-flex items-center gap-1"
            >
              <span>{tx({ vi: 'Mở trang công khai', en: 'Open public page', zh: '打开公开页面' })}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>

          {bookNfts.length === 0 ? (
            <div className="py-10 text-center text-xs text-ink-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              {tx({ vi: 'Chưa có cuốn sách nào được đúc NFT 1/1.', en: 'No 1/1 NFT books minted yet.', zh: '暂无已铸造的 1/1 NFT 图书。' })}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-ink-600 uppercase text-[11px]">
                  <tr>
                    <th className="py-3 px-4">{tx({ vi: 'Tựa sách & Namespace', en: 'Book & Namespace', zh: '书名与命名空间' })}</th>
                    <th className="py-3 px-4">{tx({ vi: 'Chủ sở hữu', en: 'Owner', zh: '持有者' })}</th>
                    <th className="py-3 px-4">{tx({ vi: 'Mạng lưới', en: 'Network', zh: '网络' })}</th>
                    <th className="py-3 px-4">{tx({ vi: 'Mã xác thực', en: 'Verify Code', zh: '验证码' })}</th>
                    <th className="py-3 px-4 text-right">{tx({ vi: 'Ngày đúc', en: 'Minted At', zh: '铸造日期' })}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookNfts.map((n) => (
                    <tr key={n.book_key}>
                      <td className="py-2.5 px-4">
                        <div className="font-bold text-ink-900">{n.book_title}</div>
                        <code className="text-[10px] text-ink-500">{n.onchain_book_key || `m2s:${n.book_key}`}</code>
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="font-bold text-ink-800">{n.owner_name}</div>
                        <div className="font-mono text-[11px] text-ink-500">{formatShortWallet(n.owner_address)}</div>
                      </td>
                      <td className="py-2.5 px-4 text-ink-700">{n.network}</td>
                      <td className="py-2.5 px-4">
                        <Link
                          to={`/verify/${n.verify_code}`}
                          target="_blank"
                          className="font-mono font-bold text-brand-600 hover:underline"
                        >
                          {n.verify_code}
                        </Link>
                      </td>
                      <td className="py-2.5 px-4 text-right text-ink-500">{n.minted_at.slice(0, 10)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft space-y-4">
            <h2 className="text-base font-extrabold text-ink-900">
              {tx({ vi: 'Danh Sách Email Google Admin Được Cấp Quyền', en: 'Authorized Google Admin Emails', zh: '授权 Google 管理员邮箱列表' })}
            </h2>
            <p className="text-xs text-ink-500">
              {tx({
                vi: <>Người dùng đăng nhập Google bằng các email dưới đây sẽ tự động mở khóa quyền chỉnh sửa tại <code className="bg-slate-100 px-1 rounded">/admin</code>.</>,
                en: <>Users signing in with these Google emails automatically unlock editing at <code className="bg-slate-100 px-1 rounded">/admin</code>.</>,
                zh: <>使用以下 Google 邮箱登录的用户将自动解锁 <code className="bg-slate-100 px-1 rounded">/admin</code> 编辑权限。</>,
              })}
            </p>

            {settingsNotice && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{settingsNotice}</span>
              </div>
            )}

            <div className="space-y-2 text-xs">
              {SUPER_ADMIN_EMAILS.map((em) => (
                <div
                  key={em}
                  className="flex items-center justify-between p-3 rounded-xl bg-brand-50/70 border border-brand-200"
                >
                  <span className="font-mono font-bold text-brand-800">{em}</span>
                  <span className="text-[10px] font-extrabold uppercase bg-brand-600 text-white px-2 py-0.5 rounded">
                    Super Admin
                  </span>
                </div>
              ))}

              {extraEmails.map((em) => (
                <div
                  key={em}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200"
                >
                  <span className="font-mono font-semibold text-ink-800">{em}</span>
                  <button
                    type="button"
                    onClick={() => void handleRemoveAdminEmail(em)}
                    className="text-rose-600 hover:text-rose-700 p-1 cursor-pointer"
                    title={tx({ vi: 'Thu hồi quyền', en: 'Revoke access', zh: '撤销权限' })}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={(e) => void handleAddAdminEmail(e)} className="flex gap-2 pt-2">
              <input
                type="email"
                required
                value={newEmailInput}
                onChange={(e) => setNewEmailInput(e.target.value)}
                placeholder={tx({ vi: 'Thêm email cộng tác viên Admin...', en: 'Add collaborator admin email...', zh: '添加协作管理员邮箱...' })}
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{tx({ vi: 'Thêm', en: 'Add', zh: '添加' })}</span>
              </button>
            </form>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft space-y-4">
            <h2 className="text-base font-extrabold text-ink-900">
              {tx({ vi: 'Đổi Mã Admin Passcode Dự Phòng', en: 'Change Backup Admin Passcode', zh: '修改备用管理员口令' })}
            </h2>
            <p className="text-xs text-ink-500">
              {tx({
                vi: <>Mã dự phòng chỉ lưu dưới dạng hàm băm một chiều SHA-256 trên Cloud Firestore (mặc định ban đầu: <code className="bg-slate-100 px-1 rounded">M2S-ADMIN-2026</code>).</>,
                en: <>Stored only as a one-way SHA-256 hash on Cloud Firestore (initial default: <code className="bg-slate-100 px-1 rounded">M2S-ADMIN-2026</code>).</>,
                zh: <>备用口令仅以单向 SHA-256 哈希存储于 Cloud Firestore（初始默认：<code className="bg-slate-100 px-1 rounded">M2S-ADMIN-2026</code>）。</>,
              })}
            </p>
            <form onSubmit={(e) => void handleChangePasscode(e)} className="space-y-3">
              <input
                type="password"
                name="new-admin-passcode"
                autoComplete="new-password"
                minLength={6}
                required
                value={newPasscodeInput}
                onChange={(e) => setNewPasscodeInput(e.target.value)}
                placeholder={tx({ vi: 'Nhập mã Passcode mới (tối thiểu 6 ký tự)...', en: 'Enter new passcode (min 6 chars)...', zh: '输入新口令（至少 6 位）...' })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-ink-900 hover:bg-ink-800 text-white text-xs font-bold cursor-pointer"
              >
                {tx({ vi: 'Cập nhật Passcode Mới', en: 'Update Passcode', zh: '更新口令' })}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
