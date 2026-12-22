// Kiểm tra m2s.firestore.rules trên Firestore Emulator (cần Java). Cách chạy: docs/FIRESTORE_RULES_CHECKLIST.md
import fs from 'node:fs';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import { collection, deleteDoc, doc, getDoc, getDocs, limit, query, serverTimestamp, setDoc, where, addDoc } from 'firebase/firestore';

const rules = fs.readFileSync(new URL('./m2s.firestore.rules', import.meta.url), 'utf8');
const env = await initializeTestEnvironment({ projectId: 'demo-m2s', firestore: { rules, host: '127.0.0.1', port: 8080 } });
const as = (uid, email, verified = true) => env.authenticatedContext(uid, { email, email_verified: verified }).firestore();
const anon = env.unauthenticatedContext().firestore();
const root = as('root', 'tranthanhtung37@gmail.com');
const an = as('uAn', 'an.nguyen@gmail.com');
const binh = as('uBinh', 'binh@gmail.com');
const editor = as('uEd', 'editor@gmail.com');

let failed = 0;
const check = async (name, expect, promise) => {
  try {
    await (expect ? assertSucceeds(promise) : assertFails(promise));
    console.log('ok  ', name);
  } catch (e) {
    failed += 1;
    console.log('FAIL', name, String(e.message).slice(0, 160));
  }
};
const yes = (n, p) => check(n, true, p);
const no = (n, p) => check(n, false, p);

await yes('super admin ghi cấu hình', setDoc(doc(root, 'm2s_admin_config/settings'), { extraAdminEmails: ['editor@gmail.com'] }));
await no('khách đọc cấu hình admin', getDoc(doc(anon, 'm2s_admin_config/settings')));
await no('người dùng thường đọc cấu hình admin', getDoc(doc(an, 'm2s_admin_config/settings')));
await yes('admin phụ đọc cấu hình', getDoc(doc(editor, 'm2s_admin_config/settings')));
await no('admin phụ tự thêm admin', setDoc(doc(editor, 'm2s_admin_config/settings'), { extraAdminEmails: [] }));
await no('email admin chưa xác minh', getDoc(doc(as('fake', 'tranthanhtung37@gmail.com', false), 'm2s_admin_config/settings')));

await no('khách ghi sách', setDoc(doc(anon, 'm2s_books/a'), { title: 'x' }));
await no('người dùng thường ghi sách', setDoc(doc(an, 'm2s_books/a'), { title: 'x' }));
await yes('admin phụ ghi sách', setDoc(doc(editor, 'm2s_books/a'), { title: 'x' }));
await yes('khách đọc danh mục sách', getDocs(collection(anon, 'm2s_books')));

const pts = { uid: 'uAn', totalPoints: 100, readPostSlugs: [], unlockedItems: [], recentEvents: [] };
await yes('ghi điểm của mình', setDoc(doc(an, 'm2s_user_points/uAn'), pts, { merge: true }));
await yes('đọc điểm của mình', getDoc(doc(an, 'm2s_user_points/uAn')));
await no('đọc điểm người khác', getDoc(doc(binh, 'm2s_user_points/uAn')));
await no('ghi điểm người khác', setDoc(doc(binh, 'm2s_user_points/uAn'), pts));

const nft = { book_key: 'kotler', status: 'ACTIVE_ORIGINAL', verify_code: 'V1', owner_address: '0x1', owner_name: 'An', book_title: 'K' };
await no('khách đúc sách', setDoc(doc(anon, 'm2s_book_nfts/kotler'), nft));
await yes('đúc sách lần đầu', setDoc(doc(an, 'm2s_book_nfts/kotler'), nft));
await no('chiếm sách đã có chủ', setDoc(doc(binh, 'm2s_book_nfts/kotler'), nft));
await yes('khách xem sổ cái', getDocs(collection(anon, 'm2s_book_nfts')));
await yes('tạo chứng nhận', setDoc(doc(an, 'm2s_user_nfts/M2S-1'), { verifyCode: 'M2S-1', title: 'T' }));
await no('sửa chứng nhận', setDoc(doc(an, 'm2s_user_nfts/M2S-1'), { verifyCode: 'M2S-1', title: 'T2' }));
await yes('khách tra chứng nhận', getDoc(doc(anon, 'm2s_user_nfts/M2S-1')));
await no('khách liệt kê chứng nhận', getDocs(collection(anon, 'm2s_user_nfts')));

const prof = { uid: 'uBinh', handle: 'binh', displayName: 'B' };
await yes('tạo hồ sơ', setDoc(doc(binh, 'm2s_public_profiles/binh'), prof, { merge: true }));
await no('ghi đè hồ sơ người khác', setDoc(doc(an, 'm2s_public_profiles/binh'), { ...prof, uid: 'uAn' }, { merge: true }));
await yes('khách xem cộng đồng', getDocs(query(collection(anon, 'm2s_public_profiles'), limit(16))));
await no('khách tải hết hồ sơ', getDocs(collection(anon, 'm2s_public_profiles')));
const shelf = { uid: 'uBinh', handle: 'binh', books: [], notes: [] };
await yes('tạo tủ sách', setDoc(doc(binh, 'm2s_bookshelves/binh'), shelf, { merge: true }));
await yes('cập nhật tủ sách', setDoc(doc(binh, 'm2s_bookshelves/binh'), shelf, { merge: true }));
await no('ghi đè tủ sách người khác', setDoc(doc(an, 'm2s_bookshelves/binh'), { ...shelf, uid: 'uAn' }, { merge: true }));
await yes('khách xem tủ sách chưa có', getDoc(doc(anon, 'm2s_bookshelves/chua-co')));

const S = 'm2s_bookshelf_social/binh__n1';
const c = (id, h) => ({ id, noteId: 'n1', ownerHandle: 'binh', authorHandle: h, authorName: h, body: 'hay quá', createdAt: 'x' });
const st = (likes, disc) => ({ likesCount: likes.length, likedHandles: likes, discussions: disc });
await no('khách thả tim', setDoc(doc(anon, S), st(['x'], [])));
await no('thả tim hộ người khác', setDoc(doc(an, S), st(['binh'], [])));
await yes('thả tim', setDoc(doc(an, S), st(['annguyen'], [])));
await yes('người thứ hai thả tim', setDoc(doc(binh, S), st(['annguyen', 'binh'], [])));
await no('xóa tim người khác', setDoc(doc(binh, S), st(['binh'], [])));
await yes('bình luận', setDoc(doc(an, S), st(['annguyen', 'binh'], [c('1', 'annguyen')])));
await no('mạo danh bình luận', setDoc(doc(an, S), st(['annguyen', 'binh'], [c('1', 'annguyen'), c('2', 'binh')])));
await no('sửa bình luận người khác', setDoc(doc(editor, S), st(['annguyen', 'binh'], [{ ...c('1', 'annguyen'), body: 'đã sửa' }])));
await no('người ngoài xóa bình luận', setDoc(doc(as('uC', 'chi@gmail.com'), S), st(['annguyen', 'binh'], [])));
await yes('chủ tủ xóa bình luận', setDoc(doc(binh, S), st(['annguyen', 'binh'], [])));
await yes('bỏ tim', setDoc(doc(an, S), st(['binh'], [])));

const rv = { productSlug: 'm2s_bai-1', productTitle: 'B', userId: 'uAn', userName: 'An', userAvatar: '', rating: 5, comment: 'tốt', createdAt: serverTimestamp() };
await no('khách bình luận bài', addDoc(collection(anon, 'reviews'), rv));
await yes('bình luận bài', addDoc(collection(an, 'reviews'), rv));
await no('bình luận mạo danh', addDoc(collection(binh, 'reviews'), rv));
await no('điểm ngoài 1-5', addDoc(collection(an, 'reviews'), { ...rv, rating: 50 }));
await yes('web khác: ghi bình luận như cũ', addDoc(collection(an, 'reviews'), { productSlug: 'khac', text: 'x' }));
await yes('web khác: ghi bình luận không có productSlug', addDoc(collection(an, 'reviews'), { productId: 'p1' }));
await no('web khác: khách ghi bình luận', addDoc(collection(anon, 'reviews'), { productSlug: 'khac' }));
await yes('web khác: khách đọc cả bộ bình luận', getDocs(collection(anon, 'reviews')));
await no('bình luận m2s giả giờ tạo', addDoc(collection(an, 'reviews'), { ...rv, createdAt: 'x' }));
await no('người khác xóa bình luận m2s', (async () => { const s = await getDocs(query(collection(an, 'reviews'), where('productSlug', '==', 'm2s_bai-1'))); await deleteDoc(doc(binh, 'reviews', s.docs[0].id)); })());
await yes('khách đọc bình luận một bài', getDocs(query(collection(anon, 'reviews'), where('productSlug', '==', 'm2s_bai-1'))));
await no('bộ sưu tập lạ', setDoc(doc(an, 'khac/x'), { a: 1 }));
await no('người dùng xóa sách', deleteDoc(doc(an, 'm2s_books/a')));

await env.cleanup();
console.log(failed ? `${failed} mục KHÔNG đạt` : 'Tất cả đều đạt');
process.exit(failed ? 1 : 0);
