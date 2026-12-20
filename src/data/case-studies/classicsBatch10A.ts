import type { MarketingCaseStudy } from '../../types';

export const classicsBatch10ACases: MarketingCaseStudy[] = [
  {
    id: 90,
    slug: 'byd-tich-hop-doc-blade-battery-va-ma-tran-xe-dien-toan-cau',
    title: 'BYD (2021–2024) — Tích hợp dọc pin Blade Battery & Ma trận sản phẩm xe điện',
    titleEn: 'BYD (2021–2024) — Blade Battery Vertical Integration & EV Product-Price Matrix',
    brand: 'BYD',
    countryOrRegion: 'Trung Quốc, Châu Á & Toàn cầu',
    industry: 'Ô tô & Năng lượng xanh',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2021 – 2024',
    milestoneYear: 2023,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Vertical Integration (~75% linh kiện tự sản xuất)',
      'Product-Price Matrix (Phổ thông Seagull → Hạng sang Yangwang)',
      'Core Component Moat (Pin LFP Blade Battery)',
      'Logistics Independence (Tự sở hữu đội tàu RoRo xuất khẩu)',
    ],
    headlineMetric: 'Doanh số 4,25 triệu+ xe năm 2024, cán mốc 10 triệu xe điện hóa & Lợi thế chi phí ~25–35%',
    headlineMetricEn: 'Sold 4.25M+ passenger NEVs in 2024, reached 10M cumulative electrified vehicles, with a ~25–35% cost moat',
    keyMetrics: [
      { label: 'Doanh số năm 2024', value: '4,25M+ xe', note: 'Đạt cột mốc chiếc xe điện hóa thứ 10 triệu cuối năm 2024' },
      { label: 'Tự chủ linh kiện', value: '~75% nội bộ', note: 'Tự làm từ pin Blade Battery, chip bán dẫn đến mô-tơ điện' },
      { label: 'Lợi thế giá thành', value: 'Rẻ hơn ~25–35%', note: 'Theo báo cáo mổ xẻ chi phí của UBS trích bởi Reuters / FT' },
    ],
    executiveSummary:
      'Trong khi các hãng xe truyền thống phụ thuộc 70–80% linh kiện từ nhà cung cấp bên ngoài, BYD lại đi con đường tích hợp dọc cực đoan: tự sản xuất khoảng 75% giá trị chiếc xe, từ pin LFP Blade Battery, chip bán dẫn đến tàu biển chở xe xuất khẩu. Lợi thế chi phí ~25–35% giúp BYD triển khai ma trận sản phẩm phủ kín từ phân khúc phổ thông đến siêu xe, đạt hơn 4,25 triệu xe năm 2024.',
    executiveSummaryEn:
      'Unlike legacy automakers outsourcing 70–80% of components, BYD manufactures ~75% of its EV bill of materials in-house—including Blade Batteries and semiconductors—achieving a 25–35% cost edge and 4.25M+ annual sales in 2024.',
    contextHtml: `
      <p>Cuộc chiến xe điện (EV) không chỉ là cuộc đua thiết kế hay quảng cáo mà là cuộc chiến giá thành pin — bộ phận chiếm 30–40% giá trị một chiếc ô tô điện.</p>
      <p>Xuất thân là nhà sản xuất pin từ thập niên 1990 trước khi làm ô tô, BYD nhìn thấy cơ hội đảo ngược luật chơi khi biến công nghệ pin an toàn LFP (Blade Battery) thành vũ khí cạnh tranh giá và chuỗi cung ứng.</p>
    `,
    insightAnatomy: {
      observation:
        'Người tiêu dùng đại chúng muốn chuyển sang xe điện nhưng e ngại hai rào cản lớn nhất: giá xe quá đắt so với xe xăng và nỗi lo cháy nổ pin.',
      tension:
        'Nếu phải mua pin từ nhà cung cấp thứ ba (như CATL hay LG), các hãng xe khó lòng giảm giá bán lẻ mà vẫn có lãi.',
      consumerTruth:
        '<strong>Ai làm chủ công nghệ lõi và chi phí sản xuất pin thì người đó nắm quyền định giá (Pricing Power)</strong> trên toàn bộ thị trường xe điện đại chúng.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là lãnh đạo chiến lược BYD. Đối thủ tập trung quảng bá xe điện hạng sang giá $50.000+ để lấy biên lợi nhuận cao. Bạn sử dụng lợi thế tự chủ pin Blade Battery như thế nào?',
      options: [
        {
          id: 'A',
          label: 'Chỉ bán pin cho các hãng xe khác, không tự sản xuất ô tô mang thương hiệu riêng',
          rationale:
            'Bỏ lỡ cơ hội xây dựng thương hiệu tiêu dùng toàn cầu và giá trị hệ sinh thái.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Dùng lợi thế tích hợp dọc (~75% linh kiện tự chủ) để đánh chiếm phân khúc phổ thông (Seagull, Dolphin, Atto 3) bằng giá cạnh tranh vượt trội, đồng thời tách thương hiệu phụ (Denza, Yangwang) lên hạng sang',
          rationale:
            'Chính xác! Chiến lược "Product-Price Matrix" giúp BYD bùng nổ sản lượng 4,25 triệu+ xe năm 2024 mà vẫn bảo toàn biên lợi nhuận gộp.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Phá giá bán lỗ sâu như các startup gọi xe để đốt tiền giành thị phần',
          rationale:
            'Không bền vững về dòng tiền dài hạn nếu không có nền tảng chi phí sản xuất thấp thật sự.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4 Trụ cột Chiến lược Product &amp; Supply Chain của BYD</h3>
      <ul>
        <li><strong>Blade Battery (Cell-to-Pack):</strong> Pin LFP dạng thanh dẹt tăng mật độ không gian, vượt qua bài test đâm xuyên không cháy nổ và giảm mạnh chi phí so với pin NMC truyền thống.</li>
        <li><strong>Extreme Vertical Integration:</strong> Tự chủ từ mỏ nguyên liệu, pin FinDreams, chip bán dẫn BYD Microelectronics đến động cơ điện (~75% giá trị xe).</li>
        <li><strong>Multi-brand Architecture:</strong> Tách biệt rõ BYD (đại chúng) với Denza, Fang Cheng Bao và Yangwang (hạng sang/địa hình) để không bị kẹt trần định vị giá rẻ.</li>
        <li><strong>Đội tàu RoRo riêng:</strong> Tự đóng tàu vận chuyển ô tô xuyên đại dương nhằm tránh đứt gãy logistics xuất khẩu sang Đông Nam Á, Châu Âu và Mỹ Latinh.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đạt cột mốc sản xuất chiếc xe năng lượng mới (NEV) thứ <strong>10 triệu</strong> cuối năm 2024; doanh số xe du lịch năm 2024 vượt <strong>4,25 triệu chiếc</strong> và doanh thu quý III/2024 đạt 28,2 tỷ USD (theo Reuters, Financial Times &amp; báo cáo ngành).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Thách thức toàn cầu hóa:</strong> Dù dẫn đầu về chuỗi cung ứng, khi tiến ra thị trường quốc tế (như Châu Âu hay Việt Nam), BYD đối mặt rào cản thuế quan bảo hộ, tâm lý dè dặt với thương hiệu Trung Quốc ở phân khúc giá cao và hạ tầng trạm sạc công cộng ngoài sân nhà.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Xu hướng Xe điện & Điểm nghẽn chi phí pin 30–40%',
        'Slide 2: Blade Battery — Biến an toàn LFP và cấu trúc Cell-to-Pack thành lợi thế',
        'Slide 3: Tích hợp dọc ~75% — Cách BYD rẻ hơn đối thủ 25–35% mà vẫn có lãi',
        'Slide 4: Ma trận Đa thương hiệu (BYD → Denza → Yangwang)',
        'Slide 5: Bài học 4Ps (Product & Price) gắn liền với Chuỗi cung ứng',
      ],
      discussionQuestions: [
        'Tại sao Marketing hiện đại (đặc biệt chữ Price và Product trong 4Ps) không thể tách rời năng lực quản trị chuỗi cung ứng?',
        'Khi tiến vào Việt Nam hoặc Châu Âu, BYD nên dùng chiến lược định vị thương hiệu nào để vượt qua định kiến "xe giá rẻ"?',
      ],
      apaReference:
        'Reuters & Financial Times. (2023–2024). BYD’s Blade Battery Vertical Integration & Global EV Cost Advantage.',
    },
    sources: [
      {
        title: 'BYD Vertical Integration & 2024 Global NEV Milestones',
        publisher: 'Reuters / Financial Times / European Financial Review',
        year: '2024',
        url: 'https://www.reuters.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 91,
    slug: 'bia-sai-gon-sabeco-len-nhu-rong-va-tre-hoa-di-san-thuong-hieu-viet',
    title: 'Bia Sài Gòn — SABECO — "Lên như Rồng" & Trẻ hóa di sản thương hiệu bia Việt',
    titleEn: 'Bia Saigon (SABECO) — "Rising Like a Dragon" & Heritage Brand Rejuvenation',
    brand: 'Bia Sài Gòn (SABECO)',
    countryOrRegion: 'Việt Nam',
    industry: 'F&B & Đồ uống',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2019 – 2024',
    milestoneYear: 2023,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Heritage Brand Rejuvenation (Hình tượng Rồng vươn lên)',
      'Hyper-Local Cultural Pride ("63 là 1" — Tự hào 63 tỉnh thành)',
      'Omnichannel & AR Gamification (MMA Smarties Awards)',
      'Sports & National Pride Sponsorship',
    ],
    headlineMetric: 'Thắng lớn tại MMA Smarties Awards 2023 (2 Giải Vàng) & 2024 nhờ kết hợp di sản Việt với trải nghiệm số',
    headlineMetricEn: 'Won 2 Golds at MMA Smarties 2023 ("63 as 1") and 2024 Silver awards by modernizing a century-old heritage with AR & omnichannel activations',
    keyMetrics: [
      { label: 'Tái định vị Rồng', value: 'Từ 2019', note: 'Đặt biểu tượng Rồng làm trung tâm nhận diện khát vọng Việt Nam hiện đại' },
      { label: 'MMA Smarties 2023', value: '2 Giải Vàng', note: 'Chiến dịch Tết "63 là 1" (Cross Digital Media & Omnichannel)' },
      { label: 'MMA Smarties 2024', value: '2 Giải Bạc', note: 'Social Media & Web 3.0 AR Game "Dragon Gem"' },
    ],
    executiveSummary:
      'Sở hữu di sản hàng trăm năm nhưng từng bị xem là "bia của thế hệ chú bác", Bia Sài Gòn (SABECO) thực hiện cuộc lột xác từ năm 2019 với hình tượng Rồng trung tâm và tinh thần "Lên như Rồng". Thương hiệu liên tục trẻ hóa qua các chiến dịch Tết gắn kết 63 tỉnh thành ("63 là 1"), tài trợ thể thao quốc gia và ứng dụng công nghệ AR/Omnichannel — mang về loạt giải Vàng, Bạc danh giá tại MMA Smarties Awards 2023–2024.',
    executiveSummaryEn:
      'Transforming from an older-generation staple into a modern national icon, Bia Saigon (SABECO) centered its identity around the Dragon ("Rise Like a Dragon"), localized 63-province pride ("63 as 1"), and AR/omnichannel activations.',
    contextHtml: `
      <p>Thị trường bia Việt Nam chứng kiến sự cạnh tranh khốc liệt từ các thương hiệu ngoại cao cấp (Heineken, Tiger, Budweiser) vốn rất giỏi chinh phục giới trẻ đô thị bằng âm nhạc EDM và lễ hội hiện đại.</p>
      <p>Trong khi đó, Bia Sài Gòn có độ phủ và bề dày lịch sử hàng đầu Việt Nam nhưng cần một diện mạo mới mẻ để chạm tới thế hệ Gen Z và Millennials mà không đánh mất chất "tình nghĩa, phóng khoáng" của thương hiệu quốc dân.</p>
    `,
    insightAnatomy: {
      observation:
        'Người Việt trẻ vẫn có niềm tự hào sâu sắc về quê hương, bản sắc 63 tỉnh thành và tinh thần đồng lòng cổ vũ thể thao Việt Nam, nhưng không thích cách thể hiện sáo rỗng, cũ kỹ.',
      tension:
        'Nếu rập khuôn phong cách tiệc tùng Tây phương như đối thủ ngoại, Bia Sài Gòn sẽ mất đi lợi thế bản địa độc tôn.',
      consumerTruth:
        '<strong>"Di sản Việt được kể bằng ngôn ngữ công nghệ và tinh thần tự hào địa phương (Hyper-local Pride)"</strong> vừa giữ chân khách hàng trung thành, vừa khiến giới trẻ tự hào khi nâng ly Bia Sài Gòn.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là Giám đốc Marketing SABECO. Bạn muốn kéo tệp khách hàng trẻ (20–30 tuổi) yêu thích Bia Sài Gòn hơn trong mùa Tết và các sự kiện lớn. Bạn chọn hướng tiếp cận nào?',
      options: [
        {
          id: 'A',
          label: 'Xóa bỏ hình ảnh Rồng và tên Sài Gòn để đổi sang bao bì tối giản kiểu châu Âu',
          rationale:
            'Đánh mất toàn bộ Brand Equity di sản hàng thế kỷ mà đối thủ ngoại không bao giờ có được.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Hiện đại hóa biểu tượng Rồng ("Lên như Rồng"), tung phiên bản lon 63 tỉnh thành ("63 là 1") kết hợp gamification AR/Omnichannel và đồng hành cùng bóng đá Việt Nam',
          rationale:
            'Chính xác! Sự giao thoa giữa tự hào bản sắc Việt và công nghệ tương tác số giúp Bia Sài Gòn thắng lớn cả về doanh số Tết lẫn 2 Giải Vàng MMA Smarties 2023.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ giảm giá sâu tại các quán nhậu bình dân',
          rationale:
            'Không giải quyết bài toán trẻ hóa hình ảnh thương hiệu và dễ làm giảm giá trị cảm nhận.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Trụ cột Trẻ hóa Di sản của Bia Sài Gòn</h3>
      <ul>
        <li><strong>Biểu tượng Rồng Hiện đại (2019–nay):</strong> Đưa hình ảnh Rồng vươn lên làm tâm điểm bao bì và thông điệp <em>"Lên như Rồng"</em>, biểu trưng cho khát vọng vươn tầm của người Việt.</li>
        <li><strong>Bản địa hóa 63 Tỉnh thành:</strong> Chiến dịch Tết <em>"63 là 1"</em> đưa nét đặc trưng từng địa phương lên lon bia, kích thích người dùng sưu tầm và check-in quê hương.</li>
        <li><strong>Tương tác Số &amp; AR:</strong> Tích hợp trò chơi thực tế tăng cường (AR Game <em>Dragon Gem</em>) và chiến dịch đa kênh kết nối điểm bán offline với mạng xã hội.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Chiến dịch <em>"Bia Saigon Tết 2023 – 63 là 1"</em> đoạt <strong>2 Giải Vàng MMA Smarties Awards 2023</strong> (Cross Digital Media &amp; Omnichannel); tiếp nối bằng <strong>2 Giải Bạc MMA Smarties 2024</strong> cho Social Media và Web 3.0 AR Game (theo Báo Đầu Tư &amp; VietNamNet).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bối cảnh ngành:</strong> Trong bối cảnh Nghị định 100 kiểm soát nồng độ cồn ngày càng chặt chẽ, ngành bia Việt Nam (bao gồm SABECO) phải chuyển dịch mạnh từ việc khuyến khích uống nhiều sang trải nghiệm kết nối văn hóa có trách nhiệm và phát triển các dòng bia độ cồn thấp/không cồn.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Thách thức trẻ hóa thương hiệu di sản trước làn sóng bia ngoại',
        'Slide 2: Bước ngoặt tái nhận diện Rồng & Tinh thần "Lên như Rồng" (2019)',
        'Slide 3: Chiến dịch "63 là 1" — Khi Hyper-local Pride tạo bão chia sẻ',
        'Slide 4: Omnichannel & AR Game "Dragon Gem" — Giải thưởng MMA Smarties 2023–2024',
        'Slide 5: Bài học Heritage Rejuvenation cho các thương hiệu lâu đời tại Việt Nam',
      ],
      discussionQuestions: [
        'Làm thế nào để một thương hiệu Việt lâu đời giữ được "hồn cốt văn hóa" mà vẫn khiến Gen Z thấy hiện đại, không bị "già"?',
        'Tại sao ý tưởng in tên 63 tỉnh thành lên bao bì lại có sức lan tỏa tự nhiên cực mạnh trên mạng xã hội Việt Nam?',
      ],
      apaReference:
        'Báo Đầu Tư, VietNamNet & Brands Vietnam. (2019–2024). SABECO & Bia Saigon Brand Rejuvenation and MMA Smarties Awards.',
    },
    sources: [
      {
        title: 'Bia Saigon Wins Gold & Silver at MMA Smarties Awards',
        publisher: 'Báo Đầu Tư / VietNamNet / Brands Vietnam',
        year: '2024',
        url: 'https://baodautu.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 92,
    slug: 'yody-viet-nam-danh-chiem-tinh-le-polo-cafe-va-bai-hoc-tai-cau-truc-chuoi',
    title: 'YODY (Việt Nam) — Đánh chiếm tỉnh lẻ bằng Polo Cafe & Bài học tái cấu trúc chuỗi',
    titleEn: 'YODY (Vietnam) — Provincial Expansion Strategy, Polo Cafe & Retail Restructuring',
    brand: 'YODY',
    countryOrRegion: 'Việt Nam',
    industry: 'Thời trang & Bán lẻ',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2020 – 2024',
    milestoneYear: 2022,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Blue Ocean Geography ("Nông thôn bao vây thành thị" — Đánh chiếm tỉnh lẻ)',
      'Hero Product Strategy (Áo Polo Cafe bã cà phê tái chế)',
      'Service-led Retail (Thử đồ & Phục vụ tận tâm tại tuyến huyện/tỉnh)',
      'Inventory & Store Optimization (Tái cấu trúc sau tăng trưởng nóng)',
    ],
    headlineMetric: 'Mở rộng >250–300 cửa hàng phủ khắp tỉnh thành & Đưa áo Polo Cafe thành sản phẩm chủ lực xanh',
    headlineMetricEn: 'Scaled past 250–300 stores across provincial Vietnam using Polo Cafe hero products and localized retail service',
    keyMetrics: [
      { label: 'Độ phủ hệ thống', value: '250–300+ shop', note: 'Tập trung mạnh vào trung tâm tỉnh lỵ, thị xã thay vì chỉ Hà Nội/TP.HCM' },
      { label: 'Sản phẩm chủ lực', value: 'Polo Cafe', note: 'Chất liệu sợi bã cà phê + nhựa PET tái chế: khử mùi, chống tia UV' },
      { label: 'Phân khúc mục tiêu', value: 'Gia đình tuyến tỉnh', note: 'Giải quyết khoảng trống trải nghiệm mua sắm thời trang chuẩn mực ở tỉnh' },
    ],
    executiveSummary:
      'Trong khi phần lớn thương hiệu thời trang Việt chen chúc thuê mặt bằng đắt đỏ ở trung tâm Hà Nội và TP.HCM, YODY chọn chiến lược "đánh chiếm tỉnh lẻ" — mở hơn 250–300 cửa hàng khang trang tại các tỉnh thành và thị trấn lớn, kết hợp dòng sản phẩm chủ lực Polo Cafe thân thiện môi trường. Bên cạnh tốc độ phủ sóng thần tốc, hành trình của YODY còn để lại bài học thực tiễn quý giá về kiểm soát tồn kho và tái cấu trúc điểm bán sau giai đoạn mở rộng nóng.',
    executiveSummaryEn:
      'Bypassing saturated metro centers, YODY expanded to 250–300+ stores across provincial Vietnam, anchoring its growth on eco-tech Polo Cafe shirts while learning tough operational lessons on inventory and store restructuring.',
    contextHtml: `
      <p>Người tiêu dùng tại các tỉnh lẻ và thành phố vệ tinh ở Việt Nam có thu nhập tăng nhanh, nhưng lại thiếu các cửa hàng thời trang gia đình có không gian đẹp, mát mẻ, niêm yết giá rõ ràng và dịch vụ chăm sóc chuẩn mực.</p>
      <p>CEO Nguyễn Việt Hòa nhận ra mặt bằng góc phố tại các tỉnh có giá thuê rẻ hơn nhiều so với lõi trung tâm Hà Nội/TP.HCM, nhưng sức mua của tệp khách hàng gia đình địa phương lại rất ổn định.</p>
    `,
    insightAnatomy: {
      observation:
        'Khách hàng ở tỉnh thường phải mua quần áo ở chợ truyền thống (nóng bức, nói thách) hoặc đặt hàng online hên xui về chất vải.',
      tension:
        'Các hãng thời trang lớn ngại mở cửa hàng ở tỉnh vì lo ngại chi phí vận hành chuỗi phân tán và sức mua không đủ cao.',
      consumerTruth:
        'Mang đến một <strong>cửa hàng sáng đẹp, nhân viên niềm nở, sản phẩm ứng dụng thực tế (áo Polo thoáng mát cho cả gia đình) ngay tại ngã tư trung tâm tỉnh</strong> sẽ tạo ra hiệu ứng độc quyền cảm xúc tại địa phương.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là nhà sáng lập một thương hiệu thời trang Việt mới nổi với ngân sách có hạn. Bạn chọn mở 5 cửa hàng ở phố cổ/trung tâm TP.HCM hay mở 30 cửa hàng ở các tỉnh lân cận?',
      options: [
        {
          id: 'A',
          label: 'Dồn toàn bộ vốn thuê mặt bằng mặt tiền quận 1 TP.HCM hoặc Hoàn Kiếm Hà Nội để lấy tiếng',
          rationale:
            'Chi phí thuê mặt bằng và cạnh tranh với Zara, Uniqlo, H&M sẽ nhanh chóng đốt cạn dòng tiền.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Đánh chiếm thị trường tỉnh lẻ bằng mặt bằng đẹp, giá thuê hợp lý, kết hợp sản phẩm Hero dễ bán số lượng lớn (Polo Cafe) rồi mới tiến ngược về đô thị lớn',
          rationale:
            'Chính xác! Chiến lược "lấy tỉnh nuôi thành thị" giúp YODY nhanh chóng vượt mốc 250–300 cửa hàng trên toàn quốc.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ bán qua livestream giá rẻ 99.000đ không mở cửa hàng',
          rationale:
            'Khó xây dựng niềm tin chất lượng vải công nghệ cao và dễ rơi vào cuộc đua giá rẻ bào mòn lợi nhuận.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Đòn bẩy Tăng trưởng của YODY</h3>
      <ul>
        <li><strong>Place (Phân phối Tỉnh lẻ):</strong> Phủ sóng dày đặc tại các trục đường chính ở tỉnh lỵ, tạo nhận diện thương hiệu hàng ngày cho người dân địa phương.</li>
        <li><strong>Product (Vải công nghệ Polo Cafe):</strong> Tận dụng xu hướng thời trang xanh — sợi bã cà phê khử mùi, thấm hút mồ hôi, chống tia UV — làm câu chuyện bán hàng khác biệt so với áo thun chợ.</li>
        <li><strong>People &amp; Process:</strong> Văn hóa phục vụ nhiệt tình từ khâu dắt xe, tư vấn cho đến chính sách đổi trả linh hoạt tạo thiện cảm mạnh ở thị trường tỉnh.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Phát triển chuỗi vượt mốc <strong>250–300 cửa hàng</strong> trên toàn quốc; dòng <strong>Polo Cafe</strong> trở thành sản phẩm chủ lực gắn liền với thương hiệu (theo CafeF &amp; VnExpress).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học Quản trị Tồn kho &amp; Tái cấu trúc:</strong> Mở rộng nhanh hàng trăm cửa hàng thời trang luôn đi kèm áp lực vốn lưu động và tồn kho theo mùa. Sau giai đoạn tăng trưởng nóng, các chuỗi bán lẻ thời trang Việt (như YODY) đều phải bước vào giai đoạn siết chặt hiệu quả từng điểm bán, đóng các cửa hàng kém hiệu quả và tối ưu vòng quay tồn kho để bảo toàn lợi nhuận ròng.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Khoảng trống thị trường Thời trang Gia đình tại các tỉnh thành Việt Nam',
        'Slide 2: Chiến lược "Lấy tỉnh làm bàn đạp" — Bài toán giá thuê & sức mua',
        'Slide 3: Hero Product "Polo Cafe" — Biến công nghệ chất liệu thành USP dễ hiểu',
        'Slide 4: Mặt trái của mở rộng thần tốc — Quản trị tồn kho & Tái cấu trúc chuỗi',
      ],
      discussionQuestions: [
        'Vì sao chiến lược "đánh chiếm tỉnh lẻ" lại hiệu quả với YODY, Thế Giới Di Động hay Bách Hóa Xanh tại Việt Nam?',
        'Theo bạn, khi mở tới hàng trăm cửa hàng thời trang, rủi ro lớn nhất nằm ở khâu Marketing hay khâu Chuỗi cung ứng/Tồn kho?',
      ],
      apaReference:
        'CafeF & VnExpress. (2022–2024). Chiến lược phủ sóng tỉnh lẻ và sản phẩm Polo Cafe của thời trang YODY.',
    },
    sources: [
      {
        title: 'Chiến lược mở rộng tỉnh lẻ & dòng sản phẩm Polo Cafe của YODY',
        publisher: 'CafeF / VnExpress',
        year: '2024',
        url: 'https://cafef.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 93,
    slug: 'nam-ngu-chin-su-masan-phan-khuc-dai-chung-nuoc-cham-va-quan-tri-khung-hoang',
    title: 'Nam Ngư & Chin-Su (Masan) — Phân khúc đại chúng ngành nước chấm & Quản trị khủng hoảng',
    titleEn: 'Nam Ngu & Chin-Su (Masan) — Mass-Market Sauce Dominance & Crisis Management',
    brand: 'Masan Consumer (Nam Ngư & Chin-Su)',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & Gia vị',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2007 – nay',
    milestoneYear: 2007,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Mass-Market Palate Standardization (Khẩu vị hài hòa cho số đông)',
      'Deep General Trade Distribution (Phủ hàng trăm nghìn điểm bán lẻ)',
      'Two-Tier Brand Portfolio (Chin-Su trung/cao cấp — Nam Ngư đại chúng)',
      'Crisis & Category Debate Analysis (Nước chấm công nghiệp vs. Truyền thống)',
    ],
    headlineMetric: 'Chiếm lĩnh thị phần áp đảo ngành nước chấm đóng chai Việt Nam nhờ chuẩn hóa khẩu vị & độ phủ phân phối sâu rộng',
    headlineMetricEn: 'Captured dominant share of Vietnam’s bottled fish-sauce category through standardized mass-market taste and deep GT distribution',
    keyMetrics: [
      { label: 'Danh mục 2 tầng', value: 'Chin-Su & Nam Ngư', note: 'Phủ từ phân khúc phổ thông đại chúng đến dòng gia vị cao cấp hơn' },
      { label: 'Kênh phân phối', value: 'GT & MT toàn quốc', note: 'Hiện diện từ tạp hóa nông thôn đến siêu thị thành thị' },
      { label: 'Bài học phản biện', value: 'Khủng hoảng 2016', note: 'Cuộc tranh luận lịch sử giữa nước mắm truyền thống và công nghiệp' },
    ],
    executiveSummary:
      'Trước thập niên 2000, nước mắm Việt Nam chủ yếu bán lẻ truyền thống, mùi nồng và chất lượng không đồng đều giữa các vùng. Masan Consumer đã thay đổi hoàn toàn cục diện với cặp thương hiệu Chin-Su (2002) và Nam Ngư (2007): tạo ra dòng nước chấm pha chế có vị dịu hài hòa hợp khẩu vị số đông, đóng chai tiện lợi và phủ kín hệ thống tạp hóa toàn quốc. Tuy nhiên, sự thống trị này cũng kéo theo cuộc tranh luận truyền thông dữ dội về ranh giới "nước mắm" và "nước chấm" năm 2016.',
    executiveSummaryEn:
      'Masan transformed Vietnam’s fragmented fish-sauce market with Chin-Su and Nam Ngu—standardizing mild mass-market taste, hygienic bottling, and nationwide General Trade reach, while navigating intense public debates over traditional vs. industrial sauce.',
    contextHtml: `
      <p>Nước mắm là gia vị thiết yếu trong mọi bữa cơm Việt, nhưng trước đây người tiêu dùng thường phải mua tại các cơ sở sản xuất địa phương với độ mặn gắt, mùi đậm và thiếu chuẩn mực vệ sinh công nghiệp đồng nhất.</p>
      <p>Masan nhìn thấy cơ hội chuẩn hóa ngành hàng gia vị tỷ đô bằng tư duy FMCG hiện đại: biến một mặt hàng truyền thống phân mảnh thành sản phẩm đóng chai thương hiệu quốc dân.</p>
    `,
    insightAnatomy: {
      observation:
        'Nhiều gia đình trẻ và trẻ em thành thị thấy nước mắm cốt truyền thống quá mặn và nồng mùi khi dùng chấm trực tiếp hàng ngày.',
      tension:
        'Người tiêu dùng muốn sự tiện lợi, giá bình dân, vị ngọt dịu dễ ăn, nhưng vẫn mong muốn cảm giác an toàn vệ sinh thực phẩm.',
      consumerTruth:
        'Chuẩn hóa một sản phẩm <strong>"dịu vị, dễ dùng cho cả nhà, sạch sẽ và có mặt ở mọi tiệm tạp hóa đầu ngõ"</strong> sẽ mở khóa thị trường đại chúng khổng lồ.',
    },
    cmoDilemma: {
      situationPrompt:
        'Khi định vị dòng nước chấm công nghiệp đại chúng để mở rộng thị phần toàn quốc, bạn cần giải quyết bài toán cân bằng nào giữa khẩu vị, giá cả và minh bạch thông tin?',
      options: [
        {
          id: 'A',
          label: 'Chỉ sản xuất nước mắm cốt ủ thùng gỗ truyền thống giá 200.000đ/chai nhỏ',
          rationale:
            'Phân khúc ngách cao cấp, khó đạt sản lượng đại chúng trên quy mô hàng chục triệu hộ gia đình.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Xây dựng cặp thương hiệu Chin-Su & Nam Ngư cân bằng khẩu vị số đông với hệ thống phân phối sâu rộng, đồng thời minh bạch định danh "nước chấm / pha chế" theo quy chuẩn và phát triển thêm dòng cao đạm truyền thống cho phân khúc riêng',
          rationale:
            'Chính xác! Thực tế Masan đã chiếm lĩnh thị phần áp đảo bằng phân khúc đại chúng và ngày nay cũng mở rộng sang cả dòng nước mắm truyền thống cao cấp để đáp ứng đa dạng nhu cầu.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Bỏ qua kênh tạp hóa truyền thống, chỉ bán tại siêu thị lớn',
          rationale:
            'Mất tới hơn 70–80% điểm chạm mua sắm gia vị hàng ngày của người Việt.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4Ps Thực chiến của Ngành hàng Gia vị Masan</h3>
      <ul>
        <li><strong>Product (Phân tầng danh mục):</strong> Chin-Su định vị cao hơn một bậc về hương vị/ẩm thực, còn Nam Ngư đánh thẳng vào phân khúc phổ thông đại chúng với vị dịu nhẹ dễ ăn.</li>
        <li><strong>Place (Độ phủ GT sâu rộng):</strong> Mạng lưới nhà phân phối đưa từng chai nước chấm tới tận các cửa hàng tạp hóa vùng sâu vùng xa.</li>
        <li><strong>Promotion:</strong> Truyền thông TVC tần suất cao nhấn mạnh sự an toàn, bữa cơm gia đình sum vầy và niềm tự hào ẩm thực Việt.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Nam Ngư và Chin-Su giúp Masan Consumer nắm giữ thị phần áp đảo trong ngành nước chấm đóng chai tại Việt Nam (có giai đoạn đạt trên 70% thị phần ngành hàng theo báo cáo thị trường &amp; VnExpress), trở thành trụ cột doanh thu FMCG của tập đoàn.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Phân tích đa chiều (Khủng hoảng 2016):</strong> Cuộc tranh luận về hàm lượng Arsen hữu cơ và định danh "nước mắm truyền thống vs. nước chấm công nghiệp" năm 2016 là bài học lớn về <em>truyền thông cạnh tranh và đạo đức ngành hàng</em>. Khi dư luận ngày càng quan tâm đến sức khỏe và giá trị nguyên bản, minh bạch thành phần trên nhãn mác là điều kiện bắt buộc để giữ niềm tin bền vững.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Thị trường nước mắm Việt Nam trước & sau khi Masan chuẩn hóa đóng chai',
        'Slide 2: Chiến lược 2 thương hiệu Chin-Su (2002) & Nam Ngư (2007)',
        'Slide 3: Vũ khí Distribution (GT) & Chuẩn hóa khẩu vị đại chúng',
        'Slide 4: Phân tích đa chiều cuộc tranh luận "Nước mắm vs. Nước chấm" (2016)',
        'Slide 5: Bài học minh bạch nhãn mác & xu hướng sống xanh hiện đại',
      ],
      discussionQuestions: [
        'Vì sao nước chấm công nghiệp lại chiếm được thị phần áp đảo dù người Việt vẫn rất trân trọng giá trị của nước mắm truyền thống?',
        'Theo bạn, cách tốt nhất để nước mắm truyền thống cạnh tranh lại các tập đoàn FMCG lớn là gì?',
      ],
      apaReference:
        'VnExpress & Brands Vietnam. (2016–2023). Thị phần ngành nước mắm – nước chấm Việt Nam và bài học từ Nam Ngư, Chin-Su.',
    },
    sources: [
      {
        title: 'Cuộc đua thị phần nước mắm công nghiệp & truyền thống tại Việt Nam',
        publisher: 'VnExpress / Brands Vietnam',
        year: '2023',
        url: 'https://vnexpress.net/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 94,
    slug: 'oatly-2014-2021-di-duong-vong-qua-barista-quan-ca-phe-truoc-khi-vao-sieu-thi',
    title: 'Oatly (2014–2021) — Đi đường vòng qua Barista quán cà phê trước khi vào siêu thị',
    titleEn: 'Oatly (2014–2021) — The Café-First Barista Strategy Before Grocery Retail',
    brand: 'Oatly',
    countryOrRegion: 'Thụy Điển, Mỹ & Toàn cầu',
    industry: 'FMCG & Thực phẩm thực vật',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2014 – 2021',
    milestoneYear: 2016,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'B2B2C Trickle-Down Channel Strategy (Quán cà phê → Siêu thị)',
      'Opinion Leader Endorsement (Specialty Coffee Baristas)',
      'Product Innovation for Channel Fit (Oatly Barista Edition)',
      'Irreverent Anti-Corporate Brand Voice',
    ],
    headlineMetric: 'Từ thương hiệu sữa yến mạch ít người biết tại Thụy Điển bùng nổ thành hiện tượng cháy hàng toàn cầu tại Mỹ & chuỗi Starbucks',
    headlineMetricEn: 'Transformed a sleepy Swedish oat-milk maker into a global phenomenon by seeding elite NYC coffee shops before grocery retail',
    keyMetrics: [
      { label: 'Chiến thuật mở đường', value: '~10+ quán cà phê', note: 'Thuyết phục các quán specialty hàng đầu New York dùng thử trước' },
      { label: 'Sản phẩm khóa kênh', value: 'Barista Edition', note: 'Công thức đánh bọt mịn không tách lớp khi pha cùng espresso nóng' },
      { label: 'Hiệu ứng kéo (Pull)', value: 'Cháy kệ siêu thị', note: 'Khách uống latte xong tự đi tìm mua ngoài siêu thị' },
    ],
    executiveSummary:
      'Khi mang sữa yến mạch từ Thụy Điển sang Mỹ, CEO Toni Petersson biết rằng nếu xin lên kệ siêu thị ngay sẽ bị chìm nghỉm trong góc "thực phẩm cho người dị ứng sữa". Thay vào đó, Oatly chế tạo riêng dòng *Barista Edition* đánh bọt hoàn hảo cho pha chế, rồi đi đường vòng tiếp cận khoảng 10 quán cà phê Specialty sành điệu nhất New York. Giới Barista trở thành đại sứ bảo chứng, tạo ra lực hút (Pull Demand) khiến khách hàng tự lùng sục Oatly tại siêu thị.',
    executiveSummaryEn:
      'Rather than fighting for crowded supermarket shelves, Oatly engineered a foam-friendly Barista Edition and seeded top NYC specialty coffee shops. Baristas became trusted gatekeepers, sparking organic pull demand that led to retail sellouts.',
    contextHtml: `
      <p>Đầu thập niên 2010, sữa thực vật (đậu nành, hạnh nhân) tại siêu thị thường bị gắn mác "đồ thay thế nhạt nhẽo cho người bất dung nạp lactose" và hay bị vón cục khi đổ vào cà phê espresso nóng.</p>
      <p>Oatly muốn vào thị trường Mỹ khổng lồ nhưng ngân sách marketing không thể đọ lại các tập đoàn sữa bò hay sữa hạnh nhân tỷ đô.</p>
    `,
    insightAnatomy: {
      observation:
        'Người trẻ đô thị không nghe quảng cáo sữa trên TV, nhưng họ tuyệt đối tin tưởng gu thẩm mỹ và khẩu vị của anh/chị Barista ở quán cà phê Specialty yêu thích.',
      tension:
        'Các loại sữa thực vật cũ không thể vẽ Latte Art đẹp vì thiếu độ béo và độ ổn định nhiệt.',
      consumerTruth:
        '<strong>"Quán cà phê ảnh hưởng lẫn nhau, và Barista ảnh hưởng tới cả thành phố"</strong> — chinh phục được người pha chế khó tính nhất chính là con đường ngắn nhất để đi vào lối sống đại chúng.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là Toni Petersson đưa Oatly tiến vào nước Mỹ với ngân sách khiêm tốn. Siêu thị đòi phí lên kệ (Slotting Fee) rất cao và không ai biết sữa yến mạch là gì. Bạn chọn chiến lược xâm nhập nào?',
      options: [
        {
          id: 'A',
          label: 'Vay tiền trả phí lên kệ cho 2.000 siêu thị cùng lúc và phát tờ rơi giảm giá',
          rationale:
            'Không có nhu cầu tự nhiên (Pull), hàng sẽ nằm chết trên kệ và nhanh chóng bị siêu thị cắt hợp đồng.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Đi đường vòng B2B2C: Tặng mẫu Barista Edition cho ~10 quán cà phê Specialty đỉnh nhất New York để tạo trào lưu Latte sữa yến mạch, kích thích khách hàng tự hỏi mua ở siêu thị',
          rationale:
            'Chính xác! Lực kéo từ quán cà phê đã tạo nên cơn sốt cháy hàng trên toàn nước Mỹ và mở đường hợp tác với Starbucks.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ bán qua bệnh viện như một sản phẩm dinh dưỡng y tế',
          rationale:
            'Tự thu hẹp mình vào thị trường ngách bệnh lý thay vì thị trường phong cách sống rộng lớn.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Nghệ thuật "Trickle-Up" (Từ Đỉnh Văn hóa xuống Đại chúng)</h3>
      <ul>
        <li><strong>Product-Channel Fit:</strong> Phát triển công thức <em>Barista Edition</em> đánh bọt microfoam mượt như sữa bò, giúp Barista vẽ Latte Art dễ dàng.</li>
        <li><strong>Seed the Gatekeepers:</strong> Tập trung vào nhóm quán cà phê độc lập có tầm ảnh hưởng (Opinion Leaders) thay vì rải đều.</li>
        <li><strong>Tái thiết kế Bao bì Nổi loạn:</strong> Thay vỏ hộp y tế nhàm chán bằng ngôn ngữ hài hước, tự trào thẳng thắn trên từng mặt hộp sữa.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tạo nên cơn sốt thiếu hàng diện rộng khi bước vào siêu thị Mỹ nhờ nhu cầu tự nhiên có sẵn, đưa Oatly từ thương hiệu nhỏ Bắc Âu vươn lên toàn cầu và ký hợp tác cung ứng cho các chuỗi lớn như Starbucks (theo Fast Company &amp; The Guardian).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Startup F&amp;B tại Việt Nam:</strong> Rất nhiều thương hiệu syrup, sữa hạt hay trà đặc sản Việt Nam cũng có thể học Oatly: đừng vội đốt tiền vào sàn thương mại điện tử hay siêu thị ngay từ ngày đầu — hãy chinh phục các Barista/Bartender ở những quán cà phê có gu nhất.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Thách thức của Oatly khi bước vào thị trường Mỹ bị thống trị bởi sữa bò & hạnh nhân',
        'Slide 2: Tại sao đường thẳng (Siêu thị) lại thất bại, còn đường vòng (Quán cà phê) lại thắng?',
        'Slide 3: Vũ khí sản phẩm — Oatly Barista Edition giải quyết nỗi đau của thợ pha chế',
        'Slide 4: Cơ chế tạo Pull Demand trước khi vào kênh bán lẻ đại chúng',
      ],
      discussionQuestions: [
        'Trong ngành hàng của bạn, ai đóng vai trò giống như "Barista quán cà phê" — những người có quyền bảo chứng sản phẩm trước số đông?',
        'Vì sao thiết kế sản phẩm (Barista Edition) lại là điều kiện tiên quyết để chiến lược đi đường vòng này thành công?',
      ],
      apaReference:
        'Fast Company & The Guardian. (2018–2021). How Oatly’s Coffee Shop Barista Strategy Sparked a Global Oat Milk Craze.',
    },
    sources: [
      {
        title: 'How Oatly Conquered America Through Coffee Shops',
        publisher: 'Fast Company / The Guardian',
        year: '2020',
        url: 'https://www.fastcompany.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 95,
    slug: 'starbucks-kien-tao-third-place-va-nghich-ly-qua-tai-don-app',
    title: 'Starbucks — Kiến tạo "Third Place" & Nghịch lý quá tải đơn đặt qua App (2023–2024)',
    titleEn: 'Starbucks — Inventing the "Third Place" vs. The Mobile Order Bottleneck (2023–2024)',
    brand: 'Starbucks',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'F&B & Chuỗi cà phê',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '1987 – 2024',
    milestoneYear: 1990,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Experiential Servicescape ("The Third Place" — Howard Schultz)',
      'Digital Convenience vs. Brand Soul Paradox',
      'Service Operations Bottleneck (Mobile Order & Pay Mosh Pit)',
      'Turnaround Execution (Brian Niccol — 2024)',
    ],
    headlineMetric: 'Định nghĩa "Chốn thứ ba" bán ly cà phê $5, nhưng đối mặt khủng hoảng tắc nghẽn quầy giao đồ Mobile App giai đoạn 2023–2024',
    headlineMetricEn: 'Pioneered the "Third Place" experiential model, later confronting mobile-order "mosh pit" bottlenecks tackled by CEO Brian Niccol',
    keyMetrics: [
      { label: 'Khái niệm di sản', value: 'Third Place', note: 'Không gian giữa nhà và nơi làm việc được Howard Schultz đưa vào từ Ý' },
      { label: 'Điểm nghẽn 2023–2024', value: 'Mobile Order', note: 'Đơn tùy biến phức tạp qua app gây dồn ứ tại quầy pha chế' },
      { label: 'Xoay trục 2024', value: 'Brian Niccol', note: 'Tinh gọn menu, sửa thuật toán hẹn giờ app & khôi phục không gian quán' },
    ],
    executiveSummary:
      'Howard Schultz từng đưa Starbucks thành biểu tượng toàn cầu khi bán không gian "Chốn thứ ba" (Third Place) ấm cúng giữa nhà và công sở, nơi khách hàng vui vẻ trả $5 cho một ly cà phê. Tuy nhiên, khi đơn đặt hàng qua Mobile App bùng nổ, sự tiện lợi số lại biến nhiều cửa hàng thành "bãi chờ hỗn loạn" (mosh pit) quá tải đơn pha chế phức tạp — buộc chính Schultz cảnh báo đây là "gót chân Achilles" và tân CEO Brian Niccol (2024) phải cải tổ lại trải nghiệm.',
    executiveSummaryEn:
      'Howard Schultz built Starbucks into a global icon around the welcoming "Third Place." Yet surging customized mobile orders later congested pickup counters—prompting Schultz’s warning and CEO Brian Niccol’s 2024 operational turnaround.',
    contextHtml: `
      <p>Thập niên 1980–1990, người Mỹ chỉ uống cà phê lọc rẻ tiền tại nhà hoặc quán ăn bình dân. Lấy cảm hứng từ các quán espresso Ý, Howard Schultz biến Starbucks thành "Chốn thứ ba" — nơi có hương cà phê rang xay, nhạc nhẹ, ghế êm và kết nối con người.</p>
      <p>Nhưng 30 năm sau, sự tiện lợi của ứng dụng Mobile Order &amp; Pay cùng hàng trăm công thức đồ uống tùy biến (thêm bọt kem lạnh, siro, sữa hạt) lại tạo ra nghịch lý ngay tại quầy bar.</p>
    `,
    insightAnatomy: {
      observation:
        'Khách hàng đặt qua app muốn lấy đồ ngay trong 3 phút, trong khi nhân viên pha chế bị ngập trong hàng dài đơn tùy biến phức tạp và người giao hàng đứng chật kín quầy.',
      tension:
        'Tối ưu hóa quá mức cho tốc độ và sự tiện lợi kỹ thuật số đã vô tình giết chết sự thư thái, ấm áp — thứ vốn là linh hồn khiến khách hàng chấp nhận giá cao của Starbucks.',
      consumerTruth:
        '<strong>Khi một thương hiệu trải nghiệm (Experiential Brand) đánh mất không gian cảm xúc để chạy theo tốc độ giao dịch, nó tự biến mình thành một quán bán đồ mang đi đắt đỏ</strong>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là tân CEO Starbucks năm 2024 đối mặt cảnh quầy nhận đồ tắc nghẽn vì đơn Mobile App và khách ngồi tại quán bỏ đi vì ồn ào, đợi lâu. Bạn xử lý nghịch lý này ra sao?',
      options: [
        {
          id: 'A',
          label: 'Dẹp bỏ hoàn toàn việc ngồi lại, biến mọi quán Starbucks thành ki-ốt chỉ bán mang đi',
          rationale:
            'Xóa sạch lợi thế định vị "Third Place" và khiến Starbucks phải cạnh tranh trực diện về giá với các chuỗi take-away rẻ tiền.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Cải tổ thuật toán hẹn giờ chính xác trên App, tinh gọn các món quá rườm rà, tách luồng giao đồ Mobile với không gian ngồi thưởng thức tại quán (chiến lược của Brian Niccol)',
          rationale:
            'Chính xác! Cân bằng lại giữa hiệu suất vận hành số (Digital Efficiency) và bản sắc trải nghiệm vật lý (Physical Third Place) là chìa khóa hồi sinh thương hiệu.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Tăng thêm 30 loại topping tùy biến mới để kéo giá trị trung bình đơn hàng',
          rationale:
            'Càng làm nghẽn cổ chai pha chế của Barista và kéo dài thời gian chờ đợi.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Hai Chương Lịch sử của Trải nghiệm Starbucks</h3>
      <ul>
        <li><strong>Chương 1 (Kiến tạo Third Place):</strong> Chuyển dịch giá trị từ "hạt cà phê hàng hóa" (Commodity) sang "trải nghiệm không gian" (Experience Economy), biến tên viết trên ly và hương thơm tại quán thành dấu ấn văn hóa.</li>
        <li><strong>Chương 2 (Cân bằng Số &amp; Vật lý 2024):</strong> Sửa lỗi app báo sai thời gian chờ, đơn giản hóa quy trình pha chế cho Barista và đầu tư lại bàn ghế, ly sứ cho khách ngồi tại quán.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Khái niệm <em>Third Place</em> giúp Starbucks mở rộng thành chuỗi cà phê lớn nhất thế giới; đồng thời cuộc cải tổ năm 2024 dưới thời Brian Niccol trở thành bài học kinh điển mới về quản trị xung đột giữa kênh Digital và trải nghiệm tại điểm bán (theo WSJ, Fortune &amp; Fast Company).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho chuỗi F&amp;B Việt Nam:</strong> Sự bùng nổ của GrabFood, ShopeeFood tại Việt Nam cũng đang tạo ra cảnh tượng tương tự: tài xế áo xanh/cam đứng kín cửa quán cà phê có thể làm giảm trải nghiệm thư giãn của khách ngồi tại chỗ nếu không thiết kế quầy nhận hàng riêng biệt.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Howard Schultz & Phát minh "Third Place" — Bán trải nghiệm thay vì cà phê $1',
        'Slide 2: Khi Mobile Order biến quán cà phê thành "bãi chờ hỗn loạn"',
        'Slide 3: Bẫy Tùy biến (Customization Trap) làm tê liệt Barista',
        'Slide 4: Kế hoạch khôi phục bản sắc của CEO Brian Niccol (2024)',
        'Slide 5: Bài học cân bằng Offline Experience & Online Convenience cho F&B',
      ],
      discussionQuestions: [
        'Làm thế nào một chuỗi F&B vừa phục vụ tốt khách đặt qua App/Giao hàng, vừa giữ được sự yên tĩnh và ấm cúng cho khách ngồi tại quán?',
        'Liệu khái niệm "Third Place" có còn phù hợp với Gen Z ngày nay hay đã thay đổi hình thái?',
      ],
      apaReference:
        'Fortune, WSJ & Fast Company. (2024). Starbucks’ Third Place Dilemma: Balancing Mobile Order Convenience with Café Culture.',
    },
    sources: [
      {
        title: 'How Starbucks’ Mobile App Became Its Achilles’ Heel & Brian Niccol’s Fix',
        publisher: 'Fortune / Fast Company / WSJ',
        year: '2024',
        url: 'https://fortune.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
