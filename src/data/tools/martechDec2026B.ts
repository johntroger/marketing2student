import { MarketingTool } from '../../types';

/**
 * Đợt bổ sung 09/12/2026 (phần B): TMĐT & Landing Page, Nghiên cứu & NCKH, Quảng cáo & Affiliate,
 * PR & Sự kiện, B2B, Công cụ Việt Nam. Giá xác minh ngày 09/12/2026; phần chưa kiểm chứng ghi rõ trong pricingDetail.
 */
export const martechDec2026BTools: MarketingTool[] = [
  // ───────────── Thương mại điện tử & Landing Page ─────────────
  {
    id: 614,
    slug: 'wix',
    name: 'Wix',
    tagline: 'Nền tảng làm website kéo thả phổ biến nhất thế giới, có gói miễn phí và AI dựng web',
    excerpt: 'Wix cho phép dựng website, cửa hàng online, blog và trang đặt lịch bằng kéo thả hoặc AI, kèm hosting, SEO cơ bản và hàng trăm ứng dụng mở rộng.',
    category: 'Thương mại điện tử & Landing Page',
    categorySlug: 'ecommerce-landing-page',
    pricing: 'Freemium',
    pricingDetail: 'Gói miễn phí vĩnh viễn (có quảng cáo Wix, không dùng tên miền riêng). Gói trả phí theo năm: Light $17/tháng, Core $29, Business $39, Business Elite $159 (giá USD khi trả trước theo năm, theo nguồn tổng hợp). Hoàn tiền trong 14 ngày.',
    level: 'Cơ bản',
    officialUrl: 'https://www.wix.com/',
    tags: ['Website Builder', 'No-code', 'Online Store', 'AI Website'],
    whatIsIt: 'Wix là nền tảng tạo website không cần lập trình, gồm trình kéo thả, trình dựng web bằng AI, hosting, cửa hàng trực tuyến, đặt lịch, blog và các công cụ SEO, email marketing tích hợp.',
    bestFor: 'Sinh viên cần website portfolio hoặc landing page đồ án nhanh, không biết code. Ai muốn học quản trị website chuyên sâu và SEO kỹ thuật nên dùng WordPress.',
    platforms: 'Web Browser, ứng dụng Wix (iOS & Android)',
    vietnameseSupport: 'Trình soạn thảo có tiếng Việt; template chủ yếu mang phong cách quốc tế.',
    studentPerk: 'Gói miễn phí đủ để dựng portfolio với tên miền dạng tenban.wixsite.com.',
    useCases: [
      'Dựng portfolio cá nhân trưng bày dự án thiết kế và chiến dịch marketing.',
      'Tạo landing page giới thiệu sản phẩm cho cuộc thi khởi nghiệp.',
      'Mở cửa hàng online thử nghiệm với vài sản phẩm.'
    ],
    quickSteps: [
      'Đăng ký Wix, chọn dựng bằng AI hoặc chọn template.',
      'Chỉnh nội dung, hình ảnh bằng kéo thả.',
      'Thiết lập tiêu đề SEO và mô tả cho từng trang.',
      'Xuất bản với tên miền miễn phí hoặc nâng cấp để gắn tên miền riêng.'
    ],
    pros: [
      'Rất dễ dùng, nhiều template đẹp.',
      'Có gói miễn phí để thử lâu dài.'
    ],
    limitations: 'Không chuyển website sang nền tảng khác được; gói miễn phí hiển thị quảng cáo Wix; thanh toán nội địa Việt Nam hạn chế.',
    studentTip: 'Với portfolio xin việc, hãy nâng cấp tên miền riêng (tenban.com) khi bắt đầu ứng tuyển. Một tên miền chuyên nghiệp tạo ấn tượng tốt hơn nhiều so với đường dẫn wixsite.',
    alternatives: [
      { name: 'WordPress.org', slug: 'wordpress-org', comparison: 'WordPress linh hoạt, chủ động dữ liệu và mạnh về SEO nhưng cần tự lo hosting; Wix dễ hơn và có sẵn hosting.' },
      { name: 'LadiPage', slug: 'ladipage', comparison: 'LadiPage chuyên landing page bán hàng cho thị trường Việt Nam; Wix phù hợp website đa trang và portfolio.' }
    ],
    faqs: [
      { q: 'Wix có miễn phí không?', a: 'Có gói miễn phí vĩnh viễn, nhưng hiển thị quảng cáo Wix và dùng tên miền dạng wixsite.com.' },
      { q: 'Website Wix có làm SEO được không?', a: 'Có. Wix có công cụ chỉnh tiêu đề, mô tả, sitemap và kết nối Google Search Console, đủ cho website nhỏ.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 615,
    slug: 'unbounce',
    name: 'Unbounce',
    tagline: 'Công cụ dựng landing page và A/B testing chuyên cho quảng cáo, có AI tối ưu chuyển đổi',
    excerpt: 'Unbounce giúp dựng landing page chạy quảng cáo, chạy A/B test và tính năng Smart Traffic tự đưa khách tới phiên bản có khả năng chuyển đổi cao nhất.',
    category: 'Thương mại điện tử & Landing Page',
    categorySlug: 'ecommerce-landing-page',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Không có gói miễn phí; dùng thử 14 ngày, không cần thẻ. Trả tháng: Starter $29, Build $99, Experiment $149 (có A/B testing), Optimize $249; trả năm giảm khoảng 25%. Giá theo nguồn tổng hợp, chưa đọc trực tiếp unbounce.com.',
    level: 'Trung bình',
    officialUrl: 'https://unbounce.com/',
    tags: ['Landing Page', 'A/B Testing', 'Conversion Rate Optimization', 'PPC'],
    whatIsIt: 'Unbounce là nền tảng tạo landing page cho chiến dịch quảng cáo, gồm trình kéo thả, popup và sticky bar, A/B testing và Smart Traffic dùng AI để phân bổ người truy cập tới biến thể phù hợp nhất.',
    bestFor: 'Sinh viên học Conversion Rate Optimization (CRO) và Performance Marketing; marketer chạy Google/Meta Ads cần test landing page. Thị trường Việt Nam thường dùng LadiPage vì giá và tích hợp nội địa.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện tiếng Anh; làm landing page tiếng Việt được, cần kiểm tra font.',
    studentPerk: 'Dùng thử 14 ngày không cần thẻ để chạy một bài A/B test thật cho đồ án CRO.',
    useCases: [
      'Dựng hai phiên bản landing page khác tiêu đề và đo tỉ lệ chuyển đổi.',
      'Tạo popup thu email khi khách định rời trang.',
      'Thực hành khái niệm Message Match giữa quảng cáo và landing page.'
    ],
    quickSteps: [
      'Đăng ký dùng thử 14 ngày.',
      'Chọn template theo mục tiêu (lead, bán hàng, sự kiện).',
      'Tạo biến thể B và chia traffic 50/50.',
      'Đọc kết quả chuyển đổi sau khi đủ lượt truy cập.'
    ],
    pros: [
      'Chuyên sâu cho landing page quảng cáo và A/B testing.',
      'Kho tài liệu CRO rất tốt để tự học.'
    ],
    limitations: 'Đắt với sinh viên và SME Việt Nam; A/B testing chỉ có từ gói $149/tháng; không tích hợp sẵn thanh toán, CRM nội địa.',
    studentTip: 'Ngay cả khi không mua, hãy đọc blog và các báo cáo benchmark chuyển đổi của Unbounce để có số liệu tham chiếu cho phần lý thuyết CRO.',
    alternatives: [
      { name: 'LadiPage', slug: 'ladipage', comparison: 'LadiPage rẻ hơn, có tích hợp thanh toán và CRM Việt Nam; Unbounce mạnh hơn về A/B testing và AI tối ưu.' },
      { name: 'Carrd', slug: 'carrd', comparison: 'Carrd rất rẻ cho trang một trang đơn giản; Unbounce dành cho landing page quảng cáo cần test chuyển đổi.' }
    ],
    faqs: [
      { q: 'Unbounce có miễn phí không?', a: 'Không, chỉ có dùng thử 14 ngày không cần thẻ.' },
      { q: 'Gói nào của Unbounce có A/B testing?', a: 'Theo các nguồn tổng hợp, A/B testing có từ gói Experiment (khoảng $149/tháng trả theo tháng).' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 616,
    slug: 'elementor',
    name: 'Elementor (WordPress Page Builder)',
    tagline: 'Plugin kéo thả dựng trang cho WordPress phổ biến nhất, có bản miễn phí và Pro',
    excerpt: 'Elementor biến WordPress thành trình thiết kế kéo thả trực quan để dựng landing page, trang sản phẩm WooCommerce và cả giao diện website, có kho template và AI.',
    category: 'Thương mại điện tử & Landing Page',
    categorySlug: 'ecommerce-landing-page',
    pricing: 'Freemium',
    pricingDetail: 'Plugin Elementor miễn phí trên WordPress.org. Elementor Pro từ $60/năm cho 1 website (trang chính thức ghi "starting from $60/year"); các gói khác (Advanced, Expert, Elementor One) theo nguồn tổng hợp. Hoàn tiền 30 ngày cho gói năm.',
    level: 'Trung bình',
    officialUrl: 'https://elementor.com/',
    tags: ['WordPress', 'Page Builder', 'Landing Page', 'WooCommerce'],
    whatIsIt: 'Elementor là plugin page builder cho WordPress, cho phép thiết kế trang bằng kéo thả trực tiếp trên giao diện, có widget, template, theme builder (bản Pro), form và popup, cùng các công cụ AI.',
    bestFor: 'Sinh viên học làm website WordPress cho doanh nghiệp, freelancer nhận làm landing page. Người chỉ cần một trang đơn giản có thể dùng LadiPage hoặc Carrd.',
    platforms: 'WordPress plugin (Web)',
    vietnameseSupport: 'Plugin có bản dịch tiếng Việt; cộng đồng hướng dẫn tiếng Việt rất lớn.',
    studentPerk: 'Bản miễn phí đủ dựng landing page và trang giới thiệu đẹp trên WordPress.',
    useCases: [
      'Dựng landing page thu lead cho khóa học trên website WordPress.',
      'Thiết kế trang sản phẩm WooCommerce tùy biến (bản Pro).',
      'Tạo popup đăng ký nhận ưu đãi (bản Pro).'
    ],
    quickSteps: [
      'Cài WordPress trên hosting (hoặc LocalWP trên máy).',
      'Cài plugin Elementor từ mục Plugins.',
      'Tạo trang mới, chọn Edit with Elementor.',
      'Kéo thả widget, chỉnh responsive cho điện thoại rồi xuất bản.'
    ],
    pros: [
      'Kéo thả trực quan, không cần biết code.',
      'Hệ sinh thái addon và template rất lớn.'
    ],
    limitations: 'Dễ làm website nặng nếu lạm dụng widget; nhiều tính năng quan trọng (theme builder, form, popup) chỉ có ở bản Pro.',
    studentTip: 'Sau khi dựng trang bằng Elementor, hãy kiểm tra PageSpeed Insights. Tối ưu tốc độ một trang Elementor là bài tập tốt để hiểu Core Web Vitals.',
    alternatives: [
      { name: 'LadiPage', slug: 'ladipage', comparison: 'LadiPage là nền tảng landing page riêng, không cần WordPress; Elementor gắn với website WordPress của bạn.' },
      { name: 'WordPress.org', slug: 'wordpress-org', comparison: 'WordPress là nền tảng nền; Elementor là plugin giúp thiết kế giao diện WordPress bằng kéo thả.' }
    ],
    faqs: [
      { q: 'Elementor có miễn phí không?', a: 'Có. Plugin Elementor cơ bản miễn phí trên WordPress.org; Elementor Pro từ $60/năm cho 1 website.' },
      { q: 'Elementor có làm chậm website không?', a: 'Có thể, nếu dùng quá nhiều widget và addon. Nên dùng theme nhẹ, plugin cache và tối ưu ảnh.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 617,
    slug: 'systeme-io',
    name: 'systeme.io',
    tagline: 'Nền tảng tất cả trong một cho kinh doanh online: funnel, email, khóa học, website với gói miễn phí',
    excerpt: 'systeme.io gom phễu bán hàng (sales funnel), email marketing, khóa học online, blog, affiliate và thanh toán vào một công cụ, gói miễn phí cho 2.000 liên hệ.',
    category: 'Thương mại điện tử & Landing Page',
    categorySlug: 'ecommerce-landing-page',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free vĩnh viễn, không cần thẻ: 2.000 liên hệ, 3 funnel, 1 khóa học, 1 tên miền riêng, 1 quy tắc tự động hóa. Startup $17/tháng, Webinar $47/tháng, Unlimited $97/tháng (theo FAQ chính thức cập nhật 04/2026); trả năm được 2 tháng miễn phí.',
    level: 'Cơ bản',
    officialUrl: 'https://systeme.io/',
    tags: ['Sales Funnel', 'Online Course', 'Email Automation', 'All-in-one'],
    whatIsIt: 'systeme.io là nền tảng kinh doanh online tất cả trong một của Pháp, cho phép dựng phễu bán hàng, landing page, gửi email tự động, bán khóa học và sản phẩm số, quản lý chương trình affiliate và nhận thanh toán.',
    bestFor: 'Sinh viên muốn thử bán sản phẩm số (ebook, khóa học nhỏ) hoặc học khái niệm sales funnel bằng thực hành. Doanh nghiệp bán hàng vật lý tại Việt Nam nên dùng nền tảng TMĐT nội địa.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện có nhiều ngôn ngữ; nội dung trang và email tiếng Việt dùng được. Cổng thanh toán chủ yếu là Stripe/PayPal.',
    studentPerk: 'Gói Free hào phóng: 2.000 liên hệ và 3 phễu là đủ để chạy một mô hình kinh doanh nhỏ thật.',
    useCases: [
      'Dựng phễu: landing page tặng ebook, thu email, chuỗi email nuôi dưỡng, trang bán khóa học.',
      'Tạo khóa học online nhỏ và bán thử cho bạn bè.',
      'Thực hành đo tỉ lệ chuyển đổi qua từng bước phễu.'
    ],
    quickSteps: [
      'Đăng ký gói Free tại systeme.io.',
      'Tạo funnel từ template (lead magnet hoặc sales).',
      'Thiết lập chuỗi email tự động cho người đăng ký.',
      'Theo dõi thống kê từng bước funnel.'
    ],
    pros: [
      'Gói miễn phí rất rộng rãi so với các công cụ funnel khác.',
      'Thay được nhiều công cụ riêng lẻ (landing page, email, khóa học).'
    ],
    limitations: 'Thiết kế template kém linh hoạt hơn công cụ chuyên dụng; thanh toán nội địa Việt Nam không có sẵn.',
    studentTip: 'Vẽ lại phễu systeme.io của bạn theo mô hình AIDA hoặc AARRR trong báo cáo. Liên hệ lý thuyết với số liệu chuyển đổi thật giúp bài làm nổi bật.',
    alternatives: [
      { name: 'LadiPage', slug: 'ladipage', comparison: 'LadiPage mạnh về landing page và tích hợp Việt Nam; systeme.io gom cả funnel, email và khóa học.' },
      { name: 'Gumroad', slug: 'gumroad', comparison: 'Gumroad đơn giản cho bán sản phẩm số và thu phí theo giao dịch; systeme.io có thêm funnel và email marketing.' }
    ],
    faqs: [
      { q: 'systeme.io có miễn phí không?', a: 'Có. Gói Free vĩnh viễn gồm 2.000 liên hệ, 3 funnel, 1 khóa học và không cần thẻ.' },
      { q: 'systeme.io có nhận thanh toán tại Việt Nam không?', a: 'Nền tảng tích hợp Stripe và PayPal; cổng thanh toán nội địa Việt Nam chưa có sẵn.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 618,
    slug: 'bigseller',
    name: 'BigSeller',
    tagline: 'Phần mềm quản lý bán hàng đa sàn Shopee, TikTok Shop, Lazada có gói miễn phí',
    excerpt: 'BigSeller đồng bộ sản phẩm, tồn kho, đơn hàng và in vận đơn cho nhiều gian hàng trên Shopee, TikTok Shop, Lazada, Tiki và Shopify, phổ biến với nhà bán hàng Đông Nam Á.',
    category: 'Thương mại điện tử & Landing Page',
    categorySlug: 'ecommerce-landing-page',
    pricing: 'Freemium',
    pricingDetail: 'Có gói miễn phí lâu dài; theo blog BigSeller tháng 08/2026 gói Free cho 5 gian hàng, 1.500 đơn/tháng, 500 SKU (bài 05/2026 ghi 3 gian hàng, nên kiểm tra lại khi đăng ký). Gói trả phí Basic, Pro, Business, Business Plus tăng theo số gian hàng và đơn; giá VND chỉ hiển thị dạng hình ảnh nên chưa xác minh được.',
    level: 'Cơ bản',
    officialUrl: 'https://www.bigseller.com/',
    tags: ['Multi-channel Selling', 'Shopee', 'TikTok Shop', 'Inventory Sync'],
    whatIsIt: 'BigSeller là phần mềm ERP quản lý bán hàng đa kênh cho nhà bán trên sàn thương mại điện tử, hỗ trợ đăng sản phẩm hàng loạt, sao chép sản phẩm giữa các sàn, đồng bộ tồn kho, xử lý đơn và in phiếu giao hàng tập trung.',
    bestFor: 'Sinh viên kinh doanh online có gian hàng trên 2 sàn trở lên, shop nhỏ muốn tránh bán âm kho. Shop chỉ bán một sàn có thể dùng công cụ quản lý của chính sàn.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Có giao diện và blog hướng dẫn tiếng Việt, hỗ trợ các sàn Việt Nam.',
    studentPerk: 'Gói miễn phí đủ cho shop sinh viên mới vận hành vài gian hàng.',
    useCases: [
      'Đăng một sản phẩm lên cùng lúc Shopee, TikTok Shop, Lazada.',
      'Đồng bộ tồn kho để khi bán trên sàn này thì sàn kia tự trừ số lượng.',
      'Xử lý và in vận đơn tập trung cho tất cả đơn hàng trong ngày.'
    ],
    quickSteps: [
      'Đăng ký BigSeller và chọn khu vực Việt Nam.',
      'Ủy quyền kết nối các gian hàng Shopee, TikTok Shop, Lazada.',
      'Đồng bộ sản phẩm và thiết lập kho.',
      'Xử lý đơn và in vận đơn từ một màn hình.'
    ],
    pros: [
      'Gói miễn phí hữu dụng cho shop nhỏ.',
      'Hỗ trợ nhiều sàn phổ biến tại Việt Nam và Đông Nam Á.'
    ],
    limitations: 'Thông tin gói miễn phí giữa các bài blog chưa thống nhất; bảng giá trả phí không công bố dạng văn bản; phụ thuộc API của sàn nên có thể gián đoạn khi sàn thay đổi chính sách.',
    studentTip: 'Khi viết đề tài vận hành TMĐT, hãy so sánh BigSeller với phần mềm Việt như Sapo, KiotViet về tính năng, giá và hỗ trợ. Đó là bảng so sánh rất thực tế.',
    alternatives: [
      { name: 'Sapo', slug: 'sapo', comparison: 'Sapo là phần mềm Việt Nam, mạnh ở bán hàng đa kênh kết hợp cửa hàng vật lý; BigSeller mạnh ở quản lý nhiều gian hàng sàn với gói miễn phí.' }
    ],
    faqs: [
      { q: 'BigSeller có miễn phí không?', a: 'Có gói miễn phí lâu dài với giới hạn số gian hàng, đơn hàng mỗi tháng và SKU; mức giới hạn cụ thể nên kiểm tra khi đăng ký vì các bài viết của BigSeller ghi khác nhau.' },
      { q: 'BigSeller hỗ trợ những sàn nào ở Việt Nam?', a: 'Shopee, TikTok Shop, Lazada, Tiki và cả Shopify, WooCommerce.' }
    ],
    verifiedAt: '2026-12-09'
  },

  // ───────────── Nghiên cứu Thị trường & NCKH ─────────────
  {
    id: 619,
    slug: 'ibm-spss-statistics',
    name: 'IBM SPSS Statistics',
    tagline: 'Phần mềm phân tích thống kê kinh điển trong nghiên cứu kinh tế, marketing và khoa học xã hội',
    excerpt: 'SPSS thực hiện thống kê mô tả, kiểm định độ tin cậy Cronbach Alpha, EFA, hồi quy, ANOVA bằng giao diện menu, là phần mềm được dạy nhiều nhất trong các trường kinh tế Việt Nam.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Có dùng thử miễn phí (thời gian không ghi rõ). Giá tham khảo của IBM theo người dùng: Base từ khoảng $99/tháng; ưu đãi cuối năm giảm tới 50% đến 14/12/2026. Sinh viên thường dùng bản quyền Campus Edition của trường hoặc GradPack qua đại lý IBM. Phiên bản mới nhất được IBM nhắc là v32.',
    level: 'Trung bình',
    officialUrl: 'https://www.ibm.com/products/spss-statistics',
    tags: ['Statistical Analysis', 'Survey Data', 'Cronbach Alpha', 'Regression'],
    whatIsIt: 'IBM SPSS Statistics là phần mềm thống kê có giao diện bảng tính và menu, giúp xử lý dữ liệu khảo sát và chạy các kiểm định phổ biến (thống kê mô tả, Cronbach Alpha, EFA, tương quan, hồi quy, T-test, ANOVA) mà không cần lập trình, kèm trợ lý AI giải thích kết quả.',
    bestFor: 'Sinh viên làm khóa luận định lượng với dữ liệu khảo sát Likert, học viên cao học. Nếu cần mô hình cấu trúc SEM/PLS hãy dùng thêm SmartPLS hoặc AMOS.',
    platforms: 'Windows, macOS',
    vietnameseSupport: 'Giao diện tiếng Anh; tài liệu và khóa học SPSS tiếng Việt rất phong phú.',
    studentPerk: 'Hỏi thư viện hoặc phòng CNTT xem trường có bản quyền Campus Edition; nếu không, dùng thử miễn phí và các phần mềm thay thế miễn phí như JASP, jamovi.',
    useCases: [
      'Kiểm định độ tin cậy thang đo bằng Cronbach Alpha cho bảng hỏi khảo sát.',
      'Chạy phân tích nhân tố khám phá (EFA) để rút gọn biến.',
      'Hồi quy tuyến tính đa biến để kiểm định giả thuyết nghiên cứu.'
    ],
    quickSteps: [
      'Nhập dữ liệu khảo sát từ Excel hoặc Google Forms vào SPSS.',
      'Khai báo biến ở Variable View (thang đo, nhãn giá trị).',
      'Chạy Analyze > Scale > Reliability Analysis cho từng thang đo.',
      'Xuất bảng kết quả theo chuẩn trình bày APA.'
    ],
    pros: [
      'Giao diện menu dễ học, tài liệu tiếng Việt rất nhiều.',
      'Được hội đồng và tạp chí chấp nhận rộng rãi.'
    ],
    limitations: 'Bản quyền đắt; nhiều nơi dùng bản không bản quyền tiềm ẩn rủi ro bảo mật và vi phạm. Không hỗ trợ trực tiếp PLS-SEM.',
    studentTip: 'Ghi rõ phiên bản SPSS trong phần phương pháp nghiên cứu. Nếu không có bản quyền, chạy kiểm định trên JASP hoặc jamovi (miễn phí, kết quả tương đương) và ghi đúng tên phần mềm đã dùng.',
    alternatives: [
      { name: 'JASP', slug: 'jasp-statistics', comparison: 'JASP miễn phí, mã nguồn mở, giao diện giống SPSS và xuất bảng chuẩn APA; SPSS là chuẩn lâu đời hơn và có hỗ trợ thương mại.' },
      { name: 'SmartPLS', slug: 'smartpls', comparison: 'SmartPLS chuyên mô hình PLS-SEM; SPSS dùng cho thống kê mô tả, EFA, hồi quy cơ bản.' }
    ],
    faqs: [
      { q: 'Sinh viên có dùng SPSS miễn phí được không?', a: 'IBM có bản dùng thử miễn phí. Lâu dài, hãy dùng bản quyền của trường (Campus Edition) nếu có, hoặc chuyển sang JASP/jamovi miễn phí.' },
      { q: 'SPSS có chạy được PLS-SEM không?', a: 'Không trực tiếp. Với PLS-SEM nên dùng SmartPLS; với CB-SEM dùng AMOS hoặc lavaan trong R.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 620,
    slug: 'rstudio-desktop',
    name: 'RStudio Desktop (Posit)',
    tagline: 'Môi trường lập trình R miễn phí để phân tích dữ liệu, thống kê và vẽ biểu đồ cho nghiên cứu',
    excerpt: 'RStudio Desktop là IDE mã nguồn mở cho ngôn ngữ R, giúp làm sạch dữ liệu, chạy thống kê từ cơ bản tới SEM, vẽ biểu đồ ggplot2 và xuất báo cáo tái lập bằng Quarto.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Mã nguồn mở',
    pricingDetail: 'Miễn phí, mã nguồn mở (AGPL v3); Posit cam kết RStudio sẽ tiếp tục miễn phí. Phiên bản hiện tại 2026.11.1. Bản Desktop Pro (giấy phép thương mại) khoảng $1.204/năm và tiện ích Posit AI $20/tháng là tùy chọn.',
    level: 'Nâng cao',
    officialUrl: 'https://posit.co/products/open-source/rstudio/',
    tags: ['R Programming', 'Data Analysis', 'Open Source', 'Reproducible Research'],
    whatIsIt: 'RStudio Desktop là môi trường phát triển tích hợp (IDE) cho R do Posit phát triển, gồm trình soạn mã, console, quản lý biến, xem biểu đồ, và hỗ trợ Quarto/R Markdown để viết báo cáo kết hợp mã và kết quả.',
    bestFor: 'Sinh viên làm nghiên cứu định lượng muốn công cụ miễn phí mạnh hơn SPSS (SEM với lavaan, phân tích văn bản, trực quan hóa), sinh viên Marketing Analytics. Người chưa từng lập trình nên bắt đầu với JASP.',
    platforms: 'Windows, macOS, Linux',
    vietnameseSupport: 'Giao diện tiếng Anh; có cộng đồng và tài liệu R tiếng Việt.',
    studentPerk: 'Miễn phí hoàn toàn, cùng hàng chục nghìn gói R miễn phí trên CRAN.',
    useCases: [
      'Chạy mô hình cấu trúc tuyến tính (CB-SEM) bằng gói lavaan cho khóa luận.',
      'Vẽ biểu đồ đẹp chuẩn tạp chí bằng ggplot2.',
      'Phân tích cảm xúc bình luận khách hàng bằng các gói xử lý văn bản.'
    ],
    quickSteps: [
      'Cài R từ CRAN, sau đó cài RStudio Desktop.',
      'Cài các gói cần thiết bằng install.packages() (vd tidyverse, lavaan).',
      'Nhập dữ liệu khảo sát từ Excel/CSV.',
      'Viết báo cáo bằng Quarto để kết quả tự cập nhật khi dữ liệu thay đổi.'
    ],
    pros: [
      'Miễn phí, mạnh và linh hoạt gần như không giới hạn.',
      'Kết quả tái lập được nhờ mã nguồn, được giới học thuật đánh giá cao.'
    ],
    limitations: 'Phải học lập trình R; lỗi cú pháp dễ làm người mới nản.',
    studentTip: 'Dùng ChatGPT hoặc Claude để giải thích từng dòng mã R mẫu, nhưng luôn kiểm tra lại kết quả với tài liệu gói. Lưu toàn bộ script vào phụ lục để hội đồng thấy quy trình phân tích minh bạch.',
    alternatives: [
      { name: 'Google Colab', slug: 'google-colab', comparison: 'Colab chạy Python trên trình duyệt, không cần cài; RStudio dùng R, mạnh hơn về thống kê học thuật.' },
      { name: 'jamovi', slug: 'jamovi', comparison: 'jamovi có giao diện bấm menu, chạy R ở bên dưới; RStudio cho toàn quyền viết mã.' }
    ],
    faqs: [
      { q: 'RStudio có miễn phí không?', a: 'Có. RStudio Desktop là phần mềm mã nguồn mở miễn phí; chỉ bản Pro cho doanh nghiệp mới tính phí.' },
      { q: 'Cần cài gì trước khi dùng RStudio?', a: 'Cần cài ngôn ngữ R từ CRAN trước, sau đó mới cài RStudio Desktop.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 621,
    slug: 'nvivo',
    name: 'NVivo (Lumivero)',
    tagline: 'Phần mềm phân tích dữ liệu định tính hàng đầu: mã hóa phỏng vấn, nhóm tập trung và văn bản',
    excerpt: 'NVivo giúp tổ chức và mã hóa (coding) bản ghi phỏng vấn, thảo luận nhóm, bài báo, mạng xã hội; tìm chủ đề, trực quan hóa và có trợ lý AI tóm tắt, gợi ý mã.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Không có bản miễn phí. Giấy phép năm theo danh mục cửa hàng Lumivero (11/2026, qua nguồn tổng hợp): Sinh viên khoảng $130/năm, Học thuật $520/năm, Thương mại $1.005/năm. Phiên bản hiện tại NVivo 15.',
    level: 'Nâng cao',
    officialUrl: 'https://lumivero.com/products/nvivo/',
    tags: ['Qualitative Research', 'Interview Coding', 'Thematic Analysis', 'NCKH'],
    whatIsIt: 'NVivo là phần mềm phân tích dữ liệu định tính (QDAS) của Lumivero, dùng để nhập bản ghi phỏng vấn, tài liệu, âm thanh, hình ảnh, mã hóa theo chủ đề, truy vấn quan hệ giữa các mã và trực quan hóa kết quả.',
    bestFor: 'Sinh viên và nghiên cứu sinh làm nghiên cứu định tính (phỏng vấn sâu, nhóm tập trung) hoặc phương pháp hỗn hợp. Bài phỏng vấn ít (dưới 10 bản ghi) có thể mã hóa thủ công trên Excel.',
    platforms: 'Windows, macOS',
    vietnameseSupport: 'Giao diện tiếng Anh; nhập và mã hóa văn bản tiếng Việt được, một số tính năng tự động (word frequency, AI) hoạt động tốt hơn với tiếng Anh.',
    studentPerk: 'Giấy phép sinh viên khoảng $130/năm, rẻ hơn nhiều bản học thuật. Nhiều trường có bản quyền trong phòng máy hoặc thư viện.',
    useCases: [
      'Mã hóa 15 bản ghi phỏng vấn người tiêu dùng để tìm động cơ mua hàng.',
      'Phân tích chủ đề (thematic analysis) bình luận khách hàng về thương hiệu.',
      'Tạo ma trận so sánh quan điểm giữa các nhóm đáp viên.'
    ],
    quickSteps: [
      'Cài NVivo và tạo project mới.',
      'Nhập bản ghi phỏng vấn (Word, PDF) và thông tin đáp viên.',
      'Đọc và tạo mã (codes) cho từng đoạn văn bản.',
      'Dùng Query và Visualization để tìm mối liên hệ giữa các chủ đề.'
    ],
    pros: [
      'Chuẩn mực trong nghiên cứu định tính, được tạp chí chấp nhận.',
      'Quản lý tốt dự án nhiều dữ liệu và nhiều người mã hóa.'
    ],
    limitations: 'Không có bản miễn phí; phải học khá lâu; tính năng AI và tự động kém chính xác với tiếng Việt.',
    studentTip: 'Trong phần phương pháp, mô tả rõ quy trình mã hóa (mã mở, mã trục, chủ đề) và đính kèm cây mã (codebook) xuất từ NVivo. Hội đồng đánh giá cao tính minh bạch này.',
    alternatives: [
      { name: 'ATLAS.ti', slug: 'atlasti-ai', comparison: 'ATLAS.ti có AI Coding mạnh và giao diện hiện đại; NVivo phổ biến lâu đời hơn trong trường đại học.' },
      { name: 'MAXQDA', slug: 'maxqda-ai', comparison: 'MAXQDA mạnh về phương pháp hỗn hợp; NVivo phổ biến hơn trong khoa học xã hội.' }
    ],
    faqs: [
      { q: 'NVivo có bản miễn phí không?', a: 'Không. Giấy phép sinh viên khoảng $130/năm; hãy kiểm tra xem trường có bản quyền không.' },
      { q: 'NVivo có phân tích được tiếng Việt không?', a: 'Có, bạn nhập và mã hóa văn bản tiếng Việt bình thường; các tính năng tự động như đếm từ, AI hoạt động tốt hơn với tiếng Anh.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 622,
    slug: 'datareportal',
    name: 'DataReportal (Digital Report Việt Nam)',
    tagline: 'Kho báo cáo Digital thường niên miễn phí: số người dùng Internet, mạng xã hội, thương mại điện tử tại Việt Nam',
    excerpt: 'DataReportal công bố miễn phí báo cáo Digital hằng năm cho từng quốc gia (hợp tác với We Are Social và Meltwater), là nguồn số liệu thứ cấp được trích dẫn nhiều nhất về hành vi số tại Việt Nam.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Miễn phí đọc và tải báo cáo. Ví dụ báo cáo Digital 2026: Vietnam (dữ liệu cuối 2025): 85,6 triệu người dùng Internet (84,2%), 79,0 triệu danh tính người dùng mạng xã hội (77,6%), 137 triệu kết nối di động.',
    level: 'Cơ bản',
    officialUrl: 'https://datareportal.com/',
    tags: ['Secondary Data', 'Digital Statistics', 'Social Media Usage', 'Vietnam Market'],
    whatIsIt: 'DataReportal là thư viện báo cáo số liệu kỹ thuật số toàn cầu do Kepios vận hành, xuất bản bộ báo cáo Digital hằng năm cho hơn 200 quốc gia với số liệu về dân số, Internet, di động, mạng xã hội, quảng cáo và thương mại điện tử.',
    bestFor: 'Mọi sinh viên marketing cần số liệu nền về thị trường số Việt Nam cho phần phân tích môi trường, khóa luận và thuyết trình.',
    platforms: 'Web Browser (báo cáo dạng slide nhúng, tải PDF)',
    vietnameseSupport: 'Báo cáo bằng tiếng Anh, có báo cáo riêng cho Việt Nam.',
    studentPerk: 'Toàn bộ báo cáo miễn phí, có thể trích dẫn trực tiếp trong khóa luận.',
    useCases: [
      'Lấy số người dùng Facebook, TikTok, YouTube, Zalo tại Việt Nam cho phần lựa chọn kênh truyền thông.',
      'So sánh mức độ dùng Internet giữa Việt Nam và các nước ASEAN.',
      'Trích dẫn số liệu quy mô quảng cáo trên từng nền tảng.'
    ],
    quickSteps: [
      'Truy cập datareportal.com và tìm "Digital 2026 Vietnam".',
      'Xem các slide theo chủ đề (Internet, social media, e-commerce).',
      'Ghi lại số trang slide và nguồn gốc dữ liệu trong chú thích.',
      'Trích dẫn đúng chuẩn APA với tác giả Kepios.'
    ],
    pros: [
      'Miễn phí, cập nhật hằng năm, phạm vi rất rộng.',
      'Nguồn uy tín, được truyền thông và giới học thuật trích dẫn.'
    ],
    limitations: 'Báo cáo năm X dùng dữ liệu cuối năm X-1; "danh tính người dùng mạng xã hội" không đồng nghĩa với số người thật; một số số liệu là ước tính từ dữ liệu quảng cáo.',
    studentTip: 'Khi trích dẫn, ghi rõ "Kemp, S. (năm). Digital 20xx: Vietnam. DataReportal." và lưu ý thời điểm dữ liệu. Đừng nhầm "social media user identities" với số người dùng thực.',
    alternatives: [
      { name: 'Statista', slug: 'statista', comparison: 'Statista có kho số liệu rộng hơn nhiều ngành nhưng phần lớn cần trả phí; DataReportal miễn phí và chuyên về số liệu kỹ thuật số.' },
      { name: 'Think with Google', slug: 'think-with-google', comparison: 'Think with Google có insight hành vi tìm kiếm và video; DataReportal có số liệu tổng quan Internet và mạng xã hội.' }
    ],
    faqs: [
      { q: 'Báo cáo DataReportal có miễn phí không?', a: 'Có, tất cả báo cáo đều miễn phí đọc và tải.' },
      { q: 'Việt Nam có bao nhiêu người dùng Internet theo DataReportal?', a: 'Báo cáo Digital 2026: Vietnam (dữ liệu cuối 2025) ghi nhận 85,6 triệu người dùng Internet, tương đương 84,2% dân số.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 623,
    slug: 'kobotoolbox',
    name: 'KoboToolbox',
    tagline: 'Công cụ khảo sát thực địa miễn phí cho tổ chức phi lợi nhuận và giáo dục, thu thập offline trên điện thoại',
    excerpt: 'KoboToolbox tạo bảng hỏi có logic phức tạp, thu thập dữ liệu offline bằng ứng dụng điện thoại, ghi GPS, ảnh, âm thanh, rồi đồng bộ và xuất dữ liệu cho phân tích.',
    category: 'Nghiên cứu Thị trường & NCKH',
    categorySlug: 'market-research-academic',
    pricing: 'Freemium',
    pricingDetail: 'Gói Community miễn phí cho người dùng thuộc tổ chức phi lợi nhuận, gồm sinh viên và cán bộ tại cơ sở giáo dục phi lợi nhuận (không áp dụng cho mục đích thương mại hay cá nhân): 5.000 bản ghi/tháng, 1 GB lưu trữ. Giá các gói trả phí chưa xác minh được.',
    level: 'Trung bình',
    officialUrl: 'https://www.kobotoolbox.org/',
    tags: ['Survey Tool', 'Field Research', 'Offline Data Collection', 'NCKH'],
    whatIsIt: 'KoboToolbox là bộ công cụ thu thập dữ liệu mã nguồn mở, phát triển cho nghiên cứu thực địa và nhân đạo, cho phép thiết kế bảng hỏi trên web, thu thập qua ứng dụng KoboCollect (chạy offline) hoặc web form, và quản lý, xuất dữ liệu.',
    bestFor: 'Sinh viên làm khảo sát trực tiếp tại chợ, cửa hàng, vùng nông thôn cần thu thập offline bằng điện thoại; nhóm nghiên cứu có nhiều điều tra viên. Khảo sát online đơn giản dùng Google Forms là đủ.',
    platforms: 'Web Browser, Android (KoboCollect), web form trên mọi thiết bị',
    vietnameseSupport: 'Bảng hỏi tạo được bằng tiếng Việt và đa ngôn ngữ trong cùng một form.',
    studentPerk: 'Miễn phí cho sinh viên của trường phi lợi nhuận với 5.000 bản ghi/tháng, đủ cho hầu hết khảo sát khóa luận.',
    useCases: [
      'Khảo sát 300 người mua sắm tại siêu thị bằng điện thoại không cần mạng.',
      'Thu thập vị trí GPS và ảnh cửa hàng khi khảo sát điểm bán.',
      'Phân công nhiều điều tra viên và theo dõi tiến độ thu thập.'
    ],
    quickSteps: [
      'Đăng ký tài khoản trên máy chủ KoboToolbox.',
      'Thiết kế bảng hỏi với logic bỏ qua (skip logic) và kiểm tra dữ liệu.',
      'Triển khai form, cài KoboCollect trên điện thoại điều tra viên.',
      'Đồng bộ dữ liệu và xuất Excel/CSV để phân tích bằng SPSS hoặc R.'
    ],
    pros: [
      'Thu thập offline rất ổn định, phù hợp khảo sát thực địa.',
      'Hỗ trợ logic bảng hỏi phức tạp và nhiều loại dữ liệu.'
    ],
    limitations: 'Gói miễn phí chỉ dành cho tổ chức phi lợi nhuận; sinh viên trường tư thục vì lợi nhuận cần kiểm tra điều kiện. Giao diện kém trực quan hơn Google Forms.',
    studentTip: 'Thực hiện khảo sát thử (pilot) với 10–20 người trên KoboToolbox trước khi triển khai chính thức để phát hiện câu hỏi khó hiểu và lỗi logic.',
    alternatives: [
      { name: 'Google Forms', slug: 'google-forms', comparison: 'Google Forms dễ dùng nhất cho khảo sát online; KoboToolbox mạnh hơn cho khảo sát thực địa offline và logic phức tạp.' },
      { name: 'Qualtrics XM', slug: 'qualtrics', comparison: 'Qualtrics chuyên nghiệp cho khảo sát online học thuật nhưng tốn phí; KoboToolbox miễn phí cho tổ chức phi lợi nhuận.' }
    ],
    faqs: [
      { q: 'Sinh viên có dùng KoboToolbox miễn phí được không?', a: 'Được, nếu bạn học tại cơ sở giáo dục phi lợi nhuận và dùng cho mục đích phi thương mại. Gói Community cho 5.000 bản ghi mỗi tháng.' },
      { q: 'KoboToolbox có chạy offline không?', a: 'Có. Ứng dụng KoboCollect trên Android thu thập dữ liệu không cần mạng và đồng bộ khi có kết nối.' }
    ],
    verifiedAt: '2026-12-09'
  },

  // ───────────── Quảng cáo, Local SEO & Affiliate ─────────────
  {
    id: 624,
    slug: 'linkedin-campaign-manager',
    name: 'LinkedIn Campaign Manager (LinkedIn Ads)',
    tagline: 'Nền tảng quảng cáo B2B nhắm theo chức danh, ngành nghề, quy mô công ty trên LinkedIn',
    excerpt: 'LinkedIn Campaign Manager cho phép chạy quảng cáo Sponsored Content, Message Ads, Lead Gen Forms nhắm chính xác người ra quyết định theo chức danh, công ty và kỹ năng.',
    category: 'Quảng cáo, Local SEO & Affiliate',
    categorySlug: 'performance-ads-affiliate',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Tạo tài khoản miễn phí, trả tiền theo chi tiêu quảng cáo. Ngân sách tối thiểu $10/ngày cho mọi định dạng ($30/ngày với Dynamic Group Budget), tối thiểu $100 ngân sách trọn đời cho chiến dịch mới. Chi phí ước tính CPC $2–3, CPM $5–8 (theo nguồn tổng hợp, không phải mức tối thiểu).',
    level: 'Trung bình',
    officialUrl: 'https://business.linkedin.com/advertise',
    tags: ['B2B Advertising', 'Lead Generation', 'Account-based Marketing', 'LinkedIn'],
    whatIsIt: 'LinkedIn Campaign Manager là công cụ quản lý quảng cáo của LinkedIn, nhắm đối tượng theo dữ liệu nghề nghiệp (chức danh, cấp bậc, ngành, công ty, kỹ năng) với các định dạng như Sponsored Content, Video, Document Ads, Lead Gen Forms và Conversation Ads.',
    bestFor: 'Sinh viên học B2B Marketing, tuyển dụng, giáo dục sau đại học; doanh nghiệp B2B cần lead chất lượng. Sản phẩm tiêu dùng đại chúng nên chạy Meta, TikTok vì chi phí rẻ hơn nhiều.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện có tiếng Việt (tùy cài đặt LinkedIn); nhắm được thành viên tại Việt Nam.',
    studentPerk: 'Tạo tài khoản và xem ước tính quy mô đối tượng miễn phí, không cần chạy quảng cáo.',
    useCases: [
      'Ước tính số lượng Marketing Manager tại TP.HCM để lập kế hoạch quảng cáo B2B trong đồ án.',
      'Chạy Lead Gen Form thu đăng ký hội thảo cho doanh nghiệp.',
      'Nhắm quảng cáo theo danh sách công ty mục tiêu (ABM).'
    ],
    quickSteps: [
      'Tạo LinkedIn Page cho doanh nghiệp (bắt buộc để chạy quảng cáo).',
      'Vào Campaign Manager, tạo tài khoản quảng cáo.',
      'Chọn mục tiêu và đối tượng theo chức danh, ngành, khu vực.',
      'Xem ước tính quy mô và chi phí trước khi nạp ngân sách.'
    ],
    pros: [
      'Nhắm theo dữ liệu nghề nghiệp chính xác nhất trong các nền tảng.',
      'Lead Gen Form điền sẵn thông tin hồ sơ, tỉ lệ chuyển đổi tốt.'
    ],
    limitations: 'Chi phí trên mỗi lượt nhấp cao hơn nhiều so với Meta và Google; quy mô người dùng LinkedIn tại Việt Nam nhỏ hơn các mạng xã hội khác.',
    studentTip: 'Dùng công cụ ước tính đối tượng của Campaign Manager để có số liệu thật cho phần "quy mô thị trường mục tiêu" trong kế hoạch B2B, không cần tốn đồng nào.',
    alternatives: [
      { name: 'LinkedIn Ad Library', slug: 'linkedin-ad-library', comparison: 'LinkedIn Ad Library miễn phí để xem quảng cáo đối thủ; Campaign Manager là nơi tự chạy quảng cáo.' },
      { name: 'Meta Ads Manager', slug: 'meta-ads-manager', comparison: 'Meta Ads rẻ hơn, tiếp cận đại chúng tốt hơn; LinkedIn Ads nhắm nghề nghiệp chính xác cho B2B.' }
    ],
    faqs: [
      { q: 'Ngân sách tối thiểu chạy LinkedIn Ads là bao nhiêu?', a: '$10 mỗi ngày cho mọi định dạng, và tối thiểu $100 ngân sách trọn đời cho chiến dịch mới.' },
      { q: 'LinkedIn Ads phù hợp ngành nào?', a: 'Phù hợp B2B, tuyển dụng, giáo dục sau đại học, dịch vụ chuyên môn. Hàng tiêu dùng đại chúng thường hiệu quả hơn trên Meta hoặc TikTok.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 625,
    slug: 'involve-asia',
    name: 'Involve Asia',
    tagline: 'Mạng lưới tiếp thị liên kết (affiliate) Đông Nam Á, có chương trình Lazada, Shopee và nhiều thương hiệu tại Việt Nam',
    excerpt: 'Involve Asia kết nối nhà sáng tạo nội dung, website và cộng đồng với hàng trăm chương trình affiliate tại Đông Nam Á, gồm Lazada Việt Nam, kèm công cụ tạo link và báo cáo hoa hồng.',
    category: 'Quảng cáo, Local SEO & Affiliate',
    categorySlug: 'performance-ads-affiliate',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Đăng ký publisher miễn phí, duyệt hồ sơ khoảng 2 ngày làm việc. Thanh toán hằng tháng; ngưỡng rút tiền công bố bằng RM (RM80 qua ngân hàng hoặc RM40 qua PayPal, bài blog ghi chưa thống nhất). Hoa hồng có thời gian chờ đối soát 30–60 ngày.',
    level: 'Cơ bản',
    officialUrl: 'https://involve.asia/',
    tags: ['Affiliate Network', 'Southeast Asia', 'Lazada Affiliate', 'Creator Monetization'],
    whatIsIt: 'Involve Asia là mạng lưới affiliate khu vực Đông Nam Á có trụ sở tại Malaysia, cung cấp cho publisher (KOC, blogger, website, cộng đồng) quyền truy cập nhiều chương trình tiếp thị liên kết, công cụ tạo deeplink, báo cáo chuyển đổi và thanh toán tập trung.',
    bestFor: 'Sinh viên làm content review, blog, TikTok muốn kiếm hoa hồng từ nhiều thương hiệu ngoài một sàn; người muốn hiểu mô hình affiliate network. Người chỉ bán qua Shopee có thể dùng thẳng Shopee Affiliate.',
    platforms: 'Web Browser, Chrome Extension, API',
    vietnameseSupport: 'Giao diện tiếng Anh; có chương trình và bài hướng dẫn cho thị trường Việt Nam.',
    studentPerk: 'Đăng ký miễn phí, một tài khoản truy cập nhiều chương trình affiliate trong khu vực.',
    useCases: [
      'Đăng ký chương trình Lazada Việt Nam để gắn link sản phẩm trong video review.',
      'So sánh mức hoa hồng giữa các thương hiệu trước khi chọn ngách nội dung.',
      'Theo dõi lượt nhấp và chuyển đổi để biết nội dung nào ra đơn.'
    ],
    quickSteps: [
      'Đăng ký tài khoản publisher và khai báo kênh (website, TikTok, Facebook).',
      'Chờ duyệt rồi đăng ký các chương trình phù hợp.',
      'Tạo link affiliate bằng công cụ Deeplink.',
      'Theo dõi báo cáo và thiết lập thông tin nhận thanh toán.'
    ],
    pros: [
      'Nhiều thương hiệu trong một tài khoản.',
      'Báo cáo chi tiết, có tiện ích tạo link nhanh.'
    ],
    limitations: 'Hoa hồng được duyệt chậm (30–60 ngày); ngưỡng thanh toán công bố bằng RM, cần xác minh cách nhận tiền về tài khoản tại Việt Nam.',
    studentTip: 'Khi làm affiliate, luôn ghi rõ "có chứa link tiếp thị liên kết" trong nội dung. Minh bạch giúp giữ uy tín và tuân thủ quy định quảng cáo.',
    alternatives: [
      { name: 'ACCESSTRADE Việt Nam', slug: 'accesstrade-vietnam', comparison: 'ACCESSTRADE là mạng affiliate lớn tại Việt Nam, thanh toán VND thuận tiện; Involve Asia có độ phủ khu vực Đông Nam Á.' },
      { name: 'Shopee Affiliate Program', slug: 'shopee-affiliate-program', comparison: 'Shopee Affiliate là chương trình riêng của Shopee; Involve Asia là mạng lưới nhiều thương hiệu.' }
    ],
    faqs: [
      { q: 'Đăng ký Involve Asia có mất phí không?', a: 'Không. Đăng ký publisher miễn phí, hồ sơ được duyệt trong khoảng 2 ngày làm việc.' },
      { q: 'Bao lâu thì nhận được hoa hồng?', a: 'Hoa hồng cần 30–60 ngày để nhà quảng cáo đối soát, sau đó được thanh toán theo chu kỳ hằng tháng khi đạt ngưỡng tối thiểu.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 626,
    slug: 'google-skillshop',
    name: 'Google Skillshop',
    tagline: 'Nền tảng học và thi chứng chỉ miễn phí của Google: Google Ads, Analytics, Marketing Platform',
    excerpt: 'Skillshop cung cấp khóa học và bài thi chứng chỉ chính thức về Google Ads (Search, Display, Video, Shopping), Google Analytics và các sản phẩm quảng cáo của Google.',
    category: 'Quảng cáo, Local SEO & Affiliate',
    categorySlug: 'performance-ads-affiliate',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Khóa học và các chứng chỉ nền tảng (foundational) miễn phí. Google đã thông báo dòng chứng chỉ chuyên nghiệp (Professional, có giám sát thi trực tuyến) sẽ áp dụng phí trong tương lai; mức phí 2026 chưa xác minh được.',
    level: 'Cơ bản',
    officialUrl: 'https://skillshop.withgoogle.com/',
    tags: ['Google Ads Certification', 'GA4 Certification', 'Free Learning', 'Career Skills'],
    whatIsIt: 'Google Skillshop là nền tảng đào tạo chính thức của Google dành cho người làm quảng cáo và đo lường, gồm khóa học tự học và bài thi chứng chỉ cho Google Ads, Google Analytics, Display & Video 360, Campaign Manager 360 và các sản phẩm khác.',
    bestFor: 'Mọi sinh viên muốn theo nghề Performance Marketing, SEM hoặc Digital Analytics cần chứng chỉ Google trong CV.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Một số khóa học và bài thi có tiếng Việt; phần lớn nội dung mới nhất bằng tiếng Anh.',
    studentPerk: 'Chứng chỉ Google Ads và Google Analytics nền tảng miễn phí, có thể gắn lên LinkedIn.',
    useCases: [
      'Lấy chứng chỉ Google Ads Search trước khi ứng tuyển thực tập SEM.',
      'Học chứng chỉ Google Analytics để nắm GA4 bài bản.',
      'Ôn tập kiến thức đo lường chuyển đổi và đặt giá thầu tự động.'
    ],
    quickSteps: [
      'Đăng nhập Skillshop bằng tài khoản Google.',
      'Chọn lộ trình (Google Ads, Google Analytics).',
      'Học các module và làm bài thi cuối khóa.',
      'Tải chứng chỉ và thêm vào mục Licenses & Certifications trên LinkedIn.'
    ],
    pros: [
      'Chứng chỉ chính chủ từ Google, nhà tuyển dụng nhận diện ngay.',
      'Miễn phí và tự học linh hoạt.'
    ],
    limitations: 'Chứng chỉ có thời hạn (thường 1 năm) và phải thi lại; chứng chỉ chỉ chứng minh kiến thức, nhà tuyển dụng vẫn cần thấy kinh nghiệm chạy thật.',
    studentTip: 'Ghép chứng chỉ Skillshop với một dự án thật (vd chạy Google Ads 500.000 đồng cho shop của bạn bè) và trình bày số liệu trong CV. Chứng chỉ cộng kết quả thật mạnh hơn nhiều so với chỉ chứng chỉ.',
    alternatives: [
      { name: 'Google Ads', slug: 'google-ads-manager', comparison: 'Skillshop là nơi học và thi chứng chỉ; Google Ads là nơi thực hành chạy quảng cáo thật.' }
    ],
    faqs: [
      { q: 'Chứng chỉ Google Skillshop có miễn phí không?', a: 'Các chứng chỉ nền tảng như Google Ads Search, Display, Video, Google Analytics miễn phí. Dòng Professional có giám sát được Google thông báo sẽ thu phí trong tương lai.' },
      { q: 'Chứng chỉ Skillshop có thời hạn bao lâu?', a: 'Thường có hiệu lực khoảng một năm, sau đó cần thi lại để gia hạn.' }
    ],
    verifiedAt: '2026-12-09'
  },

  // ───────────── PR, Sự kiện & Influencer Marketing ─────────────
  {
    id: 627,
    slug: 'zoom-workplace',
    name: 'Zoom Workplace',
    tagline: 'Nền tảng họp trực tuyến và webinar phổ biến, gói miễn phí họp nhóm 40 phút',
    excerpt: 'Zoom Workplace gồm họp video, webinar, phòng chờ, chia phòng thảo luận, ghi hình và trợ lý AI tóm tắt cuộc họp, được dùng rộng rãi cho sự kiện online và lớp học.',
    category: 'PR, Sự kiện & Influencer Marketing',
    categorySlug: 'pr-event-influencer',
    pricing: 'Freemium',
    pricingDetail: 'Gói Basic miễn phí: họp nhóm tối đa 40 phút, 100 người tham gia, ghi hình trên máy. Pro $16,99/tháng khi trả tháng (giá trả năm theo các nguồn tổng hợp dao động $13,33–$14,16/tháng): họp tới 30 giờ, 10 GB lưu trữ đám mây. Chưa đọc trực tiếp trang giá Zoom.',
    level: 'Cơ bản',
    officialUrl: 'https://www.zoom.com/',
    tags: ['Video Meetings', 'Webinar', 'Online Events', 'AI Companion'],
    whatIsIt: 'Zoom Workplace là bộ công cụ cộng tác của Zoom gồm họp video, chat, whiteboard, webinar và sự kiện, kèm AI Companion tóm tắt cuộc họp, gợi ý việc cần làm.',
    bestFor: 'Sinh viên tổ chức talkshow, workshop online cho CLB; nhóm làm đồ án họp trực tuyến. Livestream đa nền tảng nên kết hợp StreamYard hoặc Restream.',
    platforms: 'Windows, macOS, Linux, iOS, Android, Web',
    vietnameseSupport: 'Giao diện có tiếng Việt.',
    studentPerk: 'Gói Basic miễn phí; nhiều trường cấp tài khoản Zoom giáo dục không giới hạn 40 phút cho sinh viên, hãy hỏi phòng CNTT.',
    useCases: [
      'Tổ chức workshop online cho 100 người với phòng chờ và Q&A.',
      'Chia breakout rooms để thảo luận nhóm trong sự kiện.',
      'Ghi hình buổi talkshow để cắt clip đăng mạng xã hội.'
    ],
    quickSteps: [
      'Đăng ký tài khoản Zoom (hoặc đăng nhập bằng tài khoản trường).',
      'Lên lịch cuộc họp, bật phòng chờ và mật khẩu.',
      'Chia sẻ link đăng ký cho người tham gia.',
      'Ghi hình và dùng AI Companion để tóm tắt sau sự kiện (gói trả phí).'
    ],
    pros: [
      'Ổn định, quen thuộc với hầu hết người tham gia.',
      'Nhiều công cụ tương tác cho sự kiện.'
    ],
    limitations: 'Gói miễn phí giới hạn 40 phút cho họp nhóm; webinar quy mô lớn cần mua thêm.',
    studentTip: 'Với sự kiện online của CLB, hãy chia thành các phiên dưới 40 phút nếu dùng gói miễn phí, hoặc mượn tài khoản Zoom của khoa. Luôn bật phòng chờ để tránh người lạ phá rối.',
    alternatives: [
      { name: 'StreamYard', slug: 'streamyard', comparison: 'StreamYard mạnh về livestream lên Facebook, YouTube; Zoom mạnh về họp tương tác hai chiều.' },
      { name: 'Luma', slug: 'luma-events', comparison: 'Luma quản lý đăng ký sự kiện và gửi nhắc lịch; Zoom là nơi diễn ra phiên họp.' }
    ],
    faqs: [
      { q: 'Zoom miễn phí họp được bao lâu?', a: 'Gói Basic cho họp nhóm tối đa 40 phút với tối đa 100 người tham gia.' },
      { q: 'Zoom Pro giá bao nhiêu?', a: 'Khoảng $16,99/tháng khi trả theo tháng, rẻ hơn khi trả theo năm.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 628,
    slug: 'restream',
    name: 'Restream',
    tagline: 'Livestream cùng lúc lên YouTube, Facebook, TikTok, LinkedIn từ trình duyệt',
    excerpt: 'Restream cho phép phát trực tiếp đồng thời lên nhiều nền tảng, có studio trên trình duyệt mời khách mời, chèn logo, banner và gom bình luận từ các kênh vào một nơi.',
    category: 'PR, Sự kiện & Influencer Marketing',
    categorySlug: 'pr-event-influencer',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free: phát tới 2 kênh, Studio có logo Restream và tối đa 720p. Các gói trả phí có số liệu không thống nhất giữa các nguồn (ví dụ Standard ~$19/tháng, Professional ~$49/tháng theo một nguồn; nguồn khác ghi bậc giá khác), nên kiểm tra trang giá chính thức. Từ 02/2026, phát video quay sẵn (Upload & Stream) là tiện ích trả phí riêng với tài khoản mới.',
    level: 'Cơ bản',
    officialUrl: 'https://restream.io/',
    tags: ['Multistreaming', 'Live Video', 'Online Events', 'Browser Studio'],
    whatIsIt: 'Restream là nền tảng multistreaming giúp phát một buổi livestream lên nhiều nền tảng cùng lúc, kèm Restream Studio trên trình duyệt để mời khách, chia sẻ màn hình, thêm đồ họa thương hiệu và gom bình luận.',
    bestFor: 'CLB, sự kiện sinh viên muốn livestream đồng thời lên Facebook Page và YouTube; nhà sáng tạo nội dung đa kênh.',
    platforms: 'Web Browser, kết nối OBS và phần mềm phát sóng khác',
    vietnameseSupport: 'Giao diện tiếng Anh.',
    studentPerk: 'Gói Free phát được 2 kênh cùng lúc, đủ cho Facebook Page và YouTube của CLB.',
    useCases: [
      'Livestream lễ trao giải cuộc thi lên Facebook và YouTube cùng lúc.',
      'Tổ chức talkshow online mời diễn giả tham gia qua link trình duyệt.',
      'Gom bình luận từ hai nền tảng để MC trả lời trên sóng.'
    ],
    quickSteps: [
      'Đăng ký Restream và kết nối 2 kênh phát.',
      'Mở Restream Studio, mời khách mời qua link.',
      'Thêm logo, banner và nền.',
      'Bấm Go Live và theo dõi bình luận hợp nhất.'
    ],
    pros: [
      'Không cần cài phần mềm, dễ cho người mới.',
      'Gom bình luận đa kênh rất tiện khi dẫn chương trình.'
    ],
    limitations: 'Gói miễn phí có logo Restream và giới hạn 720p; bảng giá trả phí thay đổi và không thống nhất giữa các nguồn.',
    studentTip: 'Luôn chạy thử livestream riêng tư (unlisted) trước sự kiện 1 ngày để kiểm tra âm thanh, mạng và đồ họa.',
    alternatives: [
      { name: 'StreamYard', slug: 'streamyard', comparison: 'StreamYard cũng là studio trên trình duyệt, giao diện rất đơn giản; Restream mạnh về phát đa kênh và gom bình luận.' }
    ],
    faqs: [
      { q: 'Restream miễn phí phát được mấy kênh?', a: 'Gói Free phát đồng thời tới 2 kênh, Studio có logo Restream và tối đa 720p.' },
      { q: 'Restream có phát lên TikTok được không?', a: 'Restream hỗ trợ nhiều nền tảng; với TikTok cần tài khoản đủ điều kiện livestream và stream key của TikTok.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 629,
    slug: 'riverside-fm',
    name: 'Riverside',
    tagline: 'Ghi hình podcast và phỏng vấn từ xa chất lượng studio, mỗi người một track riêng',
    excerpt: 'Riverside ghi âm và ghi hình từng người tham gia ngay trên máy của họ tới 4K, tách track riêng, rồi biên tập bằng văn bản và tạo clip ngắn bằng AI.',
    category: 'PR, Sự kiện & Influencer Marketing',
    categorySlug: 'pr-event-influencer',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Theo trang giá chính thức (12/2026): không có gói miễn phí, dùng thử 14 ngày (cần thẻ) cho Pro, Grow, Webinar. Trả tháng $29 / $39 / $99; trả năm $24 / $34 / $79 mỗi tháng. Business báo giá riêng. Lưu ý một số trang cũ còn nhắc gói miễn phí 2 giờ, nay không còn.',
    level: 'Trung bình',
    officialUrl: 'https://riverside.com/',
    tags: ['Podcast Recording', 'Remote Interview', 'Video Podcast', 'AI Clips'],
    whatIsIt: 'Riverside là nền tảng ghi hình podcast và phỏng vấn từ xa, ghi trực tiếp trên thiết bị của từng người (local recording) nên chất lượng không phụ thuộc đường truyền, kèm trình biên tập dựa trên văn bản, công cụ tạo clip AI và webinar.',
    bestFor: 'Sinh viên làm podcast thương hiệu, phỏng vấn chuyên gia ở xa cho nghiên cứu hoặc chương trình; team truyền thông cần video podcast chất lượng cao. Ghi họp nhóm thông thường dùng Zoom là đủ.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Giao diện tiếng Anh; chép lời tự động hỗ trợ nhiều ngôn ngữ, nên kiểm tra chất lượng tiếng Việt.',
    studentPerk: 'Tận dụng 14 ngày dùng thử để ghi trọn một mùa podcast ngắn cho dự án.',
    useCases: [
      'Ghi podcast phỏng vấn cựu sinh viên làm marketing ở nước ngoài.',
      'Cắt đoạn phỏng vấn thành clip dọc bằng AI để đăng TikTok, Reels.',
      'Biên tập nhanh bằng cách xóa chữ trong bản chép lời.'
    ],
    quickSteps: [
      'Đăng ký dùng thử và tạo studio.',
      'Gửi link mời khách, kiểm tra micro và camera.',
      'Ghi hình, mỗi người được lưu một track riêng.',
      'Dùng Editor và Magic Clips để xuất video dài và clip ngắn.'
    ],
    pros: [
      'Chất lượng ghi hình cao kể cả khi mạng yếu.',
      'Track riêng từng người giúp hậu kỳ dễ dàng.'
    ],
    limitations: 'Không còn gói miễn phí; dùng thử cần thẻ thanh toán; bảng giá giữa các trang của Riverside từng không thống nhất.',
    studentTip: 'Nhớ hủy gia hạn trước khi hết 14 ngày dùng thử nếu không định trả phí, và tải toàn bộ file gốc về máy để không mất dữ liệu.',
    alternatives: [
      { name: 'StreamYard', slug: 'streamyard', comparison: 'StreamYard mạnh về livestream; Riverside mạnh về ghi hình chất lượng cao để hậu kỳ.' },
      { name: 'Descript', slug: 'descript', comparison: 'Descript mạnh về biên tập bằng văn bản; Riverside mạnh ở khâu ghi hình từ xa.' }
    ],
    faqs: [
      { q: 'Riverside còn gói miễn phí không?', a: 'Theo trang giá chính thức tháng 12/2026, không còn gói miễn phí; chỉ có dùng thử 14 ngày cho các gói trả phí.' },
      { q: 'Vì sao Riverside ghi hình đẹp hơn Zoom?', a: 'Riverside ghi trực tiếp trên máy từng người rồi tải lên dần, nên video không bị giảm chất lượng theo đường truyền như khi ghi qua cuộc gọi.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 630,
    slug: 'meltwater',
    name: 'Meltwater',
    tagline: 'Nền tảng theo dõi truyền thông và mạng xã hội cho PR doanh nghiệp: báo chí, social listening, KOL',
    excerpt: 'Meltwater theo dõi nhắc đến thương hiệu trên báo chí, mạng xã hội, podcast, phân tích cảm xúc, quản lý quan hệ báo chí và influencer, đồng thời là đối tác dữ liệu của báo cáo Digital toàn cầu.',
    category: 'PR, Sự kiện & Influencer Marketing',
    categorySlug: 'pr-event-influencer',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Không công bố giá niêm yết, báo giá theo nhu cầu. Mức khởi điểm tham khảo theo blog Meltwater (12/2026): khoảng $10.000/năm (Starter), $25.000/năm (Pro), $130.000/năm (Enterprise). Có buổi demo miễn phí.',
    level: 'Nâng cao',
    officialUrl: 'https://www.meltwater.com/',
    tags: ['Media Monitoring', 'Social Listening', 'PR Analytics', 'Enterprise'],
    whatIsIt: 'Meltwater là nền tảng media intelligence cho doanh nghiệp, gồm theo dõi tin tức và mạng xã hội, phân tích cảm xúc và mức độ thảo luận, cơ sở dữ liệu nhà báo, quản lý influencer và báo cáo hiệu quả PR.',
    bestFor: 'Sinh viên thực tập tại agency PR hoặc phòng truyền thông tập đoàn đa quốc gia, nơi Meltwater là công cụ chuẩn. Doanh nghiệp vừa và nhỏ tại Việt Nam thường dùng giải pháp social listening nội địa.',
    platforms: 'Web Browser, Mobile App',
    vietnameseSupport: 'Có theo dõi nguồn tin tiếng Việt; giao diện tiếng Anh. Độ phủ báo chí và mạng xã hội Việt Nam nên kiểm tra khi demo.',
    studentPerk: 'Blog và báo cáo miễn phí của Meltwater (đồng tác giả bộ Digital Report với We Are Social) là tài liệu học PR và social media chất lượng.',
    useCases: [
      'Theo dõi khủng hoảng truyền thông: lượng nhắc đến và cảm xúc theo giờ.',
      'Đo hiệu quả thông cáo báo chí qua số bài đăng lại và phạm vi tiếp cận.',
      'Tìm nhà báo và KOL phù hợp lĩnh vực để gửi thông tin.'
    ],
    quickSteps: [
      'Đăng ký demo trên website Meltwater.',
      'Thiết lập truy vấn theo dõi (tên thương hiệu, đối thủ, từ khóa ngành).',
      'Xem dashboard nhắc đến, cảm xúc, nguồn tin.',
      'Xuất báo cáo PR định kỳ cho ban lãnh đạo.'
    ],
    pros: [
      'Độ phủ nguồn tin toàn cầu rất rộng.',
      'Kết hợp theo dõi báo chí, mạng xã hội và quản lý quan hệ truyền thông.'
    ],
    limitations: 'Chi phí rất cao, chỉ phù hợp doanh nghiệp lớn; hợp đồng thường theo năm.',
    studentTip: 'Khi viết về đo lường PR, nhắc tới các chỉ số Meltwater dùng (Share of Voice, Sentiment, Reach) và so sánh với cách làm thủ công bằng Google Alerts để thấy giá trị của công cụ chuyên nghiệp.',
    alternatives: [
      { name: 'Brand24', slug: 'brand24', comparison: 'Brand24 rẻ hơn nhiều và có gói cho cá nhân; Meltwater phủ báo chí toàn cầu và có cơ sở dữ liệu nhà báo.' },
      { name: 'Muck Rack', slug: 'muck-rack', comparison: 'Muck Rack chuyên quan hệ báo chí; Meltwater rộng hơn với cả social listening và influencer.' }
    ],
    faqs: [
      { q: 'Meltwater giá bao nhiêu?', a: 'Meltwater không công bố giá niêm yết. Theo blog của hãng, mức khởi điểm khoảng $10.000/năm và tăng theo tính năng, số người dùng.' },
      { q: 'Meltwater có theo dõi báo chí Việt Nam không?', a: 'Có theo dõi nguồn tin tiếng Việt; mức độ phủ cụ thể nên kiểm tra khi đăng ký demo.' }
    ],
    verifiedAt: '2026-12-09'
  },

  // ───────────── B2B Outbound, CDP & Retention ─────────────
  {
    id: 631,
    slug: 'snov-io',
    name: 'Snov.io',
    tagline: 'Tìm và xác minh email doanh nghiệp, gửi chuỗi email cold outreach với gói dùng thử không hết hạn',
    excerpt: 'Snov.io gồm công cụ tìm email theo tên miền, xác minh email, tiện ích LinkedIn, chuỗi email tự động có theo dõi và CRM bán hàng đơn giản.',
    category: 'B2B Outbound, CDP & Retention',
    categorySlug: 'b2b-cdp-retention',
    pricing: 'Freemium',
    pricingDetail: 'Gói Trial miễn phí không hết hạn: 50 credit và 100 người nhận mỗi tháng (không có công cụ hàng loạt, xuất file, API). Starter $39/tháng ($29,25 khi trả năm, giảm 25%); các gói Pro từ $99/tháng. Giá theo nguồn tổng hợp, hai nguồn khớp nhau; chưa đọc trực tiếp snov.io/pricing.',
    level: 'Trung bình',
    officialUrl: 'https://snov.io/',
    tags: ['Email Finder', 'Cold Email', 'Lead Generation', 'Sales Automation'],
    whatIsIt: 'Snov.io là nền tảng tự động hóa bán hàng B2B, giúp tìm email liên hệ theo tên miền công ty hoặc hồ sơ LinkedIn, xác minh email hợp lệ, gửi chuỗi email cá nhân hóa có theo dõi mở/trả lời và quản lý pipeline đơn giản.',
    bestFor: 'Sinh viên thực tập sales/marketing B2B, freelancer tìm khách hàng, startup tự làm outbound. Cần tuân thủ quy định chống thư rác và bảo vệ dữ liệu cá nhân.',
    platforms: 'Web Browser, Chrome Extension',
    vietnameseSupport: 'Giao diện tiếng Anh; dữ liệu liên hệ doanh nghiệp Việt Nam hạn chế hơn các thị trường phương Tây.',
    studentPerk: 'Gói Trial miễn phí không hết hạn với 50 credit mỗi tháng đủ để thực hành tìm và xác minh email.',
    useCases: [
      'Tìm email phòng marketing của 30 công ty mục tiêu để mời tài trợ sự kiện CLB.',
      'Xác minh danh sách email trước khi gửi để giảm tỉ lệ email lỗi.',
      'Gửi chuỗi 3 email giới thiệu dịch vụ freelance có theo dõi phản hồi.'
    ],
    quickSteps: [
      'Đăng ký tài khoản miễn phí và cài tiện ích Chrome.',
      'Tìm email theo tên miền công ty hoặc trên hồ sơ LinkedIn.',
      'Xác minh email trước khi đưa vào danh sách.',
      'Tạo chuỗi email cá nhân hóa và theo dõi phản hồi.'
    ],
    pros: [
      'Gói miễn phí không giới hạn thời gian.',
      'Gộp tìm email, xác minh và gửi chuỗi trong một công cụ.'
    ],
    limitations: 'Dữ liệu doanh nghiệp Việt Nam mỏng; gửi email lạnh hàng loạt dễ bị đánh dấu spam và phải tuân thủ quy định về dữ liệu cá nhân.',
    studentTip: 'Email xin tài trợ hiệu quả nhất là email cá nhân hóa ngắn gọn gửi đúng người. Hãy dùng Snov.io để tìm đúng người, nhưng tự viết từng email thay vì gửi hàng loạt.',
    alternatives: [
      { name: 'Hunter.io', slug: 'hunter-io', comparison: 'Hunter chuyên tìm và xác minh email với giao diện đơn giản; Snov.io có thêm chuỗi email và CRM.' },
      { name: 'Apollo.io', slug: 'apollo-io', comparison: 'Apollo có cơ sở dữ liệu liên hệ lớn hơn và lọc theo chức danh; Snov.io gọn và rẻ hơn ở gói đầu.' }
    ],
    faqs: [
      { q: 'Snov.io có miễn phí không?', a: 'Có gói Trial miễn phí không hết hạn với 50 credit và 100 người nhận mỗi tháng.' },
      { q: 'Dùng Snov.io gửi email lạnh có hợp pháp không?', a: 'Cần tuân thủ quy định về thư rác và bảo vệ dữ liệu cá nhân của từng quốc gia (tại Việt Nam có Nghị định 13/2023 và các quy định liên quan): gửi đúng đối tượng, có lý do chính đáng và cho phép từ chối nhận.' }
    ],
    verifiedAt: '2026-12-09'
  },

  // ───────────── Công cụ Việt Nam ─────────────
  {
    id: 632,
    slug: 'cuc-thong-ke-nso',
    name: 'Cục Thống kê (NSO) – Niên giám & Số liệu Thống kê Việt Nam',
    tagline: 'Nguồn số liệu chính thức về dân số, thu nhập, bán lẻ, tiêu dùng của Việt Nam, miễn phí',
    excerpt: 'Cổng thông tin của Cục Thống kê (Bộ Tài chính, trước đây là Tổng cục Thống kê – GSO) công bố niên giám thống kê, báo cáo kinh tế xã hội hằng tháng, quý và số liệu dân số, bán lẻ, chỉ số giá tiêu dùng.',
    category: 'Công cụ Việt Nam (Make-in-VN)',
    categorySlug: 'vietnam-martech',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Tra cứu và tải niên giám, báo cáo, số liệu miễn phí trên nso.gov.vn. Niên giám thống kê 2025 đã được công bố (07/2026).',
    level: 'Cơ bản',
    officialUrl: 'https://www.nso.gov.vn/',
    tags: ['Official Statistics', 'Vietnam Market Data', 'Secondary Research', 'Demographics'],
    whatIsIt: 'Cục Thống kê (NSO) là cơ quan thống kê quốc gia của Việt Nam. Cổng nso.gov.vn công bố Niên giám thống kê, báo cáo tình hình kinh tế xã hội định kỳ, kết quả điều tra dân số, mức sống hộ gia đình, doanh thu bán lẻ hàng hóa dịch vụ và chỉ số giá tiêu dùng (CPI).',
    bestFor: 'Mọi sinh viên cần số liệu vĩ mô chính thức cho phân tích PESTEL, ước tính quy mô thị trường (TAM/SAM/SOM) và khóa luận.',
    platforms: 'Web Browser (tải PDF, Excel)',
    vietnameseSupport: '100% tiếng Việt, có bản tiếng Anh cho nhiều ấn phẩm.',
    studentPerk: 'Toàn bộ niên giám và báo cáo miễn phí, là nguồn có độ tin cậy cao nhất để trích dẫn số liệu vĩ mô Việt Nam.',
    useCases: [
      'Lấy dân số theo tỉnh và độ tuổi để ước tính quy mô thị trường mục tiêu.',
      'Trích tổng mức bán lẻ hàng hóa và doanh thu dịch vụ tiêu dùng cho phần phân tích ngành.',
      'Dùng chỉ số CPI để giải thích xu hướng giá và hành vi chi tiêu.'
    ],
    quickSteps: [
      'Truy cập nso.gov.vn, mở mục Số liệu thống kê hoặc Ấn phẩm.',
      'Tải Niên giám thống kê năm gần nhất (PDF/Excel).',
      'Chọn bảng số liệu cần dùng và ghi số trang, số bảng.',
      'Trích dẫn đúng tên cơ quan và năm xuất bản.'
    ],
    pros: [
      'Nguồn chính thức, độ tin cậy cao khi trích dẫn học thuật.',
      'Miễn phí, có cả file Excel để xử lý.'
    ],
    limitations: 'Niên giám thường công bố chậm khoảng nửa năm; số liệu ở mức vĩ mô, không chi tiết theo nhãn hàng; tên cơ quan đã đổi nên cần trích dẫn đúng thời điểm.',
    studentTip: 'Từ 2025, Tổng cục Thống kê được tổ chức lại thành Cục Thống kê thuộc Bộ Tài chính. Khi trích dẫn, ghi đúng tên cơ quan tại thời điểm ấn phẩm được phát hành để tránh nhầm lẫn.',
    alternatives: [
      { name: 'DataReportal', slug: 'datareportal', comparison: 'DataReportal chuyên số liệu Internet và mạng xã hội; Cục Thống kê có số liệu kinh tế, dân số, bán lẻ chính thức.' },
      { name: 'Statista', slug: 'statista', comparison: 'Statista tổng hợp nhiều nguồn quốc tế, phần lớn trả phí; Cục Thống kê là nguồn gốc chính thức và miễn phí.' }
    ],
    faqs: [
      { q: 'Tải Niên giám thống kê Việt Nam ở đâu?', a: 'Trên cổng nso.gov.vn của Cục Thống kê, mục Ấn phẩm hoặc Số liệu thống kê; Niên giám 2025 đã được công bố.' },
      { q: 'Tổng cục Thống kê (GSO) và Cục Thống kê (NSO) khác nhau thế nào?', a: 'Đây là cùng một cơ quan thống kê quốc gia. Sau khi sắp xếp bộ máy năm 2025, Tổng cục Thống kê được tổ chức lại thành Cục Thống kê thuộc Bộ Tài chính.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 633,
    slug: 'wipo-global-brand-database',
    name: 'WIPO Global Brand Database (Tra cứu nhãn hiệu)',
    tagline: 'Tra cứu miễn phí nhãn hiệu đã đăng ký trên thế giới để kiểm tra trùng tên, logo trước khi đặt thương hiệu',
    excerpt: 'Cơ sở dữ liệu nhãn hiệu toàn cầu của Tổ chức Sở hữu Trí tuệ Thế giới (WIPO) cho phép tìm theo tên, hình ảnh logo, chủ sở hữu và nhóm hàng hóa, dịch vụ trên dữ liệu của nhiều quốc gia.',
    category: 'Công cụ Việt Nam (Make-in-VN)',
    categorySlug: 'vietnam-martech',
    pricing: 'Miễn phí 100%',
    pricingDetail: 'Tra cứu miễn phí. Kết quả tra cứu chỉ mang tính tham khảo; khi đăng ký nhãn hiệu tại Việt Nam cần tra cứu lại trên hệ thống của Cục Sở hữu trí tuệ hoặc qua đơn vị đại diện sở hữu công nghiệp.',
    level: 'Cơ bản',
    officialUrl: 'https://branddb.wipo.int/',
    tags: ['Trademark Search', 'Brand Naming', 'Intellectual Property', 'Branding'],
    whatIsIt: 'WIPO Global Brand Database là cơ sở dữ liệu nhãn hiệu miễn phí do WIPO vận hành, tổng hợp hồ sơ nhãn hiệu từ các cơ quan sở hữu trí tuệ quốc gia và hệ thống Madrid, cho phép tìm theo chữ, hình ảnh logo, nhóm Nice và quốc gia.',
    bestFor: 'Sinh viên đặt tên thương hiệu cho dự án khởi nghiệp, cuộc thi marketing hoặc đồ án xây dựng thương hiệu cần kiểm tra trùng lặp sơ bộ.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Giao diện tiếng Anh và nhiều ngôn ngữ; tìm được nhãn hiệu chữ tiếng Việt.',
    studentPerk: 'Miễn phí, có tìm kiếm bằng hình ảnh để kiểm tra logo tương tự.',
    useCases: [
      'Kiểm tra tên thương hiệu đề xuất cho dự án khởi nghiệp có trùng nhãn hiệu đã đăng ký không.',
      'Tải logo lên để tìm các logo tương tự trong cùng nhóm sản phẩm.',
      'Nghiên cứu danh mục nhãn hiệu của đối thủ cạnh tranh.'
    ],
    quickSteps: [
      'Truy cập branddb.wipo.int.',
      'Nhập tên thương hiệu hoặc tải ảnh logo.',
      'Lọc theo quốc gia (Việt Nam) và nhóm Nice của sản phẩm.',
      'Ghi lại kết quả và tra cứu lại với Cục Sở hữu trí tuệ trước khi nộp đơn.'
    ],
    pros: [
      'Miễn phí, dữ liệu nhiều quốc gia trong một nơi.',
      'Tìm kiếm bằng hình ảnh logo rất hữu ích.'
    ],
    limitations: 'Dữ liệu từ từng quốc gia có độ trễ và có thể chưa đầy đủ; không thay thế được tra cứu chính thức tại Cục Sở hữu trí tuệ Việt Nam.',
    studentTip: 'Trong đồ án xây dựng thương hiệu, thêm một mục "Kiểm tra khả năng bảo hộ" với ảnh chụp kết quả tra cứu và nhóm Nice dự kiến đăng ký. Hội đồng sẽ đánh giá cao sự chuyên nghiệp này.',
    alternatives: [
      { name: 'Brands Vietnam', slug: 'brands-vietnam', comparison: 'Brands Vietnam là cộng đồng và kho kiến thức thương hiệu; WIPO Global Brand Database là công cụ tra cứu nhãn hiệu đã đăng ký.' }
    ],
    faqs: [
      { q: 'Tra cứu trên WIPO có đủ để đăng ký nhãn hiệu tại Việt Nam không?', a: 'Không. Đây là bước kiểm tra sơ bộ. Trước khi nộp đơn, nên tra cứu trên hệ thống của Cục Sở hữu trí tuệ hoặc nhờ đơn vị đại diện sở hữu công nghiệp.' },
      { q: 'Nhóm Nice là gì?', a: 'Là bảng phân loại quốc tế hàng hóa và dịch vụ gồm 45 nhóm; nhãn hiệu được bảo hộ theo nhóm đã đăng ký, nên cần lọc đúng nhóm khi tra cứu.' }
    ],
    verifiedAt: '2026-12-09'
  }
];
