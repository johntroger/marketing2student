import type { MarketingCaseStudy } from '../../types';

export const batch5BCases: MarketingCaseStudy[] = [
  {
    id: 45,
    slug: 'luckin-coffee-2020-2023-hoi-sinh-du-lieu-moutai-latte',
    title: 'Luckin Coffee (2020 – 2023) — Hồi sinh hậu khủng hoảng bằng mô hình App-Only & Cú nổ 5,42 triệu ly Moutai Latte',
    titleEn: 'Luckin Coffee (2020–2023) — Post-Scandal Turnaround via App-Only Retail & 5.42M-Cup Moutai Latte',
    brand: 'Luckin Coffee',
    countryOrRegion: 'Trung Quốc (Châu Á)',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'turnaround',
    eraOrYear: '2020 – 2023',
    milestoneYear: 2023,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Data-Driven Product R&D',
      'App-Only Pickup & Dynamic Couponing',
      'Cross-Industry Co-Branding (Luckin x Moutai)',
      'Post-Crisis Operational Turnaround',
    ],
    headlineMetric: 'Bán 5,42 triệu ly Moutai Latte (>100 triệu NDT) chỉ trong ngày đầu ra mắt (09/2023)',
    headlineMetricEn: 'Sold 5.42M Moutai Latte cups (>100M RMB) on day one (Sept 2023)',
    keyMetrics: [
      { label: 'Kỷ lục ngày 04/09/2023', value: '5,42 triệu ly', note: 'Doanh thu vượt 100 triệu NDT (~$13,7M) chỉ trong 1 ngày' },
      { label: 'Hạ tầng đặt hàng', value: '100% App / Mini-app', note: 'Không thu ngân tiền mặt, tối ưu mặt bằng nhỏ lấy mang đi' },
      { label: 'Đổi mới sản phẩm', value: '100+ món mới/năm', note: 'R&D dựa trên dữ liệu vị giác từng khu vực (Coconut, Moutai...)' },
    ],
    executiveSummary:
      'Sau bê bối kế toán nghiêm trọng năm 2020 khiến hãng bị hủy niêm yết khỏi sàn Nasdaq, ít ai tin Luckin Coffee có thể sống sót. Thế nhưng ban điều hành mới tái cấu trúc triệt để, tận dụng mô hình 100% đặt qua App, mặt bằng ki-ốt tinh gọn và R&D đồ uống dựa trên dữ liệu — đỉnh cao là màn bắt tay cùng rượu quý Kweichow Moutai bán 5,42 triệu ly trong ngày đầu tiên tháng 9/2023.',
    executiveSummaryEn:
      'Following a 2020 accounting scandal and Nasdaq delisting, Luckin Coffee rebuilt around app-only pick-up kiosks and data-driven beverage R&D—culminating in its September 2023 Kweichow Moutai Latte collab that sold 5.42M cups on day one.',
    contextHtml: `
      <p>Năm 2020, Luckin Coffee rơi vào khủng hoảng sinh tồn sau bê bối thổi phồng doanh số và bị hủy niêm yết trên sàn Nasdaq. Thay vì đóng cửa, đội ngũ tái cấu trúc giữ lại tài sản giá trị nhất của hãng: <strong>hệ thống dữ liệu đặt hàng qua ứng dụng di động</strong> và mạng lưới điểm bán nhỏ gọn chuyên phục vụ mang đi (Pick-up Store) có chi phí thuê rẻ hơn nhiều so với Starbucks.</p>
    `,
    insightAnatomy: {
      observation:
        'Người trẻ thành thị thích uống cà phê pha vị sáng tạo (Latte dừa, Latte phô mai) mỗi ngày với giá hợp lý và thích chia sẻ những món đồ uống "độc lạ" lên mạng xã hội.',
      tension:
        'Rượu Mao Đài (Kweichow Moutai) là biểu tượng xa xỉ của giới trung niên tại các bàn tiệc chính thức — quá đắt và quá nặng để người trẻ Gen Z thử tiếp cận.',
      consumerTruth:
        'Khi kết hợp một thương hiệu cà phê đại chúng năng động với một biểu tượng xa xỉ quốc dân ở mức giá dễ tiếp cận (~19 NDT qua mã giảm giá ngày đầu), món đồ uống biến thành <em>"Ngụm Mao Đài đầu tiên của giới trẻ"</em> mang tính xã hội cực cao.',
    },
    cmoDilemma: {
      situationPrompt:
        'Để giữ đà tăng trưởng sau khi tái cấu trúc và vượt qua đối thủ lâu năm Starbucks về số lượng cửa hàng tại nội địa, Luckin nên đầu tư vào đâu?',
      options: [
        {
          id: 'A',
          label: 'Thuê mặt bằng rộng 300m² làm quán ngồi sang trọng giống hệt Starbucks và giữ nguyên menu cà phê Ý truyền thống',
          rationale:
            'Đánh mất lợi thế chi phí cố định thấp và đối đầu trực diện trên điểm mạnh không gian của Starbucks.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Giữ mô hình App-only mặt bằng nhỏ, dùng dữ liệu hành vi để liên tục tung sản phẩm lai tạo theo mùa và bắt tay Co-branding gây chấn động như Kweichow Moutai',
          rationale:
            'Chính xác! Màn kết hợp "Sauce-Flavored Latte" (hương rượu Mao Đài, nồng độ cồn dưới 0,5%) ngày 04/09/2023 giúp cả hai thương hiệu hưởng lợi: Luckin lập kỷ lục 5,42 triệu ly/ngày, còn Moutai trẻ hóa hình ảnh với Gen Z.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Ngừng phát triển món mới, chỉ bán cà phê đen đá giá rẻ',
          rationale:
            'Không tạo được lý do truyền thông mới trên WeChat/TikTok và dễ bị các chuỗi trà sữa hút mất khách trẻ.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Cỗ máy Tăng trưởng Dữ liệu & Co-Branding</h3>
      <ul>
        <li><strong>App-Only & Dynamic Pricing:</strong> 100% khách hàng đặt và thanh toán trên ứng dụng/Mini-program giúp Luckin nắm trọn dữ liệu tần suất uống, khẩu vị ngọt/béo của từng người dùng để phát mã giảm giá cá nhân hóa.</li>
        <li><strong>Data-Driven R&D:</strong> Biến chuỗi cà phê thành "phòng lab đồ uống" (từ <em>Coconut Cloud Latte</em> đến <em>Moutai Latte</em>) — đo lường phản ứng từng khu vực theo thời gian thực trước khi nhân rộng toàn quốc.</li>
        <li><strong>Win-Win Co-Branding:</strong> Bắt tay Kweichow Moutai giải quyết đồng thời hai bài toán: Luckin có doanh thu bùng nổ (100+ triệu NDT/ngày đầu), còn Moutai tiếp cận hàng chục triệu khách hàng trẻ.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tháng 9/2023, màn hợp tác Moutai Latte bán <strong>5,42 triệu ly</strong> và đạt doanh thu vượt <strong>100 triệu NDT (~$13,7 triệu USD)</strong> ngay ngày đầu ra mắt (theo Reuters & Bloomberg), đưa Luckin trở thành chuỗi cà phê có số lượng cửa hàng lớn nhất Trung Quốc vượt qua Starbucks tại thị trường này.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học Hai mặt:</strong> Sự hồi sinh vận hành từ 2020–2023 chứng minh sức mạnh của mô hình bán lẻ số hóa tinh gọn; tuy nhiên, lịch sử khủng hoảng quản trị năm 2020 mãi là lời nhắc nhở về tầm quan trọng của <strong>tính trung thực tài chính</strong> — không thành công Marketing nào được phép đánh đổi bằng số liệu ảo.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Cú ngã 2020 (Hủy niêm yết Nasdaq) & Tài sản còn lại của Luckin Coffee',
        'Slide 2: Mô hình App-Only Kiosk — Tối ưu mặt bằng & Dữ liệu hành vi 1st-party',
        'Slide 3: Co-Branding thế kỷ Luckin x Kweichow Moutai (09/2023) — 5,42 triệu ly ngày đầu',
        'Slide 4: Cơ chế "Affordable Luxury" (Hiệu ứng son môi) thu hút Gen Z',
        'Slide 5: Bài học kết hợp Data-Driven R&D với Đạo đức Quản trị Doanh nghiệp',
      ],
      discussionQuestions: [
        'Vì sao màn bắt tay giữa một hãng cà phê bình dân (Luckin) và một hãng rượu xa xỉ truyền thống (Moutai) lại tạo ra hiệu ứng Win-Win mạnh mẽ như vậy?',
        'Theo bạn, mô hình quán cà phê "100% đặt qua App không dùng tiền mặt" có những thuận lợi và trở ngại gì nếu áp dụng hoàn toàn tại Việt Nam?',
      ],
      apaReference:
        'Reuters & Bloomberg. (2023). Luckin Coffee’s Moutai-Flavored Latte Hits 5.42 Million Cups on Debut Day & Post-2020 Turnaround.',
    },
    sources: [
      {
        title: 'Luckin Coffee’s Moutai Latte Sells 5.42 Million Cups, Tops 100M Yuan on Day One',
        publisher: 'Reuters / World Coffee Portal / China Daily',
        year: '2023',
        url: 'https://www.reuters.com/',
      },
      {
        title: 'Inside Luckin Coffee’s Data-Driven Turnaround After 2020 Crisis',
        publisher: 'Bloomberg / Financial Times',
        year: '2023',
        url: 'https://www.bloomberg.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 46,
    slug: 'vinasoy-fami-chien-luoc-don-tam-diem-80-phan-tram-thi-phan',
    title: 'Vinasoy (Fami) — Chiến lược "Đơn tâm điểm" & Vị thế 80%+ thị phần sữa đậu nành bao bì giấy Việt Nam',
    titleEn: 'Vinasoy (Fami) — Single-Minded Focus Strategy Commanding 80%+ Packaged Soymilk Market Share',
    brand: 'Vinasoy (Fami)',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2005 – nay',
    milestoneYear: 2015,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Single-Minded Focus Strategy (Chiến lược Đơn tâm điểm)',
      'Niche Dominance (Thống lĩnh thị trường ngách)',
      'Emotional Positioning ("Nhà là nơi...")',
      'R&D & Agricultural Supply Chain',
    ],
    headlineMetric: 'Nắm giữ 80%+ thị phần sản lượng sữa đậu nành bao bì giấy tại Việt Nam (Kantar / Nielsen)',
    headlineMetricEn: 'Commanded 80%+ volume share of Vietnam’s packaged soymilk market (Kantar / Nielsen)',
    keyMetrics: [
      { label: 'Thị phần ngành hàng', value: '80% – 85%+', note: 'Thống lĩnh sữa đậu nành đóng hộp nhiều năm liền (Kantar / Nielsen)' },
      { label: 'Thương hiệu chủ lực', value: 'Fami', note: 'Liên tục nằm trong Top thương hiệu được chọn mua nhiều nhất (Brand Footprint)' },
      { label: 'Chiến lược lõi', value: '100% Đậu nành', note: 'Không dàn trải sang sữa bò tươi hay nước ngọt để dồn lực R&D' },
    ],
    executiveSummary:
      'Trong khi các ông lớn ngành sữa (Vinamilk, TH True Milk) chạy đua đa dạng hóa hàng chục danh mục từ sữa tươi, sữa chua đến phô mai, Vinasoy chọn chiến lược "Đơn tâm điểm" hiếm có: dồn toàn bộ nguồn lực từ vùng nguyên liệu, công nghệ ép hạt đến truyền thông cảm xúc ("Nhà là nơi...") chỉ cho hạt đậu nành — qua đó giữ vững hơn 80% thị phần sữa đậu nành bao bì giấy Việt Nam.',
    executiveSummaryEn:
      'While dairy giants diversified across dozens of categories, Vinasoy executed a disciplined single-minded focus strategy on soybeans—integrating agricultural R&D with warm family branding ("Home is where...") to hold over 80% of Vietnam’s packaged soymilk share.',
    contextHtml: `
      <p>Giai đoạn đầu thập niên 2000, ngành sữa nước tại Việt Nam bị chi phối bởi các tập đoàn sữa bò có quy mô vốn và trang trại khổng lồ. Một doanh nghiệp xuất phát từ Quảng Ngãi như Vinasoy (trực thuộc Đường Quảng Ngãi) sẽ rất khó cạnh tranh trực diện nếu cùng nhảy vào bán sữa bò tiệt trùng.</p>
    `,
    insightAnatomy: {
      observation:
        'Người Việt Nam từ nông thôn đến thành thị có truyền thống uống sữa đậu nành từ lâu đời, nhưng sữa đậu nành nấu thủ công ngoài chợ khó bảo quản và thiếu đảm bảo vệ sinh đồng nhất.',
      tension:
        'Các hãng sữa lớn coi sữa đậu nành chỉ là sản phẩm phụ bên lề sữa bò, không đầu tư sâu vào hương vị nguyên bản và câu chuyện thương hiệu riêng.',
      consumerTruth:
        'Sữa đậu nành không chỉ là thức uống dinh dưỡng thực vật lành tính — nó gắn liền với <strong>hương vị mộc mạc của gia đình Việt</strong> ("Nhà là nơi có Fami").',
    },
    cmoDilemma: {
      situationPrompt:
        'Khi doanh nghiệp của bạn đang chiếm hơn 70–80% thị phần sữa đậu nành đóng hộp, nhiều ý kiến đề xuất mở rộng ngay sang bán sữa bò tươi, trà đóng chai và nước tăng lực để tăng doanh thu. Bạn quyết định thế nào?',
      options: [
        {
          id: 'A',
          label: 'Dàn trải vốn sang làm sữa bò tươi và nước giải khát có ga để đối đầu trực diện với Vinamilk và Coca-Cola',
          rationale:
            'Phân tán nguồn lực R&D và ngân sách Marketing vào những sân chơi mà đối thủ đã nắm lợi thế quy mô áp đảo.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Kiên định chiến lược "Đơn tâm điểm" với dinh dưỡng thực vật/đậu nành: đào sâu vùng nguyên liệu, cải tiến công nghệ giữ trọn vị đậu tự nhiên (Fami Nguyên chất, Fami Canxi, Fami ít đường) và sở hữu tuyệt đối từ khóa "Nhà" trong tâm trí khách hàng',
          rationale:
            'Chính xác! Việc tập trung 100% vào một phân khúc giúp Vinasoy trở thành chuyên gia số 1 không thể thay thế trong ngành hàng sữa đậu nành bao bì giấy tại Việt Nam.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Cắt giảm ngân sách xây dựng thương hiệu, chỉ bán hàng không nhãn mác giá rẻ',
          rationale:
            'Đánh mất vị thế thương hiệu quốc dân trong báo cáo Brand Footprint của Kantar Worldpanel.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Trụ cột của Chiến lược Đơn tâm điểm</h3>
      <ul>
        <li><strong>Product Specialization (Chuyên môn hóa Tuyệt đối):</strong> Thành lập Trung tâm Nghiên cứu Ứng dụng Đậu nành Vinasoy (VSAC), chủ động từ giống đậu nành không biến đổi gen đến dây chuyền Tetra Pak, đa dạng hóa ngay bên trong ngách đậu nành (Nguyên chất, Canxi, Đường đen, Sữa hạt Veyo).</li>
        <li><strong>Emotional Branding ("Nhà là nơi..."):</strong> Chuỗi chiến dịch Fami gắn chặt với hình ảnh gia đình đầm ấm, giúp thương hiệu hiện diện tự nhiên trong tủ lạnh của hàng triệu hộ gia đình cả nông thôn lẫn thành thị.</li>
        <li><strong>Penetration Sâu rộng:</strong> Phủ kín kênh tiệm tạp hóa (GT) và siêu thị (MT) với mức giá bình dân dễ mua mỗi ngày.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Theo số liệu từ các tổ chức nghiên cứu thị trường uy tín (Kantar Worldpanel / Nielsen), Vinasoy nắm giữ khoảng <strong>80% đến trên 85% thị phần</strong> sản lượng sữa đậu nành bao bì giấy tại Việt Nam trong nhiều năm, và Fami liên tục nằm trong Top thương hiệu FMCG được chọn mua nhiều nhất (Brand Footprint).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Thách thức Đổi mới Khi Đã Chiếm 80%+ Thị phần:</strong> Khi một thương hiệu đã chiếm gần hết dung lượng của thị trường ngách hiện tại, tăng trưởng tiếp theo không thể chỉ đến từ việc giành thị phần của đối thủ nhỏ — họ buộc phải mở rộng định nghĩa ngành hàng từ <em>"Sữa đậu nành"</em> sang <em>"Dinh dưỡng thực vật (Plant-based / Sữa hạt Veyo)"</em> để đón tệp khách hàng trẻ hiện đại.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh ngành sữa Việt Nam & Quyết định chọn ngách Đậu nành của Vinasoy',
        'Slide 2: Giải phẫu Chiến lược "Đơn tâm điểm" (Single-Minded Focus)',
        'Slide 3: Lợi thế cạnh tranh từ R&D hạt đậu nành & Chuỗi cung ứng vùng nguyên liệu',
        'Slide 4: Định vị cảm xúc Fami — "Nhà là nơi..." & Kantar Brand Footprint',
        'Slide 5: Bài toán mở rộng từ Đậu nành sang Dinh dưỡng thực vật (Veyo)',
      ],
      discussionQuestions: [
        'So sánh ưu và nhược điểm giữa chiến lược "Đa dạng hóa danh mục" (Vinamilk) và chiến lược "Đơn tâm điểm" (Vinasoy)?',
        'Vì sao Vinasoy chọn khái niệm "Gia đình / Nhà" làm tài sản cảm xúc cho Fami thay vì chỉ nói về công dụng giảm cholesterol hay làm đẹp da?',
      ],
      apaReference:
        'Brands Vietnam, Kantar Worldpanel & Vinasoy. (2015–2023). Chiến lược đơn tâm điểm giúp Vinasoy nắm giữ trên 80% thị phần sữa đậu nành bao bì giấy tại Việt Nam.',
    },
    sources: [
      {
        title: 'Chiến lược đơn tâm điểm của Vinasoy (Fami) và vị thế 80%+ thị phần sữa đậu nành',
        publisher: 'Brands Vietnam / CafeF',
        year: '2018–2023',
        url: 'https://www.brandsvietnam.com/',
      },
      {
        title: 'Báo cáo Kantar Worldpanel Brand Footprint Việt Nam — Nhóm ngành Sữa & Đồ uống',
        publisher: 'Kantar Worldpanel / Vinasoy',
        year: '2022',
        url: 'https://vinasoy.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 47,
    slug: 'jc-penney-2012-ron-johnson-fair-and-square-tham-hoa-dinh-gia',
    title: 'JC Penney (2012) — Thảm họa Định giá "Fair and Square": Xóa bỏ khuyến mãi khiến doanh thu rơi tự do',
    titleEn: 'J.C. Penney (2012) — The "Fair and Square" Pricing Disaster: Why Eliminating Coupons Backfired',
    brand: 'J.C. Penney',
    countryOrRegion: 'Mỹ',
    industry: 'Bán lẻ & TMĐT',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '2012 – 2013',
    milestoneYear: 2012,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Pricing Psychology (Tâm lý học Định giá & Price Anchoring)',
      'High-Low Pricing vs. Everyday Low Pricing (EDLP)',
      'Loss of Dopamine / "Deal Hunting" Thrill',
      'Core Customer Alienation',
    ],
    headlineMetric: 'Doanh thu quý sụt hơn 20% & CEO Ron Johnson bị sa thải chỉ sau 17 tháng',
    headlineMetricEn: 'Quarterly revenue plunged >20% & CEO Ron Johnson was ousted after 17 months',
    keyMetrics: [
      { label: 'Chính sách 02/2012', value: 'Bỏ 100% Coupon', note: 'Thay giá niêm yết cao + giảm giá bằng "Giá thấp trung thực mỗi ngày"' },
      { label: 'Phản ứng thị trường', value: 'Doanh số giảm >20%', note: 'Khách hàng trung thành rời bỏ hàng loạt (HBR / WSJ)' },
      { label: 'Kết cục lãnh đạo', value: 'Sa thải sau 17 tháng', note: 'Ron Johnson rời ghế tháng 04/2013, hãng phải quay lại phát coupon' },
    ],
    executiveSummary:
      'Tháng 2/2012, cựu lãnh đạo lừng danh của Apple Store — Ron Johnson — lên làm CEO chuỗi bách hóa J.C. Penney và tung chiến lược "Fair and Square": xóa bỏ toàn bộ giá ảo, coupon và đợt sale cuối tuần để bán đúng một mức giá thấp trung thực. Kết quả là doanh thu rơi tự do hơn 20% vì khách hàng mất đi niềm vui tâm lý khi "săn được món hời".',
    executiveSummaryEn:
      'In Feb 2012, former Apple Store chief Ron Johnson replaced J.C. Penney’s coupons and sales with "Fair and Square" everyday low pricing. Sales plunged >20% because shoppers missed the psychological thrill of hunting bargains and anchored discounts.',
    contextHtml: `
      <p>Trước năm 2012, J.C. Penney vận hành theo mô hình định giá truyền thống của bách hóa Mỹ (High-Low Pricing): niêm yết chiếc áo giá $50 rồi phát coupon giảm giá còn $30 vào cuối tuần. Khi Ron Johnson (kiến trúc sư thành công của Apple Store) tiếp quản J.C. Penney, ông cho rằng trò "nâng giá lên rồi giảm xuống" là thiếu trung thực với khách hàng và quyết định xóa sổ hoàn toàn từ tháng 2/2012.</p>
    `,
    insightAnatomy: {
      observation:
        'Khách hàng trung thành của J.C. Penney thường xuyên cắt phiếu giảm giá trên báo và chờ các đợt Clearance để đi mua sắm cuối tuần.',
      tension:
        'Về mặt toán học, trả $30 theo giá niêm yết cố định (EDLP) bằng hệt trả $30 cho chiếc áo ghi giá gốc $50 giảm 40%. Nhưng bộ não con người không tính toán bằng toán học thuần túy.',
      consumerTruth:
        'Khách hàng săn sale không chỉ mua một chiếc áo — họ mua <strong>cảm giác chiến thắng (Dopamine) vì mình là người tiêu dùng thông minh đã săn được món hời giảm 40%</strong> nhờ điểm neo giá (Price Anchoring).',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn tiếp quản chuỗi bán lẻ bách hóa truyền thống đang sống nhờ khuyến mãi và coupon. Bạn muốn chuyển sang mô hình giá thấp minh bạch mỗi ngày ("Fair and Square"). Bạn sẽ triển khai thế nào?',
      options: [
        {
          id: 'A',
          label: 'Xóa bỏ ngay lập tức 100% coupon và các đợt giảm giá trên toàn hệ thống mà không thử nghiệm A/B Test trước ở vài cửa hàng',
          rationale:
            'Đây chính là sai lầm lịch sử của Ron Johnson năm 2012: sốc tâm lý khách hàng cốt lõi khiến lưu lượng vào cửa hàng và doanh số sụt giảm thảm hại.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Chạy thử nghiệm mô hình giá mới tại một cụm cửa hàng nhỏ trước để đo lường phản ứng khách hàng, đồng thời giữ các ưu đãi thành viên cốt lõi',
          rationale:
            'Nguyên tắc kiểm chứng dữ liệu an toàn trước khi thay đổi mô hình định giá toàn chuỗi.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Giữ nguyên cơ chế neo giá (Price Anchoring) và cải thiện trải nghiệm trưng bày sản phẩm bên trong cửa hàng từng bước',
          rationale:
            'Tránh làm tổn thương tệp khách hàng trung thành đang nuôi sống dòng tiền doanh nghiệp.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Bài học Kinh điển về Tâm lý học Định giá (Pricing Psychology)</h3>
      <ul>
        <li><strong>Hiệu ứng Neo giá (Price Anchoring):</strong> Khi bỏ mức giá gốc "$50" gạch ngang, chiếc áo giá cố định "$30" mất đi điểm tham chiếu để người mua cảm nhận rằng nó "đang rẻ".</li>
        <li><strong>Bẫy Áp dụng Chéo Ngành (Apple Store vs. Department Store):</strong> Khách mua iPhone tại Apple Store chấp nhận giá cố định vì tính độc quyền công nghệ; còn khách đi siêu thị bách hóa coi việc săn coupon là một thú vui tiêu dùng.</li>
        <li><strong>Bỏ rơi Tệp Khách hàng Cốt lõi:</strong> Thay đổi đồng thời cả giá cả lẫn thương hiệu hàng hóa quá nhanh khiến khách hàng cũ bỏ đi trong khi khách hàng trẻ mới chưa kịp đến.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Doanh số cùng cửa hàng sụt giảm hơn 20%, thua lỗ hàng tỷ USD và tháng 04/2013 Hội đồng Quản trị sa thải Ron Johnson chỉ sau 17 tháng cầm quyền (theo Wall Street Journal & Harvard Business Review), buộc hãng phải khôi phục lại coupon và các đợt sale.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Liên hệ Thực tế Sàn TMĐT Việt Nam 2026:</strong> Tại sao Shopee, TikTok Shop vẫn để giá gốc cao hơn rồi gắn nhãn "Flash Sale -35% + Voucher freeship"? Chính vì tâm lý <em>Price Anchoring</em> và niềm vui săn mã giảm giá từ bài học JC Penney vẫn chi phối hành vi chốt đơn hàng ngày!</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Ron Johnson (từ Apple Store) & Tham vọng cải tổ J.C. Penney năm 2012',
        'Slide 2: Mô hình High-Low Pricing vs. Fair & Square (EDLP)',
        'Slide 3: Giải phẫu Tâm lý học: Price Anchoring & Niềm vui săn Deal',
        'Slide 4: Hệ quả tài chính (>20% sụt doanh số) & Cú rút lui sau 17 tháng',
        'Slide 5: Ứng dụng bài học Neo giá trên các sàn TMĐT Việt Nam hiện nay',
      ],
      discussionQuestions: [
        'Tại sao cùng một mức giá cuối cùng là $30, khách hàng lại hào hứng mua "$50 giảm 40%" hơn là "Giá niêm yết cố định $30"?',
        'Bài học từ Ron Johnson cảnh báo điều gì khi một lãnh đạo giỏi mang công thức thành công từ ngành Công nghệ sang ngành Bán lẻ truyền thống?',
      ],
      apaReference:
        'Harvard Business School & The Wall Street Journal. (2012–2013). Ron Johnson’s "Fair and Square" Pricing Failure at J.C. Penney.',
    },
    sources: [
      {
        title: 'Pricing Failures at J.C. Penney: Why "Fair and Square" Backfired',
        publisher: 'Harvard Business School / The Wall Street Journal',
        year: '2013',
        url: 'https://www.wsj.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 48,
    slug: 'pepsi-kendall-jenner-2017-khung-hoang-pr-woke-washing',
    title: 'Pepsi x Kendall Jenner (2017) — Khủng hoảng PR "Woke-washing" & Lệnh gỡ quảng cáo trong chưa đầy 24 giờ',
    titleEn: 'Pepsi x Kendall Jenner (2017) — The "Woke-Washing" PR Crisis Pulled Within 24 Hours',
    brand: 'Pepsi',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '2017',
    milestoneYear: 2017,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Woke-Washing & Purpose Co-optation',
      'PR Crisis Management (Gỡ bỏ trong 24h)',
      'Cultural Sensitivity & Diverse Review',
      'In-House Agency Blindspot',
    ],
    headlineMetric: 'Bị chỉ trích dữ dội toàn cầu & buộc phải gỡ bỏ hoàn toàn chỉ sau chưa đầy 24 giờ',
    headlineMetricEn: 'Faced global backlash & pulled the ad completely in less than 24 hours',
    keyMetrics: [
      { label: 'Thời điểm khủng hoảng', value: '04/04/2017', note: 'Phát hành phim ngắn "Live for Now Moments Anthem"' },
      { label: 'Thời gian tồn tại', value: '< 24 giờ', note: 'PepsiCo rút quảng cáo & xin lỗi công khai ngày 05/04/2017' },
      { label: 'Nguyên nhân nội bộ', value: 'In-house Blindspot', note: 'Thiếu tiếng nói phản biện đa dạng khi sản xuất nội bộ' },
    ],
    executiveSummary:
      'Tháng 4/2017, Pepsi tung quảng cáo do studio nội bộ sản xuất với sự góp mặt của người mẫu Kendall Jenner: bước ra từ buổi chụp hình, đi vào đám đông biểu tình và đưa một lon Pepsi cho cảnh sát để... hóa giải mọi căng thẳng xã hội. Công chúng lập tức phẫn nộ vì sự tầm thường hóa các phong trào công lý thực tế ("Woke-washing"), buộc Pepsi phải gỡ bỏ toàn bộ chỉ sau chưa đầy 24 giờ.',
    executiveSummaryEn:
      'In April 2017, Pepsi’s in-house ad showed Kendall Jenner handing a soda to a police officer to magically resolve a protest. Slammed globally for trivializing real social justice movements ("woke-washing"), Pepsi pulled the ad in under 24 hours.',
    contextHtml: `
      <p>Giữa bối cảnh xã hội Mỹ năm 2016–2017 sục sôi các cuộc biểu tình bảo vệ quyền công dân và căng thẳng sắc tộc, nhiều tập đoàn lớn muốn kết nối với thế hệ Millennials bằng các thông điệp xã hội tiến bộ (Purpose-driven Marketing). Để tiết kiệm chi phí và tăng tốc độ, Pepsi giao chiến dịch lớn <em>"Live for Now Moments Anthem"</em> cho đội ngũ sáng tạo nội bộ (In-house Content Studio) thực hiện thay vì qua các agency độc lập giàu kinh nghiệm phản biện văn hóa.</p>
    `,
    insightAnatomy: {
      observation:
        'Giới trẻ Gen Z và Millennials quan tâm sâu sắc đến các vấn đề xã hội, bình đẳng và thích tham gia các phong trào cộng đồng.',
      tension:
        'Các phong trào đấu tranh xã hội thực tế thường gắn với những mất mát, xung đột nghiêm trọng — không phải một bữa tiệc âm nhạc vui vẻ nơi mọi người cầm biển khẩu hiệu chung chung "Join the Conversation".',
      consumerTruth:
        'Người tiêu dùng trẻ cực kỳ nhạy bén với sự giả tạo: nếu một thương hiệu nước ngọt tự đặt mình làm "vị cứu tinh" giải quyết xung đột xã hội phức tạp chỉ bằng một lon nước có ga, họ sẽ bị trừng phạt vì tội trục lợi nỗi đau cộng đồng (<em>Woke-washing</em>).',
    },
    cmoDilemma: {
      situationPrompt:
        'Khi đoạn quảng cáo vừa tung ra buổi chiều ngày 04/04/2017 và lập tức vấp phải làn sóng chỉ trích gay gắt trên Twitter (bao gồm cả phản hồi mỉa mai từ con gái nhà hoạt động Martin Luther King Jr.), bạn xử lý khủng hoảng PR thế nào?',
      options: [
        {
          id: 'A',
          label: 'Giữ nguyên quảng cáo và tranh luận lại với cộng đồng mạng rằng "mọi người hiểu sai ý tốt của chúng tôi"',
          rationale:
            'Đổ thêm dầu vào lửa! Cố chấp bảo vệ một thông điệp đã chạm vào vùng nhạy cảm xã hội chỉ khiến làn sóng tẩy chay lan rộng sang doanh số bán lẻ.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Gỡ bỏ hoàn toàn quảng cáo trên mọi nền tảng trong chưa đầy 24 giờ, phát thông cáo xin lỗi thẳng thắn ("We missed the mark") và xin lỗi trực tiếp cả Kendall Jenner',
          rationale:
            'Chính xác! Dù sai lầm kịch bản ban đầu rất nghiêm trọng, phản ứng cắt lỗ khủng hoảng siêu tốc trong chưa đầy 24 giờ (không đổ lỗi cho người xem) đã giúp Pepsi hạn chế thiệt hại dài hạn.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Im lặng hoàn toàn suốt 2 tuần chờ dư luận tự quên',
          rationale:
            'Khoảng trống thông tin trong khủng hoảng số khiến các meme chế giễu và tin tức tiêu cực chiếm trọn mặt báo suốt nhiều tuần.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Sai lầm Dẫn đến Thảm họa PR</h3>
      <ul>
        <li><strong>Trivializing Real Struggles (Tầm thường hóa Xung đột Thật):</strong> Sử dụng bối cảnh gợi nhớ trực tiếp đến hình ảnh biểu tình thực tế nhưng biến nó thành cuộc diễu hành vui vẻ thiếu chiều sâu.</li>
        <li><strong>Celebrity Disconnect:</strong> Chọn một siêu mẫu giàu có bước ra từ buổi chụp hình thời trang làm người "hòa giải" bằng lon nước ngọt.</li>
        <li><strong>Thiếu Bộ lọc Phản biện Đa dạng (Echo Chamber):</strong> Đội ngũ In-house thường ngại phản bác ý tưởng đã được lãnh đạo phê duyệt, bỏ qua bước kiểm thử nhạy cảm văn hóa (Cultural Sensitivity Audit) từ bên ngoài.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Pepsi buộc phải gỡ bỏ quảng cáo toàn cầu sau chưa đầy <strong>24 giờ</strong> (05/04/2017) và đối mặt với sự sụt giảm mạnh chỉ số thiện cảm thương hiệu (Buzz Score) trong các khảo sát YouGov ngay sau đó (theo NYT & BBC).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Đối chiếu Giảng đường (Dove vs. Pepsi):</strong> Cùng làm Marketing gắn với thông điệp xã hội, vì sao <em>Dove Real Beauty</em> thành công rực rỡ còn <em>Pepsi Kendall Jenner</em> sụp đổ sau 24 giờ? Vì Dove bắt đầu từ <strong>nghiên cứu thật + giải pháp gắn chặt với bản chất sản phẩm làm đẹp</strong>, còn Pepsi mượn tạm bối cảnh chính trị – xã hội không liên quan gì đến nước giải khát.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh 2017 & Cơn sốt "Purpose-Driven Marketing"',
        'Slide 2: Giải phẫu kịch bản quảng cáo Pepsi x Kendall Jenner & Phản ứng dữ dội',
        'Slide 3: Khái niệm "Woke-washing" & Điểm mù của đội ngũ In-house',
        'Slide 4: Bài học xử lý khủng hoảng PR — Cắt lỗ trong 24 giờ ("We missed the mark")',
        'Slide 5: Checklist tránh khủng hoảng văn hóa cho các chiến dịch Viral 2026',
      ],
      discussionQuestions: [
        'Theo bạn, một thương hiệu đồ uống có nên tham gia bình luận về các vấn đề chính trị – xã hội nhạy cảm không? Nếu có thì giới hạn ở đâu?',
        'Vì sao việc sử dụng Studio nội bộ (In-house) lại đôi khi dễ rơi vào "điểm mù văn hóa" hơn so với thuê Agency độc lập?',
      ],
      apaReference:
        'The New York Times & BBC News. (2017). Pepsi Pulls Ad Accused of Trivializing Black Lives Matter After Backlash.',
    },
    sources: [
      {
        title: 'Pepsi Pulls Ad Accused of Trivializing Social Protest Within 24 Hours',
        publisher: 'The New York Times / BBC News',
        year: '2017',
        url: 'https://www.nytimes.com/',
      },
      {
        title: 'What Pepsi’s Kendall Jenner Ad Taught Marketers About Woke-Washing',
        publisher: 'The Guardian / YouGov',
        year: '2017',
        url: 'https://www.theguardian.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
