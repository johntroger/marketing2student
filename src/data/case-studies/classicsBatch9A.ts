import type { MarketingCaseStudy } from '../../types';

export const classicsBatch9ACases: MarketingCaseStudy[] = [
  {
    id: 80,
    slug: 'ikea-hieu-ung-tu-lap-rap-me-cung-mot-chieu-va-xuc-xich-1-do',
    title: 'IKEA — "Hiệu ứng IKEA" (Tự lắp ráp thêm yêu), Mê cung 1 chiều & Xúc xích mồi $1',
    titleEn: 'IKEA — The IKEA Effect, One-Way Maze Store Design & Loss-Leader Bistro',
    brand: 'IKEA',
    countryOrRegion: 'Thụy Điển & Toàn cầu',
    industry: 'Bán lẻ & Nội thất',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2012 – nay',
    milestoneYear: 2012,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Behavioral Economics (The IKEA Effect — Norton, Mochon & Ariely)',
      'Flat-pack Logistics & Co-creation Value',
      'Choice Architecture (One-Way Showroom Maze)',
      'Peak-End Rule & Loss-Leader Bistro ($1 Hot Dog)',
    ],
    headlineMetric: 'Khách tự lắp ráp sẵn sàng định giá sản phẩm cao hơn đáng kể & Đẩy tỷ suất mua ngẫu hứng tại showroom',
    headlineMetricEn: 'Self-assembly labor increases perceived product valuation (JCP 2012) alongside high-conversion maze retail',
    keyMetrics: [
      { label: 'Nghiên cứu kinh điển', value: 'JCP / HBS 2012', note: 'Norton, Mochon & Ariely đặt tên "The IKEA Effect"' },
      { label: 'Thiết kế bao bì', value: 'Flat-pack', note: 'Đóng hộp phẳng giúp cắt giảm mạnh chi phí vận chuyển và lưu kho' },
      { label: 'Chiêu thức cuối hành trình', value: 'Bistro giá siêu rẻ', note: 'Xúc xích & kem giá tượng trưng để khóa cảm xúc tích cực lúc ra về' },
    ],
    executiveSummary:
      'IKEA không chỉ bán nội thất giá phải chăng nhờ đóng gói phẳng (Flat-pack) chuyển phần công lắp ráp sang khách hàng. Các nhà kinh tế học hành vi (Norton, Mochon & Ariely, 2012) chứng minh chính công sức tự tay vặn ốc vít hoàn thiện món đồ khiến khách hàng nảy sinh tình cảm sở hữu và định giá sản phẩm cao hơn hẳn so với đồ lắp sẵn — kết hợp cùng mê cung 1 chiều và quầy xúc xích giá rẻ cuối cửa hàng.',
    executiveSummaryEn:
      'IKEA’s flat-pack model turns assembly labor into psychological ownership ("The IKEA Effect"), paired with a one-way showroom maze and a loss-leader bistro that anchors positive final memories.',
    contextHtml: `
      <p>Thông thường, doanh nghiệp luôn tìm cách giảm bớt công sức của khách hàng. Nhưng IKEA lại làm điều ngược lại: bán những hộp gỗ phẳng chứa hàng chục ốc vít và tờ hướng dẫn không lời để khách tự chở về và tự lắp ráp.</p>
      <p>Tại sao khách hàng không những không giận dữ mà còn cực kỳ trung thành với những chiếc tủ do chính mình toát mồ hôi lắp nên?</p>
    `,
    insightAnatomy: {
      observation:
        'Khi một người tự tay hoàn thành thành công một món đồ (từ gấp giấy origami đến lắp kệ sách IKEA), họ tự hào khoe thành quả với bạn bè và đánh giá món đồ đó cao hơn hẳn giá trị thực.',
      tension:
        'Nếu quá trình lắp quá khó dẫn đến bỏ dở giữa chừng hoặc hỏng hóc, sự bực bội sẽ phá hủy toàn bộ thiện cảm; đồng thời việc đi bộ hàng giờ trong siêu thị khổng lồ rất dễ gây mệt mỏi lúc thanh toán.',
      consumerTruth:
        '<strong>"Labor leads to love"</strong> — công sức bỏ ra tạo nên quyền sở hữu tâm lý (Psychological Ownership), miễn là khách hàng lắp ráp thành công; và một chiếc kem/xúc xích giá rẻ ở quầy cuối sẽ xóa tan mọi mệt mỏi theo quy tắc <em>Peak-End Rule</em>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là Giám đốc Trải nghiệm IKEA. Đối thủ tung dịch vụ giao hàng và lắp đặt miễn phí tại nhà để đánh vào sự lười biếng của khách hàng. Bạn ứng phó thế nào với mô hình cốt lõi?',
      options: [
        {
          id: 'A',
          label: 'Lắp sẵn toàn bộ đồ nội thất tại nhà máy trước khi bày bán',
          rationale:
            'Làm mất lợi thế Flat-pack (chi phí vận chuyển/kho bãi tăng vọt) và đánh mất Hiệu ứng IKEA trong tâm trí người dùng.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Giữ vững Flat-pack kết hợp tối ưu tờ hướng dẫn trực quan để đảm bảo tỷ lệ lắp thành công cao, duy trì mê cung 1 chiều + Bistro giá siêu rẻ cuối quầy (và cung cấp lắp đặt trả phí như tùy chọn phụ)',
          rationale:
            'Chính xác! Hiệu ứng IKEA chỉ phát huy khi khách tự lắp thành công. Giữ nguyên thiết kế thông minh giúp tối ưu giá bán lẻ và nuôi dưỡng tình cảm gắn bó với thương hiệu.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Bỏ khu vực nhà hàng và quầy xúc xích để lấy thêm diện tích trưng bày sofa',
          rationale:
            'Đánh mất công cụ giữ chân khách ở lại lâu hơn và mất điểm chạm "End" ngọt ngào sau khi thanh toán hóa đơn lớn.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Trụ cột Tâm lý học Hành vi tại IKEA</h3>
      <ul>
        <li><strong>The IKEA Effect (Đồng sáng tạo giá trị):</strong> Biến khách hàng từ người mua thụ động thành người đồng hoàn thiện sản phẩm, tăng mức sẵn lòng chi trả (WTP).</li>
        <li><strong>Mê cung 1 chiều (One-way Maze Layout):</strong> Dẫn dắt khách đi qua hầu hết các phòng trưng bày được dàn dựng ấm cúng, kích thích nhu cầu tiềm ẩn trước khi xuống khu kho tự lấy hàng.</li>
        <li><strong>Peak-End Rule với Quầy Bistro:</strong> Sau khi chi hàng trăm đô la và chờ thanh toán, một cây kem hoặc xúc xích giá tượng trưng giúp khách hàng ra về với cảm giác "món hời" dễ chịu.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Nghiên cứu của Norton, Mochon &amp; Ariely (2012) trên <em>Journal of Consumer Psychology</em> / HBS xác nhận hiệu ứng tăng định giá chủ quan lặp lại ổn định trên nhiều thí nghiệm thực tế.</li>
        <li>IKEA duy trì vị thế nhà bán lẻ nội thất lớn nhất thế giới nhờ kết hợp kỷ luật chi phí chuỗi cung ứng Flat-pack với kiến trúc lựa chọn hành vi tại điểm bán.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Giới hạn lý thuyết:</strong> Nghiên cứu chỉ ra Hiệu ứng IKEA biến mất ngay lập tức nếu khách hàng không thể lắp hoàn chỉnh sản phẩm hoặc phải tháo tung ra làm lại. Vì vậy, <em>khả năng tự làm thành công</em> quan trọng hơn bản thân sự vất vả.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Nghịch lý IKEA — Bắt khách tự vặn ốc vít nhưng vẫn khiến họ yêu hơn',
        'Slide 2: Giải phẫu "The IKEA Effect" (Norton, Mochon & Ariely, 2012)',
        'Slide 3: Điều kiện biên — Tại sao hướng dẫn lắp ráp phải cực kỳ dễ hiểu?',
        'Slide 4: Kiến trúc lựa chọn: Mê cung 1 chiều & Quy tắc Peak-End với xúc xích $1',
        'Slide 5: Ứng dụng Đồng sáng tạo (Co-creation) vào sản phẩm số và F&B',
      ],
      discussionQuestions: [
        'Làm thế nào các thương hiệu trà sữa, pizza hay phần mềm (DIY / No-code) có thể áp dụng Hiệu ứng IKEA mà không làm khách hàng nản chí?',
        'Tại sao thiết kế mê cung 1 chiều của IKEA lại hiệu quả ở cửa hàng ngoại ô nhưng khó áp dụng nguyên xi cho các cửa hàng tiện lợi nội đô?',
      ],
      apaReference:
        'Norton, M. I., Mochon, D., & Ariely, D. (2012). The IKEA effect: When labor leads to love. Journal of Consumer Psychology, 22(3), 453–460.',
    },
    sources: [
      {
        title: 'The IKEA Effect: When Labor Leads to Love',
        publisher: 'Harvard Business School / Journal of Consumer Psychology',
        year: '2012',
        url: 'https://www.hbs.edu/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 81,
    slug: 'lego-2003-2014-cu-thoat-hiem-lich-su-tu-bo-vuc-pha-san',
    title: 'LEGO (2003–2014) — Cú thoát hiểm lịch sử từ khoản lỗ kỷ lục bên bờ vực phá sản',
    titleEn: 'LEGO (2003–2014) — Back to the Brick: Historic Turnaround from Near-Bankruptcy',
    brand: 'LEGO',
    countryOrRegion: 'Đan Mạch & Toàn cầu',
    industry: 'Đồ chơi & Giải trí',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2003 – 2014',
    milestoneYear: 2004,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Core Competency Refocus ("Back to the Brick")',
      'SKU & Complexity Rationalization (12.000+ → ~6.000 chi tiết)',
      'Open Innovation & Co-creation (AFOL & LEGO Ideas)',
      'IP Transmedia Flywheel (The LEGO Movie)',
    ],
    headlineMetric: 'Từ lỗ kỷ lục 1,4–1,8 tỷ DKK (2003–2004) vươn lên hãng đồ chơi lợi nhuận & quy mô hàng đầu thế giới',
    headlineMetricEn: 'Reversed record 1.4B–1.8B DKK losses (2003–2004) by refocusing on core bricks and adult fan communities',
    keyMetrics: [
      { label: 'Khủng hoảng 2003–2004', value: 'Lỗ ~1,8 tỷ DKK', note: 'CEO Jørgen Vig Knudstorp cảnh báo công ty đang đứng trên "bục cháy"' },
      { label: 'Cắt giảm phức tạp', value: 'Giảm ~50% chi tiết', note: 'Từ >12.000 mảnh ghép chuyên biệt về lại ~6.000 mảnh cốt lõi' },
      { label: 'Động lực cộng đồng', value: 'AFOL & LEGO Ideas', note: 'Biến người hâm mộ trưởng thành thành nguồn ý tưởng sản phẩm' },
    ],
    executiveSummary:
      'Đầu thập niên 2000, vì lo sợ trẻ em bỏ đồ chơi nhựa sang game điện tử, LEGO mở rộng dàn trải sang quần áo, công viên giải trí và tăng số lượng khuôn mảnh ghép lên hơn 12.000 loại, dẫn đến khoản lỗ kỷ lục và nguy cơ vỡ nợ năm 2003–2004. Tân CEO Jørgen Vig Knudstorp đã thực hiện cuộc giải cứu "Back to the Brick": cắt nửa số mảnh ghép, bán công viên Legoland để trả nợ và mở cửa đón cộng đồng fan trưởng thành (AFOL).',
    executiveSummaryEn:
      'Facing near-bankruptcy after over-diversifying into theme parks, apparel, and 12,000+ custom parts, LEGO’s 2004 CEO Jørgen Vig Knudstorp cut part complexity in half, refocused on core bricks, and embraced adult fans.',
    contextHtml: `
      <p>Giai đoạn 1998–2003, ban lãnh đạo LEGO tin rằng viên gạch nhựa truyền thống đã hết thời trước sự trỗi dậy của PlayStation và Internet. Họ lao vào làm phim, quần áo, đồng hồ, công viên Legoland và cho phép nhà thiết kế tự do đúc hàng nghìn khuôn gạch mới cho từng bộ riêng lẻ.</p>
      <p>Hệ quả là chi phí khuôn đúc và tồn kho phình to mất kiểm soát: năm 2003–2004, LEGO lỗ kỷ lục và đứng trước nguy cơ phá sản nếu không tái cấu trúc khẩn cấp.</p>
    `,
    insightAnatomy: {
      observation:
        'Những bộ LEGO bán chạy và sinh lời cao nhất hóa ra vẫn là các bộ lắp ghép xoay quanh hệ sinh thái gạch kinh điển, đồng thời một cộng đồng người lớn mê LEGO (AFOL) đang tự mua số lượng lớn để sáng tạo mô hình phức tạp.',
      tension:
        'Đổi mới quá đà khiến mỗi bộ đồ chơi dùng những mảnh nhựa riêng không lắp chung được, phá vỡ giá trị cốt lõi của LEGO là tính tương thích vô hạn.',
      consumerTruth:
        'Trẻ em và cả người lớn không chán viên gạch nhựa — họ chỉ cần <strong>hệ thống gạch chuẩn mực, tương thích chéo và gắn với những câu chuyện văn hóa hấp dẫn</strong>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Tháng 10/2004, bạn nhậm chức CEO ngoại tộc đầu tiên của LEGO giữa khoản lỗ kỷ lục và áp lực nợ vay. Bạn chọn hướng đi nào để cứu thương hiệu?',
      options: [
        {
          id: 'A',
          label: 'Bán mảng gạch nhựa truyền thống để chuyển hẳn thành công ty phần mềm game',
          rationale:
            'Từ bỏ tài sản thương hiệu và lợi thế sản xuất độc quyền suốt hơn nửa thế kỷ.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Thực hiện "Back to the Brick": Cắt 50% mảnh ghép dư thừa, bán cổ phần công viên Legoland trả nợ, áp kỷ luật tài chính cho đội thiết kế và bắt tay cộng đồng AFOL',
          rationale:
            'Chính xác! Quyết định quay về năng lực lõi của Jørgen Vig Knudstorp đã chặn đứng dòng máu chảy tài chính và mở đường cho thời kỳ tăng trưởng huy hoàng sau đó.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá 50% toàn bộ hàng tồn kho để lấy lại thị phần bằng mọi giá',
          rationale:
            'Phá hủy biên lợi nhuận và định vị cao cấp của thương hiệu Đan Mạch.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Lộ trình Giải cứu & Tái định vị</h3>
      <ul>
        <li><strong>Tinh gọn SKU (Complexity Reduction):</strong> Cắt số lượng chi tiết độc lập từ &gt;12.000 xuống ~6.000, buộc nhà thiết kế tái sử dụng khuôn sẵn có.</li>
        <li><strong>Thoái vốn tài sản ngoài lõi:</strong> Bán cổ phần kiểm soát chuỗi công viên Legoland cho Blackstone để thu tiền mặt trả nợ.</li>
        <li><strong>Open Innovation (LEGO Ideas):</strong> Thay vì kiện tụng fan tự chế, LEGO mời cộng đồng AFOL gửi thiết kế; mẫu nào đạt 10.000 phiếu sẽ được xét sản xuất và chia hoa hồng.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>LEGO chuyển từ bờ vực vỡ nợ năm 2003–2004 sang tăng trưởng doanh thu và lợi nhuận liên tục suốt thập kỷ tiếp theo, vươn lên vị thế tập đoàn đồ chơi số 1 thế giới về doanh thu/lợi nhuận (theo HBS Case &amp; BCG).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học về Ranh giới Đổi mới:</strong> Đổi mới (Innovation) không đồng nghĩa với việc vứt bỏ DNA sản phẩm. Khi mở rộng quá xa năng lực lõi, chi phí vận hành sẽ giết chết sự sáng tạo trước khi thị trường kịp phản hồi.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Khủng hoảng 2003–2004 — Tại sao LEGO suýt chết vì "đổi mới quá đà"?',
        'Slide 2: Bẫy Phức tạp (Complexity Trap): Từ 6.000 lên 12.000+ khuôn gạch',
        'Slide 3: Phác đồ "Back to the Brick" của CEO Jørgen Vig Knudstorp',
        'Slide 4: Từ chống đối đến đồng sáng tạo cùng cộng đồng AFOL & LEGO Ideas',
        'Slide 5: Bài học Quản trị Danh mục SKU & Năng lực Lõi',
      ],
      discussionQuestions: [
        'Làm sao phân biệt giữa "đổi mới cần thiết để không lỗi thời" và "mở rộng dàn trải làm loãng thương hiệu" như LEGO giai đoạn 1998–2003?',
        'Mô hình chia sẻ doanh thu LEGO Ideas giải quyết bài toán R&D như thế nào cho doanh nghiệp sản xuất?',
      ],
      apaReference:
        'Robertson, D., & Breen, B. (2013). Brick by Brick: How LEGO Rewrote the Rules of Innovation and Conquered the Global Toy Industry. Crown Business / HBS Case.',
    },
    sources: [
      {
        title: 'LEGO Turnaround Case Study & Strategic Refocus',
        publisher: 'Harvard Business School / BCG',
        year: '2004',
        url: 'https://www.hbs.edu/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 82,
    slug: 'mcdonalds-2003-im-lovin-it-nhan-dien-am-thanh-5-not-nhac',
    title: 'McDonald’s (2003) — "I’m Lovin’ It" & Sức mạnh Nhận diện Âm thanh 5 nốt nhạc',
    titleEn: 'McDonald’s (2003) — "I’m Lovin’ It" & The 5-Note Sonic Branding Powerhouse',
    brand: 'McDonald’s',
    countryOrRegion: 'Đức, Mỹ & Toàn cầu',
    industry: 'F&B & Chuỗi nhà hàng',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2003 – nay',
    milestoneYear: 2003,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Sonic Branding (5-Note Mnemonic "Ba-da-ba-ba-ba")',
      'Global Unified Brand Platform (100+ quốc gia)',
      'Stealth Pop-Culture Integration (Justin Timberlake & The Neptunes)',
      'Distinctive Brand Assets (Audio + Visual Sync)',
    ],
    headlineMetric: 'Chiến dịch toàn cầu đồng nhất đầu tiên tại 100+ quốc gia & Biểu tượng âm thanh bền bỉ hơn 20 năm',
    headlineMetricEn: 'First unified global campaign across 100+ markets with a 5-note sonic logo enduring over 20 years',
    keyMetrics: [
      { label: 'Ra mắt toàn cầu', value: '09/2003', note: 'Bắt nguồn từ agency Heye & Partner (Munich, Đức): "Ich liebe es"' },
      { label: 'Tài sản âm thanh', value: '5 nốt nhạc', note: 'Chuỗi âm "Ba-da-ba-ba-ba" vượt qua mọi rào cản ngôn ngữ' },
      { label: 'Độ phủ đồng bộ', value: '100+ thị trường', note: 'Chấm dứt tình trạng mỗi nước chạy một slogan rời rạc' },
    ],
    executiveSummary:
      'Cuối năm 2002, McDonald’s ghi nhận khoản lỗ quý đầu tiên trong lịch sử vì hình ảnh cũ kỹ và quảng cáo phân mảnh ở từng quốc gia. Chọn phương án "Ich liebe es" của agency Đức Heye & Partner, kết hợp âm thanh 5 nốt "Ba-da-ba-ba-ba" và bản thu âm cùng Justin Timberlake & The Neptunes, McDonald’s đã kiến tạo chiến dịch toàn cầu đồng nhất đầu tiên và sở hữu một trong những Sonic Logo nổi tiếng nhất hành tinh.',
    executiveSummaryEn:
      'After posting its first quarterly loss in late 2002, McDonald’s unified 100+ markets behind Munich agency Heye & Partner’s "I’m Lovin’ It", a 5-note sonic mnemonic, and a stealth Justin Timberlake single.',
    contextHtml: `
      <p>Trước năm 2003, mỗi thị trường của McDonald’s tự chạy khẩu hiệu riêng, hình ảnh thương hiệu thiếu nhất quán và bị giới trẻ xem là chuỗi đồ ăn nhanh lỗi thời của thế hệ cha mẹ.</p>
      <p>McDonald’s mở cuộc đấu thầu sáng tạo toàn cầu chưa từng có để tìm một ngôn ngữ chung có thể chạm tới thanh niên từ Tokyo, Berlin đến New York.</p>
    `,
    insightAnatomy: {
      observation:
        'Âm nhạc đường phố (Hip-hop/R&B) đang là ngôn ngữ văn hóa chung của giới trẻ toàn cầu, trong khi câu từ quảng cáo dài dòng thường bị dịch sai sắc thái khi qua biên giới.',
      tension:
        'Nếu chỉ gắn tên ngôi sao ca nhạc vào một TVC ăn hamburger thông thường, giới trẻ sẽ thấy giả tạo ("bán mình cho tư bản").',
      consumerTruth:
        'Một <strong>mô-típ âm thanh 5 nốt cực ngắn</strong> kết hợp nhịp sống văn hóa pop đương đại có thể kích hoạt trí nhớ thương hiệu tức thì mà không cần bất kỳ lời giải thích nào.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là CMO toàn cầu của McDonald’s năm 2003. Bạn đã chốt khẩu hiệu "I’m Lovin’ It" và đoạn nhạc 5 nốt "Ba-da-ba-ba-ba" cùng Justin Timberlake. Bạn tung chiến dịch theo cách nào?',
      options: [
        {
          id: 'A',
          label: 'Chỉ phát sóng quảng cáo trên TV truyền thống vào khung giờ gia đình',
          rationale:
            'Khó tiếp cận nhóm khách hàng trẻ và dễ bị xem là quảng cáo rao giảng thông thường.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Dàn dựng chiến lược "Leaked Single" đưa bài hát do The Neptunes sản xuất lên radio trước như một đĩa đơn pop thực thụ, sau đó mới bùng nổ đồng loạt 100+ nước và khóa mọi quảng cáo bằng 5 nốt Sonic Logo',
          rationale:
            'Chính xác! Cách tung bài hát trước tạo độ ngầu tự nhiên trong văn hóa đại chúng, rồi 5 nốt nhạc chốt hạ biến nó thành tài sản độc quyền của McDonald’s suốt hơn hai thập kỷ.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Cho phép mỗi quốc gia tự sáng tác giai điệu nhạc riêng miễn giữ chữ "I’m Lovin’ It"',
          rationale:
            'Phá hỏng sức mạnh cộng hưởng của Sonic Branding toàn cầu.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Đòn bẩy tạo nên Tài sản Âm thanh Bất tử</h3>
      <ul>
        <li><strong>Global Pitch &amp; Localization:</strong> Khẩu hiệu bắt nguồn từ Đức (<em>"Ich liebe es"</em>) được chuyển ngữ ngắn gọn, mang sắc thái nói tự nhiên của giới trẻ (<em>"I’m lovin’ it"</em>).</li>
        <li><strong>Sonic Mnemonic 5 nốt:</strong> Đoạn "Ba-da-ba-ba-ba" dễ ngâm nga đến mức trẻ em chưa biết chữ cũng nhận ra ngay thương hiệu.</li>
        <li><strong>Reverse-engineered Pop Track:</strong> Bắt tay Steve Stoute, The Neptunes và Justin Timberlake (hợp đồng ~$6M) để đưa jingle quảng cáo vào dòng chảy âm nhạc đại chúng.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Trở thành nền tảng thương hiệu dài hơi nhất lịch sử McDonald’s (hơn 20 năm vẫn sử dụng rộng rãi), giúp đảo chiều nhận diện thương hiệu và đồng bộ hóa trải nghiệm tại hơn 100 quốc gia (theo AdAge &amp; Effie).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Góc nhìn Marketing đa giác quan (Sensory Branding):</strong> Trong kỷ nguyên video ngắn (TikTok/Reels) và thiết bị thông minh không màn hình, <em>Sonic Asset</em> là vũ khí giúp thương hiệu thắng ngay trong 2 giây đầu tiên mà không cần chờ hiển thị logo.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Khủng hoảng hình ảnh & khoản lỗ quý đầu tiên của McDonald’s (2002)',
        'Slide 2: Chiến thắng bất ngờ của Agency Đức Heye & Partner ("Ich liebe es")',
        'Slide 3: Giải phẫu Sonic Logo 5 nốt "Ba-da-ba-ba-ba"',
        'Slide 4: Chiến thuật "Leaked Single" cùng Justin Timberlake & The Neptunes',
        'Slide 5: Bài học Xây dựng Distinctive Audio Assets cho thương hiệu hiện đại',
      ],
      discussionQuestions: [
        'Tại sao một chuỗi âm thanh ngắn 5 nốt lại có sức sống bền bỉ hơn cả hàng chục slogan chữ viết dài dòng?',
        'Tại Việt Nam, thương hiệu nào đang làm Sonic Branding thành công nhất theo quan sát của bạn?',
      ],
      apaReference:
        'Advertising Age & Marketing Brew. (2003/2023). How McDonald’s and Heye & Partner Built the "I’m Lovin’ It" Sonic Branding Empire.',
    },
    sources: [
      {
        title: 'How McDonald’s Built the "I’m Lovin’ It" Sonic Logo',
        publisher: 'Advertising Age / Marketing Brew',
        year: '2003',
        url: 'https://adage.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 83,
    slug: 'always-pg-2014-chien-dich-likeagirl-thay-doi-dinh-kien-tuoi-day-thi',
    title: 'Always (P&G, 2014) — Chiến dịch "#LikeAGirl" thay đổi định kiến tuổi dậy thì',
    titleEn: 'Always (P&G, 2014) — "#LikeAGirl": Turning an Insult into Confidence',
    brand: 'Always (Procter & Gamble)',
    countryOrRegion: 'Mỹ, Anh & Toàn cầu',
    industry: 'FMCG & Chăm sóc cá nhân',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2014 – 2015',
    milestoneYear: 2014,
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'Brand Purpose & Cultural Tension Reframing',
      'Social Experiment Storytelling (Lauren Greenfield)',
      'Earned Media & Hashtag Activism (#LikeAGirl)',
      'Super Bowl Cultural Amplification',
    ],
    headlineMetric: 'Giành hàng loạt Cannes Lions Grand Prix (PR, Titanium, Glass) & Emmy Award cho Quảng cáo Xuất sắc nhất',
    headlineMetricEn: 'Won multiple Cannes Lions Grand Prix (PR, Titanium, inaugural Glass Lion) and a 2015 Primetime Emmy',
    keyMetrics: [
      { label: 'Ra mắt chiến dịch', value: '06/2014', note: 'Sáng tạo bởi Leo Burnett (Chicago/Toronto/London), đạo diễn Lauren Greenfield' },
      { label: 'Giải thưởng Cannes 2015', value: 'Đa Grand Prix', note: 'PR, Titanium, Film & giải Glass Lion đầu tiên tôn vinh bình đẳng giới' },
      { label: 'Giải Emmy 2015', value: 'Emmy Award', note: 'Outstanding Commercial tại Primetime Emmy Awards 2015' },
    ],
    executiveSummary:
      'Thay vì quảng cáo công năng thấm hút nhàm chán của băng vệ sinh, Always (P&G) và agency Leo Burnett đặt câu hỏi về một nỗi đau xã hội thầm lặng: sự tự tin của các bé gái sụt giảm mạnh ngay khi bước vào tuổi dậy thì. Thử nghiệm xã hội "#LikeAGirl" phơi bày cách người lớn dùng cụm từ "làm như con gái" như một lời chế giễu, rồi đối chiếu với sức mạnh tự nhiên của các bé gái nhỏ tuổi — tạo nên cơn địa chấn truyền thông toàn cầu.',
    executiveSummaryEn:
      'Instead of functional pad demos, Always and Leo Burnett staged a social experiment exposing how "like a girl" shifts from confidence in young girls to an insult after puberty, sweeping Cannes Lions and winning an Emmy.',
    contextHtml: `
      <p>Ngành hàng chăm sóc phụ nữ (Feminine Care) suốt nhiều thập kỷ mắc kẹt trong các TVC đổ chất lỏng màu xanh lên bề mặt sản phẩm, khiến thương hiệu không tạo được kết nối cảm xúc sâu sắc với thế hệ trẻ.</p>
      <p>Nghiên cứu của P&amp;G cho thấy bước ngoặt tuổi dậy thì là thời điểm các bé gái bắt đầu đánh mất sự tự tin nghiêm trọng, gắn liền với định kiến giới trong ngôn ngữ hàng ngày.</p>
    `,
    insightAnatomy: {
      observation:
        'Khi yêu cầu thanh thiếu niên và người lớn "chạy, ném bóng hoặc đánh nhau như con gái", họ đều diễn bộ dạng yếu ớt, lúng túng. Nhưng khi hỏi các bé gái trước tuổi dậy thì, các em chạy hết tốc lực và đấm đầy uy lực.',
      tension:
        'Cụm từ "Like a girl" vô tình biến thành một câu xúc phạm sự yếu đuối, đúng vào giai đoạn cơ thể các em thay đổi và dễ tổn thương nhất.',
      consumerTruth:
        'Thương hiệu gắn liền với cột mốc dậy thì có sứ mệnh bảo vệ lòng tự tôn của các cô gái trẻ: biến <strong>"#LikeAGirl" từ lời miệt thị thành biểu tượng của sự tự tin và hết mình</strong>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là Giám đốc Nhãn hàng Always (P&G). Agency đề xuất chi ngân sách làm một video thử nghiệm xã hội dài 3 phút không hề chiếu cảnh miếng băng vệ sinh nào, chỉ xoay quanh câu hỏi "Like a girl". Bạn có duyệt không?',
      options: [
        {
          id: 'A',
          label: 'Từ chối vì không thấy sản phẩm đâu, yêu cầu quay lại cảnh minh họa độ thấm hút 8 tiếng',
          rationale:
            'An toàn nhưng chìm nghỉm, không tạo ra sự khác biệt cảm xúc hay Earned Media.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Phê duyệt phim thử nghiệm xã hội chân thực, kết hợp chiến dịch hashtag #LikeAGirl và đưa lên sóng Super Bowl để tạo phong trào xã hội',
          rationale:
            'Chính xác! Sự chân thực không kịch bản của Lauren Greenfield chạm tới hàng trăm triệu người xem và định nghĩa lại giá trị cốt lõi của nhãn hàng Always.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Thuê diễn viên hài châm biếm lại đàn ông để gây tranh cãi',
          rationale:
            'Gây chia rẽ giới tính thay vì truyền cảm hứng tích cực và xây dựng sự tự tin cho bé gái.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Nghệ thuật Kể chuyện Brand Purpose Chuẩn mực</h3>
      <ul>
        <li><strong>Chân thực làm trung tâm:</strong> Đạo diễn tài liệu Lauren Greenfield không dùng kịch bản gò bó, để người tham gia tự bộc lộ phản xạ vô thức trước ống kính.</li>
        <li><strong>Đối lập thị giác đắt giá:</strong> Đặt cảnh diễn yếu ớt của người lớn cạnh sức mạnh bùng nổ của bé gái nhỏ để người xem tự nhận ra định kiến trong chính mình.</li>
        <li><strong>Đặt nền móng cho Glass Lion:</strong> Tác động văn hóa mạnh mẽ đến mức Cannes Lions đã sử dụng chiến dịch làm hình mẫu khai sinh hạng mục <em>Glass: The Lion for Change</em> năm 2015.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Thu hút hàng trăm triệu lượt xem tự nhiên toàn cầu, phát sóng tại Super Bowl XLIX và quét sạch giải thưởng lớn: nhiều tượng vàng <strong>Cannes Lions Grand Prix</strong> (PR, Titanium, Glass) và giải <strong>Primetime Emmy 2015</strong> cho Quảng cáo Xuất sắc nhất.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Điều kiện thành công của Brand Purpose:</strong> Chiến dịch thành công vì thông điệp "trao sự tự tin tuổi dậy thì" gắn trực tiếp với bản chất ngành hàng của Always, chứ không phải bám theo một vấn đề xã hội gượng ép.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Điểm mù ngành hàng băng vệ sinh & Insight khủng hoảng tự tin tuổi dậy thì',
        'Slide 2: Cấu trúc Thử nghiệm xã hội trong video "#LikeAGirl"',
        'Slide 3: Tại sao một quảng cáo không chiếu sản phẩm lại thắng lớn tại Super Bowl & Cannes?',
        'Slide 4: Chuỗi giải thưởng lịch sử (Cannes Grand Prix + Glass Lion + Emmy 2015)',
        'Slide 5: Phân biệt Brand Purpose chân thực và "Purpose-washing"',
      ],
      discussionQuestions: [
        'Vì sao người xem không cảm thấy bị "rao giảng đạo đức" khi xem #LikeAGirl dù đây là một chiến dịch mang tính nữ quyền rõ rệt?',
        'Thương hiệu tại Việt Nam cần lưu ý gì khi làm chiến dịch xã hội (Social Purpose) để tránh phản ứng ngược?',
      ],
      apaReference:
        'Leo Burnett & Procter & Gamble. (2014–2015). Always #LikeAGirl Case Study — Cannes Lions Grand Prix & Primetime Emmy Award.',
    },
    sources: [
      {
        title: 'Always #LikeAGirl Wins Primetime Emmy & Cannes Grand Prix',
        publisher: 'Television Academy / Cannes Lions',
        year: '2015',
        url: 'https://www.televisionacademy.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 84,
    slug: 'burger-king-whopper-detour-va-moldy-whopper-cannes-grand-prix',
    title: 'Burger King (2018 & 2020) — "Whopper Detour" (1 xu tại McDonald’s) & "Moldy Whopper"',
    titleEn: 'Burger King (2018 & 2020) — "Whopper Detour" & "Moldy Whopper"',
    brand: 'Burger King',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'F&B & Chuỗi nhà hàng',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2018 – 2020',
    milestoneYear: 2018,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Geofencing Conquesting (Bắt sóng trong bán kính 600 feet quanh McDonald’s)',
      'Challenger Brand Provocation',
      'Anti-Category Aesthetic ("Moldy Whopper" 34 ngày)',
      'App Acquisition & Mobile Ordering Growth',
    ],
    headlineMetric: 'Thống trị Cannes Lions Grand Prix (2019 & 2020/21) nhờ Geofencing troll đối thủ và bánh mì mốc tự nhiên',
    headlineMetricEn: 'Won consecutive Cannes Lions Grand Prix trophies via 1-cent McDonald’s geofencing and 34-day rotting burger visuals',
    keyMetrics: [
      { label: 'Whopper Detour (2018)', value: '1 xu ($0.01)', note: 'Mở khóa Whopper giá 1 xu khi đứng trong phạm vi 600 feet quanh McDonald’s' },
      { label: 'Moldy Whopper (2020)', value: '34 ngày phân hủy', note: 'Time-lapse chiếc bánh mốc xanh chứng minh không chất bảo quản nhân tạo' },
      { label: 'Thành tích sáng tạo', value: 'Nhiều Grand Prix', note: 'Thắng lớn tại Cannes Lions (Mobile, Direct, Titanium, Outdoor)' },
    ],
    executiveSummary:
      'Trong thế kẻ thách thức (Challenger Brand) đứng sau gã khổng lồ McDonald’s, Burger King liên tiếp tạo ra hai tuyệt chiêu marketing táo bạo bậc nhất thập kỷ: "Whopper Detour" (2018) dùng Geofencing biến chính cửa hàng McDonald’s thành nơi mở khóa Whopper giá 1 xu trên app Burger King; và "Moldy Whopper" (2020) quay cận cảnh chiếc bánh mốc meo sau 34 ngày để chứng minh cam kết loại bỏ chất bảo quản nhân tạo.',
    executiveSummaryEn:
      'As the ultimate challenger brand, Burger King turned McDonald’s locations into 1-cent app triggers ("Whopper Detour", 2018) and shocked fast-food norms with a 34-day time-lapse of a rotting burger ("Moldy Whopper", 2020).',
    contextHtml: `
      <p>McDonald’s có số lượng cửa hàng áp đảo và ngân sách truyền thông khổng lồ gấp nhiều lần Burger King. Nếu quảng cáo theo lối truyền thống — chụp ảnh bánh thật bóng bẩy rồi giảm giá — Burger King sẽ mãi là cái bóng của đối thủ.</p>
      <p>Giai đoạn 2018–2020, Burger King cùng các agency (FCB New York, DAVID Miami, INGO) quyết định phá bỏ mọi quy tắc ngành đồ ăn nhanh.</p>
    `,
    insightAnatomy: {
      observation:
        'Người dùng thích săn deal trên app nhưng ngại tải app mới nếu thiếu động lực đủ "điên"; đồng thời khách hàng hiện đại ngày càng nghi ngờ thức ăn nhanh chứa đầy hóa chất bảo quản nên để lâu không hỏng.',
      tension:
        'Quảng cáo đồ ăn truyền thống luôn xịt keo, đánh bóng bánh giả đẹp long lanh nhưng vô tình củng cố định kiến "đồ ăn công nghiệp toàn hóa chất".',
      consumerTruth:
        '<strong>Sự táo bạo và minh bạch trần trụi</strong> (dám đùa ngay trên sân đối thủ và dám cho thấy bánh tự nhiên sẽ bị mốc) khiến người tiêu dùng thích thú chia sẻ miễn phí.',
    },
    cmoDilemma: {
      situationPrompt:
        'Agency trình hai ý tưởng: (1) Định vị GPS quanh cửa hàng McDonald’s để bán Whopper 1 xu nhằm kéo lượt tải app; (2) Chiếu ảnh chiếc bánh Whopper mốc xanh rì ngoài đời thực. Bạn dám duyệt ý tưởng gây sốc nào?',
      options: [
        {
          id: 'A',
          label: 'Loại bỏ ngay cả hai vì sợ bị McDonald’s kiện và sợ khách hàng thấy ghê khi nhìn bánh mốc',
          rationale:
            'An toàn tuyệt đối nhưng khiến Burger King mất đi vũ khí truyền thông lan truyền trị giá hàng chục triệu USD Earned Media.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Triển khai cả hai đúng thời điểm mục tiêu: Dùng "Whopper Detour" kích nổ lượt tải app (2018) và dùng "Moldy Whopper" tuyên bố sạch chất bảo quản (2020)',
          rationale:
            'Chính xác! Cả hai chiến dịch đều xuất phát từ mục tiêu kinh doanh rõ ràng (App Adoption & Clean Ingredients) chứ không phải sốc vô nghĩa, mang về hàng loạt Cannes Grand Prix.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ phát voucher giấy 1 xu tại ngã tư đường',
          rationale:
            'Không thu thập được dữ liệu người dùng và không tạo được câu chuyện công nghệ để báo chí đưa tin.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Giải phẫu 2 Chiến dịch Kinh điển của Challenger Brand</h3>
      <ul>
        <li><strong>Whopper Detour (2018):</strong> Kết hợp Geofencing bán kính 600 feet quanh ~14.000 điểm McDonald’s tại Mỹ; khách đặt xong 1 xu sẽ được app "điều hướng" rời khỏi quán đối thủ sang Burger King gần nhất để nhận bánh.</li>
        <li><strong>Moldy Whopper (2020):</strong> Đi ngược toàn bộ chuẩn mực Food Photography, biến sự phân hủy tự nhiên trong 34 ngày thành bằng chứng không thể chối cãi cho thông điệp <em>"The beauty of no artificial preservatives"</em>.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đẩy lượt tải ứng dụng Burger King tăng vọt lên top đầu App Store trong chiến dịch 2018 và tạo độ phủ truyền thông khổng lồ toàn cầu năm 2020.</li>
        <li>Cả hai chiến dịch liên tiếp giành các giải thưởng cao nhất <strong>Cannes Lions Grand Prix</strong> (Mobile, Direct, Titanium, Outdoor).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Lưu ý phản biện:</strong> Chiến thuật "troll" đối thủ và gây sốc thị giác chỉ phù hợp với vị thế <em>Challenger Brand</em> có cá tính nổi loạn rõ ràng (như Burger King). Nếu thương hiệu dẫn đầu thị trường hoặc ngành hàng y tế/tài chính áp dụng máy móc sẽ dễ bị đánh giá là thiếu đứng đắn.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Tư duy Challenger Brand — Khi ngân sách nhỏ hơn đối thủ gấp nhiều lần',
        'Slide 2: Case 1 — "Whopper Detour" (2018): Biến 14.000 quán McDonald’s thành phễu tải app',
        'Slide 3: Case 2 — "Moldy Whopper" (2020): Phá vỡ quy tắc chụp ảnh ẩm thực để chứng minh không chất bảo quản',
        'Slide 4: Điểm chung chiến lược — Cú sốc sáng tạo phải phục vụ KPI kinh doanh thật',
        'Slide 5: Ranh giới rủi ro khi doanh nghiệp Việt Nam muốn làm "Shockvertising"',
      ],
      discussionQuestions: [
        'Nếu McDonald’s phản pháo lại chiến dịch "Whopper Detour", họ nên im lặng phớt lờ hay đáp trả? Vì sao?',
        'Theo bạn, hình ảnh bánh mì mốc của Burger King có thể gây tác dụng phụ tiêu cực (giảm cảm giác thèm ăn) đối với một nhóm khách hàng không?',
      ],
      apaReference:
        'Cannes Lions & D&AD Archives. (2019/2021). Burger King "Whopper Detour" (FCB NY) & "Moldy Whopper" (INGO / DAVID).',
    },
    sources: [
      {
        title: 'Burger King Moldy Whopper & Whopper Detour Case Studies',
        publisher: 'D&AD / Ads of the World / Brands Vietnam',
        year: '2020',
        url: 'https://www.dandad.org/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
