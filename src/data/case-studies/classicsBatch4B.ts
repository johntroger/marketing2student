import type { MarketingCaseStudy } from '../../types';

export const classicsBatch4BCases: MarketingCaseStudy[] = [
  {
    id: 36,
    slug: 'avis-1962-we-try-harder-dinh-vi-vi-tri-so-2',
    title: 'Avis (1962) — "We Try Harder": Nghệ thuật biến vị thế Số 2 thành vũ khí cạnh tranh tối thượng',
    titleEn: 'Avis (1962) — "We Try Harder": Turning #2 Market Position into a Competitive Weapon',
    brand: 'Avis',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Dịch vụ & Tài chính',
    scope: 'global',
    outcome: 'turnaround',
    eraOrYear: '1962 – 1965',
    milestoneYear: 1962,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Positioning Theory (Al Ries & Jack Trout)',
      'Underdog Positioning (Định vị Kẻ dưới cơ)',
      'Radical Honesty in Advertising',
      'Service-Led Turnaround',
    ],
    headlineMetric: 'Chuyển từ thua lỗ 13 năm liên tiếp sang có lãi ngay năm đầu & tăng thị phần từ 11% lên 35%',
    headlineMetricEn: 'Turned 13 years of losses into profit & grew market share from 11% to 35%',
    keyMetrics: [
      { label: 'Bối cảnh trước 1962', value: 'Thua lỗ 13 năm', note: 'Đứng sau gã khổng lồ Hertz trong ngành cho thuê xe sân bay' },
      { label: 'Chuyển biến thị phần', value: '11% → 35%', note: 'Trong vài năm sau chiến dịch "We Try Harder"' },
      { label: 'Vị trí học thuật', value: 'Case #1 Positioning', note: 'Ví dụ mở đầu kinh điển trong sách "Positioning" (Ries & Trout)' },
    ],
    executiveSummary:
      'Thua lỗ suốt 13 năm dưới cái bóng khổng lồ của Hertz (hãng cho thuê xe số 1 nước Mỹ), Avis cùng agency DDB năm 1962 làm điều chưa từng có: công khai thừa nhận "Avis chỉ đứng thứ 2. Vì thế chúng tôi phải cố gắng hơn" (We Try Harder). Sự trung thực táo bạo này giúp Avis lội ngược dòng có lãi và tăng thị phần từ 11% lên 35%.',
    executiveSummaryEn:
      'After 13 consecutive years of losses trailing #1 Hertz, Avis and DDB did the unthinkable in 1962: openly admitting "Avis is only No. 2 in rent a cars. So why go with us? We try harder." Honesty turned the company profitable and lifted share from 11% to 35%.',
    contextHtml: `
      <p>Đầu thập niên 1960, ngành cho thuê xe tại Mỹ bị Hertz thống trị tuyệt đối. Các quảng cáo thời đó luôn cố tỏ ra mình là "tốt nhất, lớn nhất, số 1". Avis suốt 13 năm liền thua lỗ và bị khách hàng xem nhẹ vì quy mô nhỏ hơn hẳn Hertz.</p>
    `,
    insightAnatomy: {
      observation:
        'Khách hàng doanh nhân đi công tác thường bực mình vì phải xếp hàng dài, xe bẩn hoặc gạt tàn thuốc lá đầy ở các quầy cho thuê xe đông đúc của hãng dẫn đầu.',
      tension:
        'Nếu một hãng nhỏ hơn tự nhận mình "tốt nhất thế giới", khách hàng sẽ không bao giờ tin vì ai cũng biết Hertz mới là số 1.',
      consumerTruth:
        'Khách hàng có tâm lý tự nhiên tin vào lời thừa nhận khuyết điểm trung thực: kẻ đứng thứ 2 không thể cho phép mình lơ là như kẻ dẫn đầu, nên họ <em>buộc phải phục vụ tận tâm hơn</em>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là CEO của Avis năm 1962 sau 13 năm thua lỗ trước đối thủ số 1 Hertz. Agency DDB đưa ra câu slogan: "Chúng tôi chỉ đứng thứ 2, nên chúng tôi cố gắng hơn". Ban điều hành lo ngại tự nhận mình kém hơn đối thủ là tự sát. Bạn duyệt không?',
      options: [
        {
          id: 'A',
          label: 'Từ chối và sửa lại thành "Avis — Dịch vụ cho thuê xe tốt nhất nước Mỹ"',
          rationale:
            'Rơi vào lời nói sáo rỗng mà mọi đối thủ đều dùng và không tạo ra bất kỳ điểm neo khác biệt nào trong tâm trí khách hàng.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Chấp nhận chiến dịch "Avis is only No. 2. We try harder", đồng thời yêu cầu toàn bộ nhân viên phục vụ hoàn hảo đúng như lời hứa',
          rationale:
            'Chính xác! Lời thừa nhận trung thực định vị Avis gắn liền với tên tuổi Hertz (chiếm ngay vị trí số 2 rõ nét trong đầu khách hàng) và tạo áp lực tích cực lên chất lượng dịch vụ nội bộ.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá thuê xe xuống một nửa để cạnh tranh giá rẻ',
          rationale:
            'Doanh nghiệp đã lỗ 13 năm không thể chịu đựng thêm cuộc chiến phá giá.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Nguyên lý Định vị "Against the Leader" (Ries & Trout)</h3>
      <ul>
        <li><strong>Liên kết với Kẻ dẫn đầu:</strong> Thay vì tự đứng một mình, Avis đặt mình vào thế đối sánh trực tiếp với Hertz — thừa nhận thực tế khách hàng đã biết rõ ("Hertz là số 1") để chiếm lấy sự tin cậy ngay lập tức.</li>
        <li><strong>Internal Alignment:</strong> Huy hiệu <em>"We Try Harder"</em> được đeo trên áo mọi nhân viên quầy vé, biến khẩu hiệu quảng cáo thành cam kết kiểm tra gạt tàn sạch sẽ, đổ đầy xăng và rút ngắn thời gian giao xe.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Avis chuyển từ thua lỗ 13 năm sang có lãi ngay năm đầu chiến dịch (1963) và nâng thị phần cho thuê xe sân bay từ khoảng 11% lên 35% trong những năm tiếp theo (theo Advertising Age & Ries & Trout).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Cảnh báo khi áp dụng:</strong> Định vị "We Try Harder" là lời hứa về <em>Trải nghiệm Dịch vụ</em>. Sau này khi Avis từng đổi slogan sang hướng khác vào thời điểm không giữ được sự tập trung vào dịch vụ, hiệu quả truyền thông lập tức suy giảm.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Cuộc chiến Hertz vs. Avis & 13 năm thua lỗ của kẻ đứng sau',
        'Slide 2: Tâm lý học của "Sự trung thực táo bạo" (Radical Honesty)',
        'Slide 3: Phân tích theo sách Positioning (Al Ries & Jack Trout)',
        'Slide 4: Đồng bộ hóa lời hứa quảng cáo với vận hành nhân sự tại quầy',
        'Slide 5: Bài học định vị "Underdog" cho các thương hiệu SME Việt Nam',
      ],
      discussionQuestions: [
        'Vì sao trong cuốn "Positioning", Al Ries & Jack Trout lại cho rằng thương hiệu đứng thứ 2 không bao giờ nên bắt chước chiến lược của thương hiệu số 1?',
        'Doanh nghiệp vừa và nhỏ (SME) ở Việt Nam có thể dùng chiến thuật thừa nhận quy mô nhỏ để biến thành lợi thế chăm sóc khách hàng như thế nào?',
      ],
      apaReference:
        'Ries, A., & Trout, J. (1981). Positioning: The Battle for Your Mind. McGraw-Hill; & DDB Worldwide (1962) Avis Case.',
    },
    sources: [
      {
        title: 'Avis "We Try Harder" — Top Advertising Campaigns of the 20th Century',
        publisher: 'Advertising Age',
        year: '1999',
        url: 'https://adage.com/',
      },
      {
        title: 'Positioning: The Battle for Your Mind (Avis vs. Hertz Case)',
        publisher: 'Harvard Business Review / McGraw-Hill',
        year: '1981',
        url: 'https://hbr.org/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 37,
    slug: 'old-spice-2010-the-man-your-man-could-smell-like',
    title: 'Old Spice (2010) — "The Man Your Man Could Smell Like": Đổi đối tượng mục tiêu sang phụ nữ & 186 video Real-time',
    titleEn: 'Old Spice (2010) — "The Man Your Man Could Smell Like": Targeting Women & Real-Time Social Blitz',
    brand: 'Old Spice (P&G)',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'turnaround',
    eraOrYear: '2010',
    milestoneYear: 2010,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Buyer vs. User Insight (60% phụ nữ mua hộ)',
      'Real-Time Social Media Marketing (186 video trong 57h)',
      'Single-Take Absurdist Humor',
      'IMC: Super Bowl TV → Interactive Social',
    ],
    headlineMetric: 'Doanh số sữa tắm tăng vọt 107–125% YoY & Grand Prix Cannes Lions 2010',
    headlineMetricEn: 'Body wash sales surged 107–125% YoY & won Cannes Lions 2010 Film Grand Prix',
    keyMetrics: [
      { label: 'Insight cốt lõi', value: '60%+ phụ nữ mua', note: 'Phụ nữ là người chọn mua sữa tắm nam trong siêu thị' },
      { label: 'Tăng trưởng doanh số', value: '+107% đến +125%', note: 'So với cùng kỳ năm trước sau chiến dịch (Effie / Cannes)' },
      { label: 'Real-time Content', value: '186 video / 57 giờ', note: 'Quay phản hồi trực tiếp bình luận Twitter, Reddit, YouTube' },
    ],
    executiveSummary:
      'Bị xem là thương hiệu "dành cho ông nội" và lép vế trước Axe (Unilever), Old Spice phát hiện hơn 60% sữa tắm nam do phụ nữ mua hộ cho bạn trai/chồng. Hãng tung quảng cáo nói thẳng với phụ nữ qua nhân vật hài hước Isaiah Mustafa, rồi tạo địa chấn khi quay 186 video trả lời bình luận mạng xã hội theo thời gian thực trong 57 giờ — đẩy doanh số tăng hơn gấp đôi.',
    executiveSummaryEn:
      'Dismissed as a "grandfather brand," Old Spice discovered women bought over 60% of men’s body wash. Addressing female shoppers directly and filming 186 real-time social video replies in 57 hours doubled sales and won Cannes Lions Grand Prix.',
    contextHtml: `
      <p>Trước năm 2010, Old Spice (P&G) mang hình ảnh già cỗi trong mắt thanh niên Mỹ, bị đối thủ Axe chiếm lĩnh bằng hình ảnh quyến rũ tuổi teen. Đúng dịp Super Bowl tháng 2/2010, Unilever còn tung mạnh dòng <em>Dove Men+Care</em> để đánh chiếm phân khúc nam giới trưởng thành.</p>
    `,
    insightAnatomy: {
      observation:
        'Dữ liệu mua sắm tại siêu thị chỉ ra hơn 60% giao dịch mua sữa tắm nam được thực hiện bởi phụ nữ (vợ hoặc bạn gái).',
      tension:
        'Quảng cáo sữa tắm nam trước đây chỉ nói chuyện với đàn ông hoặc khoe cơ bắp thô kệch, khiến phụ nữ cảm thấy nhạt nhẽo còn đàn ông trẻ lại thấy Old Spice quá cũ kỹ.',
      consumerTruth:
        'Hãy nói chuyện trực tiếp với <strong>người phụ nữ cầm giỏ hàng</strong> bằng sự hài hước thông minh tự giễu ("Chàng trai của bạn không phải tôi, nhưng anh ấy có thể thơm như tôi") — phụ nữ sẽ mua về cho bạn trai, còn đàn ông thì ngưỡng mộ sự tự tin hài hước đó.',
    },
    cmoDilemma: {
      situationPrompt:
        'Sau khi TVC Super Bowl thành công rực rỡ vào tháng 2/2010, làm sao bạn duy trì ngọn lửa thảo luận vào mùa hè mà không tốn thêm hàng triệu USD mua sóng truyền hình?',
      options: [
        {
          id: 'A',
          label: 'Phát lại y hệt TVC cũ thêm 6 tháng nữa trên các kênh truyền hình cáp',
          rationale:
            'Hiệu ứng mới lạ giảm nhanh và bỏ lỡ cơ hội tương tác hai chiều trên mạng xã hội đang bùng nổ năm 2010.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tổ chức chiến dịch "Response Campaign": nhốt diễn viên & đội sáng tạo trong phòng thu 2,5 ngày, quay ngay 186 video trả lời từng bình luận của người dùng và người nổi tiếng trên Twitter/YouTube',
          rationale:
            'Chính xác! Từ ngày 13–15/07/2010, 186 video phản hồi siêu tốc thu hút hơn 40 triệu lượt xem chỉ trong 1 tuần, biến người xem thành người đồng tham gia câu chuyện thương hiệu.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá 50% sản phẩm tại siêu thị để đẩy hàng tồn',
          rationale:
            'Lãng phí đà tăng trưởng giá trị thương hiệu (Brand Equity) vừa tạo được.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Kinh điển về Buyer-User Separation & Real-Time Marketing</h3>
      <ul>
        <li><strong>Nhắm đúng Người Mua (Decider/Buyer):</strong> Mở đầu TVC bằng câu thoại trực diện <em>"Hello ladies..."</em> — lần đầu tiên một hãng đồ nam công khai tán tỉnh người mua hộ là phụ nữ mà không làm đàn ông tự ái.</li>
        <li><strong>Real-time Social War Room:</strong> Wieden+Kennedy thiết lập phòng thu ngay tại Portland, chọn lọc các câu hỏi trên Twitter, Reddit, Facebook để Isaiah Mustafa quay video trả lời cá nhân hóa từng tên người dùng sau vài phút.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Giành giải <strong>Film Grand Prix tại Cannes Lions 2010</strong>, giải Effie Awards và Primetime Emmy; doanh số sữa tắm Old Spice tăng 107% đến 125% YoY trong các giai đoạn đo lường sau chiến dịch (theo hồ sơ Cannes Lions & Effie).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho sinh viên:</strong> Hãy luôn tách bạch <strong>User (Người dùng)</strong> và <strong>Buyer (Người trả tiền/chọn mua)</strong> trong bảng phân tích STP. Đôi khi chỉ cần đổi đối tượng giao tiếp từ User sang Buyer, toàn bộ cục diện sáng tạo sẽ mở ra.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Old Spice trước 2010 — Cái mác "Thương hiệu của ông nội" & Áp lực từ Axe/Dove',
        'Slide 2: Insight 60% người mua hộ (Buyer vs. User Separation)',
        'Slide 3: Phân tích TVC "The Man Your Man Could Smell Like" (One-take, Self-aware Humor)',
        'Slide 4: Chiến dịch 186 Video Real-Time trong 57 giờ (40M+ views/tuần)',
        'Slide 5: Kết quả doanh số (+107%–125%) & Cannes Lions Grand Prix',
      ],
      discussionQuestions: [
        'Kể tên 3 ngành hàng tại Việt Nam mà "Người mua" (Buyer) khác với "Người sử dụng" (User) tương tự trường hợp Old Spice?',
        'Vì sao sự hài hước kiểu "tự giễu bản thân" (Self-aware humor) của Old Spice lại hiệu quả hơn kiểu quảng cáo khoe cơ bắp nghiêm túc?',
      ],
      apaReference:
        'Wieden+Kennedy & Procter & Gamble. (2010). Old Spice "The Man Your Man Could Smell Like" & Response Campaign Case Study (Cannes Lions & Effie Awards).',
    },
    sources: [
      {
        title: 'Old Spice "The Man Your Man Could Smell Like" — Cannes Lions & Sales Impact',
        publisher: 'Effie Awards / Campaign / Adweek',
        year: '2010–2011',
        url: 'https://www.effie.org/',
      },
      {
        title: 'How Old Spice Filming 186 Videos in Two Days Redefined Social Media Marketing',
        publisher: 'Harvard Business Review / Fast Company',
        year: '2011',
        url: 'https://www.fastcompany.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 38,
    slug: 'nokia-2007-2013-sup-do-de-che-symbian-van-hoa-so-hai',
    title: 'Nokia (2007 – 2013) — Sự sụp đổ của Đế chế di động: Bẫy Symbian & Văn hóa sợ báo tin xấu',
    titleEn: 'Nokia (2007–2013) — The Fall of a Mobile Empire: Symbian Trap & Culture of Fear',
    brand: 'Nokia',
    countryOrRegion: 'Phần Lan & Toàn cầu',
    industry: 'Công nghệ & App',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '2007 – 2013',
    milestoneYear: 2007,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Ecosystem Disruption (Hardware vs. OS + App Store)',
      'Organizational Inertia & Culture of Fear (INSEAD)',
      'Incumbent’s Dilemma (Symbian Legacy)',
      'Stuck in the Middle (iOS vs. Android)',
    ],
    headlineMetric: 'Từ ~49% thị phần smartphone toàn cầu (2007) sụt giảm và bán mảng di động cho Microsoft năm 2013 (€5,4 tỷ)',
    headlineMetricEn: 'Plunged from ~49% smartphone share (2007) to selling its handset unit to Microsoft in 2013 (€5.4B)',
    keyMetrics: [
      { label: 'Đỉnh cao 2007', value: '~49% thị phần', note: 'Vị thế thống trị tuyệt đối ngành điện thoại di động toàn cầu' },
      { label: 'Bức thư 2011', value: 'Burning Platform', note: 'CEO Stephen Elop cảnh báo nền tảng cũ đang bốc cháy' },
      { label: 'Cột mốc 2013', value: 'Bán cho Microsoft', note: 'Thương vụ €5,44 tỷ kết thúc kỷ nguyên Nokia Phone độc lập' },
    ],
    executiveSummary:
      'Năm 2007, Nokia nắm gần một nửa thị trường smartphone toàn cầu và từng tạo mẫu thử màn hình cảm ứng từ rất sớm. Thế nhưng sự bảo thủ với hệ điều hành Symbian cũ kỹ, văn hóa quản trị sợ báo tin xấu (nghiên cứu của INSEAD) và đánh giá thấp hệ sinh thái ứng dụng của Apple/Android đã khiến đế chế này sụp đổ chỉ trong 6 năm.',
    executiveSummaryEn:
      'Commanding nearly half the global smartphone market in 2007, Nokia still collapsed within six years—trapped by legacy Symbian OS inertia, a fear-based internal culture (INSEAD), and underestimating the iOS/Android app ecosystem.',
    contextHtml: `
      <p>Tháng 6/2007, khi Apple ra mắt chiếc iPhone đầu tiên không có bàn phím cứng, ban lãnh đạo Nokia coi đó chỉ là một món đồ chơi đắt đỏ thiếu bàn phím và dễ vỡ, không thể đe dọa được những chiếc điện thoại Nokia bền bỉ pin trâu giá hợp lý.</p>
    `,
    insightAnatomy: {
      observation:
        'Người tiêu dùng yêu cầu điện thoại ngày càng nhiều tính năng giải trí, lướt web mượt mà và kho ứng dụng phong phú chứ không chỉ nghe gọi bền bỉ.',
      tension:
        'Các kỹ sư Nokia biết hệ điều hành Symbian quá phức tạp cho lập trình viên bên thứ ba, nhưng bộ máy quản lý cấp trung ngại báo cáo sự thật vì áp lực KPI ngắn hạn.',
      consumerTruth:
        'Từ năm 2007 trở đi, người dùng không còn mua một <em>thiết bị phần cứng nghe gọi</em> — họ mua một <em>nền tảng hệ sinh thái ứng dụng (App Ecosystem)</em> nằm gọn trên màn hình cảm ứng.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 2007–2008, iPhone ra mắt với màn hình cảm ứng đa điểm và App Store, còn Google tung Android miễn phí cho các hãng. Là lãnh đạo chiến lược Nokia đang nắm ~49% thị phần, bạn chọn hướng nào?',
      options: [
        {
          id: 'A',
          label: 'Tiếp tục vá lỗi cho hệ điều hành Symbian cũ để giữ doanh số phần cứng ngắn hạn ở các thị trường mới nổi',
          rationale:
            'Đây là sai lầm thực tế của Nokia: Symbian quá cồng kềnh để cạnh tranh với iOS và Android, khiến các nhà phát triển ứng dụng bỏ đi hàng loạt.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Quyết liệt tách khỏi Symbian ngay lập tức, xây dựng nền tảng cảm ứng hiện đại hoặc hợp tác sớm với Android khi nó còn mới',
          rationale:
            'Nếu quyết đoán chuyển đổi trước năm 2010 thay vì chờ đến 2011 mới bắt tay Windows Phone (hệ sinh thái thứ 3 quá muộn), Nokia có thể giữ được vị thế cạnh tranh sòng phẳng với Samsung.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Chỉ làm quảng cáo chế giễu thời lượng pin của iPhone',
          rationale:
            'Không giải quyết được sự thua kém cốt lõi về trải nghiệm cảm ứng và kho ứng dụng.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4 Nguyên nhân Đổ vỡ (Theo Nghiên cứu HBS & INSEAD)</h3>
      <ul>
        <li><strong>Product & Ecosystem Blindness:</strong> Quá tự tin vào kỹ thuật phần cứng (bền, sóng khỏe, pin lâu) mà bỏ qua sự dịch chuyển giá trị từ Phần cứng → Phần mềm & App Store.</li>
        <li><strong>Văn hóa Sợ hãi Nội bộ (INSEAD):</strong> Áp lực thành tích khiến cấp dưới che giấu tiến độ chậm trễ của Symbian/MeeGo trước ban lãnh đạo cấp cao.</li>
        <li><strong>Chậm chạp & Bắt tay Quá muộn:</strong> Đến tháng 2/2011 CEO Stephen Elop mới viết tâm thư <em>"Burning Platform"</em> và chọn Windows Phone — lúc này iOS và Android đã khóa chặt người dùng lẫn lập trình viên.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Thị phần smartphone Nokia rơi xuống mức vài phần trăm và năm 2013 Nokia buộc phải bán mảng Thiết bị & Dịch vụ cho Microsoft với giá 5,44 tỷ Euro (sau đó Microsoft cũng phải xóa sổ phần lớn giá trị thương vụ này).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Marketer Thời đại AI:</strong> Đừng bao giờ lấy "số lượng đơn vị phần cứng bán ra hôm nay" làm thước đo an toàn cho ngày mai. Khi chuẩn mực trải nghiệm người dùng (Paradigm Shift) thay đổi, lợi thế quy mô cũ có thể trở thành gánh nặng níu chân nhanh nhất.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Đế chế Nokia 2007 — Vị thế ~49% thị phần tưởng chừng bất khả xâm phạm',
        'Slide 2: Cú chuyển dịch từ "Phần cứng nghe gọi" sang "Hệ sinh thái App Store"',
        'Slide 3: Bẫy Symbian & Nghiên cứu INSEAD về Văn hóa sợ báo tin xấu',
        'Slide 4: Tâm thư "Burning Platform" (2011) & Nước cờ Windows Phone quá muộn',
        'Slide 5: Thương vụ 2013 & Bài học thích nghi với Paradigm Shift (AI / Platform)',
      ],
      discussionQuestions: [
        'Vì sao Samsung kịp chuyển mình sang Android để vượt qua Nokia, dù cả hai đều xuất phát từ kỷ nguyên điện thoại bàn phím?',
        'Theo nghiên cứu của INSEAD, văn hóa tổ chức ảnh hưởng trực tiếp đến chiến lược sản phẩm và Marketing của Nokia như thế nào?',
      ],
      apaReference:
        'Vuori, T. O., & Huy, Q. N. (2016). Distributed Attention and Shared Emotions in the Innovation Process: How Nokia Lost the Smartphone Battle. Administrative Science Quarterly / INSEAD.',
    },
    sources: [
      {
        title: 'How Nokia Lost the Smartphone Battle (Culture of Fear & Symbian)',
        publisher: 'INSEAD Knowledge / Harvard Business Review',
        year: '2016',
        url: 'https://knowledge.insead.edu/',
      },
      {
        title: 'Microsoft to Acquire Nokia’s Devices & Services Business for €5.44 Billion',
        publisher: 'Reuters / BBC Business',
        year: '2013',
        url: 'https://www.reuters.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 39,
    slug: 'blockbuster-tu-choi-mua-netflix-50-trieu-usd-bai-hoc-phi-tra-tre',
    title: 'Blockbuster (2000 – 2010) — Từ chối mua Netflix giá 50 triệu USD vì nghiện nguồn thu "Phí phạt trả trễ"',
    titleEn: 'Blockbuster (2000–2010) — Rejecting Netflix for $50M Due to Late-Fee Addiction',
    brand: 'Blockbuster',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Bán lẻ & TMĐT',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '2000 – 2010',
    milestoneYear: 2000,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Innovator’s Dilemma (Clayton Christensen)',
      'Perverse Revenue Incentive (Nghịch lý doanh thu từ nỗi đau khách hàng)',
      'Subscription Model vs. Transactional Penalty',
      'Digital Disruption (DVD → Streaming)',
    ],
    headlineMetric: 'Từ chối mua Netflix 50 triệu USD năm 2000 → Nộp đơn phá sản năm 2010',
    headlineMetricEn: 'Passed on buying Netflix for $50M in 2000 → Filed for bankruptcy in 2010',
    keyMetrics: [
      { label: 'Đỉnh cao quy mô', value: '9.000+ cửa hàng', note: 'Thống trị ngành cho thuê băng đĩa toàn cầu cuối thập niên 90' },
      { label: 'Cơ hội bị từ chối', value: '50 triệu USD (2000)', note: 'Từ chối đề nghị bán mình của Netflix vì coi là mô hình ngách' },
      { label: 'Nguồn thu gây nghiện', value: '~$800M phí phạt', note: 'Doanh thu phí trả trễ mỗi năm khiến hãng ngại đổi mô hình' },
    ],
    executiveSummary:
      'Năm 2000, với hơn 9.000 cửa hàng cho thuê băng đĩa, Blockbuster từ chối mua lại startup nhỏ bé Netflix với giá 50 triệu USD. Nguyên nhân sâu xa không chỉ vì coi thường đối thủ, mà vì Blockbuster "nghiện" khoảng 800 triệu USD doanh thu mỗi năm từ tiền phạt khách trả đĩa trễ — chính nỗi đau khách hàng ghét nhất đó lại trở thành thông điệp Marketing hoàn hảo cho Netflix.',
    executiveSummaryEn:
      'In 2000, operating 9,000+ stores, Blockbuster turned down buying Netflix for $50M. Addicted to ~$800M in annual customer late fees, Blockbuster protected the very friction point that fueled Netflix’s subscription growth until filing for bankruptcy in 2010.',
    contextHtml: `
      <p>Cuối thập niên 1990, Blockbuster là đế chế giải trí gia đình với hơn 9.000 cửa hàng. Năm 1997, nhà sáng lập Netflix Reed Hastings từng bị phạt 40 USD vì trả trễ cuốn băng <em>Apollo 13</em> — trải nghiệm bực bội này thôi thúc ông tạo ra mô hình thuê bao tháng không giới hạn thời gian và không phí phạt. Năm 2000, giữa cơn suy thoái dot-com, Netflix bay tới Dallas đề nghị bán lại công ty cho Blockbuster với giá 50 triệu USD nhưng bị từ chối thẳng thừng.</p>
    `,
    insightAnatomy: {
      observation:
        'Khách hàng thuê phim ở Blockbuster thường xuyên quên ngày trả đĩa và bị tính phí phạt cao gây ức chế.',
      tension:
        'Cổ đông Blockbuster yêu thích khoản tiền phạt trả trễ (~800 triệu USD/năm) vì biên lợi nhuận cực cao; bỏ phí phạt đồng nghĩa với việc tự cắt hàng trăm triệu USD doanh thu ngay lập tức.',
      consumerTruth:
        'Bất kỳ mô hình kinh doanh nào kiếm tiền từ <strong>sự bực bội và sai sót của khách hàng</strong> đều cực kỳ mong manh: đối thủ chỉ cần loại bỏ đúng nỗi đau đó ("No due dates, no late fees") là đủ thuyết phục khách hàng rời bỏ bạn.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 2000, startup nhỏ Netflix đề nghị bán mình cho Blockbuster với giá 50 triệu USD để vận hành mảng thuê đĩa qua bưu điện. Trong khi đó cửa hàng vật lý của bạn đang thu bộn tiền từ phí trả trễ. Bạn quyết định thế nào?',
      options: [
        {
          id: 'A',
          label: 'Từ chối thương vụ 50 triệu USD và bảo vệ doanh thu phí trả trễ tại 9.000 cửa hàng vật lý',
          rationale:
            'Đây là quyết định thực tế của Blockbuster năm 2000. Đến năm 2004–2006 khi Blockbuster nhận ra mối đe dọa và tung dịch vụ bỏ phí phạt thì đã mang gánh nặng nợ và chi phí mặt bằng quá lớn, dẫn đến phá sản tháng 9/2010.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Mua lại Netflix giá 50 triệu USD làm đơn vị tiên phong chuyển đổi số (O2O + Subscription) dù phải chấp nhận hy sinh dần nguồn thu phí phạt',
          rationale:
            'Tận dụng mạng lưới 9.000 cửa hàng làm điểm giao nhận và kết hợp thuê bao trực tuyến có thể đã giúp Blockbuster dẫn dắt kỷ nguyên Streaming sau này.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Tăng gấp đôi mức phí phạt trả trễ để bù đắp sụt giảm khách hàng',
          rationale:
            'Đẩy khách hàng chạy sang Netflix nhanh hơn nữa.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Bài học Disruptive Innovation & Mô hình Doanh thu</h3>
      <ul>
        <li><strong>Customer Pain = Competitor’s Marketing Hook:</strong> Netflix biến chính sự căm ghét phí phạt của khách hàng Blockbuster thành giá trị cốt lõi (<em>"No Late Fees"</em>).</li>
        <li><strong>Chậm chân vì Khủng hoảng Tự ăn mòn:</strong> Gánh nặng hợp đồng thuê mặt bằng của hàng nghìn cửa hàng và khoản nợ hơn 1 tỷ USD khiến Blockbuster không đủ linh hoạt khi Netflix chuyển từ DVD qua bưu điện sang Streaming trực tuyến năm 2007.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tháng 9/2010, Blockbuster nộp đơn xin bảo hộ phá sản Chapter 11 với khoản nợ hơn 1 tỷ USD, đóng cửa hầu hết toàn bộ chuỗi (hiện chỉ còn 1 cửa hàng nhượng quyền mang tính biểu tượng tại Oregon, Mỹ), trong khi Netflix trở thành đế chế giải trí toàn cầu.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Câu hỏi Kiểm tra Tư duy Kinh doanh 2026:</strong> Hãy rà soát xem doanh nghiệp của bạn (hoặc thương hiệu bạn đang phân tích) có khoản thu nào đến từ <em>"nỗi khó chịu của khách hàng"</em> (phí ẩn, thủ tục hủy gói rườm rà, phạt vô lý) không — vì đó chính là kẽ hở lớn nhất để một startup đối thủ tấn công bạn!</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Đế chế 9.000 cửa hàng Blockbuster & Nguồn gốc ra đời của Netflix từ khoản phạt 40 USD',
        'Slide 2: Cuộc gặp định mệnh năm 2000 — Từ chối thương vụ 50 triệu USD',
        'Slide 3: Cạm bẫy ~800 triệu USD tiền phạt trả trễ (Perverse Revenue Incentive)',
        'Slide 4: Lý thuyết Innovator’s Dilemma (Clayton Christensen) & Cú chuyển sang Streaming 2007',
        'Slide 5: Phá sản 2010 & Bài học xóa bỏ "Nỗi đau khách hàng" trước khi đối thủ làm điều đó',
      ],
      discussionQuestions: [
        'Vì sao một công ty đang có 9.000 cửa hàng và doanh thu tỷ đô lại thường thua một startup nhỏ bé trong các cuộc chuyển dịch công nghệ?',
        'Kể tên một ngành dịch vụ hiện đại tại Việt Nam đang tồn tại "nỗi đau phí ẩn/ràng buộc" giống phí trả trễ của Blockbuster và cách một thương hiệu mới có thể phá vỡ nó?',
      ],
      apaReference:
        'Forbes & Harvard Business Review. (2010–2020). Blockbuster’s $50 Million Mistake, Late Fees, and The Innovator’s Dilemma.',
    },
    sources: [
      {
        title: 'A Look Back At Why Blockbuster Really Failed And Why It Didn’t Have To',
        publisher: 'Forbes',
        year: '2015',
        url: 'https://www.forbes.com/',
      },
      {
        title: 'Blockbuster Files for Chapter 11 Bankruptcy Protection',
        publisher: 'The New York Times / Reuters',
        year: '2010',
        url: 'https://www.nytimes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
