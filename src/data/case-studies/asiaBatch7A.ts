import type { MarketingCaseStudy } from '../../types';

export const asiaBatch7ACases: MarketingCaseStudy[] = [
  {
    id: 60,
    slug: 'jollibee-philippines-danh-bai-mcdonalds-khau-vi-ban-dia',
    title: 'Jollibee (Philippines) — Đánh bại gã khổng lồ McDonald’s ngay trên sân nhà bằng khẩu vị bản địa',
    titleEn: 'Jollibee (Philippines) — Beating McDonald’s on Home Turf Through Hyper-Local Taste',
    brand: 'Jollibee',
    countryOrRegion: 'Philippines & Đông Nam Á',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '1981 – nay',
    milestoneYear: 1985,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Hyper-Localization vs. Global Standardization',
      'Multidomestic Strategy (HBS Case)',
      'Cultural Palate Engineering (Chickenjoy & Sweet Spaghetti)',
      'Emotional "Pinoy Pride" Mascot',
    ],
    headlineMetric: 'Giữ vững vị thế Chuỗi thức ăn nhanh Số 1 Philippines trước McDonald’s suốt nhiều thập kỷ',
    headlineMetricEn: 'Maintained #1 fast-food leadership in the Philippines against McDonald’s for decades',
    keyMetrics: [
      { label: 'Sản phẩm chủ lực', value: 'Chickenjoy + Cơm', note: 'Gà rán giòn kèm sốt gravy và cơm trắng hợp bữa ăn Châu Á' },
      { label: 'Món bản địa hóa', value: 'Sweet Spaghetti', note: 'Mì Ý sốt chuối ngọt & xúc xích đúng khẩu vị gia đình Philippines' },
      { label: 'Vị thế học thuật', value: 'HBS Classic Case', note: 'Case kinh điển về Lợi thế địa phương chống lại tập đoàn đa quốc gia' },
    ],
    executiveSummary:
      'Khi McDonald’s tiến vào Philippines năm 1981 với công thức hamburger bò chuẩn hóa toàn cầu, Jollibee không cố đối đầu bằng burger kiểu Mỹ mà tối ưu thực đơn theo khẩu vị ngọt – đậm của người bản địa (gà rán Chickenjoy ăn cùng cơm, mì Ý sốt chuối ngọt) và xây dựng biểu tượng chú ong thân thiện gắn với gia đình — giữ vững ngôi vương trước gã khổng lồ Mỹ.',
    executiveSummaryEn:
      'When McDonald’s entered the Philippines in 1981 with standardized US burgers, Jollibee defended its home turf by engineering menus for local palates (Chickenjoy with rice, sweet-style spaghetti) and anchoring family warmth.',
    contextHtml: `
      <p>Năm 1981, khi McDonald’s mở cửa hàng đầu tiên tại Manila, nhiều chuyên gia dự đoán chuỗi cửa hàng kem chuyển sang bán burger của nhà sáng lập Tony Tan Caktiong (Jollibee) sẽ nhanh chóng bị đè bẹp bởi sức mạnh vốn, chuỗi cung ứng và thương hiệu toàn cầu của tập đoàn Mỹ.</p>
    `,
    insightAnatomy: {
      observation:
        'Người Philippines (và Đông Nam Á nói chung) ưa thích vị ngọt đậm đà trong nước sốt và coi cơm trắng cùng thịt gà là món ăn chính tạo cảm giác no bụng cho cả gia đình.',
      tension:
        'Thực đơn chuẩn hóa toàn cầu của McDonald’s tập trung vào bánh mì kẹp thịt bò vị mặn nhẹ và khoai tây chiên — thiếu sự gần gũi với mâm cơm gia đình bản địa.',
      consumerTruth:
        'Trong ngành ẩm thực, <strong>Khẩu vị văn hóa (Local Palate)</strong> là rào cản phòng thủ tự nhiên mạnh nhất: khách hàng sẽ luôn chọn hương vị khiến họ nhớ về bữa cơm gia đình mình.',
    },
    cmoDilemma: {
      situationPrompt:
        'McDonald’s vừa đặt chân vào thị trường quê hương bạn năm 1981 với ngân sách quảng cáo gấp nhiều lần. Bạn là Tony Tan Caktiong, bạn chọn chiến lược nào?',
      options: [
        {
          id: 'A',
          label: 'Sao chép 100% công thức Big Mac và quy chuẩn hương vị Mỹ để chứng minh mình hiện đại ngang McDonald’s',
          rationale:
            'Đánh mất lợi thế am hiểu bản địa và đối đầu trực diện trên sân chơi sở trường của McDonald’s.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Phát triển thực đơn chuẩn vị địa phương (gà rán Chickenjoy ăn với cơm & sốt gravy, mì Ý sốt chuối ngọt) và phủ nhanh mặt bằng cho gia đình Đông Nam Á',
          rationale:
            'Chính xác! Quyết định biến cơm + gà rán giòn (Chickenjoy) thành mũi nhọn và dùng hình tượng chú ong Jollibee ấm áp đã giúp hãng giữ vững ngôi số 1 tại Philippines và mở rộng thành công sang Việt Nam.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Bán thương hiệu lại cho McDonald’s ngay lập tức',
          rationale:
            'Từ bỏ cơ hội xây dựng tập đoàn F&B đa quốc gia gốc Đông Nam Á (JFC sau này còn mua lại cổ phần Highlands Coffee, The Coffee Bean & Tea Leaf...).',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Vũ khí Bản địa hóa trong Case Study HBS</h3>
      <ul>
        <li><strong>Menu Engineering:</strong> <em>Chickenjoy</em> (gà rán giòn ăn kèm cơm trắng và nước sốt đậm đà) và <em>Jolly Spaghetti</em> (vị ngọt đặc trưng) đánh trúng khẩu vị trẻ em lẫn người lớn địa phương.</li>
        <li><strong>Emotional Warmth:</strong> Chú ong đỏ – vàng Jollibee đại diện cho niềm vui sum họp gia đình, đối lập với cảm giác công nghiệp phương Tây thời kỳ đầu.</li>
        <li><strong>Speed to Real Estate:</strong> Nhanh chóng khóa các vị trí mặt bằng tốt trước khi đối thủ ngoại kịp mở rộng mạng lưới toàn quốc.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Jollibee Foods Corporation (JFC) giữ vững thị phần số 1 tại Philippines trước McDonald’s suốt hơn 4 thập kỷ và phát triển thành tập đoàn F&B hàng đầu Châu Á với hàng nghìn cửa hàng toàn cầu (bao gồm hơn 150+ cửa hàng tại Việt Nam).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Chuỗi Việt Nam:</strong> Sức mạnh của một thương hiệu nội địa khi đối đầu với tập đoàn toàn cầu không nằm ở việc bắt chước họ thật giống, mà ở khả năng <strong>bản địa hóa sâu sắc (Hyper-localization)</strong> những điểm chạm mà quy trình chuẩn hóa toàn cầu của đối thủ chậm thích nghi.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Cuộc đối đầu 1981 — McDonald’s đổ bộ Philippines & Thách thức của Jollibee',
        'Slide 2: Giải phẫu Thực đơn Bản địa hóa (Chickenjoy + Cơm & Sweet Spaghetti)',
        'Slide 3: Tại sao Global Standardization của phương Tây gặp khó ở ẩm thực Á Đông?',
        'Slide 4: Tài sản cảm xúc Chú ong Jollibee & Giá trị gia đình',
        'Slide 5: Từ phòng thủ sân nhà đến vươn ra quốc tế (M&A Highlands Coffee, Smashburger)',
      ],
      discussionQuestions: [
        'Vì sao tại Việt Nam, các chuỗi gà rán (Jollibee, Lotteria, KFC) đều phải bán thêm cơm gà thay vì chỉ bán burger như tại Mỹ?',
        'Theo case study của Harvard Business School, điều gì giúp Jollibee giữ chân được cả trẻ em lẫn phụ huynh bản địa?',
      ],
      apaReference:
        'Bartlett, C. A., & O’Connell, J. (1998). Jollibee Foods Corporation (A): International Expansion. Harvard Business School Case.',
    },
    sources: [
      {
        title: 'Jollibee Foods Corporation: Localization Strategy vs. McDonald’s',
        publisher: 'Harvard Business School Publishing',
        year: '1998–2020',
        url: 'https://www.hbs.edu/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 61,
    slug: 'hao-hao-acecook-2000-tom-chua-cay-mi-quoc-dan',
    title: 'Hảo Hảo (Acecook, 2000) — Hương vị "Tôm chua cay" bản địa x Công nghệ Nhật tạo nên 30 tỷ gói mì quốc dân',
    titleEn: 'Hao Hao (Acecook, 2000) — Local "Sour & Spicy Shrimp" Flavor Meets Japanese Tech (30B Packs)',
    brand: 'Hảo Hảo (Acecook)',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2000 – nay',
    milestoneYear: 2002,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Glocal Product Development (Công nghệ Nhật x Khẩu vị Việt)',
      'Consumer Reach Points (Kantar Brand Footprint)',
      'Universal Affordable Pricing',
      'Distribution Penetration (Thành thị & Nông thôn)',
    ],
    headlineMetric: 'Bán ra 30 tỷ gói mì (2000–2021) & Nhiều năm dẫn đầu bảng Kantar Brand Footprint',
    headlineMetricEn: 'Sold 30 billion packs (2000–2021) & repeatedly topped Kantar Brand Footprint in Vietnam',
    keyMetrics: [
      { label: 'Kỷ lục Việt Nam', value: '30 tỷ gói', note: 'Tổng sản lượng tiêu thụ giai đoạn 2000–2021 (VnExpress)' },
      { label: 'SKU huyền thoại', value: 'Tôm chua cay (2002)', note: 'Lấy cảm hứng từ vị canh chua truyền thống Việt Nam' },
      { label: 'Kantar Footprint', value: 'Top 1 Mì ăn liền', note: 'Thương hiệu được chọn mua nhiều nhất nhiều năm liền' },
    ],
    executiveSummary:
      'Ra mắt năm 2000 với vị gà và nấm, nhưng bước ngoặt biến Hảo Hảo (Acecook Việt Nam) thành "mì quốc dân" chính là hương vị Tôm chua cay ra mắt tháng 7/2002. Sự kết hợp giữa dây chuyền sản xuất chuẩn Nhật Bản không chiên dầu tái sử dụng và công thức gia vị lấy cảm hứng từ canh chua Việt Nam đã giúp Hảo Hảo bán ra 30 tỷ gói trong 21 năm.',
    executiveSummaryEn:
      'Launched in 2000, Acecook’s Hao Hao hit its turning point in July 2002 with its "Sour & Spicy Shrimp" flavor. Combining Japanese manufacturing standards with local Vietnamese canh chua taste notes led to 30 billion packs sold by 2021.',
    contextHtml: `
      <p>Đầu những năm 2000, thị trường mì ăn liền Việt Nam có hàng loạt thương hiệu nội địa giá rẻ nhưng công nghệ sản xuất cũ, sợi mì dễ bở và hương vị đơn điệu. Khi Acecook (doanh nghiệp Nhật Bản) tung thương hiệu Hảo Hảo năm 2000, họ hiểu rằng công nghệ Nhật thôi chưa đủ — gói gia vị phải chạm đúng ký ức ẩm thực của người Việt.</p>
    `,
    insightAnatomy: {
      observation:
        'Người Việt Nam từ Bắc vào Nam đều yêu thích vị chua thanh của me/chanh hòa quyện với vị cay ấm của ớt và mùi thơm rau ngò ôm trong tô canh chua hoặc lẩu hải sản.',
      tension:
        'Mì gói Nhật Bản nguyên bản thường thiên về vị thanh đạm (xì dầu, miso), khó tạo cảm giác đậm đà bùng nổ cho khẩu vị người Việt thích ăn nóng và húp nước súp.',
      consumerTruth:
        'Công nghệ sản xuất hiện đại tạo ra <em>niềm tin an toàn</em>, nhưng chính gói gia vị <strong>Tôm chua cay chuẩn vị Việt</strong> mới tạo ra <em>tình yêu và thói quen ăn lặp lại</em> suốt hai thập kỷ.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 2000–2002, bạn là giám đốc sản phẩm Acecook tại Việt Nam. Để tạo ra một dòng mì ăn liền có thể bán cho 80–90 triệu dân từ thành thị đến nông thôn, bạn chọn hướng sản phẩm nào?',
      options: [
        {
          id: 'A',
          label: 'Nhập nguyên công thức mì Ramen vị nước tương Nhật Bản bán với giá cao cấp',
          rationale:
            'Chỉ phục vụ được một nhóm nhỏ người tiêu dùng thành thị thích ẩm thực Nhật, không thể đạt sản lượng hàng tỷ gói.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Nghiên cứu khẩu vị bản địa để tung vị "Tôm chua cay" (07/2002) kết hợp dây chuyền chuẩn Nhật Bản ở mức giá bình dân 3.500–4.500đ/gói',
          rationale:
            'Chính xác! Mức giá bình dân kết hợp hương vị gây nghiện và độ phủ khắp mọi tiệm tạp hóa đã biến Hảo Hảo Tôm chua cay thành kỷ lục 30 tỷ gói.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Thay đổi liên tục 20 hương vị mới mỗi năm mà không giữ một vị chủ lực',
          rationale:
            'Phân tán dây chuyền sản xuất và không tạo được sản phẩm biểu tượng (Hero SKU).',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4Ps Hoàn hảo của "Hero SKU" Quốc dân</h3>
      <ul>
        <li><strong>Product (Hero SKU Tôm Chua Cay):</strong> Ra mắt tháng 7/2002 với bao bì màu hồng cánh sen đặc trưng không thể nhầm lẫn trên kệ tạp hóa.</li>
        <li><strong>Price (Bình dân Tiếp cận Mọi Nhà):</strong> Giữ mức giá phổ thông suốt nhiều năm nhờ tối ưu quy mô nhà máy toàn quốc.</li>
        <li><strong>Place (Phủ kín Thành thị & Nông thôn):</strong> Có mặt từ siêu thị lớn đến từng quán tạp hóa hẻm nhỏ, trở thành món ăn quen thuộc của sinh viên và gia đình Việt.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đạt Kỷ lục Việt Nam với <strong>30 tỷ gói mì</strong> bán ra giai đoạn 2000–2021 và liên tục dẫn đầu bảng xếp hạng <em>Kantar Brand Footprint</em> ở ngành hàng mì ăn liền tại Việt Nam (theo VnExpress / Kantar).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Áp lực từ Xu hướng Cao cấp hóa (Premiumization):</strong> Khi thu nhập người Việt tăng lên, thị trường xuất hiện xu hướng mì không chiên, mì nhập khẩu Hàn Quốc giá 15.000–25.000đ/gói. Để bảo vệ thị phần, Hảo Hảo buộc phải tung thêm các phiên bản mới (mì ly Handy Hảo Hảo, mì xào, hương vị lẩu) để giữ chân Gen Z.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh Acecook ra mắt Hảo Hảo năm 2000',
        'Slide 2: Bước ngoặt tháng 7/2002 — Giải mã công thức vị Tôm chua cay',
        'Slide 3: Mô hình Glocal: Công nghệ Nhật Bản x Khẩu vị Canh chua Việt',
        'Slide 4: Kỷ lục 30 tỷ gói & Chỉ số CRP trong Kantar Brand Footprint',
        'Slide 5: Chiến lược mở rộng dòng sản phẩm (Handy Hảo Hảo) trước làn sóng mì cao cấp',
      ],
      discussionQuestions: [
        'Vì sao màu hồng cánh sen trên gói mì Hảo Hảo Tôm chua cay lại được xem là một Distinctive Brand Asset đắt giá tại tiệm tạp hóa Việt Nam?',
        'Phân tích chiến lược giữ giá ổn định cho sản phẩm quốc dân trong bối cảnh lạm phát nguyên liệu đầu vào?',
      ],
      apaReference:
        'VnExpress & Kantar Worldpanel. (2021–2023). Hảo Hảo xác lập kỷ lục 30 tỷ gói mì và dẫn đầu bảng xếp hạng Brand Footprint ngành mì ăn liền.',
    },
    sources: [
      {
        title: 'Hảo Hảo chạm mốc 30 tỷ gói mì bán ra và câu chuyện vị Tôm chua cay từ năm 2002',
        publisher: 'VnExpress Kinh doanh',
        year: '2021',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'Báo cáo Kantar Brand Footprint — Hảo Hảo dẫn đầu ngành mì ăn liền Việt Nam',
        publisher: 'Tạp chí Kinh tế Tài chính / Tuổi Trẻ',
        year: '2022',
        url: 'https://tuoitre.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 62,
    slug: 'vietjet-air-2011-hang-khong-gia-re-lcc-mo-khoa-thi-truong',
    title: 'Vietjet Air (2011 – 2016) — Cuộc cách mạng Hàng không Giá rẻ (LCC) mở khóa hàng triệu khách "lần đầu bay"',
    titleEn: 'Vietjet Air (2011–2016) — The LCC Revolution Unlocking Millions of First-Time Flyers',
    brand: 'Vietjet Air',
    countryOrRegion: 'Việt Nam',
    industry: 'Dịch vụ & Tài chính',
    scope: 'vietnam-asia',
    outcome: 'turnaround',
    eraOrYear: '2011 – 2016',
    milestoneYear: 2011,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Low-Cost Carrier (LCC) Business Model',
      'Unbundled Pricing (Tách giá vé & dịch vụ phụ trợ)',
      'Market Expansion ("Ai cũng có thể bay")',
      'Buzz & Experiential Marketing Trade-offs',
    ],
    headlineMetric: 'Từ 0% (12/2011) vươn lên ~43% thị phần hàng không nội địa vào năm 2016 (CAPA)',
    headlineMetricEn: 'Grew from 0% (Dec 2011) to ~43% domestic aviation market share by 2016 (CAPA)',
    keyMetrics: [
      { label: 'Chuyến bay đầu tiên', value: '24/12/2011', note: 'Đường bay TP.HCM – Hà Nội sau khi đổ bể liên doanh AirAsia' },
      { label: 'Thị phần nội địa', value: '~43% (2016)', note: 'Theo thống kê của CAPA & VnExpress dẫn lại' },
      { label: 'Chiến lược giá', value: 'Vé 0đ + Ancillary', note: 'Tách hành lý, suất ăn, chọn chỗ ngồi để hạ giá vé gốc' },
    ],
    executiveSummary:
      'Cất cánh chuyến bay thương mại đầu tiên ngày 24/12/2011 sau khi thương vụ liên doanh với AirAsia đổ bể, Vietjet Air đưa mô hình Hàng không Chi phí thấp (LCC) chuẩn hóa vào Việt Nam: tách dịch vụ phụ trợ để kéo giá vé xuống ngang tàu hỏa, dùng chiến dịch "Vé 0 đồng giờ vàng" mở khóa hàng triệu người dân lần đầu đi máy bay và đạt ~43% thị phần nội địa vào năm 2016.',
    executiveSummaryEn:
      'Launching its maiden flight in Dec 2011, Vietjet Air introduced the pure Low-Cost Carrier (LCC) model to Vietnam—unbundling baggage and meals, running viral 0-VND flash sales, and capturing ~43% domestic share by 2016 (CAPA).',
    contextHtml: `
      <p>Trước năm 2011, đi máy bay tại Việt Nam là phương tiện gần như dành riêng cho doanh nhân, cán bộ công tác hoặc khách du lịch thu nhập cao. Hàng triệu người lao động, sinh viên về quê ăn Tết phải ngồi tàu hỏa hoặc xe khách 30–40 tiếng vì giá vé máy bay quá đắt đỏ.</p>
    `,
    insightAnatomy: {
      observation:
        'Rất nhiều hành khách đi chặng ngắn 1–2 tiếng (như TP.HCM – Hà Nội, TP.HCM – Đà Nẵng) thực chất chỉ mang theo ba lô nhỏ và không có nhu cầu ăn bữa ăn nóng trên máy bay.',
      tension:
        'Hãng hàng không truyền thống gộp sẵn chi phí suất ăn, hành lý 20kg và phòng chờ vào giá vé chung, khiến người có thu nhập trung bình không thể tiếp cận.',
      consumerTruth:
        'Hàng triệu người dân sẵn sàng đánh đổi bữa ăn nhẹ trên máy bay để đổi lấy <strong>chiếc vé máy bay tiết kiệm 40–60%</strong> giúp họ về quê trong 2 giờ thay vì ngồi xe khách 2 ngày.',
    },
    cmoDilemma: {
      situationPrompt:
        'Cuối năm 2011, sau khi liên doanh với AirAsia không thành, bạn tự vận hành hãng hàng không tư nhân mới đối đầu với Vietnam Airlines. Làm sao vừa bán vé rẻ hơn nhiều mà vẫn có lãi?',
      options: [
        {
          id: 'A',
          label: 'Phục vụ đầy đủ suất ăn nóng, 20kg hành lý miễn phí nhưng bán vé rẻ hơn đối thủ',
          rationale:
            'Cấu trúc chi phí cao tương đương hãng truyền thống nhưng giá bán thấp hơn sẽ dẫn đến thua lỗ nhanh chóng.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Áp dụng triệt để mô hình LCC: chuẩn hóa đội bay 1 dòng (A320/A321), quay đầu tàu bay nhanh, tách phí hành lý/suất ăn (Unbundled Pricing) và tung "Vé 0 đồng" tạo hiệu ứng truyền miệng',
          rationale:
            'Chính xác! Tách dịch vụ phụ trợ (Ancillary Revenue) giúp kéo giá vé gốc xuống cực thấp để lấp đầy ghế, đồng thời tối ưu hiệu suất khai thác tàu bay mỗi ngày.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ bay các tuyến quốc tế hạng sang',
          rationale:
            'Bỏ lỡ nhu cầu di chuyển nội địa khổng lồ đang tăng trưởng bùng nổ tại Việt Nam.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Cấu trúc Kinh tế & Marketing của Mô hình LCC</h3>
      <ul>
        <li><strong>Cost Leadership:</strong> Đồng bộ đội tàu bay thân hẹp A320/A321 giảm chi phí bảo trì, đào tạo phi công; bán vé trực tuyến cắt giảm chi phí phòng vé vật lý.</li>
        <li><strong>Unbundled Pricing:</strong> Giá vé cơ bản tách rời hành lý ký gửi, chọn chỗ ngồi và suất ăn — biến khách hàng tự chọn mức chi tiêu phù hợp túi tiền.</li>
        <li><strong>Viral "0 VND" Flash Sale:</strong> Các khung giờ săn vé 0 đồng (chưa gồm thuế phí) tạo độ thảo luận khổng lồ trên mạng xã hội mỗi mùa du lịch và dịp Tết.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Theo số liệu của <em>CAPA (Centre for Aviation)</em> được VnExpress dẫn lại, thị phần nội địa của Vietjet tăng từ 0% (cuối 2011) lên <strong>~43% vào năm 2016</strong>, tạo nên cuộc cạnh tranh song mã thúc đẩy toàn ngành hàng không Việt Nam tăng trưởng mạnh.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Góc nhìn Phản biện Hai chiều (Trade-offs):</strong> Mô hình LCC tối ưu tần suất quay vòng máy bay nên dễ gặp rủi ro <em>dây chuyền trễ chuyến (Delay)</em> vào giờ cao điểm gây ức chế cho khách hàng; đồng thời một số chiến dịch truyền thông giải trí gây sốc của hãng trong quá khứ cũng từng vấp phải tranh luận trái chiều về chuẩn mực hình ảnh thương hiệu.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Thị trường hàng không Việt Nam trước 2011 — Khi bay là xa xỉ phẩm',
        'Slide 2: Giải phẫu mô hình LCC (Đội bay đồng nhất, Quay đầu nhanh, Unbundled Pricing)',
        'Slide 3: Đòn bẩy truyền thông "Vé 0 đồng" kích thích tệp khách hàng lần đầu bay',
        'Slide 4: Tăng trưởng từ 0% lên ~43% thị phần nội địa (2011–2016, CAPA)',
        'Slide 5: Phản biện Trade-offs của LCC — Bài toán Delay & Trải nghiệm dịch vụ',
      ],
      discussionQuestions: [
        'Giải thích cơ chế "Unbundled Pricing" (tách rời giá dịch vụ phụ trợ) giúp hãng hàng không LCC hạ giá vé gốc mà vẫn tăng doanh thu phụ trợ?',
        'Theo bạn, một hãng hàng không giá rẻ nên xử lý truyền thông như thế nào khi xảy ra tình trạng chậm chuyến (Delay) để giảm bớt bức xúc của hành khách?',
      ],
      apaReference:
        'CAPA (Centre for Aviation) & VnExpress. (2016–2020). Cuộc cách mạng hàng không giá rẻ tại Việt Nam và bước nhảy thị phần của Vietjet Air.',
    },
    sources: [
      {
        title: 'Thị phần hàng không nội địa và mô hình LCC của Vietjet Air từ cột mốc 2011',
        publisher: 'VnExpress / CAPA',
        year: '2016–2019',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'Chiến lược chi phí thấp và doanh thu phụ trợ của Vietjet Air',
        publisher: 'CafeF',
        year: '2017',
        url: 'https://cafef.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 63,
    slug: 'tpbank-livebank-24-7-ngan-hang-tim-gen-z',
    title: 'TPBank — LiveBank 24/7 & Định vị "Ngân hàng Tím" chinh phục thế hệ Gen Z',
    titleEn: 'TPBank — LiveBank 24/7 Automated Branches & "Purple Bank" Positioning for Gen Z',
    brand: 'TPBank',
    countryOrRegion: 'Việt Nam',
    industry: 'Dịch vụ & Tài chính',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2017 – nay',
    milestoneYear: 2017,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'O2O Phygital Banking (LiveBank 24/7)',
      'Visual Color Differentiation (Màu Tím phá cách)',
      'Lifestyle & Entertainment Branding (Concert, ChatPay)',
      'Self-Service & eKYC Automation',
    ],
    headlineMetric: 'Tiên phong mô hình ngân hàng tự động 24/7 tại VN & được The Asian Banker vinh danh nhiều năm',
    headlineMetricEn: 'Pioneered 24/7 automated banking in Vietnam & repeatedly honored by The Asian Banker',
    keyMetrics: [
      { label: 'Đổi mới 7Ps Place', value: 'LiveBank 24/7', note: 'Mở thẻ lấy ngay bằng eKYC & rút/nộp tiền bất kể lễ Tết, đêm khuya' },
      { label: 'Nhận diện khác biệt', value: 'Màu Tím Gen Z', note: 'Tách biệt hoàn toàn khỏi xanh dương, đỏ, vàng truyền thống' },
      { label: 'Ghi nhận quốc tế', value: 'The Asian Banker', note: 'Đạt nhiều giải thưởng Ngân hàng số & Sáng kiến ngân hàng xã hội' },
    ],
    executiveSummary:
      'Xuất phát là ngân hàng quy mô trung bình với mạng lưới chi nhánh truyền thống ít hơn nhóm Big 4, TPBank chọn chiến lược đột phá bằng công nghệ và nhận diện màu tím trẻ trung: tiên phong triển khai hàng trăm điểm giao dịch tự động LiveBank 24/7 (kết hợp eKYC & video call) và gắn thương hiệu vào âm nhạc, phong cách sống của Gen Z.',
    executiveSummaryEn:
      'With fewer legacy branches than big state banks, TPBank differentiated through a vibrant purple identity, 24/7 automated LiveBank kiosks powered by eKYC, and Gen Z lifestyle banking features.',
    contextHtml: `
      <p>Trong ngành ngân hàng Việt Nam trước năm 2017, các ngân hàng lâu năm nắm lợi thế tuyệt đối về số lượng phòng giao dịch mặt tiền đường lớn, sử dụng tông màu xanh dương, đỏ hoặc xanh lá nghiêm túc. Một ngân hàng quy mô vừa như TPBank rất khó cạnh tranh nếu đi mở hàng nghìn chi nhánh vật lý truyền thống tốn kém nhân sự và chi phí thuê nhà.</p>
    `,
    insightAnatomy: {
      observation:
        'Người trẻ và dân văn phòng bận rộn rất ngại xin nghỉ làm giờ hành chính (8h–16h30) để ra ngân hàng xếp hàng chờ lấy số làm lại thẻ hay nộp tiền mặt.',
      tension:
        'Máy ATM thông thường chỉ rút được tiền, không thể mở tài khoản định danh eKYC hay lấy thẻ cứng ngay lập tức lúc 10 giờ đêm.',
      consumerTruth:
        'Giới trẻ muốn một ngân hàng <strong>"không ngủ" (24/7), tự do cá nhân hóa</strong> và mang lại cảm giác thời thượng như một ứng dụng công nghệ chứ không phải cơ quan hành chính khô khan.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn có ngân sách mở rộng mạng lưới ít hơn nhóm ngân hàng lớn. Làm sao để phủ điểm chạm vật lý phục vụ khách hàng trẻ trên toàn quốc với chi phí tối ưu?',
      options: [
        {
          id: 'A',
          label: 'Thuê mặt bằng lớn mở phòng giao dịch 10 nhân viên làm việc giờ hành chính như mọi ngân hàng khác',
          rationale:
            'Chi phí vận hành quá cao và không tạo được lợi thế khác biệt cho người trẻ.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Triển khai ki-ốt ngân hàng tự động LiveBank 24/7 tích hợp eKYC lấy thẻ ngay + Video call giao dịch viên từ xa, đồng bộ nhận diện "Ngân hàng Tím" trẻ trung',
          rationale:
            'Chính xác! LiveBank 24/7 giải quyết trọn vẹn bài toán chi phí mặt bằng nhỏ gọn nhưng hoạt động 24/7 cả ngày lễ, trở thành điểm nhận diện vật lý đặc trưng của TPBank.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ làm ứng dụng online, bỏ qua hoàn toàn điểm tiếp xúc tiền mặt/in thẻ vật lý',
          rationale:
            'Chưa giải quyết được nhu cầu nộp tiền mặt trực tiếp hoặc lấy thẻ cứng khẩn cấp của nhiều khách hàng.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Kết hợp "Phygital Tech" và "Văn hóa Gen Z"</h3>
      <ul>
        <li><strong>Phygital Touchpoint (LiveBank 24/7):</strong> Cho phép mở tài khoản, xác thực sinh trắc học/CCCD, in thẻ lấy ngay sau vài phút và nộp/rút tiền 24/7 với hỗ trợ từ xa qua video.</li>
        <li><strong>Color Ownership (Màu Tím):</strong> Giữa rừng ngân hàng màu xanh và đỏ, sắc tím hiện đại giúp TPBank nổi bật tức thì cả trên đường phố lẫn trên App Store.</li>
        <li><strong>Lifestyle Features:</strong> Đặt số tài khoản theo biệt danh (Nickname), giao diện chuyển tiền dạng tin nhắn (<em>ChatPay</em>) và tài trợ các đại nhạc hội lớn gắn kết Gen Z.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>TPBank liên tục được tổ chức quốc tế <strong>The Asian Banker</strong> trao nhiều giải thưởng về Ngân hàng số xuất sắc, Sáng kiến ngân hàng xã hội tốt nhất và thu hút hàng triệu khách hàng trẻ mở mới tài khoản số (theo VnExpress / TPBank).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Sinh viên:</strong> Khi bạn không phải người dẫn đầu về quy mô mạng lưới vật lý cũ, đừng chơi theo luật cũ của họ. Hãy dùng <strong>Công nghệ + Thiết kế trải nghiệm (Phygital)</strong> để biến điểm yếu ít chi nhánh thành lợi thế tinh gọn hoạt động 24/7.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bất lợi quy mô chi nhánh của ngân hàng tầm trung & Cơ hội chuyển đổi số',
        'Slide 2: Giải pháp Phygital — Ki-ốt tự động LiveBank 24/7 giải quyết nỗi đau giờ hành chính',
        'Slide 3: Chiến lược Màu sắc & Định vị "Ngân hàng Tím" cho Gen Z',
        'Slide 4: Cá nhân hóa sản phẩm (Nickname tài khoản, ChatPay, Thẻ FEST)',
        'Slide 5: Ghi nhận từ The Asian Banker & Bài học Phygital Marketing',
      ],
      discussionQuestions: [
        'Tại sao LiveBank 24/7 vừa giúp TPBank tiết kiệm chi phí mặt bằng/nhân sự vừa đóng vai trò như một biển quảng cáo ngoài trời hoạt động cả đêm?',
        'Phân tích chiến lược chọn màu Tím của TPBank dưới góc độ Distinctive Brand Assets (Tài sản nhận diện đặc trưng)?',
      ],
      apaReference:
        'VnExpress & The Asian Banker. (2018–2024). TPBank LiveBank 24/7 và chiến lược định vị ngân hàng số chinh phục thế hệ Gen Z.',
    },
    sources: [
      {
        title: 'LiveBank 24/7 và hành trình số hóa ngân hàng cho người trẻ của TPBank',
        publisher: 'VnExpress Kinh doanh',
        year: '2021–2023',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'TPBank nhận giải thưởng Ngân hàng số từ The Asian Banker',
        publisher: 'VnExpress / Vietstock',
        year: '2023',
        url: 'https://vietstock.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 64,
    slug: 'katinat-mat-bang-goc-nga-tu-ly-cau-vong-mo-rong-chuoi',
    title: 'Katinat — Chiến lược "Mặt bằng góc ngã tư" làm OOH sống & Cú hích viral "Ly Cầu Vồng"',
    titleEn: 'Katinat — Corner-Intersection Storefronts as Living Billboards & the Viral "Rainbow Cup" Campaign',
    brand: 'Katinat',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2021 – 2024',
    milestoneYear: 2022,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Real Estate as Living OOH Media (Mặt bằng làm quảng cáo)',
      'Scarcity Packaging Merchandising (Ly Cầu Vồng / Ly Hồng)',
      'Counter-Cyclical Expansion (Thuê mặt bằng hậu COVID-19)',
      'Social Check-in Virality',
    ],
    headlineMetric: 'Bứt phá từ ~10 cửa hàng (cuối 2021) lên hàng chục đến hơn trăm điểm bán Bắc – Nam',
    headlineMetricEn: 'Expanded rapidly from ~10 stores (late 2021) to nationwide prominence across North & South Vietnam',
    keyMetrics: [
      { label: 'Điểm bùng nổ', value: 'Cuối 2021 – 2023', note: 'Tận dụng làn sóng trả mặt bằng góc ngã tư trung tâm hậu dịch' },
      { label: 'Chiến dịch Viral', value: 'Ly Cầu Vồng', note: 'Tạo cơn sốt xếp hàng sưu tầm ly đổi màu gắn với thức uống mới' },
      { label: 'Độ phủ truyền thông', value: 'Góc ngã tư kính lớn', note: 'Thiết kế mặt tiền nổi bật tại các vòng xoay đông đúc nhất' },
    ],
    executiveSummary:
      'Từ một chuỗi nhỏ chỉ khoảng 10 cửa hàng cuối năm 2021, Katinat tận dụng thời điểm vàng hậu COVID-19 để thâu tóm hàng loạt mặt bằng góc ngã tư/vòng xoay đắc địa làm "biển quảng cáo sống", kết hợp cơn sốt sưu tầm "Ly Cầu Vồng" (và các phiên bản ly giới hạn) tạo hiệu ứng xếp hàng viral mạnh mẽ trong giới trẻ.',
    executiveSummaryEn:
      'Scaling from ~10 stores in late 2021, Katinat seized prime post-pandemic corner intersections as living OOH billboards and sparked massive queues with collectible limited-edition cups like its viral "Rainbow Cup."',
    contextHtml: `
      <p>Cuối năm 2021, sau đợt giãn cách xã hội kéo dài, nhiều thương hiệu bán lẻ và F&B trả lại các mặt bằng góc ngã tư đắt đỏ tại TP.HCM. Thay vì co cụm, Katinat nhìn thấy cơ hội hiếm có để sở hữu những vị trí có lưu lượng người qua lại lớn nhất với điều kiện đàm phán thuận lợi hơn, mở màn cho cuộc tăng tốc mở rộng từ Nam ra Bắc.</p>
    `,
    insightAnatomy: {
      observation:
        'Giới trẻ Gen Y, Gen Z đô thị thích những quán cà phê có mặt tiền kính lớn thoáng đãng để ngồi ngắm phố, đồng thời rất thích sưu tầm các mẫu ly nhựa cứng đẹp mắt, đổi màu theo mùa.',
      tension:
        'Thuê mặt bằng góc ngã tư rất đắt, nhưng nếu chỉ bán ly trà sữa thông thường thì khó tạo lý do khiến khách hàng phải đi xa xếp hàng check-in.',
      consumerTruth:
        'Một chiếc <strong>ly phiên bản giới hạn bắt mắt (Collectible Packaging)</strong> vừa biến người uống thành người quảng cáo di động khi cầm trên tay, vừa biến quán góc ngã tư thành tâm điểm FOMO trên TikTok.',
    },
    cmoDilemma: {
      situationPrompt:
        'Cuối năm 2021, chuỗi của bạn mới có khoảng 10 cửa hàng nhưng đang có cơ hội thuê các vị trí góc ngã tư trung tâm với giá tốt hơn trước dịch. Bạn kết hợp chiến lược Mặt bằng & Sản phẩm thế nào để bứt tốc?',
      options: [
        {
          id: 'A',
          label: 'Thuê quán trong hẻm nhỏ giá rẻ và dùng toàn bộ ngân sách chạy quảng cáo Facebook Ads',
          rationale:
            'Khó tạo được sự choáng ngợp thị giác và không gian check-in đẳng cấp cho phân khúc trung – cao cấp.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Chọn mặt bằng góc ngã tư/vòng xoay lớn làm OOH tự nhiên kết hợp tung thức uống mới kèm "Ly Cầu Vồng / Ly giới hạn" kích hoạt hiệu ứng sưu tầm',
          rationale:
            'Chính xác! Sự cộng hưởng giữa vị trí góc phố nổi bật và cơn sốt săn ly giới hạn đã đẩy độ nhận diện Katinat tăng vọt từ TP.HCM ra tới Hà Nội.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giữ nguyên 10 cửa hàng và chỉ bán giao hàng qua app',
          rationale:
            'Bỏ lỡ cơ hội vàng chiếm lĩnh các vị trí mặt bằng chiến lược khi đối thủ đang thu hẹp.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Công thức Bứt phá của Katinat</h3>
      <ul>
        <li><strong>Prime Corner as OOH:</strong> Ưu tiên góc ngã tư, vòng xoay lớn với thiết kế kính hiện đại tông xanh cổ vịt/be sang trọng — hàng trăm nghìn người dừng đèn đỏ mỗi ngày đều nhìn thấy thương hiệu.</li>
        <li><strong>Collectible Merchandising:</strong> Biến bao bì ly nhựa cứng (Ly Cầu Vồng, Ly Hồng...) thành vật phẩm sưu tầm theo mùa gắn với đồ uống chủ lực (như <em>Oolong Tứ Quý Sữa</em>), tạo hàng dài khách và shipper xếp hàng.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Từ ~10 điểm bán cuối năm 2021, Katinat bứt phá mở rộng hàng chục đến hơn trăm cửa hàng tại TP.HCM, Hà Nội và các tỉnh thành lớn, trở thành đối thủ cạnh tranh trực tiếp với Phúc Long, Highlands Coffee và The Coffee House (theo CafeF / Brands Vietnam).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Rủi ro Cân bằng Dài hạn:</strong> Chi phí thuê mặt bằng góc ngã tư rất lớn khi thị trường bước vào giai đoạn bình thường hóa giá thuê; đồng thời hiệu ứng "săn ly" dễ tạo đỉnh ngắn hạn (Spike) nếu chất lượng đồ uống và tốc độ phục vụ không giữ chân được khách hàng quay lại thường xuyên sau khi hết trend.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bước ngoặt cuối 2021 — Tận dụng mặt bằng góc ngã tư hậu dịch',
        'Slide 2: Tư duy "Mặt bằng góc phố là Biển quảng cáo OOH sống"',
        'Slide 3: Cơ chế Viral của "Ly Cầu Vồng" & Tâm lý FOMO sưu tầm',
        'Slide 4: Cuộc Bắc tiến ra Hà Nội & Cạnh tranh với Phúc Long, The Coffee House',
        'Slide 5: Bài toán giữ chân khách hàng hậu cơn sốt bao bì giới hạn',
      ],
      discussionQuestions: [
        'Tính toán xem việc trả thêm tiền thuê mặt bằng góc ngã tư thay cho chi phí chạy Ads/OOH ngoài trời có lợi thế gì trong ngành F&B?',
        'Theo bạn, điều gì giúp một món đồ uống hoặc mẫu ly giới hạn tạo được cơn sốt xếp hàng thay vì bị xem là chiêu trò cũ kỹ?',
      ],
      apaReference:
        'CafeF & Brands Vietnam. (2022–2024). Chiến lược mặt bằng góc ngã tư và cú hích Ly Cầu Vồng giúp Katinat bứt tốc mở rộng chuỗi.',
    },
    sources: [
      {
        title: 'Chiến lược săn mặt bằng góc ngã tư và cú hích Ly Cầu Vồng của Katinat',
        publisher: 'CafeF / Brands Vietnam',
        year: '2022–2023',
        url: 'https://cafef.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
