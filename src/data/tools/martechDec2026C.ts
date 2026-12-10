import { MarketingTool } from '../../types';

/**
 * Đợt bổ sung 10/12/2026 (phần C). Giá xác minh ngày 10/12/2026;
 * phần chưa kiểm chứng được ghi rõ trong pricingDetail.
 */
export const martechDec2026CTools: MarketingTool[] = [
  // ───────────── SEO & Nghiên cứu Từ khóa ─────────────
  {
    id: 648,
    slug: 'seoquake',
    name: 'SEOquake (Semrush)',
    tagline: 'Tiện ích trình duyệt miễn phí kiểm tra nhanh chỉ số SEO của bất kỳ trang web nào',
    excerpt: 'SEOquake hiển thị thanh SEObar với các chỉ số trang, chạy kiểm tra on-page, mật độ từ khóa và so sánh tên miền ngay trên trình duyệt, do Semrush phát triển.',
    category: 'SEO & Nghiên cứu Từ khóa',
    categorySlug: 'seo-keyword-research',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Miễn phí trên Chrome Web Store và Firefox Add-ons. Bản dựng lại phát hành 09/2026 có lại SEObar và 28 hạng mục kiểm tra; chỉ số cơ bản không cần tài khoản, tài khoản Semrush miễn phí mở thêm dữ liệu.',
    level: 'Cơ bản',
    officialUrl: 'https://www.seoquake.com/',
    tags: ['Chrome Extension', 'On-page SEO', 'SEO Audit', 'Free Tool'],
    whatIsIt: 'SEOquake là tiện ích mở rộng miễn phí của Semrush cho Chrome và Firefox, hiển thị nhanh chỉ số SEO của trang đang xem, kiểm tra on-page (tiêu đề, mô tả, heading, ảnh thiếu alt), phân tích mật độ từ khóa và liên kết nội bộ, ngoại bộ.',
    bestFor: 'Sinh viên học SEO muốn soi nhanh trang đối thủ hoặc kiểm tra bài viết của mình mà không cần mở công cụ trả phí.',
    platforms: 'Chrome Extension, Firefox Add-on',
    vietnameseSupport: 'Giao diện tiếng Anh; phân tích trang tiếng Việt bình thường.',
    studentPerk: 'Miễn phí toàn bộ; đăng ký tài khoản Semrush miễn phí để xem thêm chỉ số.',
    useCases: [
      'Mở trang top 1 Google của một từ khóa và xem cấu trúc heading, độ dài tiêu đề, số liên kết.',
      'Chạy Page Audit cho bài blog của mình trước khi đăng.',
      'Xem mật độ từ khóa để tránh nhồi nhét từ khóa.'
    ],
    quickSteps: [
      'Cài SEOquake từ Chrome Web Store.',
      'Mở trang cần kiểm tra và bấm biểu tượng SEOquake.',
      'Xem SEObar, sau đó mở Full Report để thấy 28 hạng mục kiểm tra.',
      'Ghi lại lỗi và sửa trong CMS.'
    ],
    pros: [
      'Miễn phí, nhanh, không cần rời trang đang xem.',
      'Do Semrush duy trì và cập nhật thường xuyên.'
    ],
    limitations: 'Số liệu lưu lượng và từ khóa chi tiết vẫn cần tài khoản Semrush; một số tính năng (lớp phủ kết quả tìm kiếm) được mô tả không thống nhất giữa trang blog và trang tiện ích.',
    studentTip: 'Kết hợp SEOquake với Detailed SEO Extension: một công cụ chấm điểm on-page, một công cụ xem cấu trúc heading và schema. Chụp màn hình cả hai để làm minh chứng audit.',
    alternatives: [
      { name: 'Detailed SEO Extension', slug: 'detailed-seo-extension', comparison: 'Detailed SEO gọn, mạnh ở heading và schema; SEOquake có thêm audit on-page và mật độ từ khóa.' },
      { name: 'Moz & MozBar', slug: 'moz-pro-bar', comparison: 'MozBar hiển thị chỉ số DA/PA của Moz; SEOquake dùng dữ liệu Semrush.' }
    ],
    faqs: [
      { q: 'SEOquake có miễn phí không?', a: 'Có, tiện ích miễn phí hoàn toàn trên Chrome và Firefox.' },
      { q: 'Có cần tài khoản Semrush để dùng SEOquake không?', a: 'Không bắt buộc. Chỉ số cơ bản dùng ngay; tài khoản Semrush miễn phí mở thêm dữ liệu.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 649,
    slug: 'answersocrates',
    name: 'AnswerSocrates',
    tagline: 'Tìm câu hỏi người dùng thật sự tìm kiếm trên Google, gom nhóm từ khóa, có gói miễn phí',
    excerpt: 'AnswerSocrates lấy câu hỏi từ gợi ý Google và mục People Also Ask theo dạng ai, cái gì, vì sao, ở đâu, giúp lên ý tưởng nội dung và FAQ chuẩn AEO.',
    category: 'SEO & Nghiên cứu Từ khóa',
    categorySlug: 'seo-keyword-research',
    pricing: 'Freemium',
    pricingDetail: 'Gói miễn phí: 3 lượt tìm từ khóa/ngày, 1 lượt tìm đệ quy/ngày, 500 credit gom nhóm/tháng, 1 lần xuất CSV/tháng. Gói trả phí từ Socrates Lite $19/tháng (Seneca $39, Aurelius $69). Giá theo nguồn tổng hợp trích từ trang chính thức; một số bài đánh giá cũ ghi mức thấp hơn.',
    level: 'Cơ bản',
    officialUrl: 'https://answersocrates.com/',
    tags: ['Question Research', 'Content Ideas', 'People Also Ask', 'AEO'],
    whatIsIt: 'AnswerSocrates là công cụ nghiên cứu câu hỏi tìm kiếm, gom các câu hỏi thật từ Google theo nhóm ngữ nghĩa, kèm công cụ gom nhóm từ khóa (keyword clustering) để lập cấu trúc bài viết và mục FAQ.',
    bestFor: 'Sinh viên viết content SEO, làm mục FAQ tối ưu cho AI Overviews; người cần lựa chọn miễn phí thay AnswerThePublic.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Chọn được ngôn ngữ và quốc gia; câu hỏi tiếng Việt có nhưng ít hơn tiếng Anh.',
    studentPerk: 'Gói miễn phí 3 lượt tìm mỗi ngày đủ cho bài tập lên dàn ý nội dung.',
    useCases: [
      'Nhập "học marketing" để lấy danh sách câu hỏi làm mục FAQ cho bài blog.',
      'Gom nhóm 200 từ khóa thành các cụm chủ đề để lập kế hoạch nội dung.',
      'Tìm câu hỏi "vì sao", "so sánh" để viết bài dạng giải thích.'
    ],
    quickSteps: [
      'Truy cập answersocrates.com, chọn ngôn ngữ và quốc gia.',
      'Nhập từ khóa chính và xem câu hỏi theo nhóm.',
      'Chọn câu hỏi phù hợp làm heading H2/H3 hoặc FAQ.',
      'Xuất CSV (1 lần/tháng ở gói miễn phí).'
    ],
    pros: [
      'Gói miễn phí dùng được hằng ngày.',
      'Có cả gom nhóm từ khóa, hiếm thấy ở công cụ miễn phí.'
    ],
    limitations: 'Giới hạn lượt tìm thấp ở gói miễn phí; dữ liệu tiếng Việt mỏng; giá các gói giữa nguồn mới và cũ chưa thống nhất.',
    studentTip: 'Lấy câu hỏi từ AnswerSocrates rồi tra lại trên Google để xem kết quả nào đang trả lời. Bài của bạn cần trả lời ngắn gọn hơn ngay đầu đoạn để có cơ hội xuất hiện trong đoạn trích nổi bật.',
    alternatives: [
      { name: 'AnswerThePublic', slug: 'answerthepublic', comparison: 'AnswerThePublic nổi tiếng hơn với biểu đồ trực quan nhưng gói miễn phí rất ít lượt; AnswerSocrates hào phóng hơn.' },
      { name: 'AlsoAsked', slug: 'alsoasked', comparison: 'AlsoAsked chuyên sơ đồ People Also Ask nhiều tầng; AnswerSocrates gom câu hỏi theo dạng và có gom nhóm từ khóa.' }
    ],
    faqs: [
      { q: 'AnswerSocrates có miễn phí không?', a: 'Có gói miễn phí với 3 lượt tìm từ khóa mỗi ngày và 500 credit gom nhóm mỗi tháng.' },
      { q: 'Dùng AnswerSocrates để làm gì?', a: 'Tìm câu hỏi người dùng tìm kiếm để làm dàn ý bài viết, mục FAQ và gom nhóm từ khóa theo chủ đề.' }
    ],
    verifiedAt: '2026-12-10'
  },

  // ───────────── Đo lường & Phân tích Dữ liệu ─────────────
  {
    id: 650,
    slug: 'mouseflow',
    name: 'Mouseflow',
    tagline: 'Ghi lại phiên truy cập, bản đồ nhiệt và phễu chuyển đổi, gói miễn phí 500 phiên/tháng',
    excerpt: 'Mouseflow ghi hình hành vi người dùng trên website, tạo heatmap nhấp chuột và cuộn trang, phân tích phễu và form, phát hiện điểm khiến khách bỏ đi.',
    category: 'Đo lường & Phân tích Dữ liệu',
    categorySlug: 'analytics-tracking',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free vĩnh viễn: 500 phiên/tháng, 1 website, lưu dữ liệu 1 tháng, có replay và heatmap. Dùng thử 14 ngày không cần thẻ. Essential $25/tháng (trả năm, 5.000 phiên), Advanced $109, Premium $319.',
    level: 'Cơ bản',
    officialUrl: 'https://mouseflow.com/',
    tags: ['Session Replay', 'Heatmap', 'Funnel Analysis', 'CRO'],
    whatIsIt: 'Mouseflow là công cụ phân tích hành vi người dùng, ghi lại phiên truy cập (session replay), tạo bản đồ nhiệt nhấp chuột, di chuột, cuộn trang, phân tích phễu, form và tự gắn cờ các tín hiệu bực bội như nhấp liên tục.',
    bestFor: 'Sinh viên học CRO và UX cần dữ liệu hành vi thật trên landing page đồ án; chủ website nhỏ muốn biết vì sao khách không mua.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện tiếng Anh; ghi nhận website tiếng Việt bình thường.',
    studentPerk: 'Gói Free 500 phiên mỗi tháng đủ cho landing page đồ án hoặc website cá nhân.',
    useCases: [
      'Xem heatmap để biết khách có cuộn tới nút đăng ký hay không.',
      'Xem lại phiên của người bỏ form giữa chừng để tìm trường gây khó.',
      'So sánh hành vi người dùng điện thoại và máy tính.'
    ],
    quickSteps: [
      'Đăng ký Mouseflow và thêm website.',
      'Gắn mã theo dõi qua Google Tag Manager hoặc plugin.',
      'Chờ có dữ liệu, mở Heatmaps và Recordings.',
      'Ghi lại vấn đề và đề xuất thay đổi giao diện.'
    ],
    pros: [
      'Có cả phân tích phễu và form ở công cụ hành vi.',
      'Gói miễn phí không giới hạn thời gian.'
    ],
    limitations: 'Gói miễn phí chỉ lưu dữ liệu 1 tháng và 500 phiên; cần thông báo quyền riêng tư khi ghi hành vi người dùng.',
    studentTip: 'Microsoft Clarity miễn phí không giới hạn; hãy dùng Clarity cho dữ liệu dài hạn và thử Mouseflow để học phân tích phễu, form. So sánh hai công cụ là nội dung hay cho bài tập Digital Analytics.',
    alternatives: [
      { name: 'Microsoft Clarity', slug: 'microsoft-clarity', comparison: 'Clarity miễn phí không giới hạn phiên; Mouseflow có thêm phân tích phễu và form chi tiết.' },
      { name: 'Hotjar', slug: 'hotjar', comparison: 'Hotjar mạnh về khảo sát và phản hồi người dùng; Mouseflow mạnh về phễu và form.' }
    ],
    faqs: [
      { q: 'Mouseflow có miễn phí không?', a: 'Có, gói Free ghi 500 phiên mỗi tháng cho 1 website và lưu dữ liệu 1 tháng.' },
      { q: 'Mouseflow khác Microsoft Clarity thế nào?', a: 'Clarity miễn phí không giới hạn; Mouseflow giới hạn phiên nhưng có phân tích phễu, form và cảnh báo hành vi chi tiết hơn.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 651,
    slug: 'google-sheets',
    name: 'Google Sheets',
    tagline: 'Bảng tính trực tuyến miễn phí, cộng tác thời gian thực, nền tảng của mọi báo cáo marketing',
    excerpt: 'Google Sheets dùng để làm báo cáo, lập kế hoạch nội dung, xử lý dữ liệu khảo sát, kết nối Looker Studio và tự động hóa bằng Apps Script, miễn phí với tài khoản Google.',
    category: 'Đo lường & Phân tích Dữ liệu',
    categorySlug: 'analytics-tracking',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Miễn phí với tài khoản Google cá nhân (dùng chung 15 GB lưu trữ). Tính năng Gemini trong Sheets (dựng bảng tính bằng AI, ra mắt 04/2026) chỉ có ở gói Google Workspace trả phí và Google AI Pro/Ultra, hiện chỉ hỗ trợ tiếng Anh.',
    level: 'Cơ bản',
    officialUrl: 'https://workspace.google.com/products/sheets/',
    tags: ['Spreadsheet', 'Marketing Reporting', 'Data Cleaning', 'Collaboration'],
    whatIsIt: 'Google Sheets là ứng dụng bảng tính trên nền web của Google, hỗ trợ cộng tác nhiều người cùng lúc, hàm và Pivot Table, biểu đồ, nhập dữ liệu từ Google Forms, kết nối Looker Studio, BigQuery và tự động hóa bằng Apps Script.',
    bestFor: 'Mọi sinh viên marketing: lập lịch nội dung, theo dõi ngân sách quảng cáo, tổng hợp kết quả khảo sát, làm dashboard đơn giản.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Giao diện và hàm hỗ trợ tiếng Việt đầy đủ.',
    studentPerk: 'Miễn phí; nhiều trường cấp tài khoản Google Workspace for Education với dung lượng lớn hơn.',
    useCases: [
      'Lập lịch nội dung (content calendar) cho fanpage và chia sẻ cho cả nhóm.',
      'Tính CPA, ROAS từ dữ liệu quảng cáo bằng công thức và Pivot Table.',
      'Làm sạch dữ liệu khảo sát Google Forms trước khi đưa vào SPSS.'
    ],
    quickSteps: [
      'Mở sheets.new để tạo bảng tính mới.',
      'Nhập hoặc dán dữ liệu, định dạng bảng.',
      'Dùng Insert > Pivot table và Chart để tóm tắt.',
      'Chia sẻ quyền xem/sửa cho nhóm hoặc kết nối Looker Studio.'
    ],
    pros: [
      'Miễn phí, cộng tác thời gian thực rất mượt.',
      'Kết nối tốt với hệ sinh thái Google (Forms, Looker Studio, GA4).'
    ],
    limitations: 'Chậm với dữ liệu rất lớn (hàng trăm nghìn dòng); tính năng AI Gemini không có ở tài khoản miễn phí.',
    studentTip: 'Học thành thạo 5 hàm VLOOKUP/XLOOKUP, SUMIFS, COUNTIFS, QUERY và Pivot Table. Đây là bộ kỹ năng nhà tuyển dụng marketing kiểm tra nhiều nhất trong bài test đầu vào.',
    alternatives: [
      { name: 'Microsoft Excel', slug: 'microsoft-excel', comparison: 'Excel mạnh hơn với dữ liệu lớn, Power Query và mô hình hóa; Google Sheets cộng tác online thuận tiện hơn.' },
      { name: 'Airtable', slug: 'airtable', comparison: 'Airtable là cơ sở dữ liệu dạng bảng có giao diện kanban, form; Sheets linh hoạt hơn cho tính toán.' }
    ],
    faqs: [
      { q: 'Google Sheets có miễn phí không?', a: 'Có, miễn phí với tài khoản Google cá nhân.' },
      { q: 'Tài khoản miễn phí có dùng Gemini trong Sheets không?', a: 'Theo thông báo 04/2026, Gemini trong Sheets dành cho gói Workspace trả phí và Google AI Pro/Ultra, chưa có ở tài khoản miễn phí.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 652,
    slug: 'microsoft-excel',
    name: 'Microsoft Excel (Microsoft 365 Education)',
    tagline: 'Bảng tính tiêu chuẩn doanh nghiệp, sinh viên dùng miễn phí bản web qua email trường',
    excerpt: 'Excel xử lý dữ liệu lớn, Pivot Table, Power Query, biểu đồ và mô hình tài chính; sinh viên có email trường được dùng Office 365 A1 miễn phí với Excel trên web.',
    category: 'Đo lường & Phân tích Dữ liệu',
    categorySlug: 'analytics-tracking',
    pricing: 'Freemium',
    pricingDetail: 'Office 365 A1 miễn phí cho sinh viên và giảng viên có email trường hợp lệ, gồm Word, Excel, PowerPoint trên web. Bản cài máy tính cần gói A3 do trường mua. Người không thuộc diện giáo dục vẫn dùng được Excel cho web miễn phí. Microsoft đang có ưu đãi thời hạn 12 tháng Microsoft 365 Premium miễn phí cho email đại học (có điều kiện, chưa rõ ngày kết thúc).',
    level: 'Cơ bản',
    officialUrl: 'https://www.microsoft.com/en-us/education/products/office',
    tags: ['Spreadsheet', 'Pivot Table', 'Power Query', 'Data Analysis'],
    whatIsIt: 'Microsoft Excel là phần mềm bảng tính phổ biến nhất trong doanh nghiệp, mạnh về xử lý dữ liệu lớn, Pivot Table, Power Query, biểu đồ, hàm nâng cao và kết nối Power BI.',
    bestFor: 'Sinh viên chuẩn bị đi làm tại doanh nghiệp, nơi file Excel là chuẩn trao đổi; người cần xử lý dữ liệu bán hàng, quảng cáo nhiều dòng.',
    platforms: 'Windows, macOS, Web, iOS & Android',
    vietnameseSupport: 'Giao diện tiếng Việt đầy đủ.',
    studentPerk: 'Đăng ký Office 365 A1 bằng email trường để dùng Excel web miễn phí; hỏi phòng CNTT xem trường có cấp bản cài máy không.',
    useCases: [
      'Gộp dữ liệu đơn hàng nhiều tháng bằng Power Query và làm báo cáo Pivot.',
      'Dựng mô hình dự báo ngân sách marketing theo kịch bản.',
      'Vẽ biểu đồ kết quả khảo sát cho báo cáo đồ án.'
    ],
    quickSteps: [
      'Vào trang Microsoft 365 Education, nhập email trường để kích hoạt.',
      'Mở Excel trên web tại office.com.',
      'Nhập dữ liệu, dùng Insert > PivotTable để tổng hợp.',
      'Lưu trên OneDrive để chia sẻ cho nhóm.'
    ],
    pros: [
      'Chuẩn doanh nghiệp, kỹ năng bắt buộc trong tuyển dụng.',
      'Mạnh với dữ liệu lớn và Power Query.'
    ],
    limitations: 'Bản web ít tính năng hơn bản cài máy; tài khoản giáo dục mất quyền chỉnh sửa khi hết hạn hoặc ra trường.',
    studentTip: 'Trước khi tốt nghiệp, chuyển các file quan trọng từ OneDrive trường sang tài khoản cá nhân, vì tài khoản giáo dục sẽ bị khóa.',
    alternatives: [
      { name: 'Google Sheets', slug: 'google-sheets', comparison: 'Google Sheets cộng tác online thuận tiện, miễn phí cho mọi người; Excel mạnh hơn với dữ liệu lớn và Power Query.' },
      { name: 'Microsoft Power BI Desktop', slug: 'power-bi-desktop', comparison: 'Power BI chuyên dashboard tương tác; Excel dùng cho xử lý và tính toán dữ liệu.' }
    ],
    faqs: [
      { q: 'Sinh viên có dùng Excel miễn phí được không?', a: 'Có. Office 365 A1 miễn phí cho sinh viên có email trường hợp lệ, gồm Excel trên web.' },
      { q: 'Bản Excel cài máy có miễn phí cho sinh viên không?', a: 'Chỉ khi trường mua gói A3 hoặc tương đương. Hãy hỏi phòng CNTT của trường.' }
    ],
    verifiedAt: '2026-12-10'
  },

  // ───────────── Thiết kế, Hình ảnh & Video ─────────────
  {
    id: 653,
    slug: 'obs-studio',
    name: 'OBS Studio',
    tagline: 'Phần mềm quay màn hình và livestream mã nguồn mở, miễn phí hoàn toàn',
    excerpt: 'OBS Studio quay màn hình, ghép nhiều nguồn (webcam, slide, video), chuyển cảnh và phát trực tiếp lên YouTube, Facebook, TikTok, là chuẩn của người làm livestream.',
    category: 'Thiết kế, Hình ảnh & Video AI',
    categorySlug: 'design-video-ai',
    pricing: 'Mã nguồn mở',
    pricingDetail: 'Miễn phí, mã nguồn mở. Phiên bản 32.1 (03/2026) bổ sung bộ trộn âm thanh mới và WebRTC simulcast.',
    level: 'Trung bình',
    officialUrl: 'https://obsproject.com/',
    tags: ['Screen Recording', 'Live Streaming', 'Open Source', 'Webinar Production'],
    whatIsIt: 'OBS Studio (Open Broadcaster Software) là phần mềm quay và phát sóng video mã nguồn mở, cho phép tạo các cảnh (scene) ghép từ nhiều nguồn như màn hình, webcam, ảnh, video, chữ, rồi ghi lại hoặc livestream.',
    bestFor: 'Sinh viên quay video hướng dẫn, thuyết trình có webcam góc màn hình, CLB livestream sự kiện chuyên nghiệp. Người chỉ cần quay nhanh có thể dùng công cụ quay màn hình có sẵn.',
    platforms: 'Windows, macOS, Linux',
    vietnameseSupport: 'Giao diện có tiếng Việt.',
    studentPerk: 'Miễn phí trọn đời, không watermark, không giới hạn thời lượng.',
    useCases: [
      'Quay video demo thao tác GA4 kèm webcam để nộp bài.',
      'Livestream talkshow CLB với lớp đồ họa tên diễn giả.',
      'Ghi lại webinar để cắt clip đăng mạng xã hội.'
    ],
    quickSteps: [
      'Tải OBS tại obsproject.com và chạy trình thiết lập tự động.',
      'Tạo Scene, thêm nguồn Display Capture và Video Capture Device.',
      'Kiểm tra âm thanh ở bộ trộn âm thanh.',
      'Bấm Start Recording hoặc nhập stream key để livestream.'
    ],
    pros: [
      'Miễn phí, mạnh, cộng đồng plugin rất lớn.',
      'Không watermark, chất lượng ghi cao.'
    ],
    limitations: 'Giao diện nhiều tùy chọn kỹ thuật, người mới cần thời gian làm quen; cần máy đủ mạnh khi vừa quay vừa phát.',
    studentTip: 'Tạo sẵn 3 scene: "Màn hình + webcam", "Chỉ webcam", "Màn chờ". Chuyển cảnh mượt sẽ khiến bài thuyết trình online trông chuyên nghiệp hơn nhiều.',
    alternatives: [
      { name: 'StreamYard', slug: 'streamyard', comparison: 'StreamYard chạy trên trình duyệt, dễ mời khách; OBS mạnh và linh hoạt hơn nhưng cần cài đặt.' },
      { name: 'vMix', slug: 'vmix', comparison: 'vMix là phần mềm sản xuất livestream chuyên nghiệp có phí; OBS miễn phí và đủ cho hầu hết nhu cầu sinh viên.' }
    ],
    faqs: [
      { q: 'OBS Studio có miễn phí không?', a: 'Có, OBS là phần mềm mã nguồn mở miễn phí, không watermark.' },
      { q: 'OBS có livestream lên Facebook, TikTok được không?', a: 'Có, chỉ cần nhập stream key và địa chỉ máy chủ của nền tảng (TikTok yêu cầu tài khoản đủ điều kiện livestream bằng phần mềm).' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 654,
    slug: 'pixlr',
    name: 'Pixlr',
    tagline: 'Trình chỉnh ảnh trực tuyến giống Photoshop, chạy trên trình duyệt, có bản miễn phí',
    excerpt: 'Pixlr có Pixlr E (chỉnh ảnh nâng cao theo lớp), Pixlr X (chỉnh nhanh), công cụ xóa nền và tạo ảnh AI, dùng ngay trên trình duyệt không cần cài đặt.',
    category: 'Thiết kế, Hình ảnh & Video AI',
    categorySlug: 'design-video-ai',
    pricing: 'Freemium',
    pricingDetail: 'Bản miễn phí có quảng cáo và giới hạn tính năng. Plus $2,49/tháng ($1,99/tháng trả năm, 80 credit AI, không quảng cáo); Premium $9,99/tháng ($7,99 trả năm); Ultra từ $24,99/tháng. Không hoàn tiền sau khi thanh toán.',
    level: 'Cơ bản',
    officialUrl: 'https://pixlr.com/',
    tags: ['Photo Editor', 'Browser-based', 'Background Removal', 'Photoshop Alternative'],
    whatIsIt: 'Pixlr là bộ công cụ chỉnh sửa ảnh trực tuyến, gồm trình chỉnh ảnh theo lớp tương tự Photoshop, trình chỉnh nhanh cho người mới, xóa nền, thiết kế mẫu và các công cụ AI tạo, chỉnh ảnh.',
    bestFor: 'Sinh viên cần chỉnh ảnh sản phẩm, ghép ảnh nhanh trên máy yếu hoặc máy trường mà không cài được phần mềm.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Giao diện có tiếng Việt.',
    studentPerk: 'Bản miễn phí dùng được ngay trên trình duyệt; gói Plus chỉ khoảng $2/tháng khi trả năm.',
    useCases: [
      'Xóa nền ảnh sản phẩm để đăng Shopee.',
      'Ghép ảnh theo lớp cho key visual đơn giản.',
      'Chỉnh màu, cắt ảnh nhanh cho bài đăng mạng xã hội.'
    ],
    quickSteps: [
      'Truy cập pixlr.com và chọn Pixlr E hoặc Pixlr X.',
      'Mở ảnh từ máy hoặc URL.',
      'Dùng công cụ lớp, xóa nền, điều chỉnh màu.',
      'Xuất ảnh JPG/PNG với kích thước mong muốn.'
    ],
    pros: [
      'Không cần cài đặt, chạy nhẹ.',
      'Giao diện quen thuộc với người từng dùng Photoshop.'
    ],
    limitations: 'Bản miễn phí có quảng cáo và giới hạn công cụ AI; không hoàn tiền khi đã mua.',
    studentTip: 'Dùng Pixlr E để luyện thao tác theo lớp (layer, mask) trước khi học Photoshop. Kỹ năng chuyển sang Photoshop gần như nguyên vẹn.',
    alternatives: [
      { name: 'Photopea', slug: 'photopea', comparison: 'Photopea mở được file PSD gần như đầy đủ và miễn phí; Pixlr có thêm công cụ AI và giao diện chỉnh nhanh cho người mới.' },
      { name: 'Canva', slug: 'canva', comparison: 'Canva mạnh về thiết kế từ mẫu; Pixlr mạnh hơn về chỉnh sửa ảnh theo lớp.' }
    ],
    faqs: [
      { q: 'Pixlr có miễn phí không?', a: 'Có bản miễn phí kèm quảng cáo; gói Plus từ $1,99/tháng khi trả năm để bỏ quảng cáo và có credit AI.' },
      { q: 'Pixlr có mở được file PSD không?', a: 'Pixlr E mở được file PSD cơ bản; với file PSD phức tạp, Photopea tương thích tốt hơn.' }
    ],
    verifiedAt: '2026-12-10'
  },

  // ───────────── Social Media ─────────────
  {
    id: 655,
    slug: 'socialbee',
    name: 'SocialBee',
    tagline: 'Lên lịch mạng xã hội theo danh mục nội dung, tự tái đăng bài evergreen',
    excerpt: 'SocialBee tổ chức bài đăng theo danh mục (mẹo, khuyến mãi, câu chuyện) để giữ tỉ lệ nội dung cân bằng, lên lịch cho nhiều mạng xã hội và có trợ lý AI viết bài.',
    category: 'Social Media & Thư viện Quảng cáo',
    categorySlug: 'social-ads-research',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Không có gói miễn phí; dùng thử 14 ngày, không cần thẻ. Bootstrap $29/tháng hoặc $290/năm (~$24/tháng).',
    level: 'Cơ bản',
    officialUrl: 'https://socialbee.com/',
    tags: ['Social Scheduling', 'Content Categories', 'Evergreen Posts', 'AI Copywriting'],
    whatIsIt: 'SocialBee là công cụ quản lý mạng xã hội dựa trên danh mục nội dung, giúp lập lịch tuần theo khung giờ cho từng loại nội dung, tự động tái đăng bài evergreen và tạo bài bằng AI.',
    bestFor: 'Sinh viên học lập kế hoạch nội dung theo tỉ lệ (vd 80/20 giá trị và bán hàng), freelancer quản lý fanpage cho khách hàng nhỏ.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Giao diện tiếng Anh; đăng nội dung tiếng Việt bình thường.',
    studentPerk: 'Dùng thử 14 ngày không cần thẻ, đủ để dựng lịch nội dung mẫu cho đồ án.',
    useCases: [
      'Dựng lịch đăng theo danh mục: thứ 2 mẹo hay, thứ 4 câu chuyện khách hàng, thứ 6 khuyến mãi.',
      'Tự tái đăng các bài hướng dẫn hiệu quả cao mỗi tháng.',
      'Viết nháp caption bằng AI rồi chỉnh lại theo giọng thương hiệu.'
    ],
    quickSteps: [
      'Đăng ký dùng thử và kết nối các trang mạng xã hội.',
      'Tạo danh mục nội dung và gán màu.',
      'Thiết lập khung giờ đăng hằng tuần cho từng danh mục.',
      'Thêm bài vào danh mục để hệ thống tự xếp lịch.'
    ],
    pros: [
      'Cách tổ chức theo danh mục rất hợp để dạy và học chiến lược nội dung.',
      'Tái đăng evergreen tiết kiệm thời gian.'
    ],
    limitations: 'Không có gói miễn phí; báo cáo không sâu bằng các công cụ chuyên phân tích.',
    studentTip: 'Trình bày khung danh mục nội dung của SocialBee trong đồ án như một "content pillar framework" để minh họa chiến lược nội dung có hệ thống.',
    alternatives: [
      { name: 'Publer', slug: 'publer', comparison: 'Publer có gói miễn phí và giá rẻ hơn; SocialBee mạnh ở lên lịch theo danh mục nội dung.' },
      { name: 'Metricool', slug: 'metricool', comparison: 'Metricool mạnh về báo cáo; SocialBee mạnh về tổ chức nội dung.' }
    ],
    faqs: [
      { q: 'SocialBee có miễn phí không?', a: 'Không có gói miễn phí, chỉ có dùng thử 14 ngày không cần thẻ.' },
      { q: 'Lên lịch theo danh mục nghĩa là gì?', a: 'Bạn gán mỗi bài vào một nhóm nội dung và đặt khung giờ cho từng nhóm, hệ thống tự xếp bài để giữ tỉ lệ các loại nội dung cân bằng.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 656,
    slug: 'fanpage-karma',
    name: 'Fanpage Karma',
    tagline: 'Phân tích và so sánh hiệu quả fanpage, Instagram, TikTok của mình với đối thủ',
    excerpt: 'Fanpage Karma đo tương tác, tăng trưởng, giờ đăng tốt nhất và bài hiệu quả nhất của bất kỳ trang công khai nào, giúp benchmark đối thủ trên mạng xã hội.',
    category: 'Social Media & Thư viện Quảng cáo',
    categorySlug: 'social-ads-research',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free vĩnh viễn, không cần thẻ: 1 người dùng, 1 thương hiệu, 5 trang của mình và 5 trang đối thủ, 50 bài/tháng. Professional €29/tháng khi trả năm (3 người dùng, 100 credit AI).',
    level: 'Trung bình',
    officialUrl: 'https://www.fanpagekarma.com/',
    tags: ['Social Analytics', 'Competitor Benchmark', 'Engagement Rate', 'Reporting'],
    whatIsIt: 'Fanpage Karma là công cụ phân tích mạng xã hội, theo dõi chỉ số của trang mình và trang đối thủ trên Facebook, Instagram, TikTok, YouTube, LinkedIn, kèm lên lịch, quản lý inbox và báo cáo.',
    bestFor: 'Sinh viên làm phân tích đối thủ trên mạng xã hội cho đồ án, social media executive làm báo cáo benchmark hằng tháng.',
    platforms: 'Web Browser, Mobile App',
    vietnameseSupport: 'Giao diện tiếng Anh; phân tích được trang của thương hiệu Việt Nam.',
    studentPerk: 'Gói Free theo dõi được 5 trang đối thủ, đủ cho bài phân tích cạnh tranh.',
    useCases: [
      'So sánh tỉ lệ tương tác fanpage của 3 chuỗi trà sữa.',
      'Tìm giờ đăng và dạng bài có tương tác cao nhất của đối thủ.',
      'Xuất báo cáo benchmark đưa vào phần phân tích đối thủ.'
    ],
    quickSteps: [
      'Đăng ký tài khoản Free.',
      'Thêm trang của mình và tối đa 5 trang đối thủ.',
      'Xem mục Analytics để so sánh chỉ số.',
      'Xuất báo cáo PDF/Excel.'
    ],
    pros: [
      'Gói miễn phí cho phép theo dõi đối thủ, hiếm thấy.',
      'Nhiều chỉ số chuẩn hóa để so sánh công bằng.'
    ],
    limitations: 'Gói miễn phí giới hạn 50 bài/tháng; dữ liệu một số nền tảng phụ thuộc API và có thể thiếu.',
    studentTip: 'Khi so sánh đối thủ, dùng tỉ lệ tương tác trên số người theo dõi thay vì tổng lượt thích. Trang lớn luôn có nhiều lượt thích hơn, nhưng chưa chắc hiệu quả hơn.',
    alternatives: [
      { name: 'Social Blade', comparison: 'Social Blade miễn phí, xem nhanh tăng trưởng follower; Fanpage Karma phân tích sâu tương tác và nội dung.' },
      { name: 'Sprout Social', slug: 'sprout-social', comparison: 'Sprout Social là bộ quản lý mạng xã hội cao cấp; Fanpage Karma rẻ hơn và mạnh về benchmark.' }
    ],
    faqs: [
      { q: 'Fanpage Karma có miễn phí không?', a: 'Có gói Free vĩnh viễn cho 1 thương hiệu, 5 trang của mình và 5 trang đối thủ.' },
      { q: 'Có xem được fanpage của đối thủ không?', a: 'Có, Fanpage Karma phân tích được các trang công khai, kể cả trang đối thủ.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 657,
    slug: 'tailwind-pinterest',
    name: 'Tailwind (Pinterest Marketing)',
    tagline: 'Công cụ lên lịch và tối ưu Pinterest, có gói miễn phí',
    excerpt: 'Tailwind lên lịch Pin, gợi ý giờ đăng, tạo thiết kế Pin và hỗ trợ SEO trên Pinterest, phổ biến với shop thủ công, thời trang và nhà bán Etsy.',
    category: 'Social Media & Thư viện Quảng cáo',
    categorySlug: 'social-ads-research',
    pricing: 'Freemium',
    pricingDetail: 'Có gói miễn phí vĩnh viễn, không cần thẻ (trang giá không ghi rõ giới hạn). Pin Scheduling $17,99/tháng khi trả năm ($29,99 trả tháng); Pinterest SEO hoặc Engagement $11,99/tháng trả năm. Giá tính theo từng tài khoản Pinterest.',
    level: 'Cơ bản',
    officialUrl: 'https://www.tailwindapp.com/',
    tags: ['Pinterest Marketing', 'Pin Scheduling', 'Visual Discovery', 'E-commerce Traffic'],
    whatIsIt: 'Tailwind là công cụ marketing cho Pinterest, giúp lên lịch Pin theo giờ tối ưu, tạo thiết kế Pin, nghiên cứu từ khóa Pinterest và theo dõi hiệu quả.',
    bestFor: 'Sinh viên và shop kinh doanh sản phẩm thị giác (thời trang, nội thất, thủ công, ẩm thực) muốn kéo traffic quốc tế từ Pinterest.',
    platforms: 'Web Browser, Chrome Extension, Mobile App',
    vietnameseSupport: 'Giao diện tiếng Anh; Pinterest chủ yếu có người dùng quốc tế.',
    studentPerk: 'Gói miễn phí vĩnh viễn để thử lên lịch Pin.',
    useCases: [
      'Lên lịch 30 Pin sản phẩm handmade cho cả tháng.',
      'Tạo nhiều biến thể thiết kế Pin cho cùng một bài blog.',
      'Theo dõi Pin nào kéo nhiều lượt nhấp về website.'
    ],
    quickSteps: [
      'Đăng ký Tailwind và kết nối tài khoản Pinterest Business.',
      'Tải ảnh hoặc dùng Tailwind Create để tạo Pin.',
      'Thêm Pin vào hàng chờ theo khung giờ gợi ý.',
      'Xem báo cáo để tối ưu chủ đề và thiết kế.'
    ],
    pros: [
      'Chuyên sâu cho Pinterest, gợi ý giờ đăng thông minh.',
      'Có gói miễn phí để bắt đầu.'
    ],
    limitations: 'Chỉ hữu ích nếu thị trường mục tiêu dùng Pinterest; người dùng Pinterest tại Việt Nam còn ít.',
    studentTip: 'Nếu làm dự án bán hàng ra quốc tế (Etsy, Shopify), Pinterest là kênh kéo traffic miễn phí bền vững. Hãy đặt tiêu đề và mô tả Pin chứa từ khóa tiếng Anh như viết SEO.',
    alternatives: [
      { name: 'Later', slug: 'later', comparison: 'Later hỗ trợ nhiều mạng xã hội và có lên lịch Pinterest; Tailwind chuyên sâu cho Pinterest.' }
    ],
    faqs: [
      { q: 'Tailwind có miễn phí không?', a: 'Có gói miễn phí vĩnh viễn; gói lên lịch Pin trả phí từ $17,99/tháng khi trả năm.' },
      { q: 'Pinterest có phù hợp thị trường Việt Nam không?', a: 'Người dùng Pinterest tại Việt Nam còn ít; kênh này phù hợp hơn khi bán hàng hoặc làm nội dung hướng tới khách quốc tế.' }
    ],
    verifiedAt: '2026-12-10'
  },

  // ───────────── Email Marketing, CRM & Tự động hóa ─────────────
  {
    id: 658,
    slug: 'bitrix24',
    name: 'Bitrix24',
    tagline: 'Nền tảng CRM, quản lý dự án, chat nội bộ và website tất cả trong một, có gói miễn phí',
    excerpt: 'Bitrix24 gom CRM, phễu bán hàng, công việc và dự án, chat và họp video nội bộ, website và form thu lead vào một hệ thống, được nhiều doanh nghiệp SME Việt Nam sử dụng.',
    category: 'Email Marketing, CRM & Tự động hóa',
    categorySlug: 'crm-email-automation',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free cho 1–2 người dùng, 5 GB lưu trữ (tổng đài và ứng dụng Market chỉ có ở gói trả phí). Basic $49/tháng khi trả năm ($69 trả tháng), tính theo tổ chức, 5 người dùng. Năm 2026 có thêm các gói Vibe+.',
    level: 'Trung bình',
    officialUrl: 'https://www.bitrix24.com/',
    tags: ['CRM', 'Project Management', 'Intranet', 'All-in-one'],
    whatIsIt: 'Bitrix24 là nền tảng làm việc tất cả trong một, gồm CRM quản lý khách hàng và giao dịch, phễu bán hàng, quản lý công việc và dự án, mạng xã hội nội bộ, chat, họp video, website và form thu lead.',
    bestFor: 'Sinh viên muốn hiểu cách SME vận hành CRM và công việc trên một hệ thống; doanh nghiệp nhỏ cần giải pháp gộp với chi phí theo tổ chức thay vì theo người.',
    platforms: 'Web Browser, Windows, macOS, iOS & Android',
    vietnameseSupport: 'Có giao diện tiếng Việt.',
    studentPerk: 'Gói Free cho 2 người dùng, đủ để mô phỏng phễu bán hàng trong bài tập CRM.',
    useCases: [
      'Dựng phễu bán hàng từ lead form website tới chốt đơn.',
      'Giao việc và theo dõi tiến độ dự án nhóm.',
      'Tạo form thu lead và tự động đưa vào CRM.'
    ],
    quickSteps: [
      'Đăng ký Bitrix24 và chọn ngôn ngữ tiếng Việt.',
      'Thiết lập các giai đoạn phễu trong CRM.',
      'Tạo form thu lead và nhúng lên website.',
      'Giao việc cho thành viên và theo dõi trong mục Tasks.'
    ],
    pros: [
      'Rất nhiều tính năng trong một hệ thống, có gói miễn phí.',
      'Giá tính theo tổ chức, có lợi khi nhiều người dùng.'
    ],
    limitations: 'Giao diện nhiều tính năng nên khá rối với người mới; gói miễn phí giới hạn 2 người dùng và không có tổng đài.',
    studentTip: 'Khi viết đề tài CRM cho SME Việt Nam, so sánh Bitrix24 với CRM nội địa như Getfly, MISA AMIS về tính năng, giá và hỗ trợ tiếng Việt.',
    alternatives: [
      { name: 'Getfly CRM', slug: 'getfly-crm', comparison: 'Getfly là CRM Việt Nam, hỗ trợ tại chỗ tốt; Bitrix24 có nhiều tính năng cộng tác và gói miễn phí.' },
      { name: 'HubSpot CRM', slug: 'hubspot-crm', comparison: 'HubSpot mạnh về inbound marketing; Bitrix24 mạnh về gộp CRM và quản lý công việc nội bộ.' }
    ],
    faqs: [
      { q: 'Bitrix24 có miễn phí không?', a: 'Có gói Free cho 1–2 người dùng với 5 GB lưu trữ.' },
      { q: 'Bitrix24 có tiếng Việt không?', a: 'Có, Bitrix24 hỗ trợ giao diện tiếng Việt.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 659,
    slug: 'sender-net',
    name: 'Sender.net',
    tagline: 'Email marketing giá rẻ với gói miễn phí 2.500 người đăng ký, 15.000 email mỗi tháng',
    excerpt: 'Sender.net có trình thiết kế email kéo thả, popup thu lead, kịch bản tự động và SMS, gói miễn phí thuộc nhóm hào phóng nhất thị trường.',
    category: 'Email Marketing, CRM & Tự động hóa',
    categorySlug: 'crm-email-automation',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free Forever: tối đa 2.500 người đăng ký, 15.000 email/tháng, 1 người dùng, có logo Sender. Dùng thử Professional 14 ngày không cần thẻ. Standard từ $9/tháng (500 người đăng ký).',
    level: 'Cơ bản',
    officialUrl: 'https://www.sender.net/',
    tags: ['Email Marketing', 'Newsletter', 'Automation', 'Free Plan'],
    whatIsIt: 'Sender.net là nền tảng email marketing cho doanh nghiệp nhỏ, gồm trình thiết kế email kéo thả, form và popup thu lead, phân khúc, kịch bản tự động và gửi SMS.',
    bestFor: 'Sinh viên và shop nhỏ cần gửi bản tin, email khuyến mãi tới danh sách vài nghìn người mà chưa muốn trả phí.',
    platforms: 'Web Browser, tích hợp Shopify, WooCommerce',
    vietnameseSupport: 'Giao diện tiếng Anh; soạn email tiếng Việt bình thường.',
    studentPerk: 'Gói Free 2.500 người đăng ký và 15.000 email mỗi tháng.',
    useCases: [
      'Gửi bản tin hằng tháng cho thành viên CLB.',
      'Tạo popup tặng tài liệu để thu email.',
      'Dựng kịch bản chào mừng 3 email cho người đăng ký mới.'
    ],
    quickSteps: [
      'Đăng ký tài khoản Free và xác minh tên miền gửi.',
      'Nhập danh sách liên hệ hoặc tạo form đăng ký.',
      'Thiết kế email bằng trình kéo thả.',
      'Gửi chiến dịch và xem tỉ lệ mở, nhấp.'
    ],
    pros: [
      'Gói miễn phí rất hào phóng.',
      'Có kịch bản tự động ngay ở gói miễn phí.'
    ],
    limitations: 'Gói miễn phí có logo Sender trong email; chỉ 1 người dùng.',
    studentTip: 'Luôn xác minh tên miền gửi (SPF, DKIM) trước khi gửi chiến dịch để email không rơi vào thư rác. Đây là kiến thức kỹ thuật email marketing rất đáng ghi vào CV.',
    alternatives: [
      { name: 'MailerLite', slug: 'mailerlite', comparison: 'MailerLite có giao diện rất đẹp và landing page; Sender có giới hạn email miễn phí cao hơn.' },
      { name: 'Brevo', slug: 'brevo', comparison: 'Brevo không giới hạn số liên hệ nhưng giới hạn email/ngày; Sender giới hạn theo người đăng ký và email/tháng.' }
    ],
    faqs: [
      { q: 'Sender.net có miễn phí không?', a: 'Có, gói Free Forever cho tối đa 2.500 người đăng ký và 15.000 email mỗi tháng.' },
      { q: 'Gói miễn phí có tự động hóa không?', a: 'Có, gói miễn phí hỗ trợ kịch bản email tự động cơ bản.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 660,
    slug: 'bigin-zoho',
    name: 'Bigin by Zoho CRM',
    tagline: 'CRM dạng phễu đơn giản cho doanh nghiệp nhỏ, gói miễn phí 1 người dùng',
    excerpt: 'Bigin là CRM gọn nhẹ của Zoho, quản lý liên hệ và giao dịch theo phễu kéo thả, tích hợp email, điện thoại, mạng xã hội và tự động hóa cơ bản.',
    category: 'Email Marketing, CRM & Tự động hóa',
    categorySlug: 'crm-email-automation',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free: 1 người dùng, 500 bản ghi, 3 quy tắc tự động. Dùng thử 15 ngày không cần thẻ, hết hạn tự chuyển về Free. Express $7/người dùng/tháng khi trả năm ($9 trả tháng).',
    level: 'Cơ bản',
    officialUrl: 'https://www.bigin.com/',
    tags: ['Small Business CRM', 'Sales Pipeline', 'Zoho', 'Free CRM'],
    whatIsIt: 'Bigin by Zoho CRM là phần mềm CRM tối giản cho doanh nghiệp nhỏ, tổ chức khách hàng theo phễu giai đoạn trực quan, ghi lại email, cuộc gọi, ghi chú và tự động hóa nhắc việc.',
    bestFor: 'Sinh viên làm freelance cần quản lý khách hàng, shop nhỏ chuyển từ Excel sang CRM lần đầu.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Giao diện tiếng Anh, một số phần có tiếng Việt; nên kiểm tra trong cài đặt.',
    studentPerk: 'Gói Free 1 người dùng với 500 bản ghi đủ cho freelancer mới bắt đầu.',
    useCases: [
      'Quản lý khách hàng freelance theo giai đoạn: liên hệ, báo giá, chốt, bàn giao.',
      'Ghi lại lịch sử email và cuộc gọi với từng khách.',
      'Tự động nhắc việc khi giao dịch đứng yên quá 7 ngày.'
    ],
    quickSteps: [
      'Đăng ký Bigin và chọn mẫu phễu phù hợp ngành.',
      'Nhập danh sách khách hàng từ Excel.',
      'Kéo thả giao dịch giữa các giai đoạn.',
      'Bật quy tắc tự động nhắc việc.'
    ],
    pros: [
      'Đơn giản, dễ học hơn nhiều CRM đầy đủ.',
      'Giá trả phí thấp, nâng cấp lên Zoho CRM khi cần.'
    ],
    limitations: 'Gói miễn phí chỉ 1 người dùng và 500 bản ghi; tính năng marketing tự động hạn chế.',
    studentTip: 'Thực hành CRM bằng chính hoạt động tìm việc của bạn: mỗi công ty ứng tuyển là một giao dịch, các giai đoạn là nộp hồ sơ, phỏng vấn, offer. Vừa học CRM vừa quản lý tìm việc.',
    alternatives: [
      { name: 'Zoho CRM', slug: 'zoho-crm', comparison: 'Zoho CRM đầy đủ tính năng hơn cho đội sales lớn; Bigin gọn nhẹ cho doanh nghiệp nhỏ.' },
      { name: 'Pipedrive', slug: 'pipedrive', comparison: 'Pipedrive cũng là CRM theo phễu nhưng không có gói miễn phí; Bigin rẻ hơn và có gói Free.' }
    ],
    faqs: [
      { q: 'Bigin có miễn phí không?', a: 'Có gói Free cho 1 người dùng, 500 bản ghi và 3 quy tắc tự động.' },
      { q: 'Bigin khác Zoho CRM thế nào?', a: 'Bigin là CRM đơn giản dạng phễu cho doanh nghiệp nhỏ; Zoho CRM là bản đầy đủ cho đội bán hàng lớn với nhiều tùy biến.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 661,
    slug: 'mailmeteor',
    name: 'Mailmeteor',
    tagline: 'Gửi email cá nhân hóa hàng loạt (mail merge) từ Gmail và Google Sheets',
    excerpt: 'Mailmeteor gửi email cá nhân hóa tới danh sách trong Google Sheets ngay từ tài khoản Gmail, theo dõi mở và nhấp, phù hợp gửi thư mời, xin tài trợ, chăm sóc khách hàng.',
    category: 'Email Marketing, CRM & Tự động hóa',
    categorySlug: 'crm-email-automation',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free: 500 email/tháng, 50 email/ngày, 3 chiến dịch, 1 người gửi. Gói trả phí theo người dùng/tháng: Starter $5,99 (250 email/ngày), Premium $17,99, Professional $35,99; trả năm được 3 tháng miễn phí.',
    level: 'Cơ bản',
    officialUrl: 'https://mailmeteor.com/',
    tags: ['Mail Merge', 'Gmail', 'Google Sheets', 'Outreach'],
    whatIsIt: 'Mailmeteor là công cụ mail merge cho Gmail và Google Sheets, cho phép gửi email cá nhân hóa theo từng dòng dữ liệu (tên, công ty, nội dung riêng), lên lịch, gửi follow-up và theo dõi tỉ lệ mở, nhấp.',
    bestFor: 'Sinh viên gửi thư mời sự kiện, thư xin tài trợ, email tuyển thành viên CLB từ Gmail cá nhân hoặc email trường.',
    platforms: 'Google Sheets Add-on, Gmail Add-on, Web',
    vietnameseSupport: 'Giao diện có tiếng Anh, Pháp; soạn email tiếng Việt bình thường.',
    studentPerk: 'Gói Free 50 email/ngày đủ cho thư mời và xin tài trợ của CLB.',
    useCases: [
      'Gửi thư mời diễn giả cá nhân hóa tên và chủ đề cho 40 người.',
      'Gửi email xin tài trợ có tên công ty và quyền lợi riêng.',
      'Gửi follow-up tự động cho người chưa trả lời sau 3 ngày.'
    ],
    quickSteps: [
      'Cài Mailmeteor từ Google Workspace Marketplace.',
      'Chuẩn bị Google Sheets với cột email, tên và biến tùy chỉnh.',
      'Soạn email với biến {{Tên}}, {{Công ty}} và gửi thử cho mình.',
      'Gửi chiến dịch và theo dõi tỉ lệ mở.'
    ],
    pros: [
      'Gửi từ Gmail của chính bạn nên tỉ lệ vào hộp thư chính cao.',
      'Rất dễ dùng, không cần nền tảng email riêng.'
    ],
    limitations: 'Giới hạn gửi phụ thuộc cả Mailmeteor và hạn mức Gmail; không phù hợp gửi bản tin hàng nghìn người.',
    studentTip: 'Luôn gửi thử cho chính mình để kiểm tra biến cá nhân hóa. Một email xin tài trợ ghi sai tên công ty sẽ phá hỏng ấn tượng ngay lập tức.',
    alternatives: [
      { name: 'Lemlist', slug: 'lemlist', comparison: 'Lemlist chuyên cold outreach đa kênh cho sales; Mailmeteor đơn giản, rẻ và gửi trực tiếp từ Gmail.' },
      { name: 'Mailchimp', slug: 'mailchimp', comparison: 'Mailchimp dùng cho bản tin và chiến dịch lớn; Mailmeteor hợp với email cá nhân hóa số lượng vừa phải.' }
    ],
    faqs: [
      { q: 'Mailmeteor có miễn phí không?', a: 'Có, gói Free gửi 50 email mỗi ngày, tối đa 500 email mỗi tháng.' },
      { q: 'Mailmeteor có dùng với email trường không?', a: 'Có, nếu email trường dùng Google Workspace và quản trị viên cho phép cài add-on.' }
    ],
    verifiedAt: '2026-12-10'
  },

  // ───────────── Thương mại điện tử & Landing Page ─────────────
  {
    id: 662,
    slug: 'leadpages',
    name: 'Leadpages',
    tagline: 'Công cụ dựng landing page thu lead nhanh cho doanh nghiệp nhỏ và người làm nội dung',
    excerpt: 'Leadpages có template landing page tối ưu chuyển đổi, popup, thanh thông báo, gợi ý cải thiện chuyển đổi theo thời gian thực và tích hợp nhiều công cụ email.',
    category: 'Thương mại điện tử & Landing Page',
    categorySlug: 'ecommerce-landing-page',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Dùng thử 7 ngày (cần thẻ, phí thử $1). Pro $29/tháng hoặc $23/tháng trả năm (25 trang, 1 website, 1 tên miền); Business $49 ($39 trả năm); Grow $99 ($79 trả năm) có A/B testing. Trang giá có nhắc gói miễn phí nhưng không nêu giới hạn.',
    level: 'Cơ bản',
    officialUrl: 'https://www.leadpages.com/',
    tags: ['Landing Page', 'Lead Generation', 'Popup', 'Conversion'],
    whatIsIt: 'Leadpages là nền tảng tạo landing page và website nhỏ tập trung vào thu lead, gồm template kéo thả, popup, alert bar, công cụ Leadmeter chấm điểm khả năng chuyển đổi và tích hợp với công cụ email, CRM.',
    bestFor: 'Sinh viên học khái niệm lead magnet và landing page, người làm nội dung cần trang đăng ký nhanh. Thị trường Việt Nam thường dùng LadiPage.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện tiếng Anh; làm trang tiếng Việt được.',
    studentPerk: 'Dùng thử 7 ngày với phí $1 để làm một landing page thu lead cho đồ án.',
    useCases: [
      'Dựng trang tặng ebook miễn phí để thu email.',
      'Thêm popup đăng ký vào blog có sẵn.',
      'Xem điểm Leadmeter để chỉnh bố cục trước khi chạy quảng cáo.'
    ],
    quickSteps: [
      'Đăng ký dùng thử và chọn template thu lead.',
      'Chỉnh tiêu đề, lợi ích, form đăng ký.',
      'Kết nối công cụ email (Mailchimp, MailerLite...).',
      'Xuất bản và theo dõi tỉ lệ chuyển đổi.'
    ],
    pros: [
      'Template tối ưu chuyển đổi, dựng trang rất nhanh.',
      'Giá thấp hơn Unbounce ở gói đầu.'
    ],
    limitations: 'A/B testing chỉ có từ gói Grow; dùng thử cần thẻ; không tích hợp thanh toán, CRM Việt Nam.',
    studentTip: 'Một landing page thu lead tốt cần 1 lời hứa rõ ràng, 3 lợi ích và 1 nút kêu gọi duy nhất. Dùng Leadmeter để kiểm tra trang có đang có quá nhiều lựa chọn không.',
    alternatives: [
      { name: 'Unbounce', slug: 'unbounce', comparison: 'Unbounce mạnh về A/B testing và AI tối ưu nhưng đắt hơn; Leadpages rẻ và dễ dùng hơn.' },
      { name: 'LadiPage', slug: 'ladipage', comparison: 'LadiPage tích hợp thanh toán, CRM Việt Nam; Leadpages phù hợp thị trường quốc tế.' }
    ],
    faqs: [
      { q: 'Leadpages có miễn phí không?', a: 'Có dùng thử 7 ngày với phí $1. Trang giá có nhắc gói miễn phí nhưng không nêu rõ giới hạn.' },
      { q: 'Gói nào của Leadpages có A/B testing?', a: 'A/B testing có từ gói Grow ($79/tháng khi trả năm).' }
    ],
    verifiedAt: '2026-12-10'
  },

  // ───────────── Nghiên cứu Thị trường & NCKH ─────────────
  {
    id: 663,
    slug: 'prolific',
    name: 'Prolific',
    tagline: 'Tuyển người tham gia khảo sát trực tuyến chất lượng cao cho nghiên cứu học thuật',
    excerpt: 'Prolific kết nối nhà nghiên cứu với cộng đồng người tham gia đã xác minh trên toàn cầu, lọc theo nhân khẩu học, trả thù lao công bằng, dữ liệu sạch hơn khảo sát mạng xã hội.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Trả theo nghiên cứu, không cần thuê bao. Phí nền tảng cộng thêm vào thù lao: 33,3% cho tài khoản học thuật/phi lợi nhuận (cần email tổ chức), 42,857% cho doanh nghiệp. Thù lao tối thiểu $8/giờ, khuyến nghị $12/giờ.',
    level: 'Nâng cao',
    officialUrl: 'https://www.prolific.com/',
    tags: ['Participant Recruitment', 'Online Survey', 'Academic Research', 'Data Quality'],
    whatIsIt: 'Prolific là nền tảng tuyển người tham gia nghiên cứu trực tuyến, cho phép lọc đối tượng theo hàng trăm tiêu chí (quốc gia, độ tuổi, nghề nghiệp, thói quen), gắn link khảo sát từ Qualtrics, Google Forms và trả thù lao qua nền tảng.',
    bestFor: 'Nghiên cứu sinh, học viên cao học và nhóm nghiên cứu cần mẫu quốc tế chất lượng cho bài báo khoa học. Khảo sát người tiêu dùng Việt Nam thường phải tự thu thập vì số người tham gia tại Việt Nam ít.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện tiếng Anh; cộng đồng người tham gia chủ yếu ở Anh, Mỹ, châu Âu.',
    studentPerk: 'Tài khoản học thuật được phí nền tảng thấp hơn (33,3%) khi đăng ký bằng email trường.',
    useCases: [
      'Thu 300 phản hồi từ người tiêu dùng Mỹ cho nghiên cứu so sánh văn hóa.',
      'Chạy thí nghiệm trực tuyến về thông điệp quảng cáo với nhóm đối chứng.',
      'Lọc người tham gia đã từng mua hàng online để kiểm định mô hình hành vi.'
    ],
    quickSteps: [
      'Đăng ký tài khoản Researcher, chọn loại Academia bằng email trường.',
      'Tạo khảo sát trên Qualtrics hoặc Google Forms, gắn mã hoàn thành.',
      'Tạo study trên Prolific, chọn bộ lọc đối tượng và thù lao.',
      'Nạp tiền, khởi chạy và duyệt phản hồi.'
    ],
    pros: [
      'Chất lượng dữ liệu cao hơn khảo sát qua mạng xã hội.',
      'Được giới học thuật quốc tế chấp nhận rộng rãi.'
    ],
    limitations: 'Chi phí đáng kể (thù lao cộng phí nền tảng); ít người tham gia ở Việt Nam nên khó dùng cho mẫu trong nước.',
    studentTip: 'Tính chi phí trước: 300 người x 10 phút x $12/giờ = $600 thù lao, cộng 33,3% phí là khoảng $800. Hãy đưa con số này vào đề xuất xin kinh phí nghiên cứu.',
    alternatives: [
      { name: 'Qualtrics XM', slug: 'qualtrics', comparison: 'Qualtrics là công cụ tạo khảo sát; Prolific là nơi tuyển người trả lời khảo sát đó.' },
      { name: 'KoboToolbox', slug: 'kobotoolbox', comparison: 'KoboToolbox giúp tự thu thập dữ liệu thực địa tại Việt Nam; Prolific tuyển mẫu trực tuyến quốc tế.' }
    ],
    faqs: [
      { q: 'Phí Prolific tính thế nào?', a: 'Bạn trả thù lao cho người tham gia cộng phí nền tảng: 33,3% với tài khoản học thuật, 42,857% với doanh nghiệp.' },
      { q: 'Prolific có người tham gia ở Việt Nam không?', a: 'Rất ít; cộng đồng chủ yếu ở Anh, Mỹ và châu Âu, nên phù hợp nghiên cứu cần mẫu quốc tế.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 664,
    slug: 'world-bank-open-data',
    name: 'World Bank Open Data',
    tagline: 'Kho dữ liệu kinh tế, xã hội miễn phí của Ngân hàng Thế giới cho mọi quốc gia, có Việt Nam',
    excerpt: 'World Bank Open Data cung cấp hàng nghìn chỉ số như GDP, thu nhập, dân số, Internet, giáo dục theo năm cho hơn 200 quốc gia, tải về miễn phí để so sánh và phân tích.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Miễn phí tra cứu và tải dữ liệu (CSV, Excel, API). Phần lớn dữ liệu áp dụng giấy phép mở CC BY 4.0; nên kiểm tra điều khoản của từng bộ dữ liệu.',
    level: 'Cơ bản',
    officialUrl: 'https://data.worldbank.org/',
    tags: ['Open Data', 'Macroeconomic Data', 'Country Comparison', 'Secondary Research'],
    whatIsIt: 'World Bank Open Data là cổng dữ liệu mở của Ngân hàng Thế giới, gồm bộ World Development Indicators (WDI) với chuỗi số liệu nhiều năm về kinh tế, dân số, giáo dục, công nghệ, môi trường cho các quốc gia và khu vực.',
    bestFor: 'Sinh viên cần so sánh Việt Nam với các nước ASEAN về GDP bình quân, tỉ lệ dùng Internet, dân số trẻ cho phần phân tích vĩ mô hoặc lựa chọn thị trường quốc tế.',
    platforms: 'Web Browser, API, DataBank',
    vietnameseSupport: 'Giao diện tiếng Anh (và một số ngôn ngữ khác); có trang dữ liệu riêng cho Việt Nam.',
    studentPerk: 'Toàn bộ dữ liệu miễn phí, có thể vẽ biểu đồ trực tiếp trên web.',
    useCases: [
      'So sánh GDP bình quân đầu người Việt Nam, Thái Lan, Indonesia 10 năm.',
      'Lấy tỉ lệ dân số dùng Internet cho phần phân tích yếu tố công nghệ (PESTEL).',
      'Tải dữ liệu nhiều quốc gia để chạy hồi quy trong đề tài kinh tế.'
    ],
    quickSteps: [
      'Truy cập data.worldbank.org, tìm chỉ số hoặc quốc gia.',
      'Chọn quốc gia so sánh và khoảng năm.',
      'Tải CSV/Excel hoặc dùng DataBank để tạo bảng tùy chỉnh.',
      'Trích dẫn theo mã chỉ số và năm truy cập.'
    ],
    pros: [
      'Nguồn uy tín, chuẩn hóa để so sánh quốc tế.',
      'Miễn phí, nhiều định dạng và API.'
    ],
    limitations: 'Số liệu năm gần nhất thường chậm 1–2 năm; một số chỉ số của Việt Nam bị thiếu năm.',
    studentTip: 'Khi so sánh quốc gia, dùng cùng một nguồn (World Bank) cho tất cả các nước để số liệu nhất quán, thay vì ghép số từ nhiều báo khác nhau.',
    alternatives: [
      { name: 'Cục Thống kê (NSO)', slug: 'cuc-thong-ke-nso', comparison: 'NSO có số liệu Việt Nam chi tiết và mới hơn; World Bank tốt cho so sánh quốc tế.' },
      { name: 'Our World in Data', slug: 'our-world-in-data', comparison: 'Our World in Data trình bày biểu đồ đẹp, dễ hiểu; World Bank là nguồn dữ liệu gốc nhiều chỉ số hơn.' }
    ],
    faqs: [
      { q: 'Dữ liệu World Bank có miễn phí không?', a: 'Có, tra cứu và tải dữ liệu miễn phí; phần lớn theo giấy phép CC BY 4.0.' },
      { q: 'Tìm dữ liệu Việt Nam ở đâu?', a: 'Vào data.worldbank.org/country/viet-nam để xem các chỉ số chính của Việt Nam.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 665,
    slug: 'our-world-in-data',
    name: 'Our World in Data',
    tagline: 'Biểu đồ và dữ liệu toàn cầu miễn phí, giấy phép mở, giải thích rõ nguồn gốc',
    excerpt: 'Our World in Data trình bày hàng nghìn biểu đồ tương tác về kinh tế, dân số, công nghệ, môi trường kèm dữ liệu tải về và bài viết giải thích, miễn phí theo giấy phép CC BY.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Miễn phí cho mọi người. Biểu đồ, bài viết và dữ liệu do Our World in Data xử lý theo giấy phép CC BY 4.0; dữ liệu của bên thứ ba giữ giấy phép gốc, cần trích dẫn cả hai.',
    level: 'Cơ bản',
    officialUrl: 'https://ourworldindata.org/',
    tags: ['Open Data', 'Data Visualization', 'Global Trends', 'CC BY'],
    whatIsIt: 'Our World in Data là dự án phi lợi nhuận gắn với Đại học Oxford, tổng hợp dữ liệu từ các nguồn uy tín thành biểu đồ tương tác và bài viết về các xu hướng lớn của thế giới, cho phép tải dữ liệu và nhúng biểu đồ.',
    bestFor: 'Sinh viên cần biểu đồ đẹp, có nguồn rõ ràng cho slide thuyết trình, bài luận về xu hướng vĩ mô, tiêu dùng bền vững, năng lượng.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện tiếng Anh; có dữ liệu cho Việt Nam trong hầu hết biểu đồ.',
    studentPerk: 'Dùng biểu đồ miễn phí trong slide và báo cáo, chỉ cần ghi nguồn.',
    useCases: [
      'Đưa biểu đồ tăng trưởng thu nhập Việt Nam so với khu vực vào slide.',
      'Lấy dữ liệu tỉ lệ dùng Internet theo thời gian cho bài luận.',
      'Tìm số liệu về phát thải cho đề tài marketing xanh.'
    ],
    quickSteps: [
      'Tìm chủ đề trên ourworldindata.org.',
      'Thêm Việt Nam và các nước so sánh vào biểu đồ.',
      'Tải ảnh PNG/SVG hoặc dữ liệu CSV.',
      'Ghi nguồn theo hướng dẫn trích dẫn bên dưới biểu đồ.'
    ],
    pros: [
      'Biểu đồ đẹp, dùng ngay cho thuyết trình.',
      'Minh bạch nguồn dữ liệu và phương pháp.'
    ],
    limitations: 'Không có số liệu chi tiết theo ngành hàng hay thương hiệu; một số chuỗi dữ liệu cập nhật chậm.',
    studentTip: 'Bên dưới mỗi biểu đồ có mục "Cite this work". Sao chép phần trích dẫn đó để ghi nguồn đúng chuẩn, đồng thời ghi nguồn dữ liệu gốc được nêu trong biểu đồ.',
    alternatives: [
      { name: 'World Bank Open Data', slug: 'world-bank-open-data', comparison: 'World Bank là nguồn dữ liệu gốc nhiều chỉ số; Our World in Data trình bày đẹp và giải thích dễ hiểu hơn.' }
    ],
    faqs: [
      { q: 'Có được dùng biểu đồ Our World in Data trong báo cáo không?', a: 'Được, theo giấy phép CC BY 4.0, chỉ cần ghi nguồn; dữ liệu bên thứ ba cần ghi thêm nguồn gốc.' },
      { q: 'Our World in Data có miễn phí không?', a: 'Có, toàn bộ nội dung miễn phí cho mọi người.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 666,
    slug: 'google-dataset-search',
    name: 'Google Dataset Search',
    tagline: 'Công cụ tìm kiếm bộ dữ liệu công khai trên Internet của Google',
    excerpt: 'Google Dataset Search tìm các bộ dữ liệu từ kho lưu trữ chính phủ, đại học, tổ chức nghiên cứu, lọc theo định dạng, thời gian cập nhật và giấy phép sử dụng.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Sử dụng miễn phí, không cần đăng nhập. Mỗi bộ dữ liệu thuộc nguồn gốc riêng với điều khoản sử dụng riêng.',
    level: 'Cơ bản',
    officialUrl: 'https://datasetsearch.research.google.com/',
    tags: ['Dataset Discovery', 'Open Data', 'Secondary Research', 'Google'],
    whatIsIt: 'Google Dataset Search là công cụ tìm kiếm chuyên cho bộ dữ liệu, lập chỉ mục các bộ dữ liệu được mô tả bằng dữ liệu có cấu trúc trên hàng nghìn kho lưu trữ, giúp tìm nhanh nguồn dữ liệu cho nghiên cứu.',
    bestFor: 'Sinh viên cần dữ liệu thứ cấp để phân tích hoặc luyện kỹ năng xử lý dữ liệu, khi không biết dữ liệu nằm ở website nào.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Tìm được bằng tiếng Việt nhưng phần lớn bộ dữ liệu có mô tả tiếng Anh.',
    studentPerk: 'Miễn phí, lọc được bộ dữ liệu có giấy phép cho phép dùng lại.',
    useCases: [
      'Tìm bộ dữ liệu đánh giá sản phẩm để luyện phân tích cảm xúc.',
      'Tìm dữ liệu dân số, thu nhập theo tỉnh để vẽ bản đồ thị trường.',
      'Tìm dataset thương mại điện tử để thực hành Python, R.'
    ],
    quickSteps: [
      'Truy cập datasetsearch.research.google.com.',
      'Nhập từ khóa tiếng Anh (vd "vietnam consumer survey").',
      'Lọc theo thời gian cập nhật, định dạng, giấy phép.',
      'Mở nguồn gốc để đọc điều khoản trước khi tải.'
    ],
    pros: [
      'Tìm dữ liệu trên nhiều kho cùng lúc.',
      'Lọc theo giấy phép sử dụng.'
    ],
    limitations: 'Chất lượng và độ mới của dữ liệu phụ thuộc nguồn gốc; trang trợ giúp ít cập nhật mới nên cần kiểm tra nguồn kỹ.',
    studentTip: 'Luôn kiểm tra ai công bố bộ dữ liệu và phương pháp thu thập trước khi dùng. Dữ liệu từ kho đại học, chính phủ đáng tin hơn dữ liệu do cá nhân tải lên.',
    alternatives: [
      { name: 'World Bank Open Data', slug: 'world-bank-open-data', comparison: 'World Bank là một nguồn dữ liệu cụ thể; Dataset Search tìm trên hàng nghìn nguồn.' }
    ],
    faqs: [
      { q: 'Google Dataset Search có miễn phí không?', a: 'Có, dùng miễn phí và không cần đăng nhập.' },
      { q: 'Dữ liệu tìm được có dùng tự do không?', a: 'Tùy giấy phép của từng bộ dữ liệu; hãy lọc theo giấy phép và đọc điều khoản ở nguồn gốc.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 667,
    slug: 'openrefine',
    name: 'OpenRefine',
    tagline: 'Công cụ làm sạch dữ liệu lộn xộn miễn phí, mã nguồn mở',
    excerpt: 'OpenRefine giúp chuẩn hóa dữ liệu bẩn như tên viết khác nhau, khoảng trắng thừa, định dạng ngày lẫn lộn bằng cách gom nhóm (clustering) và biến đổi hàng loạt.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Mã nguồn mở',
    pricingDetail: 'Miễn phí, mã nguồn mở, chạy trên máy tính của bạn. Phiên bản 3.9 là bản mới nhất được liệt kê trên trang chủ.',
    level: 'Trung bình',
    officialUrl: 'https://openrefine.org/',
    tags: ['Data Cleaning', 'Open Source', 'Data Preparation', 'Clustering'],
    whatIsIt: 'OpenRefine (trước đây là Google Refine) là công cụ mã nguồn mở để khám phá và làm sạch dữ liệu dạng bảng, nổi bật với tính năng gom nhóm giá trị gần giống nhau, lọc theo facet và ghi lại toàn bộ thao tác để lặp lại.',
    bestFor: 'Sinh viên xử lý dữ liệu khảo sát có câu trả lời mở viết lộn xộn, danh sách khách hàng trùng lặp, dữ liệu thu thập từ web trước khi phân tích.',
    platforms: 'Windows, macOS, Linux (chạy trên trình duyệt cục bộ)',
    vietnameseSupport: 'Giao diện có nhiều ngôn ngữ; xử lý tốt văn bản tiếng Việt Unicode.',
    studentPerk: 'Miễn phí, dữ liệu xử lý trên máy nên an toàn với dữ liệu khảo sát.',
    useCases: [
      'Gom "TP.HCM", "Hồ Chí Minh", "HCM", "Sài Gòn" về một giá trị.',
      'Loại bỏ dòng trùng trong danh sách email.',
      'Tách cột họ tên, chuẩn hóa định dạng số điện thoại.'
    ],
    quickSteps: [
      'Tải OpenRefine và mở trên trình duyệt (localhost).',
      'Tạo project từ file CSV/Excel.',
      'Dùng Facet và Cluster để gom giá trị giống nhau.',
      'Xuất dữ liệu sạch và lưu lịch sử thao tác.'
    ],
    pros: [
      'Gom nhóm giá trị gần giống rất mạnh, khó làm bằng Excel.',
      'Lưu lại các bước để làm sạch lặp lại.'
    ],
    limitations: 'Giao diện hơi cũ; cần thời gian làm quen; không thay được công cụ phân tích thống kê.',
    studentTip: 'Ghi lại các bước làm sạch dữ liệu (OpenRefine cho xuất lịch sử thao tác) vào phần phương pháp nghiên cứu. Hội đồng đánh giá cao quy trình xử lý dữ liệu minh bạch.',
    alternatives: [
      { name: 'Google Sheets', slug: 'google-sheets', comparison: 'Google Sheets làm sạch cơ bản bằng hàm; OpenRefine mạnh hơn hẳn khi gom nhóm giá trị viết khác nhau.' },
      { name: 'Google Colab', slug: 'google-colab', comparison: 'Colab làm sạch bằng code Python linh hoạt; OpenRefine dùng giao diện, không cần lập trình.' }
    ],
    faqs: [
      { q: 'OpenRefine có miễn phí không?', a: 'Có, OpenRefine là phần mềm mã nguồn mở miễn phí.' },
      { q: 'Dữ liệu có bị gửi lên Internet không?', a: 'Không, OpenRefine chạy trên máy tính của bạn, dữ liệu được xử lý cục bộ.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 668,
    slug: 'stata',
    name: 'Stata',
    tagline: 'Phần mềm thống kê và kinh tế lượng phổ biến trong nghiên cứu kinh tế, có giá sinh viên',
    excerpt: 'Stata mạnh về hồi quy, dữ liệu bảng (panel), chuỗi thời gian và kinh tế lượng, kết hợp lệnh và menu, được dùng nhiều trong bài báo kinh tế và tài chính.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Giá sinh viên (Stata 19, bản 6 tháng và 1 năm có StataNow): Stata/BE $48 cho 6 tháng, $94/năm, $298 vĩnh viễn; Stata/SE $95 cho 6 tháng, $179/năm, $485 vĩnh viễn. Giỏ hàng có lúc hiển thị giá khác bảng giá, nên kiểm tra trước khi mua.',
    level: 'Nâng cao',
    officialUrl: 'https://www.stata.com/',
    tags: ['Econometrics', 'Panel Data', 'Regression', 'Academic Research'],
    whatIsIt: 'Stata là phần mềm thống kê tích hợp quản lý dữ liệu, phân tích và đồ họa, nổi bật về kinh tế lượng (hồi quy, dữ liệu bảng, chuỗi thời gian, biến công cụ) với cú pháp lệnh giúp tái lập kết quả.',
    bestFor: 'Sinh viên kinh tế, tài chính làm khóa luận với dữ liệu bảng doanh nghiệp hoặc vĩ mô. Khảo sát Likert và EFA thường dùng SPSS hoặc JASP.',
    platforms: 'Windows, macOS, Linux',
    vietnameseSupport: 'Giao diện tiếng Anh; có nhiều tài liệu Stata tiếng Việt trong giới kinh tế.',
    studentPerk: 'Bản sinh viên Stata/BE chỉ $48 cho 6 tháng, vừa đủ một học kỳ làm khóa luận.',
    useCases: [
      'Chạy hồi quy dữ liệu bảng (FEM, REM, kiểm định Hausman) với dữ liệu doanh nghiệp niêm yết.',
      'Phân tích chuỗi thời gian về chi tiêu quảng cáo và doanh thu.',
      'Xuất bảng hồi quy chuẩn trình bày bài báo.'
    ],
    quickSteps: [
      'Mua bản sinh viên phù hợp thời gian làm đề tài.',
      'Nhập dữ liệu từ Excel bằng lệnh import excel.',
      'Viết do-file để lưu các lệnh phân tích.',
      'Xuất bảng kết quả và đồ thị cho báo cáo.'
    ],
    pros: [
      'Mạnh về kinh tế lượng, được tạp chí kinh tế chấp nhận rộng rãi.',
      'Do-file giúp tái lập kết quả dễ dàng.'
    ],
    limitations: 'Có phí; cần học cú pháp lệnh; ít dùng cho phân tích nhân tố khám phá trong marketing.',
    studentTip: 'Luôn làm việc bằng do-file thay vì bấm menu. Khi hội đồng hỏi lại, bạn chạy lại toàn bộ phân tích chỉ bằng một lệnh.',
    alternatives: [
      { name: 'RStudio Desktop', slug: 'rstudio-desktop', comparison: 'R miễn phí và linh hoạt hơn; Stata dễ học hơn cho kinh tế lượng và có cú pháp gọn.' },
      { name: 'IBM SPSS Statistics', slug: 'ibm-spss-statistics', comparison: 'SPSS mạnh cho dữ liệu khảo sát và EFA; Stata mạnh cho dữ liệu bảng và kinh tế lượng.' }
    ],
    faqs: [
      { q: 'Sinh viên mua Stata giá bao nhiêu?', a: 'Stata/BE bản sinh viên $48 cho 6 tháng hoặc $94 cho 1 năm; Stata/SE $95 cho 6 tháng.' },
      { q: 'Stata khác SPSS thế nào?', a: 'Stata mạnh về kinh tế lượng và dữ liệu bảng, dùng lệnh; SPSS mạnh về dữ liệu khảo sát với giao diện menu.' }
    ],
    verifiedAt: '2026-12-10'
  },

  // ───────────── PR, Sự kiện & Influencer Marketing ─────────────
  {
    id: 669,
    slug: 'vmix',
    name: 'vMix',
    tagline: 'Phần mềm sản xuất và livestream chuyên nghiệp nhiều camera, phổ biến trong sự kiện tại Việt Nam',
    excerpt: 'vMix trộn nhiều camera, màn hình, video, đồ họa chữ chạy và khách mời gọi từ xa thành chương trình trực tiếp, được các đơn vị tổ chức sự kiện và livestream bán hàng dùng rộng rãi.',
    category: 'PR, Sự kiện & Influencer Marketing',
    categorySlug: 'pr-event-influencer',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Dùng thử miễn phí 60 ngày. Bản quyền vĩnh viễn: Basic HD $60, HD $350, 4K $700, Pro $1.200 (kèm cập nhật 12 tháng); thuê bao MAX $50/tháng.',
    level: 'Nâng cao',
    officialUrl: 'https://www.vmix.com/',
    tags: ['Live Production', 'Multi-camera', 'Event Streaming', 'Broadcast'],
    whatIsIt: 'vMix là phần mềm sản xuất video trực tiếp trên Windows, cho phép chuyển cảnh giữa nhiều camera, chèn đồ họa, chữ chạy, video, nhận khách mời qua vMix Call, ghi hình và phát lên nhiều nền tảng cùng lúc.',
    bestFor: 'Sinh viên ban truyền thông sự kiện, CLB làm livestream nhiều camera (lễ tốt nghiệp, giải đấu, hội thảo). Livestream đơn giản một camera dùng OBS là đủ.',
    platforms: 'Windows',
    vietnameseSupport: 'Giao diện tiếng Anh; cộng đồng kỹ thuật viên vMix tại Việt Nam đông.',
    studentPerk: 'Dùng thử miễn phí 60 ngày đầy đủ tính năng, đủ cho một mùa sự kiện của CLB.',
    useCases: [
      'Livestream hội thảo với 3 camera và slide diễn giả.',
      'Chèn tên khách mời, logo nhà tài trợ trong lúc phát.',
      'Mời diễn giả online tham gia trực tiếp qua vMix Call.'
    ],
    quickSteps: [
      'Tải vMix và kích hoạt dùng thử 60 ngày.',
      'Thêm nguồn: camera, màn hình, video, ảnh.',
      'Tạo lớp đồ họa tên người nói (title).',
      'Cấu hình Stream tới Facebook/YouTube và Go Live.'
    ],
    pros: [
      'Chuyên nghiệp, ổn định cho sự kiện lớn.',
      'Bản Basic HD giá thấp, mua một lần.'
    ],
    limitations: 'Chỉ chạy trên Windows; cần máy cấu hình mạnh; nhiều tính năng nâng cao nằm ở bản đắt tiền.',
    studentTip: 'Kỹ năng vận hành vMix rất được các công ty tổ chức sự kiện tìm kiếm. Hãy xin làm kỹ thuật livestream cho sự kiện của khoa để có kinh nghiệm thực tế.',
    alternatives: [
      { name: 'OBS Studio', slug: 'obs-studio', comparison: 'OBS miễn phí và đủ cho livestream cơ bản; vMix mạnh hơn khi nhiều camera và khách mời từ xa.' },
      { name: 'StreamYard', slug: 'streamyard', comparison: 'StreamYard chạy trên trình duyệt, đơn giản; vMix dành cho sản xuất trực tiếp chuyên nghiệp.' }
    ],
    faqs: [
      { q: 'vMix có miễn phí không?', a: 'Có dùng thử miễn phí 60 ngày; bản quyền vĩnh viễn từ $60 (Basic HD).' },
      { q: 'vMix có chạy trên Mac không?', a: 'Không, vMix chỉ chạy trên Windows.' }
    ],
    verifiedAt: '2026-12-10'
  },

  // ───────────── B2B Outbound, CDP & Retention ─────────────
  {
    id: 670,
    slug: 'zendesk',
    name: 'Zendesk',
    tagline: 'Nền tảng chăm sóc khách hàng hàng đầu: ticket, chat, kho kiến thức và AI agent',
    excerpt: 'Zendesk quản lý yêu cầu hỗ trợ đa kênh, tự động hóa quy trình, kho trợ giúp tự phục vụ và AI agent trả lời tự động, được nhiều doanh nghiệp quốc tế sử dụng.',
    category: 'B2B Outbound, CDP & Retention',
    categorySlug: 'b2b-cdp-retention',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Không có gói miễn phí; dùng thử 14 ngày không cần thẻ. Support Team $19/agent/tháng khi trả năm (chỉ ticket); Suite Team $55; Suite Professional $115. Từ 05/2026 áp dụng cách tính lượt giải quyết bằng AI mới. Giá theo nguồn tổng hợp.',
    level: 'Trung bình',
    officialUrl: 'https://www.zendesk.com/',
    tags: ['Customer Service', 'Helpdesk', 'AI Agent', 'Retention'],
    whatIsIt: 'Zendesk là nền tảng dịch vụ khách hàng gồm hệ thống ticket, chat và nhắn tin, tổng đài, trung tâm trợ giúp, AI agent và báo cáo, giúp doanh nghiệp giữ chân khách hàng bằng trải nghiệm hỗ trợ tốt.',
    bestFor: 'Sinh viên học quản trị trải nghiệm khách hàng ở doanh nghiệp quốc tế, nơi Zendesk là chuẩn ngành; doanh nghiệp có đội hỗ trợ nhiều người.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Hỗ trợ trung tâm trợ giúp và giao diện đa ngôn ngữ, có tiếng Việt.',
    studentPerk: 'Dùng thử 14 ngày không cần thẻ để mô phỏng quy trình chăm sóc khách hàng.',
    useCases: [
      'Mô phỏng quy trình xử lý khiếu nại đa kênh cho bài tập CX.',
      'Xây trung tâm trợ giúp tự phục vụ để giảm số ticket.',
      'Đo CSAT và thời gian phản hồi để đánh giá chất lượng dịch vụ.'
    ],
    quickSteps: [
      'Đăng ký dùng thử 14 ngày.',
      'Kết nối email hỗ trợ và widget chat.',
      'Tạo macro trả lời mẫu và quy tắc phân công.',
      'Xem báo cáo hiệu quả trong mục Explore.'
    ],
    pros: [
      'Chuẩn ngành, hệ sinh thái tích hợp rất lớn.',
      'AI agent và tự động hóa mạnh.'
    ],
    limitations: 'Đắt khi đội hỗ trợ lớn; cách tính phí AI phức tạp; không có gói miễn phí.',
    studentTip: 'Kinh nghiệm dùng Zendesk là điểm cộng khi ứng tuyển Customer Success tại công ty công nghệ. Hãy hoàn thành khóa học miễn phí trên Zendesk Training để có chứng nhận.',
    alternatives: [
      { name: 'Freshdesk', slug: 'freshdesk', comparison: 'Freshdesk có giá dễ chịu hơn ở các gói cao; Zendesk có hệ sinh thái và AI mạnh hơn.' },
      { name: 'Intercom', slug: 'intercom', comparison: 'Intercom mạnh về chat trong sản phẩm; Zendesk mạnh về ticket đa kênh.' }
    ],
    faqs: [
      { q: 'Zendesk có miễn phí không?', a: 'Không có gói miễn phí, chỉ có dùng thử 14 ngày không cần thẻ.' },
      { q: 'Gói rẻ nhất của Zendesk giá bao nhiêu?', a: 'Support Team khoảng $19/agent/tháng khi trả năm, chỉ gồm hệ thống ticket.' }
    ],
    verifiedAt: '2026-12-10'
  },
  {
    id: 671,
    slug: 'kaspr',
    name: 'Kaspr',
    tagline: 'Tiện ích LinkedIn tìm email và số điện thoại liên hệ B2B, có gói miễn phí',
    excerpt: 'Kaspr hiển thị email và số điện thoại của người bạn xem trên LinkedIn, đồng bộ vào CRM và hỗ trợ tìm liên hệ hàng loạt cho đội bán hàng B2B.',
    category: 'B2B Outbound, CDP & Retention',
    categorySlug: 'b2b-cdp-retention',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free có credit hằng tháng giới hạn (khoảng 15 email B2B, 5 số điện thoại mỗi tháng theo một nguồn tổng hợp). Starter $49/người dùng/tháng khi trả năm ($65 trả tháng). Các nguồn ghi khác nhau về hạn mức và gói cao nhất; chưa đọc trực tiếp kaspr.io/pricing.',
    level: 'Trung bình',
    officialUrl: 'https://www.kaspr.io/',
    tags: ['LinkedIn Prospecting', 'Contact Data', 'B2B Sales', 'Chrome Extension'],
    whatIsIt: 'Kaspr là tiện ích Chrome cho LinkedIn giúp tìm email công việc và số điện thoại của người liên hệ B2B, kèm bảng điều khiển quản lý danh sách và tích hợp HubSpot, Salesforce, Pipedrive.',
    bestFor: 'Sinh viên thực tập sales B2B, người tìm liên hệ nhà tài trợ hoặc đối tác qua LinkedIn. Cần tuân thủ quy định bảo vệ dữ liệu cá nhân khi liên hệ.',
    platforms: 'Chrome Extension, Web Dashboard',
    vietnameseSupport: 'Giao diện tiếng Anh, Pháp; dữ liệu liên hệ châu Âu tốt hơn châu Á.',
    studentPerk: 'Gói Free đủ để thử tìm vài liên hệ quan trọng mỗi tháng.',
    useCases: [
      'Tìm email Marketing Manager của công ty mục tiêu để mời tài trợ.',
      'Xây danh sách liên hệ đối tác tiềm năng từ kết quả tìm kiếm LinkedIn.',
      'Đồng bộ liên hệ vào HubSpot để theo dõi.'
    ],
    quickSteps: [
      'Cài tiện ích Kaspr và đăng nhập LinkedIn.',
      'Mở hồ sơ người cần liên hệ, bấm hiển thị thông tin.',
      'Lưu vào danh sách trong dashboard.',
      'Xuất hoặc đồng bộ sang CRM.'
    ],
    pros: [
      'Thao tác ngay trên LinkedIn, rất nhanh.',
      'Có cả số điện thoại, không chỉ email.'
    ],
    limitations: 'Credit miễn phí ít; dữ liệu liên hệ tại Việt Nam hạn chế; các nguồn công bố giá và hạn mức không thống nhất.',
    studentTip: 'Trước khi gửi email lạnh, hãy kết nối và tương tác với người đó trên LinkedIn. Một lời chào có ngữ cảnh luôn hiệu quả hơn email bất ngờ.',
    alternatives: [
      { name: 'Apollo.io', slug: 'apollo-io', comparison: 'Apollo có cơ sở dữ liệu lớn và gói miễn phí hào phóng hơn; Kaspr mạnh ở số điện thoại châu Âu.' },
      { name: 'Snov.io', slug: 'snov-io', comparison: 'Snov.io có thêm chuỗi email tự động; Kaspr tập trung tìm liên hệ trên LinkedIn.' }
    ],
    faqs: [
      { q: 'Kaspr có miễn phí không?', a: 'Có gói Free với số credit email và số điện thoại giới hạn mỗi tháng.' },
      { q: 'Dùng Kaspr có vi phạm quy định dữ liệu cá nhân không?', a: 'Bạn phải dùng dữ liệu đúng mục đích, có lý do chính đáng và tôn trọng yêu cầu từ chối liên hệ theo quy định bảo vệ dữ liệu cá nhân.' }
    ],
    verifiedAt: '2026-12-10'
  },

  // ───────────── Công cụ Việt Nam ─────────────
  {
    id: 672,
    slug: 'cong-dang-ky-doanh-nghiep',
    name: 'Cổng thông tin quốc gia về đăng ký doanh nghiệp',
    tagline: 'Tra cứu miễn phí thông tin pháp lý của doanh nghiệp Việt Nam: tên, mã số thuế, người đại diện, tình trạng',
    excerpt: 'Cổng dangkykinhdoanh.gov.vn cho phép tra cứu thông tin đăng ký của doanh nghiệp theo tên hoặc mã số thuế, hữu ích khi nghiên cứu đối thủ, kiểm tra đối tác và khách hàng B2B.',
    category: 'Công cụ Việt Nam (Make-in-VN)',
    categorySlug: 'vietnam-martech',
    pricing: 'Freemium',
    pricingDetail: 'Tra cứu thông tin cơ bản miễn phí. Một số tài liệu cung cấp có phí (theo một bài viết tháng 03/2026): giấy chứng nhận đăng ký 20.000đ, hồ sơ doanh nghiệp 40.000đ, báo cáo tài chính 40.000đ, báo cáo tổng hợp 150.000đ.',
    level: 'Cơ bản',
    officialUrl: 'https://dangkykinhdoanh.gov.vn/',
    tags: ['Business Registry', 'B2B Research', 'Due Diligence', 'Vietnam'],
    whatIsIt: 'Cổng thông tin quốc gia về đăng ký doanh nghiệp là hệ thống chính thức của Nhà nước về đăng ký kinh doanh, cho phép tra cứu tên doanh nghiệp, mã số thuế, ngày thành lập, người đại diện pháp luật, tình trạng hoạt động và ngành nghề đăng ký.',
    bestFor: 'Sinh viên nghiên cứu đối thủ, kiểm tra thông tin doanh nghiệp đối tác hoặc nhà tài trợ; người làm B2B xác minh khách hàng trước khi ký hợp đồng.',
    platforms: 'Web Browser',
    vietnameseSupport: '100% tiếng Việt.',
    studentPerk: 'Tra cứu cơ bản miễn phí, là nguồn chính thức để xác minh doanh nghiệp.',
    useCases: [
      'Kiểm tra ngày thành lập, ngành nghề đăng ký của đối thủ cho phần phân tích cạnh tranh.',
      'Xác minh tình trạng hoạt động của công ty trước khi nhận việc freelance.',
      'Kiểm tra tên doanh nghiệp đã có người đăng ký chưa khi lên ý tưởng khởi nghiệp.'
    ],
    quickSteps: [
      'Truy cập dangkykinhdoanh.gov.vn.',
      'Nhập tên doanh nghiệp hoặc mã số thuế vào ô tìm kiếm.',
      'Xem thông tin cơ bản: mã số, người đại diện, tình trạng.',
      'Nếu cần, đặt mua tài liệu có phí theo hướng dẫn trên cổng.'
    ],
    pros: [
      'Nguồn chính thức, độ tin cậy cao.',
      'Tra cứu cơ bản nhanh và miễn phí.'
    ],
    limitations: 'Không có số liệu doanh thu, thị phần; tài liệu chi tiết phải trả phí; giao diện đôi khi chậm.',
    studentTip: 'Kết hợp tra cứu ở cổng đăng ký doanh nghiệp (thông tin pháp lý) với CafeF (báo cáo tài chính công ty niêm yết) để có bức tranh đầy đủ về đối thủ.',
    alternatives: [
      { name: 'CafeBiz & CafeF', slug: 'cafebiz-vn', comparison: 'CafeF có báo cáo tài chính công ty niêm yết; cổng đăng ký doanh nghiệp có thông tin pháp lý của mọi doanh nghiệp.' },
      { name: 'WIPO Global Brand Database', slug: 'wipo-global-brand-database', comparison: 'WIPO tra cứu nhãn hiệu; cổng đăng ký doanh nghiệp tra cứu tên và thông tin pháp nhân.' }
    ],
    faqs: [
      { q: 'Tra cứu thông tin doanh nghiệp có mất phí không?', a: 'Tra cứu thông tin cơ bản miễn phí; một số tài liệu như hồ sơ doanh nghiệp, báo cáo tổng hợp có phí.' },
      { q: 'Tìm được những thông tin gì?', a: 'Tên doanh nghiệp, mã số thuế, ngày thành lập, người đại diện pháp luật, tình trạng hoạt động, địa chỉ và ngành nghề đăng ký.' }
    ],
    verifiedAt: '2026-12-10'
  }
];
