import type { MarketingCaseStudy } from '../../types';

export const vietnamAsiaBatch3ACases: MarketingCaseStudy[] = [
  {
    id: 21,
    slug: 'shopee-vs-lazada-mobile-first-shoppertainment-ronaldo',
    title: 'Shopee vs. Lazada — Mobile-First, Shoppertainment & Đại sứ Ronaldo giúp kẻ đến sau vượt mặt người tiên phong',
    titleEn: 'Shopee vs. Lazada — How Mobile-First, Shoppertainment & Ronaldo Helped the Latecomer Win SEA',
    brand: 'Shopee',
    countryOrRegion: 'Đông Nam Á & Việt Nam',
    industry: 'Bán lẻ & TMĐT',
    scope: 'vietnam-asia',
    outcome: 'turnaround',
    eraOrYear: '2015 – 2020',
    milestoneYear: 2019,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Mobile-First Architecture',
      'Shoppertainment & Gamification',
      'C2C Social Commerce',
      'Glocal Celebrity Endorsement (Ronaldo & Sơn Tùng M-TP)',
    ],
    headlineMetric: 'Vươn lên Top 1 lượng truy cập & đơn hàng TMĐT Đông Nam Á từ xuất phát điểm 2015',
    headlineMetricEn: 'Rose from a 2015 latecomer to #1 e-commerce traffic & orders in Southeast Asia',
    keyMetrics: [
      { label: 'Xuất phát điểm', value: 'Sau 3 năm', note: 'Lazada ra mắt 2012 (Alibaba hậu thuẫn), Shopee ra mắt 2015' },
      { label: 'Vũ khí giữ chân', value: 'Shoppertainment', note: 'Shopee Farm, Lắc Siêu Xu & Livestream tăng Time-on-App' },
      { label: 'Đòn bẩy đại chúng', value: 'Ronaldo (2019)', note: 'Kết hợp siêu sao toàn cầu với Sơn Tùng M-TP, BLACKPINK' },
    ],
    executiveSummary:
      'Gia nhập thị trường năm 2015 — chậm hơn Lazada 3 năm — nhưng Shopee (Sea Group) đã lật ngược thế cờ nhờ thiết kế thuần di động (Mobile-First), mở toang cửa cho tiểu thương C2C, biến mua sắm thành giải trí (Shoppertainment) và bùng nổ nhận diện qua chiến dịch Cristiano Ronaldo năm 2019.',
    executiveSummaryEn:
      'Entering Southeast Asia in 2015—three years after Alibaba-backed Lazada—Shopee overtook the pioneer by building a mobile-first C2C marketplace, pioneering gamified "Shoppertainment," and launching viral 2019 campaigns with Cristiano Ronaldo.',
    contextHtml: `
      <p>Khi Lazada ra mắt tại Đông Nam Á năm 2012 theo mô hình Amazon (tập trung giao diện web desktop, tự đầu tư kho vận và bán hàng B2C chuẩn hóa), nhiều người tin rằng cuộc chơi TMĐT đã an bài, đặc biệt sau khi Alibaba đầu tư kiểm soát Lazada. Thế nhưng năm 2015, Sea Group (vốn xuất thân từ game Garena) tung ra <strong>Shopee</strong> — một kẻ đến sau hoàn toàn.</p>
    `,
    insightAnatomy: {
      observation:
        'Người tiêu dùng Đông Nam Á bỏ qua giai đoạn máy tính bàn (PC) để nhảy thẳng lên smartphone; đồng thời người bán nhỏ lẻ trên Facebook/Zalo rất ngại quy trình duyệt hồ sơ doanh nghiệp phức tạp.',
      tension:
        'Mua sắm trên website kiểu truyền thống quá khô khan, thiếu tương tác mặc cả/nhắn tin hỏi thăm như đi chợ truyền thống, khiến người dùng chỉ vào app khi thực sự cần tìm món đồ cụ thể.',
      consumerTruth:
        'Tại Đông Nam Á, mua sắm online không chỉ là <em>giao dịch (Transaction)</em> — đó là một <em>hoạt động giải trí hàng ngày (Engagement)</em> gắn với săn xu, chơi game và trò chuyện trực tiếp với người bán.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 2015, Lazada đã đi trước 3 năm và có hệ thống kho vận bài bản. Để Shopee bứt phá với tư cách kẻ đến sau, bạn dồn nguồn lực vào đâu?',
      options: [
        {
          id: 'A',
          label: 'Xây website máy tính bàn giống hệt Lazada và chỉ nhận các thương hiệu lớn (B2C Mall)',
          rationale:
            'Đối đầu trực diện trên sân chơi sở trường của Lazada/Alibaba khi chưa có lợi thế quy mô.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tối ưu 100% cho điện thoại (Mobile-First), miễn phí đăng bán C2C kèm Live Chat, kết hợp mini-game tích xu & chiến dịch Mega Sale 9.9 / 11.11 / 12.12',
          rationale:
            'Chính xác! Lựa chọn Mobile-First + C2C giúp nguồn cung hàng hóa đa dạng gấp bội, còn Gamification (Kế thừa DNA game từ Garena) khiến người dùng mở app mỗi ngày dù chưa có ý định mua hàng.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Thu phí hoa hồng 10% ngay từ ngày đầu để đảm bảo có lãi sớm',
          rationale:
            'Chặn đứng động lực chuyển dịch của hàng trăm nghìn tiểu thương Facebook sang sàn trong giai đoạn tạo hiệu ứng mạng lưới.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Trụ cột Chiến lược Đưa Shopee Lên Ngôi Vương</h3>
      <ul>
        <li><strong>Mobile-First & C2C Frictionless:</strong> Tiểu thương chỉ mất chưa đầy 1 phút chụp ảnh bằng điện thoại để đăng bán và nhắn tin chốt đơn qua <em>Shopee Live Chat</em> — mô phỏng thói quen đi chợ truyền thống trên smartphone.</li>
        <li><strong>Shoppertainment (Mua sắm + Giải trí):</strong> Tiên phong đưa mini-game (<em>Shopee Farm, Lắc Siêu Xu, Shopee Candy</em>) và Livestream vào TMĐT để tăng tần suất mở app (DAU) và kéo dài thời gian ở lại ứng dụng.</li>
        <li><strong>Chiến lược Đại sứ Kép (Glocal Celebrity):</strong> Bắt tay siêu sao toàn cầu <strong>Cristiano Ronaldo</strong> (chiến dịch 9.9 năm 2019) và các nhóm nhạc K-Pop (BLACKPINK) để khẳng định tầm vóc khu vực, đồng thời bản địa hóa từng nước (như Sơn Tùng M-TP tại Việt Nam) với giai điệu jingle lặp lại gây nghiện.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Chỉ sau vài năm, Shopee vượt qua Lazada để dẫn đầu về lượng truy cập (Traffic) và tổng giá trị giao dịch (GMV) tại Việt Nam cũng như phần lớn Đông Nam Á (theo báo cáo Sea Group & iPrice / Metric các giai đoạn 2019–2024).</li>
        <li>Biến các ngày số đôi (9.9, 11.11, 12.12) thành lễ hội mua sắm thường niên của người tiêu dùng khu vực.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Giai đoạn Chuyển mình 2023–2026:</strong> Khi thị trường bước qua thời kỳ đốt tiền lấy thị phần và TikTok Shop trỗi dậy với lợi thế video ngắn, Shopee phải đối mặt bài toán mới: tăng phí sàn để có lãi bền vững và cạnh tranh trực diện trên mặt trận <em>Shopee Live / Shopee Video</em>.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Cuộc đua TMĐT Đông Nam Á 2015 — Lazada (Alibaba) vs. Tân binh Shopee',
        'Slide 2: Lợi thế Mobile-First & Hạ rào cản cho tiểu thương C2C',
        'Slide 3: Cơ chế Shoppertainment — Biến giao dịch khô khan thành vòng lặp thói quen',
        'Slide 4: Chiến dịch 9.9 Cristiano Ronaldo & Công thức Glocal Celebrity',
        'Slide 5: Bài toán hậu tăng trưởng: Thu phí sàn & Cạnh tranh Livestream với TikTok Shop',
      ],
      discussionQuestions: [
        'Tại sao nền tảng xuất phát điểm từ công ty game (Garena / Sea Group) lại giúp Shopee tạo ra lợi thế Gamification mà đối thủ khó sao chép hiệu quả?',
        'Theo bạn, khi sàn TMĐT tăng phí người bán để tối ưu lợi nhuận, yếu tố nào giúp Shopee giữ chân cả người bán lẫn người mua?',
      ],
      apaReference:
        'Harvard Business School / Sea Group Annual Reports / Brands Vietnam. (2019–2023). Shopee’s Mobile-First and Shoppertainment Strategy in Southeast Asia.',
    },
    sources: [
      {
        title: 'Chiến lược Mobile-First, Gamification và hành trình Shopee vượt Lazada tại ĐNÁ',
        publisher: 'Harvard Business Publishing / Brands Vietnam',
        year: '2020',
        url: 'https://www.brandsvietnam.com/',
      },
      {
        title: 'Shopee hợp tác Cristiano Ronaldo cho chiến dịch 9.9 Super Shopping Day',
        publisher: 'VnExpress / Forbes Asia',
        year: '2019',
        url: 'https://vnexpress.net/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 22,
    slug: 'uniqlo-lifewear-heattech-dinh-vi-khac-fast-fashion',
    title: 'Uniqlo — Triết lý "LifeWear" & Công nghệ sợi Heattech: Thoát khỏi cuộc đua Thời trang nhanh với Zara & H&M',
    titleEn: 'Uniqlo — "LifeWear" & Heattech Innovation: Escaping the Fast-Fashion Race Against Zara & H&M',
    brand: 'Uniqlo (Fast Retailing)',
    countryOrRegion: 'Nhật Bản & Châu Á',
    industry: 'Thời trang & Thể thao',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2003 – nay',
    milestoneYear: 2006,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Blue Ocean Positioning (Utility vs. Trend)',
      'Product R&D Differentiation (Heattech / AIRism)',
      'Economies of Scale (Tập trung SKU cốt lõi)',
      'Brand Philosophy ("Made for All")',
    ],
    headlineMetric: 'Đưa nhà sáng lập Tadashi Yanai & Fast Retailing vào Top đầu bán lẻ thời trang toàn cầu',
    headlineMetricEn: 'Propelled Fast Retailing into the top tier of global apparel retail',
    keyMetrics: [
      { label: 'Khác biệt cốt lõi', value: 'Không chạy Trend', note: 'Bán "linh kiện trang phục thiết yếu" mặc bền nhiều mùa' },
      { label: 'Động cơ R&D', value: 'Hợp tác Toray', note: 'Phát triển vải giữ nhiệt Heattech (2003) & làm mát AIRism' },
      { label: 'Triết lý STP', value: 'Made for All', note: 'Phục vụ mọi lứa tuổi, giới tính thay vì chỉ giới trẻ mê mốt' },
    ],
    executiveSummary:
      'Thường bị xếp nhầm vào nhóm thời trang nhanh cùng Zara và H&M, nhưng Uniqlo (Fast Retailing) chọn định vị ngược hoàn toàn: "Chúng tôi không bán xu hướng, chúng tôi bán LifeWear" — trang phục cơ bản bền bỉ dựa trên công nghệ vật liệu (Heattech, AIRism) hợp tác cùng tập đoàn hóa sợi Toray Industries.',
    executiveSummaryEn:
      'Often grouped with Zara and H&M, Uniqlo rejects trend-chasing fast fashion with "LifeWear"—long-lasting essentials powered by proprietary fabric tech (Heattech, AIRism) co-developed with Toray Industries.',
    contextHtml: `
      <p>Đầu thập niên 2000, ngành bán lẻ thời trang toàn cầu bị thống trị bởi mô hình Fast Fashion (Zara, H&M): tung hàng nghìn mẫu mã mới mỗi năm theo sát sàn diễn thời trang với tốc độ vài tuần/đợt để kích thích mua sắm liên tục. Nếu một thương hiệu Nhật Bản đi sau cố chạy đua tốc độ thiết kế theo Zara, cơ hội thắng gần như bằng không.</p>
    `,
    insightAnatomy: {
      observation:
        'Phần lớn tủ đồ mặc hàng ngày của người đi làm, sinh viên và gia đình là áo thun, áo sơ mi, quần jeans, áo giữ nhiệt — không phải trang phục trình diễn cầu kỳ.',
      tension:
        'Đồ thời trang nhanh giá rẻ thường nhanh xù lông, lỗi mốt sau 1 mùa; trong khi đồ thiết kế chất lượng cao lại quá đắt đỏ.',
      consumerTruth:
        'Khách hàng cần những món đồ cơ bản có <strong>chất lượng vật liệu vượt trội (ấm hơn, nhẹ hơn, thoáng hơn)</strong> ở mức giá hợp lý để mặc hàng ngày qua nhiều năm.',
    },
    cmoDilemma: {
      situationPrompt:
        'Zara đang thống trị bằng tốc độ đưa mẫu thời trang mới ra cửa hàng chỉ trong 2–3 tuần. Là lãnh đạo Uniqlo, bạn chọn chiến lược sản phẩm nào?',
      options: [
        {
          id: 'A',
          label: 'Thuê hàng trăm nhà thiết kế sao chép nhanh các mẫu sàn diễn Paris/Milan để đối đầu trực diện Zara',
          rationale:
            'Rơi vào cuộc chiến tồn kho (Inventory Risk) và tốc độ chuỗi cung ứng vốn là thế mạnh tuyệt đối của Inditex (Zara).',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Nói không với chạy theo Trend, tập trung vào ít mã sản phẩm cơ bản (Basics) và đầu tư R&D công nghệ vải (Heattech, AIRism, Ultra Light Down) sản xuất quy mô khổng lồ',
          rationale:
            'Chính xác! Việc dồn sản lượng khổng lồ vào một số ít dòng sản phẩm cốt lõi giúp Uniqlo tối ưu giá thành cực tốt, không sợ tồn kho lỗi mốt và tạo rào cản công nghệ mà các hãng thời trang nhanh khó sao chép.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chuyển sang bán hàng xa xỉ giá cao với số lượng giới hạn',
          rationale:
            'Đi ngược lại sứ mệnh đại chúng "Made for All" và bỏ qua thị trường tiêu dùng hàng ngày khổng lồ.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4 Trụ cột của Mô hình LifeWear</h3>
      <ul>
        <li><strong>Tư duy Công ty Công nghệ Dệt may:</strong> Liên minh chiến lược dài hạn với <em>Toray Industries</em> để phát triển vải <strong>Heattech</strong> (ra mắt 2003, chuyển hóa hơi ẩm cơ thể thành nhiệt ấm), <strong>AIRism</strong> (thoáng khí, thấm hút mồ hôi cho khí hậu nóng ẩm như Việt Nam) và áo phao lông vũ siêu nhẹ.</li>
        <li><strong>Kaizen (Cải tiến liên tục):</strong> Thay vì vứt bỏ mẫu cũ, Uniqlo giữ nguyên phom dáng áo cơ bản qua từng năm nhưng liên tục cải tiến chất liệu sợi và đường may dựa trên phản hồi khách hàng.</li>
        <li><strong>Mở rộng STP "Made for All":</strong> Không phân mảnh theo độ tuổi hay phong cách hẹp; cửa hàng Uniqlo phục vụ cả ông bà, cha mẹ và trẻ nhỏ trong một không gian tối giản kiểu Nhật.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Giúp Tập đoàn Fast Retailing trở thành một trong những đế chế bán lẻ thời trang có giá trị vốn hóa và doanh thu hàng đầu thế giới, mở rộng thành công hàng nghìn cửa hàng toàn cầu bao gồm các flagship lớn tại Việt Nam từ cuối năm 2019.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Đối chiếu học thuật (Zara vs. Uniqlo):</strong> Đây là cặp so sánh kinh điển nhất trong môn Quản trị Chiến lược Marketing: Zara thắng bằng <em>Tốc độ & Sự khan hiếm mẫu mã</em>, còn Uniqlo thắng bằng <em>Công năng vật liệu & Kinh tế quy mô trên dòng Basics</em>.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Phá bỏ hiểu lầm — Vì sao Uniqlo KHÔNG phải Fast Fashion?',
        'Slide 2: Bảng so sánh chiến lược Zara vs. H&M vs. Uniqlo (LifeWear)',
        'Slide 3: Vũ khí R&D vật liệu — Heattech & AIRism tạo lợi thế cạnh tranh bền vững',
        'Slide 4: Chuỗi cung ứng ít mã hàng (SKU) giúp tối ưu giá & giảm rủi ro tồn kho',
        'Slide 5: Bài học áp dụng cho các thương hiệu thời trang Việt Nam (như Coolmate, Yody)',
      ],
      discussionQuestions: [
        'Tại sao việc "nói không với xu hướng thời trang" lại giúp Uniqlo giảm mạnh rủi ro hàng tồn kho cuối mùa so với H&M?',
        'Khi Uniqlo vào thị trường nhiệt đới như Việt Nam, dòng sản phẩm nào (AIRism, áo chống nắng UV Protection) đóng vai trò mũi nhọn thay cho Heattech?',
      ],
      apaReference:
        'Fast Retailing Co., Ltd. & Martin Roll / Harvard Business Review. (2018–2023). Uniqlo LifeWear Strategy & Toray Industries Material Innovation.',
    },
    sources: [
      {
        title: 'Uniqlo — The Strategy Behind the Global Japanese Retail Brand (LifeWear & Heattech)',
        publisher: 'Fast Retailing / Martin Roll Business & Brand Leadership',
        year: '2022',
        url: 'https://www.fastretailing.com/',
      },
      {
        title: 'Chiến lược định vị LifeWear giúp Uniqlo tách biệt khỏi Zara và H&M',
        publisher: 'Brands Vietnam / CafeBiz',
        year: '2020',
        url: 'https://www.brandsvietnam.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 23,
    slug: 'mixue-viet-nam-1000-cua-hang-chuoi-cung-ung-nhuong-quyen',
    title: 'Mixue tại Việt Nam — Kem mồi 10.000đ, Chuỗi cung ứng tự chủ & Cơn bão 1.000+ cửa hàng nhượng quyền',
    titleEn: 'Mixue in Vietnam — The 10,000 VND Loss-Leader Cone, Supply Chain Mastery & 1,000+ Franchise Stores',
    brand: 'Mixue',
    countryOrRegion: 'Việt Nam & Châu Á',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2018 – 2025',
    milestoneYear: 2023,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Supply Chain Integration (Tự chủ chuỗi cung ứng)',
      'Loss-Leader Pricing (Sản phẩm mồi 10.000đ)',
      'B2B Franchise Engine (Kiếm tiền từ bán nguyên liệu)',
      'Post-Boom Store Optimization',
    ],
    headlineMetric: 'Cán mốc 1.000+ cửa hàng tại Việt Nam sau chưa đầy 5 năm (2018–2023)',
    headlineMetricEn: 'Surpassed 1,000 stores in Vietnam in under 5 years (2018–2023)',
    keyMetrics: [
      { label: 'Quy mô Việt Nam', value: '1.000+ cửa hàng', note: 'Đạt mốc 1.000 điểm bán giữa năm 2023, phủ rộng cả tỉnh cấp 2–3' },
      { label: 'Sản phẩm mồi', value: 'Kem 10.000đ', note: 'Trà chanh & trà sữa 20–25k thấp hơn 30–50% mặt bằng chuỗi' },
      { label: 'Mô hình doanh thu', value: 'Bán nguyên liệu B2B', note: 'Tự sản xuất bột kem, siro, bao bì bán cho bên nhận quyền' },
    ],
    executiveSummary:
      'Gia nhập Việt Nam từ năm 2018, Mixue chạm mốc 1.000 cửa hàng vào giữa năm 2023 nhờ công thức ít ai ngờ: bán kem tươi 10.000đ làm sản phẩm mồi kéo lưu lượng, sử dụng mặt bằng nhỏ 20–40m² và thu lợi nhuận chính từ việc tự chủ nhà máy sản xuất nguyên liệu cung cấp cho mạng lưới nhượng quyền khổng lồ.',
    executiveSummaryEn:
      'Entering Vietnam in 2018, Mixue crossed 1,000 stores by mid-2023 using an unconventional engine: 10,000 VND ice cream cones as traffic drivers, compact 20–40m² storefronts, and vertically integrated factories supplying franchisees.',
    contextHtml: `
      <p>Khi phần lớn các chuỗi trà sữa tại Việt Nam định vị ở phân khúc trung – cao cấp (45.000–70.000đ/ly) với mặt bằng rộng rãi ở khu trung tâm, Mixue nhìn thấy hàng chục triệu học sinh, sinh viên và người dân tại các tỉnh thành cấp 2, cấp 3 chưa có một chuỗi đồ uống có thương hiệu với mức giá "tiền lẻ" mỗi ngày.</p>
    `,
    insightAnatomy: {
      observation:
        'Học sinh, sinh viên và gia đình trẻ rất thích ăn vặt và uống trà sữa, nhưng không thể chi 55.000đ mỗi ngày.',
      tension:
        'Các quán vỉa hè giá rẻ thì thiếu đồng bộ vệ sinh và thương hiệu; còn chuỗi lớn thì quá đắt để tiêu dùng hàng ngày.',
      consumerTruth:
        'Nếu có một cây kem tươi mát lạnh 10.000đ hoặc ly nước chanh 20.000đ trong một cửa hàng sạch sẽ, máy lạnh sáng sủa mang thương hiệu rõ ràng, rào cản cân nhắc mua hàng gần như bằng 0.',
    },
    cmoDilemma: {
      situationPrompt:
        'Nếu định giá bán lẻ kem chỉ 10.000đ và trà sữa 25.000đ, làm sao hệ thống chuỗi vẫn có lãi và mở rộng được 1.000+ điểm bán trong 5 năm?',
      options: [
        {
          id: 'A',
          label: 'Tự bỏ 100% vốn mở cửa hàng ở các ngã tư lớn trung tâm Quận 1, Hoàn Kiếm',
          rationale:
            'Tiền thuê mặt bằng lớn sẽ lập tức nuốt chửng biên lợi nhuận của cây kem 10.000đ.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tự chủ hoàn toàn chuỗi cung ứng (nhà máy, kho lạnh) để ép giá vốn tận gốc, chọn mặt bằng nhỏ 20–40m² gần trường học và nhân bản qua nhượng quyền',
          rationale:
            'Chính xác! Theo hồ sơ niêm yết (IPO) và phân tích báo chí, phần lớn doanh thu của Mixue đến từ việc bán nguyên liệu, bao bì và máy móc cho các chủ cửa hàng nhượng quyền với quy mô khổng lồ.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm chất lượng nguyên liệu trôi nổi và cắt hoàn toàn nhận diện thương hiệu để hạ giá',
          rationale:
            'Không thể giữ được lòng tin an toàn thực phẩm và hiệu ứng truyền thông của linh vật Snow King.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4 Trụ cột Chiến lược 4Ps của Mixue</h3>
      <ul>
        <li><strong>Pricing (Loss-Leader):</strong> Kem tươi 10.000đ là sản phẩm dẫn dòng (Traffic Driver) kéo khách bước vào cửa hàng, từ đó bán kèm nước chanh/trà sữa có biên lợi nhuận tốt hơn.</li>
        <li><strong>Supply Chain (Xương sống Giá vốn):</strong> Tự sản xuất từ nông sản, bột kem, siro đến ly nhựa và vận hành logistics lạnh — biến lợi thế quy mô thành rào cản giá không đối thủ nào theo kịp.</li>
        <li><strong>Place (Nhượng quyền mặt bằng nhỏ):</strong> Chi phí đầu tư ban đầu vừa tầm (~700 triệu – 1 tỷ đồng tùy điểm) với diện tích nhỏ gọn, ưu tiên gần cổng trường học và khu dân cư tỉnh lẻ.</li>
        <li><strong>Brand Assets:</strong> Màu đỏ – trắng rực rỡ, linh vật Người Tuyết <em>Snow King</em> và bài hát thương hiệu lặp đi lặp lại tại cửa hàng tạo độ nhớ tức thì.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Giữa năm 2023, Mixue vượt mốc <strong>1.000 cửa hàng</strong> tại Việt Nam (sau đó từng vượt 1.300 điểm ở giai đoạn cao điểm) trước khi bước vào giai đoạn siết chuẩn và tối ưu mật độ cửa hàng giai đoạn 2025–2026 (theo VnExpress).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học Hậu tăng trưởng nóng (Cannibalization):</strong> Khi mở quá nhiều cửa hàng nhượng quyền sát nhau trên cùng một tuyến phố, các điểm bán tự ăn mòn doanh thu lẫn nhau (Store Cannibalization). Do đó giai đoạn sau, Mixue buộc phải chuyển hướng sang siết khoảng cách điểm bán và đóng/di dời các cửa hàng kém hiệu quả để bảo vệ nhà đầu tư nhượng quyền.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Tốc độ 1.000+ cửa hàng của Mixue tại Việt Nam (2018–2023)',
        'Slide 2: Cây kem 10.000đ — Tâm lý Loss-Leader Pricing thu hút lưu lượng',
        'Slide 3: Bí mật đằng sau: Chuỗi cung ứng tự chủ & Mô hình B2B bán nguyên liệu',
        'Slide 4: Mặt trái của tăng trưởng nóng — Cannibalization giữa các điểm nhượng quyền',
        'Slide 5: Bài học tái cấu trúc sang "tăng trưởng chất lượng" hậu bùng nổ',
      ],
      discussionQuestions: [
        'Tại sao nói Mixue thực chất là một "công ty sản xuất nguyên liệu và chuỗi cung ứng" hơn là một chuỗi quán trà sữa bán lẻ thông thường?',
        'Nếu bạn là chủ đầu tư nhượng quyền, bạn cần kiểm tra điều khoản nào để tránh rủi ro cửa hàng mới mở sát cạnh quán của mình?',
      ],
      apaReference:
        'VnExpress Kinh doanh & CafeF. (2023–2025). Chiến lược chuỗi cung ứng, nhượng quyền 1.000 cửa hàng và quá trình tối ưu hóa điểm bán của Mixue tại Việt Nam.',
    },
    sources: [
      {
        title: 'Mixue cán mốc 1.000 cửa hàng tại Việt Nam và bài toán chuỗi cung ứng giá rẻ',
        publisher: 'VnExpress / CafeF',
        year: '2023',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'Mixue điều chỉnh mạng lưới cửa hàng để hướng tới tăng trưởng chất lượng',
        publisher: 'VnExpress Kinh doanh',
        year: '2025',
        url: 'https://vnexpress.net/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 24,
    slug: 'xiaomi-mi-fan-co-creation-flash-sale-zero-traditional-ads',
    title: 'Xiaomi (2011 – 2016) — Cộng đồng "Mi Fan" đồng sáng tạo & Flash Sale tăng trưởng với chi phí quảng cáo truyền thống gần 0',
    titleEn: 'Xiaomi (2011–2016) — "Mi Fan" Co-Creation & Flash Sales with Near-Zero Traditional Ad Spend',
    brand: 'Xiaomi',
    countryOrRegion: 'Trung Quốc & Châu Á',
    industry: 'Công nghệ & App',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2011 – 2016',
    milestoneYear: 2014,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Community-Led Growth (Mi Fan Co-creation)',
      'Scarcity & Flash Sale Model',
      'Zero-Ad Word-of-Mouth Flywheel',
      'Hardware-as-Acquisition + Ecosystem Monetization',
    ],
    headlineMetric: 'Vươn lên Top thị phần smartphone Trung Quốc chỉ trong ~4 năm với ngân sách TVC gần 0',
    headlineMetricEn: 'Reached #1 smartphone share in China in ~4 years with near-zero traditional TV ad spend',
    keyMetrics: [
      { label: 'Biên lợi nhuận phần cứng', value: 'Giới hạn thấp (~5%)', note: 'Giữ giá sát chi phí sản xuất, kiếm tiền từ dịch vụ & IoT' },
      { label: 'Cộng đồng R&D', value: 'Mi Fan Forum', note: 'Cập nhật MIUI hàng tuần theo bình chọn của người dùng' },
      { label: 'Chuyển dịch sau đó', value: 'New Retail', note: 'Mở rộng hàng nghìn cửa hàng vật lý Xiaomi Home từ 2016+' },
    ],
    executiveSummary:
      'Thay vì chi hàng tỷ USD quảng cáo TV và thuê mặt bằng bán lẻ như Samsung hay Apple, nhà sáng lập Lei Jun đưa Xiaomi tăng trưởng thần tốc giai đoạn 2011–2015 bằng mô hình "0 đồng quảng cáo truyền thống": biến người dùng sớm thành cộng đồng "Mi Fan" cùng phát triển hệ điều hành MIUI, bán online qua Flash Sale khan hiếm và giữ biên lợi nhuận phần cứng siêu mỏng.',
    executiveSummaryEn:
      'Bypassing billions in TV ads and middlemen, Lei Jun scaled Xiaomi rapidly during 2011–2015 by turning early adopters into "Mi Fan" co-creators of MIUI, selling online via scarcity flash sales, and capping hardware margins.',
    contextHtml: `
      <p>Năm 2010–2011, thị trường smartphone bị thống trị bởi Apple ở phân khúc cao cấp và Samsung/HTC cùng các hãng nội địa giá rẻ chất lượng kém. Một startup mới như Xiaomi không thể trả nổi chi phí trưng bày tại chuỗi bán lẻ truyền thống (vốn đội giá sản phẩm lên 20–30%) hay ngân sách quảng cáo truyền hình khổng lồ.</p>
    `,
    insightAnatomy: {
      observation:
        'Những người trẻ yêu công nghệ thích sở hữu máy cấu hình cao nhưng ghét mức giá đắt đỏ do chi phí trung gian và quảng cáo độn lên; họ cũng thích được góp ý trực tiếp cho kỹ sư phần mềm.',
      tension:
        'Điện thoại cấu hình cao giá rẻ thường bị nghi ngờ là hàng kém chất lượng nếu không có sự bảo chứng từ cộng đồng chuyên môn.',
      consumerTruth:
        'Khi khách hàng được tham gia bỏ phiếu tính năng và nhìn thấy góp ý của mình thành hiện thực sau 1 tuần, họ không còn là "người mua" — họ trở thành <strong>đồng tác giả và đội ngũ PR tự nguyện</strong> cho thương hiệu.',
    },
    cmoDilemma: {
      situationPrompt:
        'Với ngân sách Marketing hạn chế trong năm 2011, làm sao bạn ra mắt một chiếc smartphone cấu hình ngang flagship nhưng giá chỉ bằng một nửa?',
      options: [
        {
          id: 'A',
          label: 'Vay vốn chạy quảng cáo TV giờ vàng và trả chiết khấu cao cho các siêu thị điện máy',
          rationale:
            'Đội chi phí bán hàng lên quá cao, phá vỡ lời hứa "cấu hình cao — giá sát gốc".',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Bán 100% trực tuyến theo từng đợt Flash Sale giới hạn, dồn ngân sách quảng cáo vào R&D và xây dựng diễn đàn cộng đồng Mi Fan đồng sáng tạo phần mềm MIUI',
          rationale:
            'Chính xác! Flash Sale giúp Xiaomi không bị chôn vốn tồn kho (Zero Inventory Risk) và tạo hiệu ứng FOMO cháy hàng trong vài phút, còn Mi Fan tạo ra truyền miệng tự nhiên cực mạnh.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm cấu hình chip và màn hình xuống mức thấp nhất để bán giá rẻ',
          rationale:
            'Đánh mất định vị "Flagship Killer" khiến giới đam mê công nghệ quay lưng.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Vòng xoáy Tăng trưởng Cộng đồng của Xiaomi</h3>
      <ul>
        <li><strong>Product Co-creation (Đồng sáng tạo):</strong> Trước khi bán điện thoại đầu tiên (Mi 1, 2011), Xiaomi đã phát hành bản ROM <em>MIUI</em> miễn phí, lắng nghe diễn đàn người dùng và cập nhật bản vá lỗi vào thứ Sáu hàng tuần ("Orange Friday").</li>
        <li><strong>Scarcity Flash Sale:</strong> Mở bán trực tuyến theo lô vài chục nghìn máy và hết sạch trong vài phút — vừa tạo tin tức truyền thông miễn phí, vừa đảm bảo dòng tiền dương.</li>
        <li><strong>Triết lý Triathalon:</strong> Phần cứng (giá sát gốc thu hút người dùng) + Hệ sinh thái IoT (sạc dự phòng, vòng đeo tay, đồ gia dụng thông minh) + Dịch vụ Internet.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Theo các case study của Harvard Business School và Forbes, Xiaomi vươn lên nhóm dẫn đầu thị phần smartphone tại Trung Quốc vào năm 2014 và mở rộng mạnh mẽ sang Ấn Độ, Đông Nam Á và Việt Nam.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Giới hạn & Cú xoay trục "New Retail" (2016+):</strong> Khi thị trường trực tuyến bão hòa và đối thủ (Oppo, Vivo) phủ kín cửa hàng vật lý tại các tỉnh nhỏ, mô hình thuần online Flash Sale của Xiaomi chững lại và bị chê là "chiêu trò khan hiếm giả". Xiaomi lập tức sửa sai bằng chiến lược <em>New Retail</em> — mở hàng nghìn cửa hàng trải nghiệm <strong>Xiaomi Home</strong> kết hợp bán hệ sinh thái IoT.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bài toán khởi nghiệp phần cứng 2011 & Rào cản chi phí bán lẻ truyền thống',
        'Slide 2: Xây cộng đồng trước khi bán hàng — Diễn đàn Mi Fan & MIUI',
        'Slide 3: Cơ chế Flash Sale (FOMO + Quản trị dòng tiền/tồn kho)',
        'Slide 4: Mô hình phễu: Phần cứng giá gốc → Hệ sinh thái IoT & Dịch vụ',
        'Slide 5: Cú xoay trục từ "Online-only" sang "New Retail" (Xiaomi Home) khi thị trường trưởng thành',
      ],
      discussionQuestions: [
        'Tại sao chiến lược Flash Sale rất hiệu quả trong 3 năm đầu nhưng lại trở thành điểm yếu khi khách hàng phổ thông muốn cầm thử máy ngoài cửa hàng?',
        'Doanh nghiệp Việt Nam có thể học gì từ cách Xiaomi biến khách hàng sớm thành "đồng tác giả" sản phẩm?',
      ],
      apaReference:
        'Harvard Business School & Forbes. (2014–2018). Fan-Centric Social Media & The Xiaomi Phenomenon: From Flash Sales to New Retail.',
    },
    sources: [
      {
        title: 'Fan-Centric Social Media: The Xiaomi Phenomenon & Business Model Evolution',
        publisher: 'Harvard Business Review / HBS Publishing',
        year: '2015',
        url: 'https://hbr.org/',
      },
      {
        title: 'How Xiaomi’s Zero-Advertising and New Retail Strategy Evolved',
        publisher: 'Forbes Asia',
        year: '2017',
        url: 'https://www.forbes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 25,
    slug: 'coolmate-d2c-doi-tra-60-ngay-thoi-trang-nam-viet-nam',
    title: 'Coolmate — Mô hình D2C thời trang cơ bản nam giới & Vũ khí "Đổi trả 60 ngày" tại Việt Nam',
    titleEn: 'Coolmate — Vietnam’s Men’s Basics D2C Model & the Bold "60-Day Free Return" Trust Engine',
    brand: 'Coolmate',
    countryOrRegion: 'Việt Nam',
    industry: 'Thời trang & Thể thao',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2019 – 2025',
    milestoneYear: 2021,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Direct-to-Consumer (D2C) Model',
      'Risk Reversal (Đổi trả 60 ngày xóa rào cản mua online)',
      'First-Party Customer Data & LTV',
      'Made-in-Vietnam Supply Chain',
    ],
    headlineMetric: 'Gọi vốn thành công qua các vòng đến Series B 6 triệu USD (tổng >11 triệu USD)',
    headlineMetricEn: 'Raised $6M Series B (over $11M total funding) scaling Vietnam D2C menswear',
    keyMetrics: [
      { label: 'Chính sách đột phá', value: 'Đổi trả 60 ngày', note: 'Kể cả đã giặt/sử dụng — xóa nỗi sợ mua quần áo online' },
      { label: 'Cột mốc truyền thông', value: 'Shark Tank 2021', note: 'Chốt deal 500.000 USD & bệ phóng nhận diện toàn quốc' },
      { label: 'Vòng gọi vốn 2024', value: '6 triệu USD Series B', note: 'Dẫn dắt bởi Vertex Ventures SEA & India (VnExpress)' },
    ],
    executiveSummary:
      'Ra đời năm 2019, Coolmate chọn mô hình D2C (bán trực tiếp qua website và sàn TMĐT, không mở hàng loạt cửa hàng vật lý đắt đỏ) cho dòng đồ cơ bản nam giới (áo thun, đồ lót, tất). Chính sách "Đổi trả miễn phí 60 ngày bất kể lý do" trở thành vũ khí xóa bỏ rào cản niềm tin mua sắm online, giúp hãng gọi vốn hơn 11 triệu USD.',
    executiveSummaryEn:
      'Founded in 2019, Coolmate adopted a pure D2C model for men’s basics—bypassing costly retail leases and using a bold "60-day no-questions-asked return" policy to eliminate online shopping friction, raising over $11M.',
    contextHtml: `
      <p>Nam giới Việt Nam thường ngại đi thử đồ ở trung tâm thương mại nhưng lại lo ngại khi mua quần áo online vì sợ sai kích cỡ, vải nóng hoặc khác ảnh quảng cáo. Trong khi đó, các thương hiệu thời trang nội địa truyền thống tốn tỷ trọng chi phí lớn cho mặt bằng cửa hàng và đại lý trung gian.</p>
    `,
    insightAnatomy: {
      observation:
        'Đàn ông thích mua sắm nhanh gọn các món đồ mặc hàng ngày (áo thun trơn, đồ lót, tất, đồ thể thao) theo combo, miễn là chất liệu tốt và đúng size.',
      tension:
        'Mua quần áo qua mạng ở Việt Nam thường gặp tình trạng "giao sai size rất ngại đi đổi trả", khiến khách hàng chần chừ chốt đơn lần đầu.',
      consumerTruth:
        'Nếu thương hiệu dám đứng ra chịu 100% rủi ro thay cho khách hàng ("Không vừa, không ưng? Đổi trả miễn phí tận nhà trong 60 ngày"), rào cản thử nghiệm lần đầu biến mất và tỷ lệ mua lặp lại (LTV) sẽ tăng vọt.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn xây dựng thương hiệu thời trang nam D2C bán chủ yếu qua Website và TMĐT. Nhà đầu tư lo ngại chính sách "đổi trả 60 ngày kể cả đã mặc" sẽ khiến chi phí hoàn hàng đội lên mất kiểm soát. Bạn xử lý thế nào?',
      options: [
        {
          id: 'A',
          label: 'Cắt bỏ chính sách đổi trả, chỉ cho phép kiểm tra hàng trước khi nhận',
          rationale:
            'Làm mất lợi thế khác biệt lớn nhất về Trải nghiệm Khách hàng (CX) so với hàng nghìn shop giá rẻ trên sàn.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Giữ cam kết đổi trả 60 ngày làm vũ khí niềm tin, đồng thời dùng tỷ lệ hoàn trả làm thước đo KPI để siết chặt QC nhà máy và tối ưu bảng quy đổi size theo dữ liệu người Việt',
          rationale:
            'Chính xác! Coolmate biến chính sách hào phóng thành áp lực tích cực buộc chuỗi cung ứng phải kiểm soát lỗi sản phẩm cực chặt và thu thập dữ liệu First-party để tư vấn size chính xác.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Dừng bán online để thuê mặt bằng mở 30 cửa hàng thử đồ ngay năm đầu',
          rationale:
            'Đánh mất bản chất tinh gọn của mô hình D2C và gánh chi phí cố định nặng nề.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Mô hình D2C Tinh gọn & Lấy Khách hàng làm Trung tâm</h3>
      <ul>
        <li><strong>Product Basics & Repeat Purchase:</strong> Tập trung vào đồ cơ bản nam giới có tần suất mua lại cao, đóng gói thành <em>Coolbox</em> tiện lợi.</li>
        <li><strong>Risk Reversal CX:</strong> Quy trình đổi trả 60 ngày hoàn toàn trực tuyến, shipper đến tận nhà thu hồi miễn phí.</li>
        <li><strong>Data-Driven & Shark Tank Leverage:</strong> Kiểm soát dữ liệu khách hàng trực tiếp từ website để chạy Email/CRM chăm sóc vòng đời, kết hợp cú hích truyền thông từ <em>Shark Tank Việt Nam 2021</em> để bứt tốc độ nhận diện.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tháng 10/2024, Coolmate công bố gọi vốn thành công <strong>6 triệu USD vòng Series B</strong> (dẫn dắt bởi Vertex Ventures SEA & India cùng Kairous Capital), nâng tổng vốn huy động vượt <strong>11 triệu USD</strong> (theo VnExpress) để mở rộng xuất khẩu sang Mỹ (Amazon) và Đông Nam Á.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học Quản trị Tăng trưởng:</strong> Trong quá trình mở rộng nhanh, Coolmate từng đối mặt giai đoạn lỗi sản phẩm gia tăng và áp lực lợi nhuận, buộc ban điều hành phải thanh lọc nhà cung cấp và siết quy trình vận hành — chứng minh rằng D2C thành công đòi hỏi năng lực <em>Supply Chain & Operations</em> ngang bằng năng lực <em>Performance Marketing</em>.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Định nghĩa mô hình D2C & Lợi thế cắt giảm trung gian bán lẻ',
        'Slide 2: Giải phẫu tâm lý Risk Reversal — Chính sách Đổi trả 60 ngày',
        'Slide 3: Phễu sản phẩm Basics + Combo giúp tối ưu AOV và LTV',
        'Slide 4: Đòn bẩy truyền thông Shark Tank (2021) đến Series B 6 triệu USD (2024)',
        'Slide 5: Rủi ro tỷ lệ hoàn hàng & Kỷ luật kiểm soát chất lượng nhà máy Việt Nam',
      ],
      discussionQuestions: [
        'Tại sao các sản phẩm cơ bản (áo thun trơn, đồ lót, tất) lại phù hợp với mô hình D2C hơn là thời trang thiết kế cầu kỳ?',
        'Làm thế nào để một thương hiệu D2C giảm sự phụ thuộc vào chi phí quảng cáo Facebook/Google Ads ngày càng đắt đỏ?',
      ],
      apaReference:
        'VnExpress Kinh doanh & Brands Vietnam. (2021–2024). Coolmate gọi vốn Series B 6 triệu USD và bài học vận hành mô hình thời trang nam D2C tại Việt Nam.',
    },
    sources: [
      {
        title: 'Startup thời trang nam Coolmate gọi vốn thành công 6 triệu USD vòng Series B',
        publisher: 'VnExpress Kinh doanh',
        year: '2024',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'Chiến lược D2C và chính sách đổi trả 60 ngày của Coolmate',
        publisher: 'Brands Vietnam / CafeBiz',
        year: '2022',
        url: 'https://www.brandsvietnam.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
