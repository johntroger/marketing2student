import { MarketingTool } from '../../types';

/**
 * Đợt bổ sung 09/12/2026 (phần A): SEO, Đo lường, Thiết kế & Video, Social, Email/CRM.
 * Giá xác minh ngày 09/12/2026; phần chưa kiểm chứng được ghi rõ trong pricingDetail.
 */
export const martechDec2026ATools: MarketingTool[] = [
  // ───────────── SEO & Nghiên cứu Từ khóa ─────────────
  {
    id: 593,
    slug: 'bing-webmaster-tools',
    name: 'Bing Webmaster Tools',
    tagline: 'Công cụ quản trị website miễn phí của Microsoft: theo dõi index, từ khóa trên Bing và số lần được AI Copilot trích dẫn',
    excerpt: 'Ngoài báo cáo tìm kiếm, index và IndexNow, Bing Webmaster Tools có báo cáo AI Performance cho biết trang nào của bạn được Copilot và các trải nghiệm AI của Bing trích dẫn, kèm truy vấn gốc (grounding queries).',
    category: 'SEO & Nghiên cứu Từ khóa',
    categorySlug: 'seo-keyword-research',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Miễn phí, chỉ cần tài khoản Microsoft và xác minh quyền sở hữu website (có thể nhập trực tiếp từ Google Search Console). Báo cáo AI Performance đang ở dạng public preview từ 02/2026.',
    level: 'Cơ bản',
    officialUrl: 'https://www.bing.com/webmasters/',
    tags: ['Technical SEO', 'GEO / AI Search', 'IndexNow', 'Copilot Citations'],
    whatIsIt: 'Bing Webmaster Tools là bộ công cụ miễn phí của Microsoft giúp chủ website gửi sitemap, kiểm tra index, xem từ khóa và lượt nhấp từ Bing. Từ 2026, báo cáo AI Performance cho biết số lần trang được Copilot và các trải nghiệm AI của Bing trích dẫn, trang nào được trích và truy vấn nào dẫn tới trích dẫn đó.',
    bestFor: 'Sinh viên học SEO/GEO cần dữ liệu thật về việc website xuất hiện trong câu trả lời AI; chủ website muốn index nhanh qua IndexNow. Nếu website chưa có traffic, hãy bắt đầu với Google Search Console trước.',
    platforms: 'Web Browser, API',
    vietnameseSupport: 'Giao diện tiếng Anh; vẫn đo được truy vấn tiếng Việt trên Bing và Copilot.',
    studentPerk: 'Miễn phí toàn bộ. Nhập website từ Google Search Console chỉ mất vài phút, không cần xác minh lại.',
    useCases: [
      'Xem trong báo cáo AI Performance những bài blog nào được Copilot trích dẫn và theo những câu hỏi nào, để làm dữ liệu cho bài tập GEO.',
      'Gửi URL mới qua IndexNow để Bing và các công cụ tìm kiếm hỗ trợ IndexNow cập nhật nhanh hơn.',
      'Dùng Site Scan để quét lỗi SEO kỹ thuật cơ bản như thiếu thẻ title, meta description.'
    ],
    quickSteps: [
      'Đăng nhập bing.com/webmasters bằng tài khoản Microsoft.',
      'Chọn nhập website từ Google Search Console để xác minh nhanh.',
      'Gửi sitemap.xml và bật IndexNow (plugin WordPress hoặc API).',
      'Sau vài ngày, mở mục AI Performance và Search Performance để xem dữ liệu.'
    ],
    pros: [
      'Một trong số ít nguồn dữ liệu chính chủ về việc website được AI trích dẫn.',
      'Miễn phí, thiết lập nhanh nếu đã có Google Search Console.'
    ],
    limitations: 'Thị phần Bing tại Việt Nam nhỏ nên số liệu tìm kiếm thường thấp; báo cáo AI Performance chưa có dữ liệu nhấp chuột hay traffic và vẫn ở dạng preview nên có thể thay đổi.',
    studentTip: 'Khi làm đề tài về GEO, hãy chụp lại báo cáo AI Performance theo tuần để so sánh trước và sau khi bạn tối ưu nội dung (thêm FAQ, dữ liệu có cấu trúc). Đó là bằng chứng thực nghiệm rất thuyết phục.',
    alternatives: [
      { name: 'Google Search Console', slug: 'google-search-console', comparison: 'GSC là nguồn chính cho thị trường Việt Nam vì Google chiếm phần lớn lượt tìm kiếm; Bing Webmaster Tools bổ sung dữ liệu trích dẫn AI mà GSC chưa tách riêng.' }
    ],
    faqs: [
      { q: 'Bing Webmaster Tools có mất phí không?', a: 'Không. Công cụ miễn phí hoàn toàn, chỉ cần tài khoản Microsoft và quyền sở hữu website.' },
      { q: 'Báo cáo AI Performance cho biết gì?', a: 'Tổng số lần trích dẫn, số trang được trích trung bình, các truy vấn gốc dẫn tới trích dẫn và xu hướng theo thời gian trên Copilot và các trải nghiệm AI của Bing. Báo cáo chưa có dữ liệu lượt nhấp.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 594,
    slug: 'se-ranking',
    name: 'SE Ranking',
    tagline: 'Bộ công cụ SEO trọn gói giá mềm hơn Semrush: theo dõi thứ hạng, audit website, nghiên cứu từ khóa và đối thủ',
    excerpt: 'SE Ranking gom theo dõi thứ hạng hằng ngày, audit kỹ thuật, nghiên cứu từ khóa, backlink và báo cáo khách hàng vào một nền tảng, được nhiều agency nhỏ chọn thay cho Semrush hoặc Ahrefs.',
    category: 'SEO & Nghiên cứu Từ khóa',
    categorySlug: 'seo-keyword-research',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Không có gói miễn phí; dùng thử 14 ngày, không cần thẻ. Từ 2026 các gói đổi thành Core / Growth / Enterprise: Core khoảng $129/tháng hoặc ~$103/tháng khi trả năm. Tính năng theo dõi hiển thị trên AI được tách sang sản phẩm SE Visible (10/2026). Giá tham khảo từ nguồn tổng hợp, nên kiểm tra lại trang giá chính thức.',
    level: 'Trung bình',
    officialUrl: 'https://seranking.com/',
    tags: ['Rank Tracking', 'Site Audit', 'Keyword Research', 'Agency SEO'],
    whatIsIt: 'SE Ranking là nền tảng SEO all-in-one gồm theo dõi thứ hạng từ khóa theo vị trí địa lý, audit kỹ thuật website, nghiên cứu từ khóa, phân tích backlink và đối thủ, kèm công cụ báo cáo white-label cho agency.',
    bestFor: 'Sinh viên thực tập tại agency SEO, freelancer quản lý vài website khách hàng cần theo dõi thứ hạng tại Việt Nam. Người mới chỉ học khái niệm nên dùng công cụ miễn phí trước.',
    platforms: 'Web Browser, API',
    vietnameseSupport: 'Giao diện tiếng Anh; hỗ trợ theo dõi thứ hạng trên Google Việt Nam theo tỉnh/thành.',
    studentPerk: 'Tận dụng 14 ngày dùng thử không cần thẻ để làm trọn một bài audit và báo cáo thứ hạng cho đồ án.',
    useCases: [
      'Theo dõi thứ hạng 50 từ khóa mục tiêu của website đồ án trên Google Việt Nam hằng ngày.',
      'Chạy Website Audit để lập danh sách lỗi kỹ thuật ưu tiên sửa.',
      'So sánh từ khóa và backlink với 2–3 đối thủ để tìm khoảng trống nội dung.'
    ],
    quickSteps: [
      'Đăng ký dùng thử 14 ngày tại seranking.com.',
      'Tạo project, nhập domain, chọn quốc gia Việt Nam và danh sách từ khóa.',
      'Chạy Website Audit và xem mục lỗi nghiêm trọng.',
      'Xuất báo cáo PDF để đưa vào phụ lục đồ án.'
    ],
    pros: [
      'Giao diện dễ hiểu, báo cáo trình bày gọn cho khách hàng.',
      'Theo dõi thứ hạng theo địa phương khá chính xác.'
    ],
    limitations: 'Chi phí theo tháng vẫn cao với sinh viên; dữ liệu từ khóa tiếng Việt mỏng hơn tiếng Anh. Cơ cấu gói thay đổi nhiều trong 2026 nên giá dễ lệch.',
    studentTip: 'Trước khi hết hạn dùng thử, hãy xuất toàn bộ báo cáo audit và thứ hạng ra PDF/CSV. Đó là bằng chứng "trước khi tối ưu" để so sánh khi bảo vệ đồ án.',
    alternatives: [
      { name: 'Semrush', slug: 'semrush', comparison: 'Semrush có kho dữ liệu và công cụ quảng cáo rộng hơn nhưng đắt hơn; SE Ranking tập trung vào SEO với giá dễ chịu hơn.' },
      { name: 'Ubersuggest', slug: 'ubersuggest', comparison: 'Ubersuggest rẻ và đơn giản hơn cho người mới; SE Ranking mạnh hơn ở theo dõi thứ hạng và báo cáo agency.' }
    ],
    faqs: [
      { q: 'SE Ranking có gói miễn phí không?', a: 'Không. Chỉ có dùng thử 14 ngày, không cần thẻ thanh toán.' },
      { q: 'SE Ranking khác gì Semrush?', a: 'Cả hai đều là bộ SEO trọn gói. SE Ranking rẻ hơn và tập trung vào SEO; Semrush rộng hơn, có thêm quảng cáo, social và dữ liệu thị trường.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 595,
    slug: 'keywords-everywhere',
    name: 'Keywords Everywhere',
    tagline: 'Tiện ích trình duyệt hiện lượng tìm kiếm, CPC và từ khóa liên quan ngay trên trang kết quả Google và YouTube',
    excerpt: 'Keywords Everywhere hiển thị Search Volume, CPC, mức cạnh tranh và xu hướng ngay cạnh kết quả Google, YouTube, Amazon, giúp nghiên cứu từ khóa nhanh mà không phải mở công cụ riêng.',
    category: 'SEO & Nghiên cứu Từ khóa',
    categorySlug: 'seo-keyword-research',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Trang giá chính thức không có gói miễn phí. Các gói trả theo năm: Bronze $7/tháng ($84/năm, 100.000 credit/năm), Silver $14, Gold $40, Platinum $120/tháng. Credit hết hạn sau 1 năm.',
    level: 'Cơ bản',
    officialUrl: 'https://keywordseverywhere.com/',
    tags: ['Chrome Extension', 'Search Volume', 'YouTube SEO', 'Keyword Research'],
    whatIsIt: 'Keywords Everywhere là tiện ích mở rộng cho Chrome và Firefox, chèn số liệu lượng tìm kiếm hằng tháng, giá thầu CPC, mức cạnh tranh và danh sách từ khóa liên quan trực tiếp vào trang kết quả của Google, YouTube và nhiều website khác.',
    bestFor: 'Sinh viên làm content SEO, YouTuber cần ước lượng nhanh nhu cầu tìm kiếm khi đang lướt Google. Nếu cần phân tích sâu đối thủ, hãy dùng thêm Semrush hoặc Ahrefs.',
    platforms: 'Chrome Extension, Firefox Add-on',
    vietnameseSupport: 'Giao diện tiếng Anh; chọn được quốc gia Việt Nam để xem số liệu từ khóa tiếng Việt.',
    studentPerk: 'Gói Bronze $84/năm là một trong những mức rẻ nhất để có số liệu lượng tìm kiếm ngay trong trình duyệt.',
    useCases: [
      'Gõ một từ khóa trên Google và xem ngay lượng tìm kiếm, CPC cùng danh sách "People Also Search For".',
      'Ước lượng lượng tìm kiếm của tiêu đề video trước khi làm YouTube.',
      'Xuất danh sách từ khóa liên quan ra CSV để lập kế hoạch nội dung.'
    ],
    quickSteps: [
      'Cài tiện ích từ Chrome Web Store.',
      'Mua gói credit và dán API key vào phần cài đặt.',
      'Chọn quốc gia Việt Nam, đơn vị tiền tệ VND hoặc USD.',
      'Tìm kiếm trên Google để xem số liệu hiển thị bên phải.'
    ],
    pros: [
      'Tiết kiệm thời gian vì số liệu nằm ngay trên trang kết quả.',
      'Giá thấp, trả theo credit nên dùng ít thì tốn ít.'
    ],
    limitations: 'Không còn gói miễn phí; mỗi lần hiển thị số liệu đều trừ credit. Số liệu là ước tính, nên đối chiếu với Google Keyword Planner.',
    studentTip: 'Tắt chế độ tự động hiển thị trên mọi trang và chỉ bật khi cần nghiên cứu, như vậy 100.000 credit của gói Bronze đủ dùng cả năm học.',
    alternatives: [
      { name: 'Google Keyword Planner', slug: 'google-keyword-planner', comparison: 'Keyword Planner miễn phí và là nguồn gốc từ Google nhưng cần tài khoản Google Ads; Keywords Everywhere tiện hơn vì hiện ngay trên trình duyệt.' }
    ],
    faqs: [
      { q: 'Keywords Everywhere còn miễn phí không?', a: 'Trang giá chính thức chỉ liệt kê các gói trả phí theo năm, rẻ nhất là Bronze $7/tháng (thanh toán $84/năm).' },
      { q: 'Credit có hết hạn không?', a: 'Có, credit hết hạn sau một năm kể từ khi mua.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 596,
    slug: 'seobility',
    name: 'Seobility',
    tagline: 'Công cụ audit SEO on-page có gói miễn phí: quét lỗi kỹ thuật, nội dung trùng lặp và theo dõi thứ hạng cơ bản',
    excerpt: 'Seobility quét website để tìm lỗi kỹ thuật, nội dung mỏng hoặc trùng, liên kết hỏng và chấm điểm on-page, phù hợp để sinh viên tập audit website thật mà không tốn phí.',
    category: 'SEO & Nghiên cứu Từ khóa',
    categorySlug: 'seo-keyword-research',
    pricing: 'Freemium',
    pricingDetail: 'Gói Basic miễn phí: 1 project, quét tối đa 100 trang mỗi lần, theo dõi 10 từ khóa. Premium $69,90/tháng (~$55,92/tháng khi trả năm), tăng giá từ 18/09/2026; giới hạn quét miễn phí cũng giảm từ 1.000 xuống 100 trang. Có dùng thử Premium 14 ngày (cần thẻ). Số liệu từ nguồn tổng hợp, chưa đối chiếu trực tiếp trang seobility.net.',
    level: 'Cơ bản',
    officialUrl: 'https://www.seobility.net/en/',
    tags: ['SEO Audit', 'On-page SEO', 'Free Tool', 'Broken Links'],
    whatIsIt: 'Seobility là công cụ SEO của Đức, nổi bật với trình quét website (crawler) chấm điểm kỹ thuật, cấu trúc và nội dung; kèm theo dõi thứ hạng, kiểm tra backlink và công cụ SEO Checker miễn phí cho từng URL.',
    bestFor: 'Sinh viên lần đầu làm bài audit SEO cho website nhỏ (dưới 100 trang), chủ shop muốn tự kiểm tra lỗi kỹ thuật. Website lớn cần Screaming Frog hoặc gói trả phí.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện tiếng Anh/Đức; quét được website tiếng Việt bình thường.',
    studentPerk: 'Gói Basic miễn phí vĩnh viễn đủ để audit website cá nhân hoặc landing page đồ án.',
    useCases: [
      'Quét website đồ án để tìm trang thiếu meta description, tiêu đề trùng và ảnh thiếu alt.',
      'Dùng SEO Checker miễn phí để chấm điểm một bài viết trước khi đăng.',
      'Theo dõi 10 từ khóa chính của website trong suốt học kỳ.'
    ],
    quickSteps: [
      'Đăng ký tài khoản Basic tại seobility.net.',
      'Tạo project với domain của bạn và chờ crawler quét.',
      'Mở mục Tech & Meta, Structure, Content để xem lỗi theo mức ưu tiên.',
      'Sửa lỗi rồi quét lại để so sánh điểm.'
    ],
    pros: [
      'Báo cáo trực quan, giải thích từng lỗi dễ hiểu cho người mới.',
      'Có gói miễn phí không giới hạn thời gian.'
    ],
    limitations: 'Từ 09/2026 gói miễn phí chỉ quét 100 trang mỗi lần, không đủ cho website lớn; giá Premium đã tăng.',
    studentTip: 'Kết hợp Seobility (chấm điểm và giải thích lỗi) với Google Search Console (dữ liệu thật từ Google) để bài audit vừa có lý thuyết vừa có số liệu.',
    alternatives: [
      { name: 'Screaming Frog SEO Spider', slug: 'screaming-frog-seo-spider', comparison: 'Screaming Frog miễn phí tới 500 URL và chi tiết hơn nhưng là phần mềm cài máy; Seobility chạy trên web và giải thích lỗi dễ hiểu hơn.' }
    ],
    faqs: [
      { q: 'Gói miễn phí Seobility quét được bao nhiêu trang?', a: 'Tối đa 100 trang mỗi lần quét, 1 project và 10 từ khóa theo dõi (sau thay đổi ngày 18/09/2026).' },
      { q: 'Seobility có tiếng Việt không?', a: 'Chưa có giao diện tiếng Việt, nhưng công cụ quét và phân tích website tiếng Việt bình thường.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 597,
    slug: 'exploding-topics',
    name: 'Exploding Topics',
    tagline: 'Phát hiện chủ đề và sản phẩm đang tăng trưởng nhanh trước khi chúng trở thành xu hướng đại chúng',
    excerpt: 'Exploding Topics (thuộc Semrush) theo dõi tín hiệu tìm kiếm và mạng xã hội để liệt kê các chủ đề, thương hiệu, sản phẩm đang tăng nhanh, kèm biểu đồ tăng trưởng và phân loại theo ngành.',
    category: 'SEO & Nghiên cứu Từ khóa',
    categorySlug: 'seo-keyword-research',
    pricing: 'Freemium',
    pricingDetail: 'Thư viện xu hướng miễn phí, xem được không cần đăng nhập. Gói Pro dùng thử 7 ngày; Entrepreneur $39/tháng, Investor $99/tháng, Business $249/tháng (giá khi trả năm).',
    level: 'Cơ bản',
    officialUrl: 'https://explodingtopics.com/',
    tags: ['Trend Research', 'Product Research', 'Content Ideas', 'Semrush'],
    whatIsIt: 'Exploding Topics là công cụ nghiên cứu xu hướng, dùng dữ liệu tìm kiếm và nhắc đến trên mạng để phát hiện chủ đề đang tăng trưởng sớm, phân loại thành "exploding", "regular" hay "peaked", giúp marketer bắt xu hướng trước đối thủ.',
    bestFor: 'Sinh viên tìm ý tưởng đề tài, startup tìm ngách sản phẩm mới, content creator lên kế hoạch nội dung đón đầu. Dữ liệu thiên về thị trường Mỹ và toàn cầu.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Chỉ tiếng Anh; dữ liệu chủ yếu thị trường quốc tế, nên đối chiếu với Google Trends Việt Nam.',
    studentPerk: 'Bản miễn phí đủ để duyệt thư viện xu hướng theo ngành (Beauty, Food, Tech...) cho bài tập nghiên cứu thị trường.',
    useCases: [
      'Tìm 5 xu hướng tiêu dùng mới trong ngành F&B để làm phần phân tích môi trường cho kế hoạch marketing.',
      'Kiểm tra một sản phẩm đang "exploding" hay đã "peaked" trước khi đề xuất nhập về bán.',
      'Lấy ý tưởng chủ đề blog đón đầu cho website SEO.'
    ],
    quickSteps: [
      'Truy cập explodingtopics.com và chọn danh mục ngành.',
      'Lọc theo khoảng thời gian tăng trưởng (6 tháng, 1 năm, 5 năm).',
      'Mở từng chủ đề để xem biểu đồ và mô tả.',
      'Kiểm chứng lại bằng Google Trends với khu vực Việt Nam.'
    ],
    pros: [
      'Phát hiện xu hướng sớm, có biểu đồ trực quan.',
      'Bản miễn phí đã khá hữu ích cho nghiên cứu sơ bộ.'
    ],
    limitations: 'Dữ liệu thiên về thị trường phương Tây; gói Pro đắt với sinh viên và chỉ thấy giá theo năm.',
    studentTip: 'Đừng trích dẫn Exploding Topics như bằng chứng duy nhất. Hãy ghép với Google Trends (chọn Việt Nam) và số liệu từ Statista để chứng minh xu hướng có thật tại thị trường trong nước.',
    alternatives: [
      { name: 'Google Trends', slug: 'google-trends', comparison: 'Google Trends miễn phí và có dữ liệu Việt Nam chi tiết nhưng bạn phải tự đoán từ khóa; Exploding Topics tự đề xuất chủ đề mới nổi.' }
    ],
    faqs: [
      { q: 'Exploding Topics có miễn phí không?', a: 'Có. Thư viện xu hướng cơ bản miễn phí; các bộ lọc nâng cao và dữ liệu đầy đủ cần gói Pro từ $39/tháng (trả năm).' },
      { q: 'Exploding Topics có dữ liệu Việt Nam không?', a: 'Dữ liệu chủ yếu mang tính toàn cầu và thiên về Mỹ. Với thị trường Việt Nam nên kiểm chứng thêm bằng Google Trends.' }
    ],
    verifiedAt: '2026-12-09'
  },

  // ───────────── Đo lường & Phân tích Dữ liệu ─────────────
  {
    id: 598,
    slug: 'stape-io',
    name: 'Stape (Server-side GTM Hosting)',
    tagline: 'Dịch vụ lưu trữ Google Tag Manager phía máy chủ, giúp đo lường chuyển đổi chính xác hơn khi cookie bị chặn',
    excerpt: 'Stape cung cấp máy chủ cho server-side GTM chỉ trong vài phút, cùng các tag sẵn cho Meta Conversions API, TikTok Events API, GA4, giúp giảm mất dữ liệu do trình duyệt chặn theo dõi.',
    category: 'Đo lường & Phân tích Dữ liệu',
    categorySlug: 'analytics-tracking',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free: tối đa 10.000 request/tháng, không cần thẻ. Pro $20/tháng ($17 khi trả năm, 500.000 request); Business $100/tháng; Enterprise $200/tháng. Mỗi container tương ứng một website.',
    level: 'Nâng cao',
    officialUrl: 'https://stape.io/',
    tags: ['Server-side Tracking', 'Google Tag Manager', 'Meta CAPI', 'First-party Data'],
    whatIsIt: 'Stape là nền tảng lưu trữ container server-side Google Tag Manager, kèm thư viện tag và plugin cho WordPress, Shopify giúp gửi dữ liệu chuyển đổi từ máy chủ tới GA4, Meta Conversions API và TikTok Events API.',
    bestFor: 'Sinh viên chuyên ngành Digital Analytics đã thành thạo GTM phía trình duyệt, marketer chạy quảng cáo cần cải thiện tỉ lệ ghi nhận chuyển đổi. Người mới nên học GTM cơ bản trước.',
    platforms: 'Web Browser, plugin WordPress/Shopify',
    vietnameseSupport: 'Giao diện tiếng Anh; có nhiều tài liệu hướng dẫn bằng tiếng Anh.',
    studentPerk: 'Gói Free 10.000 request/tháng đủ để dựng một hệ thống server-side tracking thực hành cho website đồ án.',
    useCases: [
      'Dựng server-side GTM cho website bán hàng để gửi sự kiện Purchase tới Meta Conversions API.',
      'Dùng tên miền phụ riêng (first-party) cho máy chủ tag để giảm ảnh hưởng của trình chặn quảng cáo.',
      'So sánh số chuyển đổi trước và sau khi chuyển sang server-side.'
    ],
    quickSteps: [
      'Tạo container Server trong Google Tag Manager và lấy Container Config.',
      'Đăng ký Stape, tạo container và dán Config.',
      'Trỏ tên miền phụ (vd: sst.tenmien.vn) về Stape.',
      'Cấu hình client GA4 và tag Meta CAPI, kiểm tra bằng chế độ Preview.'
    ],
    pros: [
      'Thiết lập server-side GTM nhanh hơn nhiều so với tự dựng trên Google Cloud.',
      'Thư viện tag và plugin phong phú cho các nền tảng quảng cáo.'
    ],
    limitations: 'Yêu cầu hiểu GTM, DNS và quyền riêng tư dữ liệu; request tính cả lượt tải script nên gói Free hết nhanh với website có traffic.',
    studentTip: 'Server-side tracking là kỹ năng hiếm trong CV Digital Analytics. Ghi lại quy trình dựng và ảnh chụp chế độ Preview để đưa vào portfolio.',
    alternatives: [
      { name: 'Google Tag Manager', slug: 'google-tag-manager', comparison: 'GTM là công cụ quản lý tag; Stape là nơi lưu trữ phần server của GTM. Bạn cần thành thạo GTM trước khi dùng Stape.' }
    ],
    faqs: [
      { q: 'Stape có gói miễn phí không?', a: 'Có, gói Free cho tối đa 10.000 request mỗi tháng và không cần thẻ thanh toán.' },
      { q: 'Server-side tracking có giúp vượt qua quy định quyền riêng tư không?', a: 'Không. Bạn vẫn phải xin đồng ý của người dùng theo quy định về bảo vệ dữ liệu cá nhân; server-side chỉ giúp dữ liệu đã được phép thu thập được gửi ổn định hơn.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 599,
    slug: 'umami-analytics',
    name: 'Umami Analytics',
    tagline: 'Công cụ đo lường website mã nguồn mở, gọn nhẹ và tôn trọng quyền riêng tư, thay thế GA4 cho website nhỏ',
    excerpt: 'Umami đo lượt xem, nguồn truy cập, thiết bị và sự kiện tùy chỉnh mà không dùng cookie, có bản cloud miễn phí và bản tự cài đặt mã nguồn mở.',
    category: 'Đo lường & Phân tích Dữ liệu',
    categorySlug: 'analytics-tracking',
    pricing: 'Mã nguồn mở',
    pricingDetail: 'Tự cài đặt miễn phí (mã nguồn mở). Umami Cloud gói Hobby miễn phí: 100.000 sự kiện/tháng, 1 website, lưu dữ liệu 6 tháng. Pro $20/tháng (1 triệu sự kiện, 20 website); Business $200/tháng. Giá gói trả phí lấy từ nguồn tổng hợp.',
    level: 'Cơ bản',
    officialUrl: 'https://umami.is/',
    tags: ['Privacy-first Analytics', 'Open Source', 'Cookieless', 'Web Analytics'],
    whatIsIt: 'Umami là công cụ phân tích website mã nguồn mở, không dùng cookie, hiển thị lượt xem, khách truy cập, nguồn giới thiệu, UTM, quốc gia, thiết bị và sự kiện tùy chỉnh trên một dashboard đơn giản.',
    bestFor: 'Sinh viên làm website cá nhân, portfolio hoặc blog muốn đo lường nhanh không cần học GA4; lập trình viên muốn tự host dữ liệu. Doanh nghiệp chạy quảng cáo Google vẫn cần GA4.',
    platforms: 'Web Browser, tự host bằng Docker/Node.js',
    vietnameseSupport: 'Giao diện có hỗ trợ nhiều ngôn ngữ, trong đó có tiếng Việt.',
    studentPerk: 'Gói Hobby miễn phí 100.000 sự kiện/tháng là quá đủ cho website portfolio hoặc blog sinh viên.',
    useCases: [
      'Gắn Umami vào website portfolio để biết nhà tuyển dụng đến từ LinkedIn hay CV.',
      'Theo dõi lượt bấm nút "Tải CV" bằng sự kiện tùy chỉnh.',
      'So sánh dữ liệu Umami với GA4 để thấy ảnh hưởng của cookie banner.'
    ],
    quickSteps: [
      'Đăng ký Umami Cloud hoặc tự cài bằng Docker.',
      'Thêm website và sao chép đoạn mã theo dõi.',
      'Dán mã vào thẻ head của website.',
      'Mở dashboard để xem dữ liệu theo thời gian thực.'
    ],
    pros: [
      'Dashboard đơn giản, đọc hiểu trong vài phút.',
      'Không cookie, nhẹ, không làm chậm website.'
    ],
    limitations: 'Không kết nối Google Ads và thiếu các báo cáo phễu, thuộc tính nâng cao như GA4; bản cloud miễn phí chỉ lưu dữ liệu 6 tháng.',
    studentTip: 'Đây là ví dụ tốt để thảo luận về "privacy-first analytics" trong bài luận về quyền riêng tư dữ liệu: so sánh cách Umami và GA4 thu thập dữ liệu.',
    alternatives: [
      { name: 'Plausible Analytics', slug: 'plausible-analytics', comparison: 'Plausible cùng triết lý quyền riêng tư nhưng bản cloud không miễn phí; Umami có gói cloud miễn phí cho website nhỏ.' },
      { name: 'Google Analytics 4', slug: 'google-analytics-4', comparison: 'GA4 mạnh và kết nối hệ sinh thái Google Ads; Umami đơn giản, nhẹ và không cookie.' }
    ],
    faqs: [
      { q: 'Umami có miễn phí không?', a: 'Có. Tự cài đặt hoàn toàn miễn phí; bản cloud có gói Hobby miễn phí 100.000 sự kiện/tháng cho 1 website.' },
      { q: 'Umami có thay thế được GA4 không?', a: 'Với website nhỏ chỉ cần số liệu cơ bản thì được. Nếu chạy Google Ads hoặc cần phân tích phễu chuyên sâu, GA4 vẫn cần thiết.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 600,
    slug: 'windsor-ai',
    name: 'Windsor.ai',
    tagline: 'Kéo dữ liệu từ Facebook Ads, Google Ads, TikTok Ads, GA4 về Looker Studio, Google Sheets hay BigQuery với giá rẻ',
    excerpt: 'Windsor.ai kết nối hơn trăm nguồn dữ liệu marketing và đổ về công cụ báo cáo, giúp dựng dashboard đa kênh tự động thay vì xuất file thủ công.',
    category: 'Đo lường & Phân tích Dữ liệu',
    categorySlug: 'analytics-tracking',
    pricing: 'Freemium',
    pricingDetail: 'Gói Forever Free: 1 người dùng, 1 nguồn dữ liệu, 1 tài khoản, lịch sử 30 ngày (30 ngày đầu được mở rộng giới hạn). Basic $19/tháng khi trả năm ($23 trả tháng, 3 nguồn); Standard $99; Plus $249. Mọi giao dịch không hoàn tiền.',
    level: 'Trung bình',
    officialUrl: 'https://windsor.ai/',
    tags: ['Marketing Data Connector', 'Looker Studio', 'Ads Reporting', 'ETL'],
    whatIsIt: 'Windsor.ai là công cụ kết nối dữ liệu (data connector) chuyên cho marketing, tự động kéo số liệu từ nền tảng quảng cáo, mạng xã hội, CRM và GA4 về Looker Studio, Google Sheets, Excel, Power BI hoặc BigQuery.',
    bestFor: 'Sinh viên muốn dựng dashboard quảng cáo đa kênh cho đồ án, marketer làm báo cáo hằng tuần cho nhiều nền tảng. Nếu chỉ báo cáo GA4 thì Looker Studio đã kết nối sẵn miễn phí.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện tiếng Anh.',
    studentPerk: 'Gói Forever Free đủ để kéo một nguồn (vd Facebook Ads) về Looker Studio làm dashboard mẫu.',
    useCases: [
      'Kéo chi tiêu và chuyển đổi Facebook Ads về Looker Studio để làm dashboard tự cập nhật.',
      'Gom dữ liệu Google Ads và TikTok Ads vào Google Sheets để tính ROAS tổng hợp.',
      'Đẩy dữ liệu quảng cáo vào BigQuery để thực hành phân tích SQL.'
    ],
    quickSteps: [
      'Đăng ký Windsor.ai và chọn nguồn dữ liệu (vd Facebook Ads).',
      'Đăng nhập tài khoản quảng cáo để cấp quyền.',
      'Chọn đích đến Looker Studio hoặc Google Sheets.',
      'Chọn các trường số liệu và dựng biểu đồ.'
    ],
    pros: [
      'Rẻ hơn đáng kể so với Supermetrics ở các gói đầu.',
      'Nhiều kết nối, có cả nguồn phổ biến ở châu Á như TikTok Ads.'
    ],
    limitations: 'Gói miễn phí chỉ 1 nguồn và lịch sử 30 ngày; giá tăng nhanh khi cần nhiều nguồn hoặc tài khoản; không hoàn tiền.',
    studentTip: 'Một dashboard Looker Studio tự cập nhật từ dữ liệu quảng cáo thật là điểm cộng lớn trong portfolio thực tập Performance Marketing.',
    alternatives: [
      { name: 'Supermetrics', slug: 'supermetrics', comparison: 'Supermetrics phổ biến hơn ở doanh nghiệp lớn nhưng đắt hơn; Windsor.ai có gói miễn phí và gói đầu rẻ hơn.' },
      { name: 'Looker Studio', slug: 'looker-studio', comparison: 'Looker Studio là nơi trình bày báo cáo; Windsor.ai là cầu nối đưa dữ liệu quảng cáo vào đó.' }
    ],
    faqs: [
      { q: 'Windsor.ai có miễn phí không?', a: 'Có gói Forever Free với 1 nguồn dữ liệu, 1 tài khoản và lịch sử 30 ngày.' },
      { q: 'Windsor.ai khác Looker Studio thế nào?', a: 'Looker Studio là công cụ vẽ báo cáo; Windsor.ai là công cụ kéo dữ liệu từ các nền tảng không có kết nối miễn phí (như Facebook Ads) vào Looker Studio.' }
    ],
    verifiedAt: '2026-12-09'
  },

  // ───────────── Thiết kế, Hình ảnh & Video ─────────────
  {
    id: 601,
    slug: 'davinci-resolve',
    name: 'DaVinci Resolve',
    tagline: 'Phần mềm dựng phim, chỉnh màu và hậu kỳ âm thanh chuyên nghiệp có bản miễn phí đầy đủ tính năng',
    excerpt: 'DaVinci Resolve của Blackmagic Design gộp dựng video, chỉnh màu, kỹ xảo Fusion và âm thanh Fairlight trong một phần mềm, bản miễn phí xuất video tới 4K không watermark.',
    category: 'Thiết kế, Hình ảnh & Video AI',
    categorySlug: 'design-video-ai',
    pricing: 'Freemium',
    pricingDetail: 'Bản DaVinci Resolve miễn phí: xuất tới 4K/60fps, dùng 1 GPU. Bản Studio $295 mua một lần (không thuê bao), mở khóa 8K, nhiều GPU và các công cụ AI nâng cao. Giá Studio theo nguồn tổng hợp.',
    level: 'Nâng cao',
    officialUrl: 'https://www.blackmagicdesign.com/products/davinciresolve',
    tags: ['Video Editing', 'Color Grading', 'Free Software', 'Post-production'],
    whatIsIt: 'DaVinci Resolve là phần mềm hậu kỳ video chuyên nghiệp, nổi tiếng nhất về chỉnh màu (color grading) trong ngành điện ảnh, đồng thời có đầy đủ dựng phim, kỹ xảo (Fusion) và xử lý âm thanh (Fairlight).',
    bestFor: 'Sinh viên muốn học dựng video bài bản cho TVC, phim ngắn, YouTube dài; người làm content cần chất lượng màu đẹp. Ai chỉ làm video TikTok nhanh nên dùng CapCut.',
    platforms: 'Windows, macOS, Linux, iPad',
    vietnameseSupport: 'Giao diện tiếng Anh; có nhiều khóa học và hướng dẫn tiếng Việt trên YouTube.',
    studentPerk: 'Bản miễn phí đã dùng được cho hầu hết dự án học tập, không watermark, không giới hạn thời gian.',
    useCases: [
      'Dựng video giới thiệu sản phẩm cho cuộc thi marketing và chỉnh màu đồng bộ theo nhận diện thương hiệu.',
      'Lọc tạp âm, cân bằng âm lượng phỏng vấn bằng Fairlight.',
      'Xuất nhiều phiên bản tỉ lệ 16:9 và 9:16 từ cùng một dự án.'
    ],
    quickSteps: [
      'Tải bản miễn phí tại trang Blackmagic Design.',
      'Tạo project, nhập cảnh quay ở trang Media.',
      'Dựng thô ở trang Cut/Edit, chỉnh màu ở trang Color.',
      'Xuất video ở trang Deliver với preset YouTube hoặc TikTok.'
    ],
    pros: [
      'Bản miễn phí mạnh hơn nhiều phần mềm trả phí khác.',
      'Chỉnh màu đẳng cấp điện ảnh, kỹ năng có giá trị trên thị trường.'
    ],
    limitations: 'Đòi hỏi máy tính cấu hình khá (GPU rời, RAM 16GB trở lên); giao diện nhiều trang, mất thời gian học.',
    studentTip: 'Bắt đầu với trang Cut (dựng nhanh) trước, sau đó học trang Color với các LUT có sẵn. Một đoạn showreel trước/sau chỉnh màu rất ấn tượng trong portfolio.',
    alternatives: [
      { name: 'CapCut', slug: 'capcut', comparison: 'CapCut nhanh, nhiều template và hiệu ứng cho video ngắn; DaVinci Resolve chuyên nghiệp hơn hẳn cho video dài và chỉnh màu.' }
    ],
    faqs: [
      { q: 'DaVinci Resolve miễn phí có watermark không?', a: 'Không. Bản miễn phí xuất video tới 4K không có watermark; một số hiệu ứng chỉ có ở bản Studio sẽ bị đóng dấu nếu bạn dùng thử chúng.' },
      { q: 'Bản Studio giá bao nhiêu?', a: 'Khoảng $295, mua một lần và được cập nhật phiên bản mới, không phải thuê bao.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 602,
    slug: 'clipchamp',
    name: 'Clipchamp (Microsoft)',
    tagline: 'Trình dựng video trên trình duyệt của Microsoft, xuất 1080p miễn phí không watermark',
    excerpt: 'Clipchamp có sẵn trong Windows và Microsoft 365, dựng video bằng kéo thả với template, phụ đề tự động, giọng đọc AI và kho stock, bản miễn phí xuất 1080p không watermark.',
    category: 'Thiết kế, Hình ảnh & Video AI',
    categorySlug: 'design-video-ai',
    pricing: 'Freemium',
    pricingDetail: 'Miễn phí: các tính năng dựng cốt lõi, stock miễn phí, xuất tới 1080p không watermark. Premium (4K, stock cao cấp, brand kit) có trong một số gói Microsoft 365 hoặc mua riêng, khoảng $11,99/tháng hay $119,99/năm theo nguồn tổng hợp (Microsoft không công bố giá trên trang hỗ trợ). Tài khoản Microsoft 365 Education có Clipchamp.',
    level: 'Cơ bản',
    officialUrl: 'https://clipchamp.com/',
    tags: ['Video Editor', 'Microsoft 365', 'Auto Captions', 'Browser-based'],
    whatIsIt: 'Clipchamp là trình dựng video trực tuyến do Microsoft sở hữu, cài sẵn trên Windows 11 và tích hợp Microsoft 365, cho phép dựng video bằng kéo thả, thêm phụ đề tự động, giọng đọc AI, hiệu ứng và xuất trực tiếp lên mạng xã hội.',
    bestFor: 'Sinh viên dùng máy Windows hoặc có email trường Microsoft 365 cần làm video thuyết trình, video giới thiệu nhanh. Người cần hiệu ứng trend TikTok nên dùng CapCut.',
    platforms: 'Web Browser (Edge/Chrome), Windows app, iOS',
    vietnameseSupport: 'Giao diện có tiếng Việt; phụ đề tự động hỗ trợ nhiều ngôn ngữ, chất lượng tiếng Việt nên kiểm tra lại.',
    studentPerk: 'Nếu trường cấp tài khoản Microsoft 365 Education, bạn có thể đăng nhập Clipchamp bằng tài khoản đó.',
    useCases: [
      'Dựng video thuyết trình đồ án kèm ghi màn hình và webcam.',
      'Tạo video quảng cáo ngắn từ template rồi đổi tỉ lệ cho Reels và YouTube.',
      'Thêm giọng đọc AI và phụ đề tự động cho video hướng dẫn.'
    ],
    quickSteps: [
      'Mở Clipchamp trên Windows hoặc truy cập clipchamp.com.',
      'Đăng nhập bằng tài khoản Microsoft hoặc email trường.',
      'Chọn template hoặc tạo video trống, kéo thả cảnh quay.',
      'Xuất 1080p hoặc chia sẻ thẳng lên YouTube, TikTok.'
    ],
    pros: [
      'Không cần cài đặt, chạy mượt trên máy cấu hình vừa.',
      'Xuất 1080p miễn phí không watermark.'
    ],
    limitations: 'Hiệu ứng và template kém phong phú hơn CapCut; xuất 4K và stock cao cấp cần Premium; giá Premium chưa được Microsoft công bố rõ trên trang hỗ trợ.',
    studentTip: 'Dùng tính năng ghi màn hình kèm webcam của Clipchamp để quay video demo sản phẩm số hoặc thuyết trình online, gọn hơn nhiều so với phải dùng hai phần mềm.',
    alternatives: [
      { name: 'CapCut', slug: 'capcut', comparison: 'CapCut mạnh hơn về hiệu ứng trend và video ngắn; Clipchamp gọn, tích hợp sẵn Windows và Microsoft 365.' },
      { name: 'VEED.io', slug: 'veed-io', comparison: 'VEED cũng chạy trên trình duyệt, mạnh về phụ đề; bản miễn phí VEED có watermark còn Clipchamp thì không.' }
    ],
    faqs: [
      { q: 'Clipchamp miễn phí có watermark không?', a: 'Không. Bản miễn phí xuất video tới 1080p không watermark.' },
      { q: 'Sinh viên có dùng Clipchamp miễn phí không?', a: 'Có. Bản miễn phí dùng được với mọi tài khoản Microsoft; nếu trường có Microsoft 365 Education thì đăng nhập bằng tài khoản trường.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 603,
    slug: 'adobe-creative-cloud-pro',
    name: 'Adobe Creative Cloud Pro (Photoshop, Premiere Pro, Illustrator)',
    tagline: 'Bộ phần mềm thiết kế và dựng video tiêu chuẩn ngành, có giá ưu đãi riêng cho sinh viên',
    excerpt: 'Creative Cloud Pro gồm Photoshop, Illustrator, Premiere Pro, After Effects, InDesign, Acrobat Pro và hơn 20 ứng dụng, kèm credit tạo ảnh AI Firefly. Sinh viên được giảm giá năm đầu.',
    category: 'Thiết kế, Hình ảnh & Video AI',
    categorySlug: 'design-video-ai',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Gói Creative Cloud Pro cho sinh viên và giáo viên: năm đầu $19,99/tháng (cam kết năm) hoặc $239,88/năm trả trước; từ năm thứ hai $39,99/tháng. Bao gồm 4.000 credit AI cao cấp/tháng. Giá USD theo trang Adobe toàn cầu, chưa gồm thuế; giá tại Việt Nam có thể khác. Có dùng thử miễn phí.',
    level: 'Nâng cao',
    officialUrl: 'https://www.adobe.com/creativecloud/buy/students.html',
    tags: ['Photoshop', 'Premiere Pro', 'Illustrator', 'Industry Standard'],
    whatIsIt: 'Adobe Creative Cloud Pro (trước đây là All Apps) là gói thuê bao toàn bộ ứng dụng sáng tạo của Adobe: Photoshop chỉnh ảnh, Illustrator vẽ vector và logo, Premiere Pro dựng video, After Effects làm motion graphics, InDesign dàn trang, kèm Firefly tạo ảnh AI.',
    bestFor: 'Sinh viên định hướng làm Designer, Video Editor hoặc làm việc tại agency sáng tạo, nơi file PSD/AI/PRPROJ là chuẩn trao đổi. Người chỉ cần ấn phẩm mạng xã hội nhanh nên dùng Canva hoặc Adobe Express.',
    platforms: 'Windows, macOS, iPad, Web',
    vietnameseSupport: 'Photoshop và Illustrator có giao diện tiếng Việt cho một số phiên bản; Premiere Pro chủ yếu tiếng Anh.',
    studentPerk: 'Giá sinh viên năm đầu khoảng một nửa giá thường của gói Pro. Cần xác minh tư cách sinh viên (email trường hoặc giấy tờ).',
    useCases: [
      'Thiết kế key visual chiến dịch trên Photoshop và logo vector trên Illustrator.',
      'Dựng TVC 30 giây trên Premiere Pro và làm chữ chuyển động bằng After Effects.',
      'Dàn trang brochure, profile doanh nghiệp bằng InDesign để in ấn.'
    ],
    quickSteps: [
      'Vào trang Creative Cloud dành cho sinh viên, chọn gói Pro.',
      'Xác minh tư cách sinh viên bằng email trường.',
      'Cài ứng dụng Creative Cloud Desktop rồi tải Photoshop, Premiere Pro.',
      'Học theo bài hướng dẫn có sẵn trong ứng dụng (Discover/Learn).'
    ],
    pros: [
      'Chuẩn công nghiệp, kỹ năng được nhà tuyển dụng yêu cầu nhiều nhất.',
      'Hệ sinh thái liên thông giữa các ứng dụng và Adobe Fonts, Firefly.'
    ],
    limitations: 'Chi phí thuê bao cao, giá tăng gấp đôi từ năm thứ hai; cần máy cấu hình mạnh. Điều kiện tuổi tối thiểu cho gói sinh viên khác nhau giữa các trang của Adobe (13+ hoặc 18+).',
    studentTip: 'Trước khi mua, hỏi phòng đào tạo xem trường có bản quyền Adobe cho phòng máy hay không. Hãy canh các đợt khuyến mãi lớn (Back to School, Black Friday) vì Adobe thường giảm sâu cho sinh viên.',
    alternatives: [
      { name: 'Canva', slug: 'canva', comparison: 'Canva miễn phí và dễ hơn nhiều cho ấn phẩm mạng xã hội; Adobe cần thiết khi làm thiết kế chuyên nghiệp, in ấn hoặc hậu kỳ video phức tạp.' },
      { name: 'Adobe Express', slug: 'adobe-express', comparison: 'Adobe Express có bản miễn phí, làm nhanh ấn phẩm social; Creative Cloud Pro là bộ phần mềm chuyên nghiệp đầy đủ.' }
    ],
    faqs: [
      { q: 'Sinh viên mua Creative Cloud Pro giá bao nhiêu?', a: 'Theo trang Adobe toàn cầu, năm đầu $19,99/tháng (cam kết 12 tháng) hoặc $239,88/năm trả trước, sau đó $39,99/tháng. Giá tại Việt Nam có thể khác và chưa gồm thuế.' },
      { q: 'Gói Pro có Photoshop và Premiere Pro không?', a: 'Có. Gói Pro gồm Photoshop, Premiere Pro, Illustrator, After Effects, InDesign, Acrobat Pro và hơn 20 ứng dụng khác.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 604,
    slug: 'envato',
    name: 'Envato (Envato Elements)',
    tagline: 'Thuê bao tải không giới hạn template, video stock, nhạc, font và mockup với bản quyền thương mại',
    excerpt: 'Envato cho phép tải không giới hạn hàng triệu tài nguyên sáng tạo (template Premiere/After Effects, nhạc nền, ảnh, font, mockup) kèm công cụ AI, với giấy phép thương mại trọn đời cho dự án đã đăng ký.',
    category: 'Thiết kế, Hình ảnh & Video AI',
    categorySlug: 'design-video-ai',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Gói trả phí từ khoảng $16,50/tháng khi trả năm; các bậc Core / Plus / Ultimate khác nhau ở số credit AI mỗi tháng, tải tài nguyên không giới hạn. Có gói sinh viên (cần 18+ và học toàn thời gian tại trường được công nhận) nhưng trang điều khoản không ghi giá; mức ~$11,50/tháng chỉ thấy ở nguồn tổng hợp.',
    level: 'Cơ bản',
    officialUrl: 'https://elements.envato.com/',
    tags: ['Stock Assets', 'Video Templates', 'Royalty-free Music', 'Mockups'],
    whatIsIt: 'Envato (trước đây là Envato Elements) là dịch vụ thuê bao tài nguyên sáng tạo: template video, đồ họa, slide, nhạc nền, hiệu ứng âm thanh, ảnh và video stock, font chữ, mockup 3D, cùng các công cụ AI tạo ảnh, giọng nói và nhạc.',
    bestFor: 'Sinh viên làm video, thiết kế cho cuộc thi hoặc khách hàng freelance cần tài nguyên chất lượng có bản quyền. Nếu chỉ cần ảnh miễn phí, Unsplash và Pexels là đủ.',
    platforms: 'Web Browser, plugin cho Premiere Pro, Photoshop, Figma',
    vietnameseSupport: 'Giao diện tiếng Anh; một số font hỗ trợ dấu tiếng Việt, cần kiểm tra trước khi dùng.',
    studentPerk: 'Có gói sinh viên giảm giá cho người học toàn thời gian từ 18 tuổi; cần xác minh qua đối tác của Envato.',
    useCases: [
      'Tải template After Effects mở đầu video giới thiệu thương hiệu rồi thay logo, màu sắc.',
      'Chọn nhạc nền có bản quyền cho TVC dự thi để tránh bị gỡ video.',
      'Dùng mockup bao bì, điện thoại để trình bày ý tưởng sản phẩm.'
    ],
    quickSteps: [
      'Đăng ký tài khoản và chọn gói (hoặc gói sinh viên).',
      'Tìm tài nguyên theo từ khóa và bộ lọc định dạng.',
      'Khi tải, đăng ký tên dự án để nhận giấy phép.',
      'Lưu file giấy phép cùng thư mục dự án.'
    ],
    pros: [
      'Tải không giới hạn, kho tài nguyên rất lớn và chất lượng.',
      'Giấy phép thương mại rõ ràng, phù hợp làm dự án khách hàng.'
    ],
    limitations: 'Phải duy trì thuê bao để tải tiếp; nhiều font không hỗ trợ tiếng Việt; cần quản lý giấy phép theo từng dự án.',
    studentTip: 'Khi dùng nhạc hoặc template Envato cho video dự thi, hãy lưu file License Certificate. Ban tổ chức hoặc YouTube có thể yêu cầu chứng minh bản quyền.',
    alternatives: [
      { name: 'Pexels', slug: 'pexels', comparison: 'Pexels miễn phí cho ảnh và video stock; Envato có thêm template, nhạc, font và mockup chuyên nghiệp nhưng phải trả phí.' }
    ],
    faqs: [
      { q: 'Envato giá bao nhiêu?', a: 'Theo trang hỗ trợ chính thức, gói từ khoảng $16,50/tháng khi trả theo năm. Gói sinh viên có giá thấp hơn, cần kiểm tra trên trang đăng ký.' },
      { q: 'Hết thuê bao thì tài nguyên đã dùng có bị mất bản quyền không?', a: 'Tài nguyên đã đăng ký cho một dự án vẫn được dùng trọn đời trong dự án đó; bạn chỉ không tải và đăng ký dự án mới được nữa.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 605,
    slug: 'edits-instagram',
    name: 'Edits (Instagram)',
    tagline: 'Ứng dụng dựng video ngắn miễn phí của Instagram, xuất 4K không watermark, tối ưu cho Reels',
    excerpt: 'Edits là app dựng video của Meta cho người làm Reels: quay tới 10 phút, timeline chính xác từng khung hình, phụ đề tự động, xóa phông, hiệu ứng AI và xuất 4K không watermark.',
    category: 'Thiết kế, Hình ảnh & Video AI',
    categorySlug: 'design-video-ai',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Miễn phí trên App Store (có ghi chú mua trong ứng dụng); Meta không công bố gói trả phí. Xuất video tới 4K không watermark.',
    level: 'Cơ bản',
    officialUrl: 'https://about.fb.com/news/2025/04/introducing-edits/',
    tags: ['Instagram Reels', 'Mobile Video Editor', 'Auto Captions', 'Creator Tools'],
    whatIsIt: 'Edits là ứng dụng dựng video di động do Instagram (Meta) phát hành năm 2025, có timeline chính xác từng khung hình, phụ đề tự động, xóa phông xanh, đường cong tốc độ, LUT màu, và từ 12/2025 bổ sung hiệu ứng video AI, storyboard, template.',
    bestFor: 'Sinh viên làm social media cho fanpage, CLB hoặc thương hiệu cá nhân trên Instagram/Facebook Reels. Người làm TikTok là chính có thể quen CapCut hơn.',
    platforms: 'iOS & iPadOS (16.3 trở lên); hãy kiểm tra Google Play cho bản Android',
    vietnameseSupport: 'Giao diện theo ngôn ngữ máy; nên thử chất lượng phụ đề tự động tiếng Việt trước khi đăng.',
    studentPerk: 'Miễn phí, xuất 4K không watermark, đăng thẳng lên Instagram.',
    useCases: [
      'Dựng Reels giới thiệu sự kiện CLB với phụ đề tự động và nhạc.',
      'Xem thống kê Reels ngay trong app để biết video nào giữ chân người xem tốt.',
      'Dùng storyboard để lên kịch bản trước khi quay.'
    ],
    quickSteps: [
      'Tải Edits từ App Store, đăng nhập bằng tài khoản Instagram.',
      'Quay mới hoặc nhập clip, cắt trên timeline.',
      'Thêm phụ đề tự động, nhạc, hiệu ứng.',
      'Xuất 4K hoặc chia sẻ thẳng lên Instagram, Facebook.'
    ],
    pros: [
      'Miễn phí, không watermark, chất lượng xuất cao.',
      'Tích hợp chặt với Instagram và dữ liệu hiệu quả Reels.'
    ],
    limitations: 'Mới ra mắt nên tính năng còn thay đổi liên tục; một số đánh giá gần đây phản ánh lỗi thoát ứng dụng và phụ đề. Không có bản máy tính.',
    studentTip: 'Video xuất từ CapCut thường có watermark hoặc logo template; dùng Edits cho Reels giúp video "sạch" và tránh hiển thị thương hiệu của nền tảng khác.',
    alternatives: [
      { name: 'CapCut', slug: 'capcut', comparison: 'CapCut nhiều template và hiệu ứng trend hơn, có bản máy tính; Edits gọn, không watermark và tối ưu cho Instagram.' }
    ],
    faqs: [
      { q: 'Edits có miễn phí không?', a: 'Có, ứng dụng miễn phí và xuất video 4K không watermark.' },
      { q: 'Edits có trên Android không?', a: 'Trang chính thức đã đọc chỉ xác nhận bản iOS/iPadOS; hãy tìm "Edits, an Instagram app" trên Google Play để kiểm tra.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 606,
    slug: 'pixabay',
    name: 'Pixabay',
    tagline: 'Kho ảnh, video, nhạc và hiệu ứng âm thanh miễn phí dùng thương mại, không cần ghi nguồn',
    excerpt: 'Pixabay (thuộc Canva) cung cấp hàng triệu ảnh, vector, video, nhạc nền và hiệu ứng âm thanh miễn phí theo Pixabay Content License, dùng được cho mục đích thương mại.',
    category: 'Thiết kế, Hình ảnh & Video AI',
    categorySlug: 'design-video-ai',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Miễn phí hoàn toàn theo Pixabay Content License: dùng thương mại, chỉnh sửa, không bắt buộc ghi nguồn. Không được bán lại nguyên bản, không dùng nội dung có thương hiệu nhận diện được cho mục đích thương mại. Điều khoản tóm tắt theo Wikipedia; nên đọc trang giấy phép chính thức trước khi dùng.',
    level: 'Cơ bản',
    officialUrl: 'https://pixabay.com/',
    tags: ['Free Stock Photos', 'Royalty-free Music', 'Sound Effects', 'Free Video'],
    whatIsIt: 'Pixabay là kho nội dung miễn phí do cộng đồng đóng góp, gồm ảnh, minh họa, vector, video, nhạc nền và hiệu ứng âm thanh, áp dụng giấy phép Pixabay Content License từ 2023, hiện thuộc sở hữu của Canva.',
    bestFor: 'Sinh viên cần nhạc nền và hiệu ứng âm thanh miễn phí cho video, ảnh minh họa cho slide và bài blog. Thiết kế cao cấp hoặc template nên dùng Envato.',
    platforms: 'Web Browser, API',
    vietnameseSupport: 'Có giao diện và tìm kiếm bằng tiếng Việt.',
    studentPerk: 'Toàn bộ kho miễn phí, đặc biệt kho nhạc và hiệu ứng âm thanh rất hữu ích cho video học tập.',
    useCases: [
      'Tìm nhạc nền không lời miễn phí cho video giới thiệu sản phẩm.',
      'Tải hiệu ứng âm thanh (tiếng click, chuyển cảnh) cho video TikTok.',
      'Lấy ảnh minh họa chất lượng cao cho slide thuyết trình.'
    ],
    quickSteps: [
      'Truy cập pixabay.com, chọn loại nội dung (ảnh, video, nhạc).',
      'Tìm bằng từ khóa tiếng Anh để có nhiều kết quả hơn.',
      'Kiểm tra nội dung không chứa logo, thương hiệu, người nổi tiếng.',
      'Tải về và ghi lại link nguồn để lưu hồ sơ.'
    ],
    pros: [
      'Có cả nhạc và hiệu ứng âm thanh, không chỉ ảnh.',
      'Dùng thương mại, không bắt buộc ghi nguồn.'
    ],
    limitations: 'Chất lượng không đồng đều; nội dung có logo hoặc người nhận diện được có thể vướng quyền thương hiệu và quyền hình ảnh; một số bản nhạc có thể bị Content ID nhận nhầm trên YouTube.',
    studentTip: 'Dù không bắt buộc, hãy vẫn ghi nguồn Pixabay trong mô tả video hoặc phần tài liệu tham khảo của đồ án, vừa chuyên nghiệp vừa dễ chứng minh khi bị khiếu nại bản quyền.',
    alternatives: [
      { name: 'Unsplash', slug: 'unsplash', comparison: 'Unsplash mạnh về ảnh nghệ thuật chất lượng cao; Pixabay có thêm nhạc, hiệu ứng âm thanh và vector.' },
      { name: 'Pexels', slug: 'pexels', comparison: 'Pexels mạnh về video stock miễn phí; Pixabay có thêm kho nhạc và âm thanh.' }
    ],
    faqs: [
      { q: 'Nội dung Pixabay có dùng thương mại được không?', a: 'Có, theo Pixabay Content License bạn được dùng thương mại và chỉnh sửa, không bắt buộc ghi nguồn, nhưng không được bán lại nguyên bản hoặc dùng sai mục đích.' },
      { q: 'Nhạc Pixabay có an toàn cho YouTube không?', a: 'Phần lớn dùng được, nhưng một số bản có thể bị Content ID nhận nhầm. Hãy lưu link tải để khiếu nại nếu cần.' }
    ],
    verifiedAt: '2026-12-09'
  },

  // ───────────── Social Media ─────────────
  {
    id: 607,
    slug: 'publer',
    name: 'Publer',
    tagline: 'Công cụ lên lịch đăng bài mạng xã hội giá rẻ, có gói miễn phí và lịch nội dung trực quan',
    excerpt: 'Publer lên lịch bài đăng cho Facebook, Instagram, TikTok, LinkedIn, YouTube, Threads và nhiều nền tảng khác, kèm lịch nội dung, tái đăng bài cũ, trợ lý AI và báo cáo.',
    category: 'Social Media & Thư viện Quảng cáo',
    categorySlug: 'social-ads-research',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free: 1 người dùng, tối đa 3 tài khoản mạng xã hội (không gồm X), 10 bài đã lên lịch mỗi tài khoản, 25 bản nháp. Professional từ $5/tháng, Business từ $10/tháng (cho 1 tài khoản, 1 người dùng; giá tăng theo số tài khoản). Trả năm được giảm (20% hoặc 2 tháng miễn phí tùy trang). Dùng thử Professional 7 ngày, Business 14 ngày.',
    level: 'Cơ bản',
    officialUrl: 'https://publer.com/',
    tags: ['Social Scheduling', 'Content Calendar', 'Multi-platform', 'Budget Tool'],
    whatIsIt: 'Publer là nền tảng quản lý mạng xã hội giúp soạn, lên lịch, tái đăng và phân tích bài viết trên nhiều nền tảng từ một nơi, với lịch nội dung kéo thả và trợ lý viết AI.',
    bestFor: 'Sinh viên quản lý fanpage CLB, chủ shop nhỏ cần lên lịch bài cho 2–3 kênh với chi phí thấp. Team lớn cần duyệt bài nhiều bước nên xem Planable.',
    platforms: 'Web Browser, iOS & Android App, Chrome Extension',
    vietnameseSupport: 'Giao diện tiếng Anh; soạn và đăng nội dung tiếng Việt bình thường.',
    studentPerk: 'Gói Free đủ quản lý 3 tài khoản (vd Facebook Page, Instagram, TikTok) cho dự án cá nhân.',
    useCases: [
      'Lên lịch toàn bộ bài đăng một tuần cho fanpage CLB vào tối Chủ nhật.',
      'Tái đăng tự động các bài evergreen hiệu quả cao.',
      'Xem lịch nội dung tháng để kiểm tra tần suất đăng.'
    ],
    quickSteps: [
      'Đăng ký Publer và kết nối tối đa 3 tài khoản.',
      'Soạn bài, đính kèm ảnh/video và chọn giờ đăng.',
      'Kiểm tra trên lịch nội dung và kéo thả để đổi lịch.',
      'Xem báo cáo cơ bản sau một tuần.'
    ],
    pros: [
      'Giá bắt đầu rất thấp, tính theo số tài khoản.',
      'Hỗ trợ nhiều nền tảng, kể cả Threads, Bluesky.'
    ],
    limitations: 'Gói miễn phí giới hạn 10 bài chờ đăng mỗi tài khoản và lịch sử 24 giờ; giá tăng theo từng tài khoản và thành viên.',
    studentTip: 'Lên lịch sẵn nội dung cho cả kỳ thi là cách giữ fanpage CLB hoạt động đều mà không ảnh hưởng việc học. Hãy dùng chế độ lịch để trình bày kế hoạch nội dung trong đồ án.',
    alternatives: [
      { name: 'Metricool', slug: 'metricool', comparison: 'Metricool mạnh hơn về báo cáo và có cả dữ liệu quảng cáo; Publer rẻ và linh hoạt hơn khi chỉ cần lên lịch.' }
    ],
    faqs: [
      { q: 'Publer có miễn phí không?', a: 'Có. Gói Free cho 1 người dùng, 3 tài khoản mạng xã hội (không gồm X) và 10 bài chờ đăng mỗi tài khoản.' },
      { q: 'Publer có đăng lên TikTok không?', a: 'Có, Publer hỗ trợ TikTok cùng Facebook, Instagram, LinkedIn, YouTube, Pinterest, Threads và một số nền tảng khác.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 608,
    slug: 'planable',
    name: 'Planable',
    tagline: 'Nền tảng cộng tác nội dung mạng xã hội: xem trước bài như thật, bình luận và duyệt bài nhiều bước',
    excerpt: 'Planable hiển thị bài đăng đúng như trên Facebook, Instagram, LinkedIn, TikTok để team và khách hàng góp ý, duyệt rồi lên lịch, phổ biến ở agency.',
    category: 'Social Media & Thư viện Quảng cáo',
    categorySlug: 'social-ads-research',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Dùng thử miễn phí giới hạn 50 bài đăng tổng (không làm mới). Basic $39/workspace/tháng ($390/năm); Pro $59/workspace/tháng ($590/năm); Enterprise từ $2.500/năm.',
    level: 'Trung bình',
    officialUrl: 'https://planable.io/',
    tags: ['Content Approval', 'Agency Workflow', 'Social Preview', 'Collaboration'],
    whatIsIt: 'Planable là công cụ cộng tác và phê duyệt nội dung marketing, cho phép soạn bài với bản xem trước giống hệt giao diện mạng xã hội, bình luận trực tiếp, thiết lập quy trình duyệt nhiều cấp và lên lịch đăng.',
    bestFor: 'Nhóm sinh viên làm dự án với doanh nghiệp thật cần khách hàng duyệt nội dung; agency nhỏ quản lý nhiều thương hiệu. Cá nhân chỉ cần lên lịch nên dùng Publer.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Giao diện tiếng Anh.',
    studentPerk: 'Bản dùng thử 50 bài đủ cho một chiến dịch ngắn trong đồ án nhóm.',
    useCases: [
      'Gửi link cho doanh nghiệp đối tác duyệt toàn bộ bài đăng tháng của dự án thực tế.',
      'Phân quyền: thành viên soạn, trưởng nhóm duyệt, giảng viên xem.',
      'Lưu lịch sử góp ý để làm minh chứng quá trình làm việc nhóm.'
    ],
    quickSteps: [
      'Tạo workspace cho từng thương hiệu.',
      'Mời thành viên và khách hàng, phân quyền.',
      'Soạn bài ở chế độ xem trước Feed/Calendar.',
      'Bật quy trình duyệt, sau đó lên lịch đăng.'
    ],
    pros: [
      'Xem trước bài đăng rất trực quan, khách hàng dễ góp ý.',
      'Quy trình duyệt nhiều cấp phù hợp agency.'
    ],
    limitations: 'Không có gói miễn phí lâu dài; giá tính theo workspace nên đắt khi quản lý nhiều thương hiệu.',
    studentTip: 'Xuất lịch sử bình luận và duyệt bài trong Planable làm phụ lục báo cáo dự án: giảng viên thấy rõ đóng góp của từng thành viên.',
    alternatives: [
      { name: 'Hootsuite', slug: 'hootsuite', comparison: 'Hootsuite mạnh về quản lý inbox và social listening; Planable tập trung vào cộng tác và duyệt nội dung.' }
    ],
    faqs: [
      { q: 'Planable có miễn phí không?', a: 'Chỉ có bản dùng thử giới hạn 50 bài đăng tổng cộng. Sau đó cần gói Basic từ $39/workspace/tháng.' },
      { q: 'Planable khác công cụ lên lịch thông thường thế nào?', a: 'Planable mạnh ở cộng tác: xem trước như thật, bình luận và duyệt bài nhiều bước trước khi đăng.' }
    ],
    verifiedAt: '2026-12-09'
  },

  // ───────────── Email Marketing, CRM & Tự động hóa ─────────────
  {
    id: 609,
    slug: 'omnisend',
    name: 'Omnisend',
    tagline: 'Email marketing và automation chuyên cho thương mại điện tử, tích hợp sâu Shopify, WooCommerce',
    excerpt: 'Omnisend có sẵn kịch bản giỏ hàng bỏ dở, chào mừng, sau mua hàng, cùng popup thu lead và phân khúc theo hành vi mua sắm cho cửa hàng online.',
    category: 'Email Marketing, CRM & Tự động hóa',
    categorySlug: 'crm-email-automation',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free: tối đa 500 email/tháng tới 250 liên hệ. Standard từ $16/tháng, Pro từ $59/tháng (giá theo số liên hệ tính phí). Từ 05/2026 SMS bị bỏ khỏi gói Standard và tính credit riêng từ $0,007/SMS ở gói Pro.',
    level: 'Trung bình',
    officialUrl: 'https://www.omnisend.com/',
    tags: ['E-commerce Email', 'Marketing Automation', 'Shopify', 'Abandoned Cart'],
    whatIsIt: 'Omnisend là nền tảng email và SMS marketing dành cho cửa hàng thương mại điện tử, với template email sản phẩm, kịch bản tự động dựng sẵn, form và popup thu lead, phân khúc khách hàng theo lịch sử mua và báo cáo doanh thu theo chiến dịch.',
    bestFor: 'Sinh viên vận hành shop Shopify/WooCommerce thực hành, chủ shop D2C nhỏ muốn tự động hóa email bán hàng. Gửi bản tin nội dung đơn thuần nên dùng MailerLite hoặc Brevo.',
    platforms: 'Web Browser, tích hợp Shopify, WooCommerce, Wix, BigCommerce',
    vietnameseSupport: 'Giao diện tiếng Anh; soạn email tiếng Việt bình thường.',
    studentPerk: 'Gói Free đủ để dựng kịch bản giỏ hàng bỏ dở và chào mừng cho shop thử nghiệm.',
    useCases: [
      'Dựng kịch bản email nhắc giỏ hàng bỏ dở 3 bước cho shop Shopify.',
      'Thêm popup giảm giá 10% để thu email khách mới.',
      'Phân khúc khách mua nhiều lần để gửi ưu đãi VIP.'
    ],
    quickSteps: [
      'Đăng ký Omnisend và kết nối cửa hàng Shopify/WooCommerce.',
      'Bật kịch bản dựng sẵn: Welcome, Abandoned Cart.',
      'Tạo form popup thu email.',
      'Theo dõi doanh thu từ từng kịch bản trong báo cáo.'
    ],
    pros: [
      'Kịch bản thương mại điện tử dựng sẵn, bật là chạy.',
      'Báo cáo doanh thu theo email rõ ràng.'
    ],
    limitations: 'Gói Free chỉ gửi tới 250 liên hệ; giá tăng theo số liên hệ; SMS tính phí riêng từ 2026.',
    studentTip: 'Khi bảo vệ đồ án thương mại điện tử, trình bày sơ đồ kịch bản giỏ hàng bỏ dở (thời gian gửi, nội dung, mã giảm giá) kèm tỉ lệ mở và doanh thu thật sẽ rất thuyết phục.',
    alternatives: [
      { name: 'Klaviyo', slug: 'klaviyo', comparison: 'Klaviyo mạnh về dữ liệu và phân khúc nâng cao nhưng đắt hơn; Omnisend dễ dùng và rẻ hơn cho shop nhỏ.' },
      { name: 'Mailchimp', slug: 'mailchimp', comparison: 'Mailchimp đa năng hơn cho bản tin; Omnisend chuyên sâu kịch bản thương mại điện tử.' }
    ],
    faqs: [
      { q: 'Omnisend có miễn phí không?', a: 'Có, gói Free gửi tối đa 500 email mỗi tháng tới 250 liên hệ.' },
      { q: 'Omnisend có SMS không?', a: 'Có ở gói Pro, nhưng từ tháng 05/2026 SMS được tính theo credit riêng, từ $0,007 mỗi tin.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 610,
    slug: 'beehiiv',
    name: 'beehiiv',
    tagline: 'Nền tảng bản tin (newsletter) cho người làm nội dung: viết, tăng trưởng người đăng ký và kiếm tiền',
    excerpt: 'beehiiv giúp tạo bản tin email kèm website, công cụ giới thiệu bạn bè (referral), mạng quảng cáo và gói thuê bao trả phí, được nhiều newsletter lớn sử dụng.',
    category: 'Email Marketing, CRM & Tự động hóa',
    categorySlug: 'crm-email-automation',
    pricing: 'Freemium',
    pricingDetail: 'Từ 01/10/2026 cơ cấu gói mới: Free (tối đa 2.500 người đăng ký), Lite (tới 100.000), Pro (tới 250.000), Enterprise; trả năm được tới 2 tháng miễn phí, 0% phí nền tảng trên thuê bao trả phí ở Lite và Pro. Giá Lite/Pro bằng USD chưa xác minh được (chỉ hiển thị dạng hình ảnh), hãy xem trang giá chính thức.',
    level: 'Cơ bản',
    officialUrl: 'https://www.beehiiv.com/',
    tags: ['Newsletter', 'Creator Economy', 'Referral Program', 'Email Publishing'],
    whatIsIt: 'beehiiv là nền tảng xuất bản bản tin email do cựu thành viên Morning Brew xây dựng, gồm trình soạn thảo, website bản tin, phân tích, chương trình giới thiệu người đăng ký, mạng quảng cáo và thu phí thuê bao.',
    bestFor: 'Sinh viên muốn xây thương hiệu cá nhân bằng bản tin chuyên đề (marketing, công nghệ, tài chính); người làm nội dung muốn kiếm tiền từ email. Doanh nghiệp bán hàng nên dùng công cụ email thương mại điện tử.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện tiếng Anh; viết bản tin tiếng Việt bình thường.',
    studentPerk: 'Gói Free tới 2.500 người đăng ký, đủ cho bản tin cá nhân trong nhiều năm đại học.',
    useCases: [
      'Mở bản tin hằng tuần tổng hợp case study marketing để xây thương hiệu cá nhân.',
      'Dùng chương trình referral để người đọc giới thiệu bạn bè đổi quà.',
      'Đo tỉ lệ mở và nhấp để học cách viết tiêu đề email.'
    ],
    quickSteps: [
      'Đăng ký beehiiv và đặt tên bản tin.',
      'Tùy chỉnh website bản tin và form đăng ký.',
      'Viết số đầu tiên bằng trình soạn thảo.',
      'Chia sẻ link đăng ký trên LinkedIn, Facebook.'
    ],
    pros: [
      'Công cụ tăng trưởng người đăng ký tích hợp sẵn.',
      'Gói miễn phí hào phóng cho người mới.'
    ],
    limitations: 'Giá gói trả phí vừa thay đổi lớn từ 10–11/2026 và từng gây tranh cãi khi tăng giá; tính năng tự động hóa bán hàng không mạnh bằng công cụ email thương mại điện tử.',
    studentTip: 'Một bản tin đều đặn 6 tháng với vài trăm người đọc là bằng chứng kỹ năng content, email marketing và xây cộng đồng rất mạnh trong CV.',
    alternatives: [
      { name: 'Substack', slug: 'substack', comparison: 'Substack miễn phí hoàn toàn và có mạng lưới người đọc sẵn nhưng thu 10% doanh thu thuê bao; beehiiv có nhiều công cụ tăng trưởng và không thu phí nền tảng ở gói trả phí.' },
      { name: 'MailerLite', slug: 'mailerlite', comparison: 'MailerLite là công cụ email đa năng cho doanh nghiệp; beehiiv thiết kế riêng cho người làm bản tin.' }
    ],
    faqs: [
      { q: 'beehiiv có miễn phí không?', a: 'Có, gói Free dùng cho tối đa 2.500 người đăng ký.' },
      { q: 'beehiiv có thu phí trên thuê bao trả phí không?', a: 'Theo thông báo 10/2026, các gói Lite và Pro không thu phí nền tảng (0%) trên doanh thu thuê bao; vẫn có phí cổng thanh toán.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 611,
    slug: 'substack',
    name: 'Substack',
    tagline: 'Nền tảng viết bản tin và blog miễn phí, có mạng lưới người đọc và thu phí thuê bao',
    excerpt: 'Substack cho phép xuất bản bài viết, podcast, video qua email và web miễn phí, thu tiền từ người đọc trả phí với mức phí 10%, kèm ứng dụng và mạng gợi ý giữa các tác giả.',
    category: 'Email Marketing, CRM & Tự động hóa',
    categorySlug: 'crm-email-automation',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Miễn phí sử dụng. Khi bật thuê bao trả phí, Substack thu 10% doanh thu, cộng phí Stripe 2,9% + $0,30 mỗi giao dịch (và 0,7% phí thanh toán định kỳ cho người đăng ký sau 07/2024). Thông tin theo nguồn tổng hợp, chưa đọc trực tiếp trang hỗ trợ Substack.',
    level: 'Cơ bản',
    officialUrl: 'https://substack.com/',
    tags: ['Newsletter', 'Personal Branding', 'Creator Economy', 'Blogging'],
    whatIsIt: 'Substack là nền tảng xuất bản cho người viết độc lập: mỗi bài đăng vừa là bài blog vừa được gửi qua email tới người đăng ký, có ứng dụng đọc, mục Notes giống mạng xã hội và hệ thống gợi ý chéo giữa các bản tin.',
    bestFor: 'Sinh viên muốn viết đều để xây thương hiệu cá nhân mà không lo chi phí, không cần kỹ thuật. Người cần thiết kế tùy biến hoặc tự động hóa nên dùng beehiiv.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Giao diện tiếng Anh; viết tiếng Việt bình thường.',
    studentPerk: 'Miễn phí toàn bộ nếu bạn không thu phí người đọc; không giới hạn số người đăng ký.',
    useCases: [
      'Viết blog phân tích chiến dịch marketing hằng tuần và gửi tới người đăng ký.',
      'Dùng Notes để chia sẻ ý tưởng ngắn và tìm người đọc mới.',
      'Thử mô hình nội dung trả phí cho bài nghiên cứu chuyên sâu.'
    ],
    quickSteps: [
      'Đăng ký substack.com và tạo publication.',
      'Viết bài đầu tiên, chọn gửi email cho người đăng ký.',
      'Mời bạn bè đăng ký bằng link hoặc nhập danh sách email.',
      'Đọc thống kê mở/nhấp để cải thiện.'
    ],
    pros: [
      'Miễn phí, thiết lập trong vài phút.',
      'Mạng lưới gợi ý giúp người mới có thêm người đọc.'
    ],
    limitations: 'Thu 10% doanh thu thuê bao trả phí; khả năng tùy biến thiết kế và tự động hóa hạn chế; cộng đồng người đọc tiếng Việt còn nhỏ.',
    studentTip: 'Đặt mục tiêu 12 bài trong một học kỳ. Chuỗi bài đều đặn trên Substack là portfolio viết lách mà nhà tuyển dụng content có thể đọc ngay.',
    alternatives: [
      { name: 'beehiiv', slug: 'beehiiv', comparison: 'beehiiv có nhiều công cụ tăng trưởng và quảng cáo hơn; Substack đơn giản hơn và có mạng người đọc sẵn.' }
    ],
    faqs: [
      { q: 'Substack có mất phí không?', a: 'Không, nếu bạn xuất bản miễn phí. Khi thu phí thuê bao, Substack giữ 10% cộng phí cổng thanh toán Stripe.' },
      { q: 'Substack có phù hợp người viết tiếng Việt không?', a: 'Có thể dùng tốt, nhưng mạng lưới gợi ý chủ yếu là người đọc tiếng Anh, nên bạn cần tự kéo người đọc từ mạng xã hội.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 612,
    slug: 'salesforce-trailhead',
    name: 'Salesforce Trailhead',
    tagline: 'Nền tảng học miễn phí của Salesforce: học CRM, Marketing Cloud, AI và thực hành trên môi trường thật',
    excerpt: 'Trailhead có hàng nghìn bài học (module), dự án thực hành trên môi trường Salesforce miễn phí (playground), hệ thống huy hiệu và lộ trình lấy chứng chỉ Salesforce.',
    category: 'Email Marketing, CRM & Tự động hóa',
    categorySlug: 'crm-email-automation',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Tài khoản, module, dự án và playground thực hành miễn phí, không cần mua Salesforce. Sinh viên đăng ký bằng email .edu được hỗ trợ thêm. Thi chứng chỉ chính thức có phí riêng (không ghi trên các trang đã đọc).',
    level: 'Trung bình',
    officialUrl: 'https://trailhead.salesforce.com/',
    tags: ['CRM Learning', 'Salesforce', 'Marketing Cloud', 'Free Certification Prep'],
    whatIsIt: 'Trailhead là nền tảng học trực tuyến miễn phí của Salesforce, hãng CRM lớn nhất thế giới. Người học hoàn thành module và dự án thực hành trên môi trường Salesforce thật để nhận huy hiệu, xây hồ sơ kỹ năng và chuẩn bị thi chứng chỉ.',
    bestFor: 'Sinh viên muốn hiểu CRM doanh nghiệp, Marketing Automation và AI agent; người định hướng làm Salesforce Admin hoặc Marketing Cloud Specialist tại công ty đa quốc gia.',
    platforms: 'Web Browser, Trailhead GO (iOS & Android)',
    vietnameseSupport: 'Nội dung chủ yếu tiếng Anh, một số bài có tiếng Nhật, Trung, Hàn; chưa có tiếng Việt.',
    studentPerk: 'Toàn bộ nội dung học và môi trường thực hành miễn phí; huy hiệu hiển thị công khai trên hồ sơ Trailblazer để gắn vào CV.',
    useCases: [
      'Hoàn thành lộ trình Marketing Cloud Basics để hiểu cách doanh nghiệp lớn quản lý hành trình khách hàng.',
      'Thực hành tạo báo cáo bán hàng và dashboard trên playground Salesforce.',
      'Học các module về AI agent (Agentforce) để cập nhật xu hướng CRM.'
    ],
    quickSteps: [
      'Tạo tài khoản Trailblazer miễn phí (dùng email trường nếu có).',
      'Chọn trail theo vai trò (Marketer, Admin, Business Analyst).',
      'Tạo playground để làm bài thực hành.',
      'Gắn link hồ sơ Trailblazer vào CV và LinkedIn.'
    ],
    pros: [
      'Học CRM trên môi trường thật mà không tốn phí.',
      'Hệ thống huy hiệu tạo động lực và minh chứng kỹ năng.'
    ],
    limitations: 'Chủ yếu tiếng Anh; chứng chỉ chính thức phải thi có phí; Salesforce phổ biến ở doanh nghiệp lớn hơn là SME Việt Nam.',
    studentTip: 'Một hồ sơ Trailhead cấp "Ranger" (nhiều huy hiệu) là điểm khác biệt khi ứng tuyển vị trí CRM hoặc Marketing Operations ở công ty FDI và đa quốc gia.',
    alternatives: [
      { name: 'HubSpot CRM', slug: 'hubspot-crm', comparison: 'HubSpot có CRM miễn phí dùng thật cho doanh nghiệp nhỏ và HubSpot Academy; Salesforce Trailhead thiên về hệ sinh thái doanh nghiệp lớn.' }
    ],
    faqs: [
      { q: 'Trailhead có miễn phí không?', a: 'Có. Tài khoản, bài học, dự án và môi trường thực hành đều miễn phí. Chỉ thi chứng chỉ chính thức mới mất phí.' },
      { q: 'Học Trailhead có cần mua Salesforce không?', a: 'Không. Trailhead cung cấp playground Salesforce miễn phí để bạn làm bài thực hành.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 613,
    slug: 'freshdesk',
    name: 'Freshdesk (Freshworks)',
    tagline: 'Phần mềm chăm sóc khách hàng (helpdesk): gom email, chat, mạng xã hội thành ticket và đo chất lượng hỗ trợ',
    excerpt: 'Freshdesk biến yêu cầu từ email, website, chat thành ticket, phân công cho nhân viên, theo dõi SLA, có kho kiến thức tự phục vụ và trợ lý AI Freddy.',
    category: 'Email Marketing, CRM & Tự động hóa',
    categorySlug: 'crm-email-automation',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Trang giá công khai chỉ có dùng thử 14 ngày (không cần thẻ). Growth $19/agent/tháng khi trả năm, Pro $55, Enterprise $89 (tăng giá năm 2026). AI Copilot $29/agent ở gói Pro trở lên. Một chương trình Free cho 2 agent trong 6 tháng được nhắc trong trang hỗ trợ của Freshdesk (theo nguồn tổng hợp), không hiển thị trên trang giá.',
    level: 'Trung bình',
    officialUrl: 'https://www.freshworks.com/freshdesk/',
    tags: ['Customer Support', 'Helpdesk', 'Ticketing', 'CSAT'],
    whatIsIt: 'Freshdesk là phần mềm helpdesk của Freshworks, quản lý yêu cầu hỗ trợ dưới dạng ticket từ nhiều kênh, tự động phân công, theo dõi thời gian phản hồi (SLA), khảo sát hài lòng (CSAT) và xây kho câu hỏi thường gặp.',
    bestFor: 'Sinh viên học quản trị trải nghiệm khách hàng (CX), doanh nghiệp vừa cần chuẩn hóa chăm sóc khách hàng qua email. Shop nhỏ chủ yếu chat Facebook/Zalo nên dùng công cụ inbox đa kênh Việt Nam.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Hỗ trợ giao diện và cổng khách hàng tiếng Việt (cần kiểm tra trong phần cài đặt ngôn ngữ).',
    studentPerk: 'Dùng thử 14 ngày không cần thẻ đủ để mô phỏng quy trình chăm sóc khách hàng cho bài tập CRM/CX.',
    useCases: [
      'Mô phỏng quy trình tiếp nhận khiếu nại: email đến, tạo ticket, phân công, phản hồi trong SLA.',
      'Dựng kho câu hỏi thường gặp tự phục vụ cho website.',
      'Gửi khảo sát CSAT sau khi đóng ticket và phân tích kết quả.'
    ],
    quickSteps: [
      'Đăng ký dùng thử tại freshworks.com/freshdesk.',
      'Kết nối email hỗ trợ và widget website.',
      'Thiết lập quy tắc phân công và SLA.',
      'Tạo bài viết kho kiến thức và bật khảo sát CSAT.'
    ],
    pros: [
      'Giao diện dễ dùng, triển khai nhanh.',
      'Báo cáo chất lượng hỗ trợ đầy đủ.'
    ],
    limitations: 'Giá tính theo agent và vừa tăng năm 2026; trợ lý AI tính phí riêng; tích hợp Zalo không có sẵn.',
    studentTip: 'Khi viết về trải nghiệm khách hàng, hãy dùng các chỉ số Freshdesk báo cáo (First Response Time, Resolution Time, CSAT) để biến lý thuyết thành KPI đo được.',
    alternatives: [
      { name: 'Intercom', slug: 'intercom', comparison: 'Intercom mạnh về chat trong sản phẩm và AI agent nhưng đắt hơn; Freshdesk mạnh về ticket email và giá dễ chịu hơn.' },
      { name: 'Tawk.to', slug: 'tawk-to', comparison: 'Tawk.to miễn phí cho live chat website; Freshdesk là hệ thống ticket đầy đủ cho đội hỗ trợ.' }
    ],
    faqs: [
      { q: 'Freshdesk còn gói miễn phí không?', a: 'Trang giá công khai năm 2026 chỉ có dùng thử 14 ngày. Một chương trình Free giới hạn (2 agent, 6 tháng) được nhắc trong trang hỗ trợ, hãy kiểm tra trong phần Plans & Billing sau khi đăng ký.' },
      { q: 'Freshdesk giá bao nhiêu?', a: 'Gói Growth $19/agent/tháng khi trả năm; Pro $55 và Enterprise $89.' }
    ],
    verifiedAt: '2026-12-09'
  }
];
