import type { MarketingCaseStudy } from '../../types';

export const vietnamBatch2Cases: MarketingCaseStudy[] = [
  {
    id: 13,
    slug: 'trung-nguyen-g7-thu-mu-dinh-doc-lap-2003',
    title: 'Cà phê G7 Trung Nguyên (2003) — Cuộc "Thử mù" tại Dinh Độc Lập đối đầu trực diện Nescafé',
    titleEn: 'Trung Nguyen G7 (2003) — The Reunification Palace Blind Taste Test Challenging Nescafé',
    brand: 'G7 (Trung Nguyên)',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2003',
    milestoneYear: 2003,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Challenger Brand Strategy (Kẻ thách thức)',
      'Public Blind Taste Test (Thử mù công khai)',
      'PR & Guerrilla Marketing',
      'Cultural & National Pride Positioning',
    ],
    headlineMetric: '89% người tham gia thử mù chọn G7 tại sự kiện ngày 23/11/2003',
    headlineMetricEn: '89% of blind-test participants chose G7 at the Nov 23, 2003 event',
    keyMetrics: [
      { label: 'Sự kiện Dinh Độc Lập', value: '89% chọn G7', note: 'So với 11% chọn đối thủ trong cuộc thử mù ngày 23/11/2003' },
      { label: 'Quy mô trải nghiệm', value: '~11.000 người', note: 'Trực tiếp uống thử và bỏ phiếu công khai tại TP.HCM' },
      { label: 'Tác động thị phần', value: 'Phá thế độc tôn', note: 'Đưa G7 vào nhóm dẫn đầu thị trường cà phê hòa tan Việt Nam' },
    ],
    keyMetricsEn: [
      { label: 'Blind Test Result', value: '89% chose G7', note: 'Versus 11% in the public blind taste test on Nov 23, 2003' },
      { label: 'Event Scale', value: '~11,000 tasters', note: 'Sampled unlabeled cups at Reunification Palace, HCMC' },
      { label: 'Market Impact', value: 'Broke Duopoly', note: 'Propelled G7 to top-tier instant coffee market share in Vietnam' },
    ],
    executiveSummary:
      'Năm 2003, khi Nescafé nắm hơn một nửa thị phần cà phê hòa tan Việt Nam, Trung Nguyên tung G7 không bằng ngân sách quảng cáo truyền hình đắt đỏ mà bằng sự kiện "Ngày hội tuyệt đỉnh" ngày 23/11/2003 tại Dinh Độc Lập: mời hàng chục nghìn người thử mù (Blind Test) giữa G7 và đối thủ ngoại, kết hợp gu cà phê Robusta đậm đà và niềm tự hào nông sản Việt.',
    executiveSummaryEn:
      'In 2003, when multinational Nescafé dominated Vietnam’s instant coffee market, Trung Nguyen launched G7 with a bold public blind taste test at Saigon’s Reunification Palace on Nov 23, 2003—leveraging local Robusta taste preferences and national pride.',
    contextHtml: `
      <p>Đầu những năm 2000, dù Việt Nam là cường quốc xuất khẩu cà phê nhân thô (đặc biệt là hạt Robusta), thị trường <strong>cà phê hòa tan</strong> nội địa lại nằm dưới sự chi phối áp đảo của thương hiệu đa quốc gia Nescafé (chiếm trên 55% thị phần lúc bấy giờ) cùng Vinacafé. Trung Nguyên dù đã nổi tiếng với chuỗi quán cà phê phin nhưng hoàn toàn là "tân binh" trong mảng hòa tan công nghiệp.</p>
      <p>Nếu mua sóng quảng cáo TV dàn trải theo cách truyền thống, ngân sách của một doanh nghiệp nội địa khó có thể đọ sức đường dài với tập đoàn toàn cầu Nestlé.</p>
    `,
    insightAnatomy: {
      observation:
        'Người tiêu dùng Việt vốn quen vị cà phê phin Robusta đậm đặc, thơm nồng, trong khi nhiều dòng cà phê hòa tan ngoại thời điểm đó pha chế theo công thức quốc tế nhẹ vị hơn.',
      tension:
        'Khách hàng mặc định "hàng ngoại công nghệ cao hơn hàng nội" nên ngại đổi sang một gói cà phê hòa tan nội địa mới ra mắt.',
      consumerTruth:
        'Một lời quảng cáo tự khen không thể thắng định kiến sính ngoại — nhưng nếu để chính vị giác của người tiêu dùng tự chấm điểm khi che nhãn mác (Blind Test) kết hợp lòng tự tôn hàng Việt, rào cản tâm lý sẽ lập tức sụp đổ.',
    },
    cmoDilemma: {
      situationPrompt:
        'Tháng 11/2003, bạn chuẩn bị ra mắt cà phê hòa tan G7 đối đầu với Nescafé đang giữ hơn 55% thị phần. Với nguồn lực tài chính hữu hạn so với tập đoàn đa quốc gia, bạn chọn đòn mở màn nào?',
      options: [
        {
          id: 'A',
          label: 'Âm thầm đưa hàng vào tiệm tạp hóa với mức giá rẻ hơn 30% để giành phân khúc bình dân',
          rationale:
            'Định giá thấp ngay từ đầu khiến G7 bị đóng khung là "cà phê hòa tan thứ cấp", không thể thực hiện tham vọng thương hiệu quốc gia vươn tầm quốc tế.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tổ chức cuộc thử mù (Blind Taste Test) quy mô lớn ngay tại Dinh Độc Lập để công chúng trực tiếp so sánh hương vị G7 với đối thủ số 1',
          rationale:
            'Chính xác! Sự kiện ngày 23/11/2003 với kết quả công bố 89% chọn G7 đã biến màn ra mắt sản phẩm thành sự kiện thời sự trên khắp mặt báo, tạo bằng chứng xã hội (Social Proof) cực mạnh chỉ sau một đêm.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Dồn toàn bộ vốn chạy TVC giờ vàng suốt 3 tháng liền',
          rationale:
            'Đối đầu bằng ngân sách quảng cáo truyền thống (Media Spend) là rơi đúng vào thế mạnh tài chính vượt trội của các tập đoàn FMCG đa quốc gia.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Giải phẫu Chiến lược "David đấu Goliath" của G7</h3>
      <ul>
        <li><strong>Product Localization (Tối ưu khẩu vị bản địa):</strong> Giữ trọn hậu vị đậm và mùi hương rang xay đặc trưng của cà phê phin Việt Nam trong gói hòa tan — đánh trúng điểm yếu "nhạt vị" của công thức chuẩn hóa quốc tế.</li>
        <li><strong>PR Stunt & Bằng chứng thực nghiệm:</strong> Tổ chức <em>"Ngày hội tuyệt đỉnh"</em> (23/11/2003) tại địa điểm mang tính biểu tượng lịch sử Dinh Độc Lập (TP.HCM) với khoảng 11.000 người uống thử hai ly không nhãn. Kết quả 89% chọn G7 trở thành tiêu đề truyền thông chấn động.</li>
        <li><strong>Định vị Tinh thần Dân tộc:</strong> Cái tên <em>G7</em> (gợi liên tưởng nhóm 7 cường quốc công nghiệp) cùng các thông điệp khơi dậy niềm tự hào nâng tầm hạt cà phê Việt Nam đã biến hành vi mua hàng thành sự ủng hộ thương hiệu nội địa.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Chỉ trong thời gian ngắn sau sự kiện cuối năm 2003, G7 nhanh chóng bứt phá thị phần, phá vỡ thế thống trị tuyệt đối của thương hiệu ngoại và vươn lên nhóm dẫn đầu ngành hàng cà phê hòa tan tại Việt Nam (theo số liệu nghiên cứu thị trường Kantar/Nielsen các giai đoạn sau đó).</li>
        <li>Trở thành một trong những case study kinh điển nhất về <strong>Challenger Brand</strong> và <strong>PR Marketing</strong> trong các giảng đường đại học kinh tế Việt Nam.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Đối chiếu học thuật đắt giá (G7 2003 vs. New Coke 1985):</strong> Cùng sử dụng công cụ <em>Blind Taste Test</em>, vì sao New Coke thất bại thảm hại còn G7 thành công rực rỡ? Câu trả lời nằm ở vị thế thương hiệu: Coca-Cola là <em>kẻ dẫn đầu</em> tự xóa bỏ công thức gắn với ký ức khách hàng; còn G7 là <em>kẻ thách thức mới</em> dùng thử mù để chứng minh chất lượng sản phẩm vượt định kiến và cộng hưởng thêm cảm xúc tự hào dân tộc!</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh thị trường cà phê hòa tan Việt Nam trước 2003 (Thế trận David vs. Goliath)',
        'Slide 2: Lợi thế sản phẩm — Thấu hiểu gu cà phê Robusta đậm đà của người Việt',
        'Slide 3: Sự kiện Dinh Độc Lập 23/11/2003 & Đòn bẩy PR từ con số 89% Blind Test',
        'Slide 4: Đối chiếu học thuật: Vì sao Blind Test giúp G7 thắng nhưng lại khiến New Coke (1985) thua?',
        'Slide 5: Bài học xây dựng Challenger Brand cho doanh nghiệp nội địa',
      ],
      discussionQuestions: [
        'So sánh vai trò của Blind Taste Test trong case G7 (2003) và case New Coke (1985): yếu tố Brand Equity tác động ngược chiều nhau như thế nào?',
        'Trong bối cảnh quy định Luật Cạnh tranh và Luật Quảng cáo hiện hành năm 2026 (cấm so sánh trực tiếp tên đối thủ), doanh nghiệp trẻ có thể biến tấu chiến thuật của G7 ra sao để vẫn hợp pháp?',
      ],
      apaReference:
        'Brands Vietnam & Báo Thanh Niên. (2003–2018). Hồ sơ ra mắt cà phê hòa tan G7 Trung Nguyên ngày 23/11/2003 tại Dinh Độc Lập.',
    },
    sources: [
      {
        title: 'Cuộc chiến thương hiệu cà phê hòa tan và dấu ấn G7 tại Dinh Độc Lập 2003',
        publisher: 'Brands Vietnam / Báo Thanh Niên',
        year: '2003–2018',
        url: 'https://www.brandsvietnam.com/',
      },
      {
        title: 'Nhìn lại chiến thuật thử mù giúp G7 Trung Nguyên thách thức các ông lớn ngoại',
        publisher: 'CafeF / VnExpress',
        year: '2019',
        url: 'https://cafef.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 14,
    slug: 'x-men-2003-khai-sinh-nganh-hang-dau-goi-nam',
    title: 'X-Men (2003) — "Đàn ông đích thực": Khai sinh ngành hàng dầu gội nam giữa vòng vây Unilever & P&G',
    titleEn: 'X-Men (2003) — "True Men": Creating Vietnam’s Men’s Grooming Category Against Global Giants',
    brand: 'X-Men (ICP)',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2003 – 2011',
    milestoneYear: 2003,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Blue Ocean Strategy (Đại dương xanh)',
      'Category Creation (Khai sinh ngành hàng)',
      'Gender Segmentation & Positioning',
      'Brand Valuation & M&A (Marico)',
    ],
    headlineMetric: 'Chiếm số 1 thị phần dầu gội nam & thương vụ M&A 60 triệu USD (2011)',
    headlineMetricEn: 'Captured #1 men’s shampoo share & $60M M&A valuation (2011)',
    keyMetrics: [
      { label: 'Thị phần phân khúc', value: 'Top 1 dầu gội nam', note: 'Vượt qua các nhãn ngoại để dẫn đầu phân khúc nam giới' },
      { label: 'Thay đổi hành vi', value: 'Xóa bỏ "dùng ké"', note: 'Chuyển nam giới Việt từ dùng chung dầu gội gia đình sang chai riêng' },
      { label: 'Định giá M&A (2011)', value: '~60 triệu USD', note: 'Tập đoàn Marico (Ấn Độ) mua lại 85% cổ phần ICP' },
    ],
    executiveSummary:
      'Năm 2003, thay vì đối đầu trực diện với Unilever và P&G ở thị trường dầu gội nữ bão hòa, Công ty ICP của doanh nhân Phan Quốc Công tìm ra "Đại dương xanh" bị bỏ ngỏ: nam giới Việt đang dùng chung dầu gội của vợ/mẹ. Với tên gọi hiện đại và thông điệp "Đàn ông đích thực", X-Men khai sinh thị trường chăm sóc cá nhân nam và đạt định giá hàng chục triệu USD.',
    executiveSummaryEn:
      'In 2003, rather than fighting Unilever and P&G head-on in women’s haircare, Vietnamese firm ICP spotted an untapped Blue Ocean: Vietnamese men were sharing female household shampoos. Launching X-Men ("True Men") created a new category and led to a landmark M&A deal with Marico in 2011.',
    contextHtml: `
      <p>Đầu thập niên 2000, ngành hàng chăm sóc tóc tại Việt Nam là lãnh địa gần như bất khả xâm phạm của hai tập đoàn đa quốc gia Unilever (Sunsilk, Clear, Dove) và P&G (Pantene, Rejoice, Head & Shoulders). Một doanh nghiệp nội địa quy mô nhỏ như ICP (thành lập năm 2001 bởi TS. Phan Quốc Công và cộng sự) gần như không có cửa thắng nếu tung thêm một nhãn dầu gội gia đình hay dầu gội nữ.</p>
    `,
    insightAnatomy: {
      observation:
        'Trong phòng tắm của hầu hết gia đình Việt năm 2003 chỉ có 1–2 chai dầu gội hương hoa cỏ do phụ nữ mua; nam giới mặc nhiên "dùng ké" dầu gội của mẹ, chị hoặc vợ.',
      tension:
        'Đàn ông Việt hiện đại muốn khẳng định bản lĩnh, phong độ nam tính nhưng lại đang mang trên tóc mùi hương dịu ngọt của dầu gội nữ mà không nhận ra hoặc chưa có lựa chọn chuyên biệt hấp dẫn.',
      consumerTruth:
        'Nam giới không thiếu tiền mua một chai dầu gội riêng — họ thiếu một lời đánh thức bản ngã nam tính ("Nếu là đàn ông đích thực, hãy dùng dầu gội của riêng đàn ông").',
    },
    cmoDilemma: {
      situationPrompt:
        'Công ty khởi nghiệp FMCG của bạn chỉ có ngân sách nhỏ so với Unilever và P&G. Bạn muốn bước chân vào ngành hóa mỹ phẩm năm 2003, đâu là quyết định định vị khôn ngoan nhất?',
      options: [
        {
          id: 'A',
          label: 'Làm dầu gội thảo dược giá rẻ cho cả gia đình để cạnh tranh ở vùng nông thôn',
          rationale:
            'Biên lợi nhuận mỏng và dễ bị các ông lớn đè bẹp bằng khuyến mãi sâu hoặc gói dây (sachet) 500 đồng.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Đánh thẳng vào ngách dầu gội nước hoa dành riêng cho nam giới với tên gọi quốc tế "X-Men" và TVC hành động kiểu Hollywood',
          rationale:
            'Chính xác! Phân khúc dầu gội nam lúc đó còn quá nhỏ để các tập đoàn lớn dồn tổng lực bảo vệ, nhưng lại đủ lớn để ICP nhanh chóng chiếm ngôi đầu bảng (First-mover / Category King) trước khi đối thủ kịp phản ứng bằng Romano hay Clear Men.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Gia công nhãn riêng (OEM) cho các siêu thị để không tốn tiền làm thương hiệu',
          rationale:
            'An toàn ngắn hạn nhưng không tích lũy được Tài sản thương hiệu (Brand Equity) và bị phụ thuộc hoàn toàn vào nhà bán lẻ.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4 Nước cờ Chiến lược của X-Men</h3>
      <ul>
        <li><strong>Segmentation & Targeting (Phân khúc theo Giới tính):</strong> Tách nam giới ra khỏi giỏ hàng "dầu gội gia đình", đồng thời nhắm cả vào phụ nữ (người đi chợ mua sắm cho chồng/bạn trai).</li>
        <li><strong>Brand Naming & Packaging:</strong> Tên gọi <em>X-Men</em> ngắn gọn, hiện đại, chai góc cạnh màu đen – bạc mạnh mẽ kèm hương nước hoa nam tính khác biệt hoàn toàn với chai bầu dục màu sáng của dầu gội nữ.</li>
        <li><strong>IMC đậm chất Điện ảnh:</strong> Đầu tư loạt TVC hành động phong cách Hollywood với nhân vật Brad (và chiến dịch giải cứu điệp viên), khắc sâu khẩu hiệu <em>"X-Men — Đàn ông đích thực"</em>.</li>
        <li><strong>Mở rộng Hệ sinh thái (Brand Extension):</strong> Từ dầu gội mở rộng sang sữa tắm, lăn khử mùi, gel vuốt tóc, chiếm trọn kệ hàng nam giới tại cả tiệm tạp hóa lẫn siêu thị.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>X-Men vươn lên dẫn đầu thị phần dầu gội nam tại Việt Nam suốt nhiều năm liên tiếp, buộc Unilever sau đó phải tung <em>Clear Men</em> (2007) để cạnh tranh.</li>
        <li>Năm 2011, Tập đoàn Marico (Ấn Độ) chi khoảng 60 triệu USD để mua lại 85% cổ phần của ICP — trở thành một trong những thương vụ xây dựng thương hiệu nội địa và M&A tiêu biểu nhất ngành FMCG Việt Nam.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Cập nhật góc nhìn Văn hóa (2003 vs. 2026):</strong> Năm 2003, hình tượng "Đàn ông đích thực" kiểu hành động cơ bắp rất hiệu quả để phá thói quen dùng chung dầu gội. Tuy nhiên với thế hệ Gen Z năm 2026, khái niệm nam tính đã đa dạng và tinh tế hơn nhiều (chăm sóc da nam, mùi hương cá nhân hóa), đòi hỏi thương hiệu nam giới phải tránh các khuôn mẫu giới cứng nhắc (Stereotypes).</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bức tranh thị trường dầu gội Việt Nam đầu thập niên 2000 & Thế kẹt của doanh nghiệp nội',
        'Slide 2: Phát hiện khoảng trống thị trường (Blue Ocean) từ thói quen "dùng ké" của nam giới',
        'Slide 3: Bóc tách 4Ps của X-Men (Tên gọi quốc tế, Bao bì nam tính, Hương nước hoa, TVC Hollywood)',
        'Slide 4: Cuộc phản công của các tập đoàn ngoại (Clear Men, Romano) & Thương vụ M&A Marico 2011',
        'Slide 5: Bài học Category Creation & Sự tiến hóa của khái niệm Nam tính trong Marketing hiện đại',
      ],
      discussionQuestions: [
        'Vì sao ICP chọn cái tên mang âm hưởng tiếng Anh "X-Men" thay vì một cái tên thuần Việt vào năm 2003? Điều đó giải quyết rào cản tâm lý nào?',
        'Khi đối thủ khổng lồ Unilever tung Clear Men phản công, đâu là lợi thế giúp X-Men vẫn giữ được tệp khách hàng cốt lõi?',
      ],
      apaReference:
        'Phan Quốc Công & Brands Vietnam. (2011–2020). Câu chuyện xây dựng thương hiệu X-Men (ICP) và chiến lược Đại dương xanh ngành hàng chăm sóc cá nhân nam.',
    },
    sources: [
      {
        title: 'Câu chuyện X-Men của TS. Phan Quốc Công: Tìm đại dương xanh giữa vòng vây ông lớn',
        publisher: 'Brands Vietnam / CafeBiz',
        year: '2018',
        url: 'https://www.brandsvietnam.com/',
      },
      {
        title: 'Marico mua lại 85% cổ phần ICP (sở hữu thương hiệu X-Men)',
        publisher: 'VnExpress Kinh doanh',
        year: '2011',
        url: 'https://vnexpress.net/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 15,
    slug: 'viettel-2004-nong-thon-bao-vay-thanh-thi-binh-dan-hoa',
    title: 'Viettel Mobile (2004) — "Nông thôn bao vây thành thị" & Cuộc cách mạng bình dân hóa di động',
    titleEn: 'Viettel Mobile (2004) — "Rural Surrounding Urban" & Democratizing Mobile Telecom',
    brand: 'Viettel',
    countryOrRegion: 'Việt Nam',
    industry: 'Công nghệ & App',
    scope: 'vietnam-asia',
    outcome: 'turnaround',
    eraOrYear: '2004 – 2008',
    milestoneYear: 2004,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Flanking Strategy (Chiến lược Đánh sườn)',
      '4Ps Pricing Innovation (Block 6s & Gói Tomato)',
      'Infrastructure-Led Place Strategy',
      'Market Democratization (Bình dân hóa)',
    ],
    headlineMetric: 'Từ kẻ đến sau năm 2004 vươn lên Số 1 thị phần di động Việt Nam',
    headlineMetricEn: 'Rose from a 2004 latecomer to #1 mobile telecom operator in Vietnam',
    keyMetrics: [
      { label: 'Gia nhập thị trường', value: '15/10/2004', note: 'Ra mắt đầu số 098 khi VinaPhone & MobiFone đã chiếm lĩnh đô thị' },
      { label: 'Đột phá Định giá', value: 'Block 6s + Tomato', note: 'Tính cước theo từng 6 giây & gói cước không giới hạn hạn dùng' },
      { label: 'Tác động vĩ mô', value: 'Phổ cập toàn dân', note: 'Đưa mật độ di động Việt Nam từ nhóm thấp lên trên 100% dân số' },
    ],
    executiveSummary:
      'Gia nhập thị trường di động tháng 10/2004 khi hai nhà mạng lớn đã chiếm trọn tệp khách hàng thu nhập cao ở đô thị, Viettel chọn chiến lược "Lấy nông thôn bao vây thành thị": phủ trạm phát sóng về tận xã huyện vùng xa, kết hợp tính cước Block 6 giây và gói Tomato không giới hạn ngày sử dụng để biến điện thoại di động từ xa xỉ phẩm thành nhu yếu phẩm toàn dân.',
    executiveSummaryEn:
      'Entering Vietnam’s mobile market late in October 2004 against entrenched urban incumbents, Viettel executed a "rural surrounding urban" flanking strategy—building nationwide base stations first and introducing 6-second billing blocks plus never-expiring Tomato plans.',
    contextHtml: `
      <p>Trước năm 2004, dịch vụ thông tin di động tại Việt Nam là biểu tượng của giới khá giả đô thị với chi phí hòa mạng và cước gọi rất đắt đỏ, cách tính cước làm tròn theo phút (gọi 5 giây vẫn tính tiền 1 phút). Hai nhà mạng đi trước tập trung đầu tư trạm thu phát sóng (BTS) tại các thành phố lớn nơi mật độ dân cư cao để tối ưu chi phí, trong khi hơn 70% dân số sống ở nông thôn hầu như chưa được tiếp cận sóng di động.</p>
    `,
    insightAnatomy: {
      observation:
        'Người dân tỉnh lẻ, nông dân, sinh viên và người lao động có nhu cầu liên lạc mưu sinh rất lớn nhưng sợ điện thoại di động vì cước đắt và quy định "hết hạn nghe gọi nếu không nạp thẻ hàng tháng".',
      tension:
        'Họ không cần gọi nhiều mỗi tháng, họ cần một chiếc điện thoại "luôn giữ được liên lạc để người thân/khách hàng gọi tới" mà không bị khóa SIM.',
      consumerTruth:
        'Rào cản lớn nhất ngăn hàng chục triệu người bình dân dùng di động không phải giá chiếc máy, mà là nỗi sợ "nuôi SIM tốn tiền cố định mỗi tháng" và cảm giác bị tính tiền oan khi gọi ngắn.',
    },
    cmoDilemma: {
      situationPrompt:
        'Tháng 10/2004, bạn ra mắt mạng di động mới (đầu số 098) khi hai đối thủ lớn đã nắm giữ gần như toàn bộ khách hàng doanh nhân và thành thị. Bạn sẽ phân bổ nguồn lực hạ tầng & gói cước thế nào?',
      options: [
        {
          id: 'A',
          label: 'Dồn vốn lắp trạm BTS ở Quận 1 TP.HCM và Hoàn Kiếm Hà Nội để tranh giành khách VIP với đối thủ',
          rationale:
            'Ở trung tâm đô thị, sóng đối thủ đã phủ kín và hiệu ứng mạng nội mạng rất chặt; người đến sau rất khó thuyết phục khách VIP đổi số điện thoại.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Dựng trạm phủ sóng rộng khắp nông thôn/tỉnh thành trước, áp dụng cước Block 6 giây và tung gói Tomato không giới hạn thời gian nghe',
          rationale:
            'Chính xác! Khi người thành phố về quê dịp lễ Tết thấy chỉ có sóng Viettel hoạt động ổn định, uy tín chất lượng sóng lan ngược về đô thị; còn gói Tomato mở khóa hàng chục triệu thuê bao bình dân mới.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Thuê lại hạ tầng sóng của nhà mạng cũ để tiết kiệm chi phí đầu tư ban đầu',
          rationale:
            'Phụ thuộc hạ tầng khiến doanh nghiệp mất quyền tự chủ về vùng phủ sóng và biên lợi nhuận để giảm giá cước.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Giải phẫu Chiến lược 4Ps Kinh điển của Viettel</h3>
      <ul>
        <li><strong>Place / Infrastructure (Hạ tầng đi trước):</strong> Đầu tư thần tốc hàng chục nghìn trạm BTS phủ rộng 63 tỉnh thành, biên giới, hải đảo — biến "vùng phủ sóng rộng và sâu nhất" thành lợi thế cạnh tranh cốt lõi.</li>
        <li><strong>Price (Định giá công bằng & Phá rào cản):</strong> Tiên phong tính cước <em>Block 6 giây + 1</em> (dùng bao nhiêu trả bấy nhiêu) và tung gói cước <strong>Tomato (2007)</strong> không giới hạn thời hạn sử dụng thẻ — giải phóng hoàn toàn nỗi lo "nuôi SIM" của người thu nhập thấp và học sinh, sinh viên.</li>
        <li><strong>Product Segmentation:</strong> Thiết kế gói cước chuyên biệt cho từng phân khúc rõ rệt (<em>Student/Hi School</em> cho học sinh sinh viên, <em>Tomato</em> cho đại chúng, <em>Economy/Ciao</em> cho nhân viên văn phòng).</li>
        <li><strong>Brand Message:</strong> Slogan <em>"Hãy nói theo cách của bạn" (Say it your way)</em> tôn trọng nhu cầu riêng biệt của từng cá nhân.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đến giai đoạn 2008, Viettel vươn lên trở thành nhà mạng có thị phần thuê bao di động số 1 Việt Nam và duy trì vị thế dẫn đầu trên 50% thị phần nhiều năm sau đó.</li>
        <li>Công thức "Hạ tầng phủ rộng vùng nông thôn trước + Bình dân hóa giá cước" tiếp tục được Viettel nhân bản thành công sang hơn 10 quốc gia tại Châu Á, Châu Phi và Mỹ Latinh (Metfone tại Campuchia, Unitel tại Lào, Movitel, Halotel...).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học Chiến lược Cạnh tranh (Al Ries & Jack Trout — Marketing Warfare):</strong> Viettel là minh chứng sống động nhất tại Việt Nam cho <em>Chiến lược Đánh sườn (Flanking Warfare)</em>: không tấn công vào thành trì mạnh nhất của kẻ dẫn đầu, mà đánh vào vùng không có sự tranh chấp (nông thôn & người thu nhập thấp), tích lũy quy mô áp đảo rồi bao vây ngược lại trung tâm.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Thị trường viễn thông Việt Nam trước 2004 — Khi di động là mặt hàng xa xỉ',
        'Slide 2: Chiến lược Đánh sườn (Flanking Strategy): "Lấy nông thôn bao vây thành thị"',
        'Slide 3: Đột phá tâm lý Định giá (Pricing Psychology): Block 6 giây & Gói cước Tomato',
        'Slide 4: Hiệu ứng lan tỏa ngược về đô thị & Xuất khẩu mô hình ra 10 thị trường quốc tế',
        'Slide 5: Bài học mở rộng quy mô thị trường (Market Expansion) thay vì chia lại miếng bánh cũ',
      ],
      discussionQuestions: [
        'Vì sao gói cước Tomato (không giới hạn thời hạn nghe gọi) lại tạo ra doanh thu lớn cho Viettel dù khách hàng không bị ép nạp thẻ hàng tháng?',
        'Liên hệ chiến lược "đánh từ vùng ven vào trung tâm" của Viettel với các sàn TMĐT hoặc chuỗi bán lẻ hiện nay (như Mixue, Thế Giới Di Động)?',
      ],
      apaReference:
        'Tập đoàn Công nghiệp – Viễn thông Quân đội (Viettel) & Báo Đầu Tư / Dân Trí. (2004–2020). Hành trình bình dân hóa dịch vụ di động tại Việt Nam.',
    },
    sources: [
      {
        title: 'Hành trình Viettel bình dân hóa di động và chiến lược nông thôn bao vây thành thị',
        publisher: 'Báo Đầu Tư / Dân Trí',
        year: '2019',
        url: 'https://baodautu.vn/',
      },
      {
        title: 'Dấu ấn ngày 15/10/2004 và cuộc cách mạng viễn thông di động tại Việt Nam',
        publisher: 'VnExpress / VietTimes',
        year: '2020',
        url: 'https://vnexpress.net/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 16,
    slug: 'thien-long-tl-027-hao-kinh-te-65000-diem-ban',
    title: 'Thiên Long & Bút bi TL-027 — Xây "Hào kinh tế" từ hơn 65.000 điểm bán lẻ toàn quốc',
    titleEn: 'Thien Long & TL-027 Pen — Building a Distribution Moat Across 65,000+ Retail Touchpoints',
    brand: 'Thiên Long',
    countryOrRegion: 'Việt Nam',
    industry: 'Bán lẻ & TMĐT',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2000 – nay',
    milestoneYear: 2010,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      '4Ps Place / Distribution Moat (Hào phân phối)',
      'Physical Availability',
      'Low-Involvement Consumer Behavior',
      'Economies of Scale & Brand Portfolio',
    ],
    headlineMetric: '~60% thị phần bút viết Việt Nam & 65.000+ điểm bán toàn quốc',
    headlineMetricEn: '~60% Vietnam writing instruments share & 65,000+ nationwide POS',
    keyMetrics: [
      { label: 'Thị phần bút viết', value: '~60%', note: 'Dẫn đầu tuyệt đối thị trường bút viết nội địa nhiều thập kỷ' },
      { label: 'Độ phủ phân phối', value: '65.000+ POS', note: 'Phủ khắp 63 tỉnh thành từ cổng trường đến siêu thị (BCTN TLG)' },
      { label: 'Sản phẩm biểu tượng', value: 'Bút bi TL-027', note: 'Biểu tượng tối ưu chi phí, độ bền và tính sẵn có' },
    ],
    executiveSummary:
      'Không ồn ào bằng những chiến dịch giải trí hào nhoáng, Tập đoàn Thiên Long thống lĩnh khoảng 60% thị phần bút viết Việt Nam nhờ thấu hiểu bản chất sản phẩm ít cân nhắc (Low-involvement): xây dựng mạng lưới hơn 65.000 điểm bán lẻ và tự chủ công nghệ sản xuất để cây bút TL-027 hiện diện ở mọi cổng trường, tiệm tạp hóa với mức giá vài nghìn đồng.',
    executiveSummaryEn:
      'Without flashy entertainment campaigns, Thien Long commands ~60% of Vietnam’s writing instruments market by mastering low-involvement consumer behavior: building 65,000+ retail points of sale and manufacturing scale around the iconic TL-027 ballpoint pen.',
    contextHtml: `
      <p>Nhiều sinh viên Marketing thường lầm tưởng Marketing chỉ là làm quảng cáo viral hay chạy Facebook/TikTok Ads. Thực tế, trong các ngành hàng tiêu dùng thiết yếu giá trị nhỏ như văn phòng phẩm (một cây bút giá 3.000–5.000đ), chữ <strong>P — Place (Phân phối)</strong> và <strong>Product/Price (Chất lượng ổn định ở giá siêu tối ưu)</strong> mới là vũ khí quyết định sống còn trước hàng giá rẻ nhập khẩu và các đối thủ khu vực như Deli.</p>
    `,
    insightAnatomy: {
      observation:
        'Khi học sinh đang đi thi hoặc nhân viên cần ký giấy tờ mà hết mực bút, họ rẽ ngay vào tiệm tạp hóa hoặc hiệu sách gần nhất trong bán kính 100 mét và mua cây bút quen thuộc đầu tiên nhìn thấy.',
      tension:
        'Bút giá rẻ trôi nổi rất dễ tắc mực hoặc lem mực làm hỏng bài thi; trong khi bút ngoại nhập lại đắt gấp 4–5 lần mức chi tiêu thường xuyên của học sinh.',
      consumerTruth:
        'Với sản phẩm giá trị nhỏ và mua lặp lại theo thói quen (Low-involvement), <strong>Sự sẵn có ngay trước mắt (Physical Availability) + Niềm tin "không bao giờ tắc mực"</strong> mạnh hơn mọi lời quảng cáo hoa mỹ.',
    },
    cmoDilemma: {
      situationPrompt:
        'Để bảo vệ ngôi vương văn phòng phẩm nội địa trước làn sóng hàng giá rẻ và thương hiệu ngoại (như Deli) đổ bộ qua sàn TMĐT và chuỗi nhà sách hiện đại, Thiên Long cần dồn lực chiến lược vào đâu?',
      options: [
        {
          id: 'A',
          label: 'Bỏ hẳn kênh tạp hóa truyền thống để chuyển 100% lên bán D2C trên mạng xã hội',
          rationale:
            'Sai lầm nghiêm trọng! Hơn một nửa nhu cầu mua văn phòng phẩm phổ thông phát sinh tức thời tại cổng trường, khu dân cư; bỏ kênh GT (General Trade) là tự dâng hào kinh tế cho đối thủ.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Củng cố hào phân phối 65.000+ điểm bán GT/MT kết hợp đa thương hiệu (Bizner cao cấp, Colokit mỹ thuật, dòng Pastel trẻ hóa cho Gen Z) và phủ mạnh TMĐT',
          rationale:
            'Chính xác! Theo các Báo cáo thường niên của Thiên Long (TLG), hãng vừa khóa chặt độ phủ điểm bán truyền thống bằng hệ thống DMS số hóa, vừa trẻ hóa danh mục sản phẩm Lifestyle/Pastel để tăng biên lợi nhuận và chinh phục Gen Z.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Tăng giá bút TL-027 lên gấp ba lần để tối đa hóa lợi nhuận ngắn hạn',
          rationale:
            'Đánh mất lợi thế sản phẩm dẫn dòng (Traffic/Cash Cow) và mở toang cánh cửa cho các đối thủ giá rẻ xâm nhập tiệm tạp hóa.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Kiến trúc Chiến lược 4Ps của Thiên Long</h3>
      <ul>
        <li><strong>Place (Hào kinh tế Phân phối):</strong> Hơn 65.000 điểm bán lẻ (GT), hàng nghìn nhà sách/siêu thị (MT), kênh B2B doanh nghiệp và gian hàng chính hãng trên Shopee/TikTok Shop — đối thủ mới muốn sao chép mạng lưới này phải mất hàng thập kỷ.</li>
        <li><strong>Product & R&D:</strong> Tự chủ khuôn mẫu chính xác và công nghệ đầu bi/mực giúp bút TL-027 viết trơn đến giọt mực cuối cùng; đồng thời kiến tạo kiến trúc đa nhãn hiệu: <em>Thiên Long</em> (phổ thông), <em>Điểm 10</em> (học cụ), <em>Colokit</em> (mỹ thuật), <em>Bizner</em> (doanh nhân).</li>
        <li><strong>Trẻ hóa cho Gen Z:</strong> Ra mắt các bộ sưu tập màu Pastel, hợp tác cửa hàng trải nghiệm văn phòng phẩm <em>Clever Box / Peektoy</em> để đón xu hướng cá nhân hóa góc học tập.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Duy trì thị phần khoảng 60% ngành bút viết Việt Nam, doanh thu thuần đạt quy mô hàng nghìn tỷ đồng mỗi năm và xuất khẩu sản phẩm (dưới thương hiệu <em>FlexOffice</em>) tới hơn 70 quốc gia.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Thách thức kỷ nguyên số:</strong> Xu hướng văn phòng không giấy tờ (Paperless) và ghi chú trên iPad/Laptop làm chậm tốc độ tăng trưởng tự nhiên của bút bi truyền thống. Đây là lý do Thiên Long buộc phải dịch chuyển từ "bán cây bút để viết" sang "bán dụng cụ sáng tạo, mỹ thuật và quà tặng cảm xúc".</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Hành vi khách hàng với sản phẩm Low-Involvement (Văn phòng phẩm)',
        'Slide 2: Giải phẫu cây bút quốc dân TL-027 — Kinh tế theo quy mô (Economies of Scale)',
        'Slide 3: Hào kinh tế 65.000+ điểm bán (Trade Marketing & DMS)',
        'Slide 4: Kiến trúc danh mục thương hiệu (Brand Architecture: Điểm 10, Colokit, Bizner, FlexOffice)',
        'Slide 5: Chiến lược trẻ hóa trước đối thủ Deli và làn sóng Paperless',
      ],
      discussionQuestions: [
        'Tại sao trong ngành văn phòng phẩm phổ thông, hoạt động Trade Marketing (trưng bày tại điểm bán, chiết khấu đại lý) lại quan trọng hơn quảng cáo truyền hình?',
        'Phân tích cách Thiên Long dùng kiến trúc đa thương hiệu (House of Brands / Endorsed Brands) để bán được bút giá 1 triệu đồng (Bizner) mà không bị ảnh hưởng bởi định vị giá 4.000đ của TL-027?',
      ],
      apaReference:
        'CTCP Tập đoàn Thiên Long (HOSE: TLG). (2022–2024). Báo cáo thường niên Tập đoàn Thiên Long — Chiến lược hệ thống phân phối và danh mục thương hiệu.',
    },
    sources: [
      {
        title: 'Báo cáo thường niên CTCP Tập đoàn Thiên Long (TLG) — Mạng lưới phân phối & Thị phần',
        publisher: 'Tập đoàn Thiên Long / Vietstock',
        year: '2023',
        url: 'https://thienlonggroup.com/',
      },
      {
        title: 'Cách Thiên Long bảo vệ ngôi vương văn phòng phẩm với hơn 65.000 điểm bán',
        publisher: 'CafeF / VnExpress Kinh doanh',
        year: '2023',
        url: 'https://cafef.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 17,
    slug: 'nestle-milo-nang-dong-viet-nam-insight-phu-huynh',
    title: 'Nestlé MILO — "Năng Động Việt Nam": Tháo gỡ định kiến "chỉ trọng điểm số" của phụ huynh Việt',
    titleEn: 'Nestlé MILO — "Activ Vietnam": Overcoming Academic-Only Pressure via Sports Purpose',
    brand: 'Nestlé MILO',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2016 – nay',
    milestoneYear: 2016,
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'Brand Purpose & CSR',
      'Public-Private Partnership (Đề án 641)',
      'Attitude Change Model (Thay đổi thái độ)',
      '360° Experiential & School Activation',
    ],
    headlineMetric: 'Thắng giải APAC Effie Awards & tiếp cận hàng triệu học sinh toàn quốc',
    headlineMetricEn: 'Won APAC Effie Awards & engaged millions of students nationwide',
    keyMetrics: [
      { label: 'Giải thưởng châu lục', value: 'APAC Effie', note: 'Đại diện tiêu biểu của Việt Nam thắng giải hiệu quả Marketing Châu Á – TBD' },
      { label: 'Hợp tác công – tư', value: 'Đề án 641', note: 'Đồng hành cùng Bộ GD&ĐT và Tổng cục Thể dục Thể thao từ 2016' },
      { label: 'Đổi chiều nhận thức', value: 'Thể thao = Người thầy', note: 'Chuyển thể thao từ "gây xao nhãng học" thành "rèn bản lĩnh sống"' },
    ],
    executiveSummary:
      'Nhận thấy khoảng 30% bà mẹ Việt không khuyến khích con chơi thể thao vì sợ ảnh hưởng việc học văn hóa, Nestlé MILO khởi xướng chương trình dài hạn "Năng Động Việt Nam" (hợp tác cùng Đề án 641 từ năm 2016) với thông điệp "Thể thao là người thầy tuyệt vời", chứng minh thể thao dạy trẻ sự bền bỉ, kỷ luật — qua đó thắng giải danh giá APAC Effie Awards.',
    executiveSummaryEn:
      'Discovering that many Vietnamese mothers discouraged sports out of fear it would hurt school grades, Nestlé MILO launched the long-term "Activ Vietnam" platform with the big idea "Sports is a Great Teacher," winning prestigious APAC Effie recognition.',
    contextHtml: `
      <p>Là thương hiệu dẫn đầu ngành thức uống lúa mạch tại Việt Nam, động lực tăng trưởng dài hạn của MILO gắn chặt với tần suất vận động thể chất của trẻ em. Tuy nhiên, nghiên cứu hành vi tại Việt Nam chỉ ra một rào cản văn hóa lớn: nhiều bậc phụ huynh đặt nặng thành tích học thuật, lịch học thêm dày đặc và coi việc đá bóng, chơi bóng rổ là "ham chơi, làm giảm điểm số".</p>
    `,
    insightAnatomy: {
      observation:
        'Các bà mẹ Việt luôn sẵn sàng đầu tư mọi thứ tốt nhất để con thành công trong tương lai, nhưng thường cắt giảm giờ chơi thể thao của con khi vào năm học.',
      tension:
        'Mẹ muốn con có ý chí kiên cường, tự tin và biết đứng dậy sau vấp ngã, nhưng lại không nhận ra những phẩm chất đó khó có thể học chỉ qua sách vở trên bàn học.',
      consumerTruth:
        'Phụ huynh không ghét thể thao — họ chỉ chưa thấy mối liên hệ giữa <em>chơi thể thao</em> và <em>sự thành đạt trong tương lai</em>. Khi hiểu rằng "Thể thao dạy con bài học về sự bền bỉ mà sách vở không dạy được", mẹ sẽ trở thành người ủng hộ con ra sân mạnh mẽ nhất.',
    },
    cmoDilemma: {
      situationPrompt:
        'Để tăng mức tiêu thụ thức uống năng lượng cho trẻ em khi phụ huynh Việt đang ưu tiên giờ học thêm hơn giờ chơi thể thao, bạn sẽ định hướng truyền thông của MILO như thế nào?',
      options: [
        {
          id: 'A',
          label: 'Chuyển định vị MILO thành "sữa uống bổ não giúp bé đạt điểm 10 môn Toán"',
          rationale:
            'Đánh mất hoàn toàn bản sắc cốt lõi toàn cầu (Brand DNA) gắn với thể thao xanh lá của MILO và rơi vào cuộc chiến khốc liệt với các hãng sữa bột DHA.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Giữ vững DNA thể thao nhưng tái khung nhận thức (Reframing): "Thể thao là người thầy tuyệt vời", kết hợp tài trợ thể thao học đường toàn quốc (Đề án 641)',
          rationale:
            'Chính xác! Thay vì đối đầu với mong muốn con học giỏi của mẹ, MILO đứng cùng phe với mẹ: chứng minh thể thao rèn ý chí nhà vô địch (TVC "Nhà vô địch thật sự" cùng Ogilvy) và tạo sân chơi thực tế ngay tại trường học.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Nhắm trực tiếp vào trẻ em bằng quà tặng đồ chơi nhựa mà bỏ qua sự đồng thuận của người mẹ',
          rationale:
            'Trong ngành dinh dưỡng trẻ em, người mẹ là Gatekeeper (người quyết định giỏ hàng); nếu mẹ không tin tưởng giá trị lâu dài, hiệu ứng khuyến mãi đồ chơi chỉ mang tính ngắn hạn.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Kiến trúc Chiến lược Dài hạn (Long-term Brand Building)</h3>
      <ul>
        <li><strong>Reframing Message (Tái khung thông điệp):</strong> Chiến dịch <em>"Nhà vô địch thật sự" (Champ Squad)</em> tôn vinh không chỉ người giành huy chương mà cả những đứa trẻ kiên trì tập luyện, biết làm việc nhóm và vượt qua thất bại.</li>
        <li><strong>Hợp tác Công – Tư (Đề án 641):</strong> Đồng hành cùng Bộ GD&ĐT và Tổng cục TDTT tài trợ giải bóng rổ, bóng đá học đường, Hội khỏe Phù Đổng, trao tặng dụng cụ thể thao cho hàng trăm trường học.</li>
        <li><strong>Digital Personalization:</strong> Ứng dụng quảng cáo cá nhân hóa theo từng môn thể thao và từng khu vực để kết nối các bà mẹ với trại hè năng lượng MILO gần nhà.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Giành giải thưởng danh giá tại <strong>APAC Effie Awards</strong> và MMA Smarties, được cộng đồng chuyên môn ghi nhận là hình mẫu về kết hợp Hiệu quả kinh doanh (Commercial Effectiveness) với Tác động xã hội (Social Impact).</li>
        <li>Hàng triệu trẻ em Việt Nam trực tiếp tham gia các giải đấu và hoạt động thể chất thuộc khuôn khổ Năng Động Việt Nam từ năm 2016 đến nay.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho sinh viên môn Hành vi Khách hàng:</strong> Khi gặp một rào cản văn hóa sâu rễ bền gốc (như áp lực điểm số Á Đông), đừng cố "dạy bảo" khách hàng rằng họ sai — hãy sử dụng kỹ thuật <strong>Cognitive Reframing (Tái khung nhận thức)</strong> để kết nối sản phẩm của bạn với chính mục tiêu tối hậu mà khách hàng hằng trân trọng.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Rào cản văn hóa học thuật & Thách thức mở rộng dung lượng ngành hàng của MILO',
        'Slide 2: Giải phẫu Insight người mẹ Việt — Từ "sợ xao nhãng việc học" đến "rèn bản lĩnh sống"',
        'Slide 3: Big Idea "Thể thao là người thầy tuyệt vời" & Chiến dịch "Nhà vô địch thật sự"',
        'Slide 4: Thực thi 360° cùng Đề án 641 (Trường học – Giải đấu – Truyền thông số)',
        'Slide 5: Thành tựu APAC Effie Awards & Bài học xây dựng thương hiệu bền vững nhiều năm',
      ],
      discussionQuestions: [
        'Phân biệt vai trò của "Người sử dụng" (Trẻ em) và "Người mua/Người gác cổng" (Mẹ) trong chiến lược truyền thông của MILO?',
        'Vì sao chương trình "Năng Động Việt Nam" được duy trì xuyên suốt gần một thập kỷ thay vì đổi sang chủ đề mới mỗi năm?',
      ],
      apaReference:
        'Nestlé Vietnam & Ogilvy Vietnam. (2017–2020). Nestlé MILO — Năng Động Việt Nam & Nhà vô địch thật sự (APAC Effie Awards Case Study).',
    },
    sources: [
      {
        title: 'Case Study Nestlé MILO: Nhà vô địch thật sự & Chương trình Năng Động Việt Nam',
        publisher: 'Brands Vietnam / Advertising Vietnam (APAC Effie)',
        year: '2018',
        url: 'https://www.brandsvietnam.com/',
      },
      {
        title: 'Nestlé MILO đồng hành cùng Đề án 641 phát triển thể chất học đường Việt Nam',
        publisher: 'Nestlé Việt Nam / VnExpress',
        year: '2016–2023',
        url: 'https://www.nestle.com.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 18,
    slug: 'lifebuoy-ghen-co-vy-2020-social-marketing-toan-cau',
    title: 'Lifebuoy x Bộ Y tế — "Ghen Cô Vy" (2020): Vũ điệu rửa tay Việt Nam tạo cơn sốt truyền thông toàn cầu',
    titleEn: 'Lifebuoy x Ministry of Health — "Ghen Co Vy" (2020): Vietnam’s Handwashing Dance Goes Global',
    brand: 'Lifebuoy (Unilever)',
    countryOrRegion: 'Việt Nam & Toàn cầu',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2020',
    milestoneYear: 2020,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Social Marketing & Edutainment',
      'Agile Marketing (Tiếp thị linh hoạt)',
      'Public-Private Partnership (Bộ Y tế)',
      'TikTok Dance Challenge & UGC CSR',
    ],
    headlineMetric: '57.000+ video hưởng ứng, xây 113 trạm rửa tay dã chiến & vang danh HBO/BBC',
    headlineMetricEn: '57,000+ UGC videos, 113 mobile handwashing stations built & featured on HBO/BBC',
    keyMetrics: [
      { label: 'Cộng đồng hưởng ứng', value: '57.000+ video', note: 'Cùng 209.000+ lượt chia sẻ thử thách vũ điệu rửa tay' },
      { label: 'Đóng góp thực tế', value: '113 trạm rửa tay', note: 'Tổng giá trị hơn 6,3 tỷ đồng lắp đặt khắp cả nước' },
      { label: 'Độ phủ quốc tế', value: 'HBO, BBC, Billboard', note: 'Vinh danh toàn cầu & thắng lớn tại MMA Smarties 2020' },
    ],
    executiveSummary:
      'Đầu năm 2020 giữa tâm chấn đại dịch COVID-19, thay vì khai thác nỗi sợ để bán xà phòng, Lifebuoy hợp tác cùng Viện Sức khỏe Nghề nghiệp & Môi trường (Bộ Y tế), nhạc sĩ Khắc Hưng, ca sĩ Min – Erik và vũ công Quang Đăng biến khuyến cáo rửa tay khô khan thành ca khúc & vũ điệu "Ghen Cô Vy" — tạo hiện tượng văn hóa đại chúng toàn cầu và xây dựng 113 trạm rửa tay dã chiến.',
    executiveSummaryEn:
      'In early 2020 at the onset of COVID-19, Lifebuoy partnered with Vietnam’s Ministry of Health institute and local pop artists to turn clinical handwashing guidelines into the catchy "Ghen Co Vy" song and dance challenge—earning global media praise and funding 113 public handwashing stations.',
    contextHtml: `
      <p>Tháng 2/2020, khi dịch COVID-19 bắt đầu bùng phát, người dân rơi vào trạng thái hoang mang trước rừng tin giả và những văn bản hướng dẫn y tế dài dòng, khó nhớ. Các nhãn hàng vệ sinh diệt khuẩn đứng trước lằn ranh nhạy cảm: nếu quảng cáo thương mại lộ liễu giữa đại dịch sẽ lập tức bị công chúng lên án là trục lợi trên nỗi sợ cộng đồng.</p>
    `,
    insightAnatomy: {
      observation:
        'Ai cũng biết cần rửa tay phòng dịch, nhưng rất ít người nhớ đủ và làm đúng 6 bước rửa tay tiêu chuẩn kéo dài 30 giây theo khuyến cáo của WHO và Bộ Y tế.',
      tension:
        'Thông điệp y tế truyền thống nghiêm trọng và gây căng thẳng, khiến giới trẻ và trẻ em tiếp nhận thụ động thay vì chủ động thực hành và lan truyền.',
      consumerTruth:
        'Âm nhạc đại chúng (V-Pop) và vũ đạo ngắn bắt tai có sức mạnh biến một nghĩa vụ y tế căng thẳng thành hành động tích cực, lạc quan mà ai cũng muốn nhảy theo và chia sẻ.',
    },
    cmoDilemma: {
      situationPrompt:
        'Tháng 2/2020, nhu cầu nước rửa tay tăng vọt nhưng tâm lý xã hội cực kỳ nhạy cảm. Là Giám đốc Nhãn hàng Lifebuoy, bạn chọn cách xuất hiện nào?',
      options: [
        {
          id: 'A',
          label: 'Chạy quảng cáo dồn dập nhấn mạnh "Chỉ Lifebuoy mới bảo vệ gia đình bạn khỏi virus"',
          rationale:
            'Phản cảm về đạo đức Marketing, dễ vấp phải khủng hoảng truyền thông và vi phạm quy chuẩn tuyên bố y tế.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Đồng hành cùng cơ quan thuộc Bộ Y tế và nghệ sĩ V-Pop làm dự án cộng đồng "Ghen Cô Vy", khuyến khích rửa tay bằng bất kỳ xà phòng nào và cam kết góp quỹ dựng trạm rửa tay cho mỗi video nhảy cover',
          rationale:
            'Chính xác! Đặt lợi ích sức khỏe cộng đồng lên trên việc khoe logo (thậm chí khuyên người dân dùng bất kỳ loại xà phòng nào sẵn có) đã mang lại thiện cảm thương hiệu (Brand Love) tuyệt đối.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Ngừng hoàn toàn mọi hoạt động truyền thông chờ dịch qua đi để tránh rủi ro',
          rationale:
            'Bỏ lỡ thời điểm xã hội cần tiếng nói chuyên môn và trách nhiệm nhất từ một thương hiệu vệ sinh hàng đầu.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Mô hình Edutainment (Giáo dục qua Giải trí) & Hợp tác Công – Tư</h3>
      <ul>
        <li><strong>Âm nhạc cải biên thông minh:</strong> Phối hợp cùng Viện Sức khỏe Nghề nghiệp & Môi trường (Bộ Y tế), viết lại lời trên nền bản hit <em>"Ghen"</em> sẵn có độ quen thuộc cao với giới trẻ thành <em>"Ghen Cô Vy"</em>.</li>
        <li><strong>Vũ điệu 6 bước chuẩn Y khoa:</strong> Biên đạo Quang Đăng chuyển hóa chính xác 6 bước rửa tay của WHO thành vũ điệu <em>#GhenCoVyChallenge</em> trên TikTok và Facebook.</li>
        <li><strong>Cơ chế UGC gắn với CSR thực chất:</strong> Hợp tác cùng Trung ương Hội LHTN Việt Nam — mỗi video người dùng nhảy vũ điệu rửa tay đóng góp 25.000đ vào quỹ xây dựng trạm rửa tay dã chiến miễn phí nơi công cộng.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Được chương trình <em>Last Week Tonight with John Oliver</em> (HBO Mỹ), <em>Billboard</em>, <em>BBC</em>, <em>UNICEF</em> ca ngợi là hình mẫu truyền thông y tế cộng đồng sáng tạo bậc nhất thế giới; các video liên quan hashtag thu hút hàng tỷ lượt xem toàn cầu.</li>
        <li>Tại Việt Nam: Thu hút hơn <strong>57.000 video</strong> tham gia, hơn <strong>209.000 lượt chia sẻ</strong>, hoàn thành lắp đặt <strong>113 trạm rửa tay dã chiến</strong> (trị giá hơn 6,3 tỷ đồng) trên toàn quốc và giành cú đúp giải thưởng tại <strong>MMA Smarties 2020</strong>.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học về Đạo đức & Tốc độ (Agile + Ethical Marketing):</strong> Trong khủng hoảng xã hội, thương hiệu thắng lớn nhất là thương hiệu dám đặt chữ "Cộng đồng" đứng trước chữ "Doanh số". Việc Lifebuoy công khai khuyến khích người dân rửa tay bằng <em>bất kỳ nhãn xà phòng nào</em> là một tuyên ngôn đầy bản lĩnh của kẻ dẫn đầu ngành hàng (Market Leader).</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh đầu đại dịch 2020 & Bài toán truyền thông nhạy cảm của ngành vệ sinh',
        'Slide 2: Mô hình Hợp tác Công – Tư (Bộ Y tế x Lifebuoy x Nghệ sĩ V-Pop)',
        'Slide 3: Công thức Edutainment: Nhạc hit quen thuộc + Vũ đạo 6 bước chuẩn WHO',
        'Slide 4: Chuyển hóa Viral TikTok thành hành động CSR thực chất (113 trạm rửa tay dã chiến)',
        'Slide 5: Hiệu ứng truyền thông toàn cầu (HBO, Billboard, UNICEF) & Bài học Ethical Marketing',
      ],
      discussionQuestions: [
        'Vì sao việc sử dụng giai điệu bài hát hit có sẵn ("Ghen") lại hiệu quả hơn sáng tác một bài hát tuyên truyền hoàn toàn mới?',
        'Phân tích quyết định của Lifebuoy khi khuyên người dân "rửa tay với bất kỳ xà phòng nào cũng được": tại sao hành động đó vẫn giúp Lifebuoy hưởng lợi lớn nhất về thương hiệu?',
      ],
      apaReference:
        'Viện Sức khỏe Nghề nghiệp và Môi trường (Bộ Y tế), Lifebuoy Vietnam & MMA Global. (2020). Ghen Cô Vy & Chiến dịch 100+ Trạm rửa tay dã chiến.',
    },
    sources: [
      {
        title: 'Chiến dịch xây dựng 113 trạm rửa tay dã chiến và sức lan tỏa vũ điệu Ghen Cô Vy',
        publisher: 'VnExpress / Báo Nhân Dân',
        year: '2020',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'Lifebuoy thắng lớn tại MMA Smarties 2020 với chiến lược truyền thông mùa dịch',
        publisher: 'Advertising Vietnam / Dân Trí',
        year: '2020',
        url: 'https://advertisingvietnam.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 19,
    slug: 'phe-la-dinh-vi-tra-o-long-dac-san-da-lat',
    title: 'Phê La (2021) — "Chúng tôi bán Ô Long đặc sản": Chiến lược định vị ngách & Kể chuyện nông sản Việt',
    titleEn: 'Phe La (2021) — "We Sell Specialty Oolong": Niche STP & Local Terroir Storytelling',
    brand: 'Phê La',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2021 – nay',
    milestoneYear: 2021,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Niche Positioning (Định vị thị trường ngách)',
      'Origin / Terroir Storytelling (Kể chuyện vùng nguyên liệu)',
      'Servicescape & Experiential Retail (Concept Camping)',
      'Product Craftsmanship (Pha chế thủ công)',
    ],
    headlineMetric: 'Tạo lập phân khúc "Trà Ô Long Đặc Sản" mới giữa thị trường F&B bão hòa',
    headlineMetricEn: 'Carved out a "Specialty Oolong Tea" niche in Vietnam’s crowded F&B market',
    keyMetrics: [
      { label: 'Ra mắt thị trường', value: 'Tháng 3/2021', note: 'Khởi đầu giữa giai đoạn F&B chịu ảnh hưởng dịch bệnh' },
      { label: 'Tuyên ngôn định vị', value: 'Ô Long Đặc Sản', note: 'Tập trung sâu vào nguyên liệu Ô Long vùng Đà Lạt / Lâm Đồng' },
      { label: 'Trải nghiệm 7Ps', value: 'Camping Concept', note: 'Không gian ghế xếp cắm trại Đà Lạt giữa lòng Hà Nội & TP.HCM' },
    ],
    executiveSummary:
      'Ra mắt tháng 3/2021 giữa rừng chuỗi trà sữa Đài Loan và cà phê truyền thống bão hòa, Phê La chọn định vị sắc lẹm "Chúng tôi bán Ô Long đặc sản Đà Lạt" — kết hợp phương pháp pha chế thủ công (Syphon, Moka Pot), tên gọi sản phẩm giàu chất thơ và không gian cắm trại (Camping) để bứt phá thành hiện tượng F&B của giới trẻ Việt.',
    executiveSummaryEn:
      'Launching in March 2021 amid a saturated bubble-tea and coffee market, Phe La staked out a sharp niche—"Specialty Da Lat Oolong Tea"—combining coffee-inspired brewing craft, poetic Vietnamese naming, and camping-themed store spaces.',
    contextHtml: `
      <p>Giai đoạn 2020–2021, thị trường đồ uống Việt Nam tưởng chừng không còn chỗ cho thương hiệu mới: phân khúc cà phê có Highlands, The Coffee House, Phúc Long; phân khúc trà sữa ngập tràn các thương hiệu Đài Loan và chuỗi giá rẻ. Đa số quán mới đều cố làm thực đơn "cái gì cũng bán" (từ hồng trà, lục trà, trà trái cây đến đá xay), dẫn đến nhận diện nhạt nhòa.</p>
    `,
    insightAnatomy: {
      observation:
        'Người tiêu dùng trẻ ngày càng sành uống hơn: họ bắt đầu quan tâm đến "cà phê đặc sản" (Specialty Coffee), muốn uống trà đậm vị thật thay vì vị bột béo ngọt gắt, và rất yêu thích không khí chill của Đà Lạt.',
      tension:
        'Việt Nam có vùng trà Ô Long Lâm Đồng/Đà Lạt chất lượng cao xuất khẩu nhưng trong nước lại thiếu một thương hiệu trẻ trung tôn vinh hạt trà này theo chuẩn "Specialty" hiện đại.',
      consumerTruth:
        'Khi một thương hiệu dám thu hẹp thực đơn để làm thật sâu <em>một nguyên liệu bản địa duy nhất</em> và biến cửa hàng thành chuyến đi "chữa lành Đà Lạt thu nhỏ", giới trẻ sẵn sàng xếp hàng trải nghiệm và tự hào check-in.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn mở chuỗi đồ uống mới năm 2021 với nguồn nguyên liệu trà Ô Long Lâm Đồng. Để cạnh tranh với hàng trăm chuỗi trà sữa hiện hữu, bạn thiết kế định vị và thực đơn như thế nào?',
      options: [
        {
          id: 'A',
          label: 'Đặt tên thương hiệu tiếng nước ngoài và bán đủ 50 món từ trà chanh, hồng trà sủi bọt đến sinh tố để không bỏ sót khách',
          rationale:
            'Rơi thẳng vào bẫy "Me-too Brand" (thương hiệu sao chép), không có lý do khác biệt (Reason-to-Believe) để khách hàng nhớ tới.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tuyên bố thẳng "Chúng tôi bán Ô Long đặc sản", ứng dụng kỹ thuật pha cà phê (Syphon, French Press) cho trà và thiết kế quán theo concept cắm trại Đà Lạt',
          rationale:
            'Chính xác! Định vị hẹp nhưng sâu giúp Phê La lập tức sở hữu từ khóa "Ô Long đậm vị" trong tâm trí Gen Z, còn ghế dù cắm trại biến vỉa hè/không gian quán thành điểm nhận diện thị giác miễn phí.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ đóng gói trà khô bán trong siêu thị truyền thống',
          rationale:
            'Khó tiếp cận tệp khách hàng trẻ (18–28 tuổi) vốn làm quen với trà qua đồ uống pha chế hiện đại và không gian gặp gỡ bạn bè.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Sự Đồng bộ Hoàn hảo giữa STP và 7Ps Dịch vụ</h3>
      <ul>
        <li><strong>Sharp Positioning (Định vị đơn tâm điểm):</strong> Khẩu hiệu <em>"Chúng tôi bán Ô Long đặc sản"</em> in lớn trên ly, tường và truyền thông — rõ ràng ngay từ giây đầu tiên.</li>
        <li><strong>Product & Process (Nâng tầm thủ công):</strong> Đưa các dụng cụ pha chế vốn của thế giới Specialty Coffee (Syphon, Moka Pot, Nitro Cold Brew) sang chiết xuất trà Ô Long, tạo câu chuyện chuyên môn thuyết phục.</li>
        <li><strong>Brand Naming & Storytelling:</strong> Đặt tên món gắn với âm nhạc và địa danh (<em>Ô Long Nhài Sữa, Phan Xi Păng, Gấm, Khói B'Lao, Lang Biang</em>) cùng bao bì giấy tông nâu mộc mạc.</li>
        <li><strong>Physical Evidence (Bằng chứng vật chất trong 7Ps):</strong> Bàn ghế xếp cắm trại (Camping) đồng nhất với câu chuyện cao nguyên Đà Lạt, đồng thời tối ưu chi phí nội thất và dễ linh hoạt mặt bằng.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Nhanh chóng mở rộng chuỗi cửa hàng tại các vị trí trung tâm ở Hà Nội, TP.HCM, Đà Lạt, Đà Nẵng, Hội An với lượng tương tác mạng xã hội và doanh thu trên điểm bán thuộc nhóm nổi bật ngành đồ uống Việt Nam giai đoạn 2021–2025.</li>
        <li>Tạo ra làn sóng "Trà đậm vị / Nông sản đặc sản" khiến nhiều thương hiệu F&B khác trên thị trường phải chạy theo ra mắt dòng trà Ô Long.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Thách thức khi mở rộng quy mô (Niche-to-Mass Paradox):</strong> Đặc trưng trà Ô Long đậm vị (nhiều caffeine, dễ gây mất ngủ vào buổi tối) vừa là điểm mạnh trung thành, vừa là giới hạn tần suất uống trong ngày. Do đó giai đoạn sau, Phê La phải khéo léo bổ sung các dòng nhẹ trà và mở rộng sang <em>"Specialty Tea & Coffee"</em> mà vẫn phải giữ không làm loãng bản sắc ban đầu.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh thị trường trà sữa/cà phê Việt Nam 2021 & Cơ hội của thị trường ngách',
        'Slide 2: Phân tích STP của Phê La — Sở hữu từ khóa "Ô Long đặc sản Đà Lạt"',
        'Slide 3: Mở rộng mô hình 7Ps dịch vụ (Product, Process pha Syphon, Physical Evidence Camping)',
        'Slide 4: Nghệ thuật Storytelling qua tên món & trải nghiệm giác quan',
        'Slide 5: Bài toán mở rộng từ Niche sang Mass ("Specialty Tea & Coffee") mà không mất chất',
      ],
      discussionQuestions: [
        'Tại sao việc "dám từ chối bán nhiều loại trà khác để chỉ tập trung vào Ô Long" trong giai đoạn đầu lại giúp Phê La nổi tiếng nhanh hơn?',
        'Phân tích yếu tố Physical Evidence (ghế cắm trại, tông màu nâu, ly giấy) của Phê La dưới góc độ Marketing dịch vụ (7Ps)?',
      ],
      apaReference:
        'Brands Vietnam & CafeF. (2022–2024). Chiến lược định vị Ô Long đặc sản Đà Lạt và mô hình trải nghiệm chuỗi Phê La.',
    },
    sources: [
      {
        title: 'Phê La và hành trình định vị thương hiệu trà Ô Long đặc sản nông sản Việt',
        publisher: 'Brands Vietnam / CafeF',
        year: '2023–2024',
        url: 'https://www.brandsvietnam.com/',
      },
      {
        title: 'Xu hướng trà đậm vị và cách các chuỗi F&B trẻ chinh phục Gen Z Việt Nam',
        publisher: 'VnExpress / VietNamNet',
        year: '2023',
        url: 'https://vietnamnet.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 20,
    slug: 'baemin-viet-nam-2023-khi-branding-xuat-sac-khong-cuu-noi-unit-economics',
    title: 'BAEMIN Việt Nam (2019 – 2023) — Khi "Sách giáo khoa Branding" vẫn phải rút lui trước bài toán Unit Economics',
    titleEn: 'BAEMIN Vietnam (2019–2023) — When Beloved Hyper-Local Branding Could Not Beat Unit Economics',
    brand: 'BAEMIN',
    countryOrRegion: 'Việt Nam (Hàn Quốc)',
    industry: 'Công nghệ & App',
    scope: 'vietnam-asia',
    outcome: 'classic_failure',
    eraOrYear: '2019 – 2023',
    milestoneYear: 2023,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Hyper-local Marketing ("Quán ngon quận mình")',
      'Brand Voice & Typography Identity (BM Daniel)',
      'Brand Love vs. Unit Economics',
      'Platform Network Effects & Market Exit',
    ],
    headlineMetric: 'Rời thị trường Việt Nam từ 08/12/2023 sau hơn 4 năm tạo dấu ấn sáng tạo',
    headlineMetricEn: 'Exited Vietnam on Dec 8, 2023 despite iconic creative branding',
    keyMetrics: [
      { label: 'Gia nhập & Rút lui', value: '05/2019 – 12/2023', note: 'Dừng hoạt động tại Việt Nam từ ngày 08/12/2023' },
      { label: 'Di sản sáng tạo', value: 'Font chữ & OOH Quận', note: 'Thắng nhiều giải MMA Smarties / Thiết kế font riêng' },
      { label: 'Nguyên nhân cốt lõi', value: 'Thị phần & Lợi nhuận', note: 'Khó vượt hệ sinh thái siêu ứng dụng GrabFood & ShopeeFood' },
    ],
    executiveSummary:
      'Gia nhập Việt Nam năm 2019 với màu xanh mint, linh vật Mèo Mập, bộ font chữ riêng và loạt chiến dịch "Quán ngon quận mình" được giới Marketing ca tụng hết lời, BAEMIN vẫn chính thức ngừng hoạt động từ ngày 08/12/2023 — để lại bài học tỉnh táo bậc nhất cho sinh viên: Truyền thông sáng tạo giúp thương hiệu được yêu mến, nhưng Mô hình kinh tế đơn vị (Unit Economics) và Lợi thế hệ sinh thái mới quyết định sự sống còn.',
    executiveSummaryEn:
      'Entering Vietnam in 2019 with mint-green visuals, bespoke typography, and celebrated district-level campaigns, BAEMIN still shut down operations on Dec 8, 2023—teaching a sobering lesson that creative brand love cannot substitute for platform unit economics.',
    contextHtml: `
      <p>Tháng 5/2019, kỳ lân giao đồ ăn Hàn Quốc Woowa Brothers (sau đó về tay tập đoàn Delivery Hero) mua lại Vietnammm và chính thức ra mắt <strong>BAEMIN</strong> tại TP.HCM. Giữa lúc GrabFood và Now (nay là ShopeeFood) đang chạy đua khốc liệt bằng tốc độ và khuyến mãi, BAEMIN thổi một làn gió hoàn toàn mới vào ngành quảng cáo Việt Nam bằng ngôn ngữ thiết kế tối giản, hài hước và cực kỳ thấu cảm văn hóa địa phương.</p>
      <p>Tuy nhiên, sau giai đoạn "mùa đông gọi vốn" toàn cầu khiến công ty mẹ Delivery Hero siết chặt mục tiêu có lãi, BAEMIN dần thu hẹp các tỉnh thành từ tháng 9/2023 và chính thức rời thị trường Việt Nam vào ngày 08/12/2023.</p>
    `,
    insightAnatomy: {
      observation:
        'Người dùng đặt đồ ăn online rất yêu thích các biển quảng cáo dí dỏm theo từng quận ("Tân Bình nhà anh ở đâu...", "Phụ nữ sống vì nội tâm...") và dành nhiều lời khen cho BAEMIN trên mạng xã hội.',
      tension:
        'Khách hàng thả tim cho bài đăng của BAEMIN trên Facebook, nhưng đến giờ trưa mở điện thoại đặt cơm 35.000đ thì lại so sánh từng 3.000–5.000đ phí ship và mã giảm giá giữa 3 ứng dụng.',
      consumerTruth:
        'Trong ngành dịch vụ giao nhận tần suất cao và biên lợi nhuận siêu mỏng (Commodity Delivery), <strong>Brand Love không thắng nổi Chênh lệch giá cuối cùng + Độ dày mạng lưới tài xế/quán ăn</strong> khi hết tiền trợ giá.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là CMO một ứng dụng giao đồ ăn đơn ngành (Standalone App) đối đầu với hai đối thủ nằm trong hệ sinh thái Siêu ứng dụng (Grab có gọi xe, Shopee có TMĐT và ví thanh toán). Khi tập đoàn mẹ yêu cầu cắt giảm đốt tiền khuyến mãi, điều gì sẽ xảy ra và bạn rút ra nguyên tắc nào?',
      options: [
        {
          id: 'A',
          label: 'Chỉ cần làm thêm thật nhiều biển quảng cáo OOH làm thơ thả thính viral là khách hàng sẽ chấp nhận trả phí ship đắt hơn đối thủ',
          rationale:
            'Ảo tưởng phổ biến của người làm truyền thông thuần túy! Thực tế chứng minh khi BAEMIN giảm mã khuyến mãi, người dùng nhạy cảm giá lập tức quay về các siêu ứng dụng có sẵn gói hội viên (GrabUnlimited) hoặc xu tích lũy.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Áp dụng chiến lược "vết dầu loang theo từng quận" để tối ưu mật độ tài xế ban đầu, nhưng khi không thể đạt quy mô có lãi bền vững thì buộc phải tái cơ cấu và rút lui kỷ luật',
          rationale:
            'Chính xác! Chiến lược đánh theo cụm quận ("Quán ngon quận mình") của BAEMIN giai đoạn đầu là hoàn toàn đúng đắn về vận hành, nhưng ở quy mô toàn thị trường, một app đơn lẻ không có dịch vụ tần suất cao đi kèm để chia sẻ chi phí thu hút người dùng (CAC) nên Delivery Hero buộc phải rút lui vào tháng 12/2023.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Mở rộng ồ ạt ra toàn bộ 63 tỉnh thành ngay năm đầu tiên dù chưa có đủ tài xế',
          rationale:
            'Làm loãng mật độ đơn hàng trên mỗi km², khiến thời gian chờ món tăng vọt và đốt cạn vốn sớm hơn rất nhiều.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Hai Mặt của Hồ sơ BAEMIN: Đỉnh cao Sáng tạo & Giới hạn Mô hình</h3>
      <ul>
        <li><strong>Điểm sáng Sách giáo khoa về Branding & Hyper-local:</strong>
          <ul>
            <li>Sáng tạo bộ font tiếng Việt riêng (<em>BM Daniel</em>) thắng giải quốc tế, giúp bất kỳ tấm biển nền xanh chữ trắng nào cũng nhận ra ngay là BAEMIN.</li>
            <li>Chiến lược <em>"Vết dầu loang" & "Quán ngon quận mình"</em> (cùng Trấn Thành, năm 2020): gom mật độ quán và tài xế theo từng quận nhỏ trước khi mở rộng, biến rào cản địa lý thành chiến dịch OOH cá nhân hóa từng con phố.</li>
            <li>Nội dung thấu cảm sâu sắc (MV <em>"Ngọt"</em> cùng JustaTee, Rhymastic; chiến dịch tôn vinh phụ nữ nấu ăn/đặt món).</li>
          </ul>
        </li>
        <li><strong>Giới hạn Cấu trúc Kinh doanh (Structural Disadvantage):</strong>
          <ul>
            <li>Grab sở hữu dịch vụ gọi xe hàng ngày để kéo người dùng sang GrabFood; Shopee sở hữu lưu lượng TMĐT khổng lồ và ShopeePay để nuôi ShopeeFood. BAEMIN đứng độc lập (Standalone) nên chi phí giữ chân người dùng và tài xế cao hơn đáng kể.</li>
          </ul>
        </li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Theo các báo cáo thị trường giao đồ ăn Đông Nam Á (Momentum Works 2023), thị trường Việt Nam tập trung hơn 90% GMV vào hai ông lớn GrabFood và ShopeeFood, trong khi BAEMIN chỉ giữ khoảng 5% thị phần trước khi chính thức dừng hoạt động vào ngày <strong>08/12/2023</strong>.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học Kim chỉ nam cho Sinh viên Marketing:</strong> Đừng bao giờ tách rời <em>Truyền thông (Marcom)</em> khỏi <em>Mô hình Kinh doanh (Business Model & Unit Economics)</em>. Một chiến dịch quảng cáo xuất sắc có thể kéo khách hàng dùng thử lần đầu, nhưng <strong>Product, Pricing, Mạng lưới cung ứng và Lợi thế hệ sinh thái</strong> mới là thứ quyết định khách hàng có đặt đơn lần thứ 10 hay không.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Hành trình 4 năm của BAEMIN tại Việt Nam (05/2019 – 12/2023)',
        'Slide 2: Những di sản Branding xuất sắc (Font BM Daniel, Mèo Mập, Hyper-local OOH theo quận)',
        'Slide 3: Bất lợi cấu trúc: App đơn ngành (Standalone) vs. Siêu ứng dụng (SuperApp Ecosystem)',
        'Slide 4: Khoảng cách giữa "Brand Love trên MXH" và "Hành vi nhạy cảm giá khi thanh toán"',
        'Slide 5: Bài học tỉnh táo cho Marketer: Quảng cáo hay không thể thay thế Unit Economics',
      ],
      discussionQuestions: [
        'Vì sao chiến lược "đánh chiếm theo từng quận" của BAEMIN rất thành công khi mới vào TP.HCM nhưng lại không đủ giúp hãng lật đổ GrabFood và ShopeeFood trên toàn quốc?',
        'Từ câu chuyện BAEMIN, hãy phân biệt chỉ số "Yêu thích thương hiệu" (Brand Affinity) và "Tỷ lệ giữ chân giao dịch" (Transactional Retention)?',
      ],
      apaReference:
        'VnExpress, Brands Vietnam & Momentum Works. (2023). BAEMIN rời thị trường Việt Nam từ tháng 12/2023 và bài học giữa Branding với hiệu quả kinh doanh ngành giao đồ ăn.',
    },
    sources: [
      {
        title: 'Baemin dừng hoạt động tại Việt Nam từ ngày 8/12/2023',
        publisher: 'VnExpress Kinh doanh',
        year: '2023',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'Nhìn lại hành trình Marketing theo quận của BAEMIN và bài học khi truyền thông giỏi là chưa đủ',
        publisher: 'Brands Vietnam',
        year: '2023',
        url: 'https://www.brandsvietnam.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
