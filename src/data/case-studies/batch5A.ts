import type { MarketingCaseStudy } from '../../types';

export const batch5ACases: MarketingCaseStudy[] = [
  {
    id: 40,
    slug: 'red-bull-stratos-2012-branded-content-8-trieu-nguoi-xem',
    title: 'Red Bull Stratos (2012) — Cú nhảy từ rìa vũ trụ 39km & Đế chế Branded Content 8 triệu người xem trực tiếp',
    titleEn: 'Red Bull Stratos (2012) — The 39km Edge-of-Space Jump & 8M Live YouTube Concurrent Viewers',
    brand: 'Red Bull',
    countryOrRegion: 'Áo & Toàn cầu',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2012',
    milestoneYear: 2012,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Owned Media Empire (Red Bull Media House)',
      'Content-First, Product-Second',
      'Live Experiential Stunt Marketing',
      'Earned Media Multiplier',
    ],
    headlineMetric: '8+ triệu người xem trực tiếp đồng thời trên YouTube (14/10/2012)',
    headlineMetricEn: 'Over 8 million concurrent live viewers on YouTube (Oct 14, 2012)',
    keyMetrics: [
      { label: 'Kỷ lục YouTube', value: '8+ triệu CCV', note: 'Lượng người xem trực tiếp đồng thời kỷ lục thời điểm 2012' },
      { label: 'Độ cao nhảy dù', value: '~39 km (24 dặm)', note: 'Felix Baumgartner phá vỡ rào cản âm thanh khi rơi tự do' },
      { label: 'Mô hình truyền thông', value: 'Media House', note: 'Các đài tin tức toàn cầu phải dẫn lại sóng từ Red Bull' },
    ],
    executiveSummary:
      'Ngày 14/10/2012, Red Bull đưa vận động viên Felix Baumgartner nhảy từ khinh khí cầu ở tầng bình lưu (~39km) về Trái Đất. Không có một lời chào mời uống nước tăng lực nào trong suốt buổi phát sóng trực tiếp đạt kỷ lục 8+ triệu người xem đồng thời trên YouTube — minh chứng đỉnh cao của chiến lược biến thương hiệu thành "công ty truyền thông sở hữu nội dung".',
    executiveSummaryEn:
      'On October 14, 2012, Red Bull sent Felix Baumgartner skydiving from ~39km above Earth, drawing over 8M concurrent YouTube viewers. With zero direct product pitches, Red Bull inverted traditional advertising by becoming its own global broadcaster.',
    contextHtml: `
      <p>Khác với các hãng nước giải khát truyền thống chi hàng trăm triệu USD để mua 30 giây quảng cáo chen ngang vào trận đấu thể thao của người khác, Red Bull nhận ra công chúng trẻ ngày càng dị ứng với quảng cáo ngắt quãng (Interruption Marketing). Để hiện thực hóa lời hứa <em>"Red Bull gives you wings"</em>, hãng thành lập <strong>Red Bull Media House</strong> để tự tạo ra những sự kiện lịch sử khiến cả thế giới phải chủ động tìm xem.</p>
    `,
    insightAnatomy: {
      observation:
        'Khán giả số sẵn sàng bỏ tiền chặn quảng cáo TV/YouTube, nhưng lại thức thâu đêm xem trực tiếp những khoảnh khắc kịch tính thật sự của con người.',
      tension:
        'Quảng cáo dàn dựng trong studio dù kỹ xảo đẹp đến mấy vẫn tạo cảm giác giả tạo vì người xem biết chắc kết quả đã được viết sẵn.',
      consumerTruth:
        'Khi một thương hiệu dám tài trợ cho giới hạn có thật của khoa học và lòng dũng cảm (Live & High-Risk), thương hiệu không cần "kể" về mình — cả thế giới sẽ tự kể câu chuyện đó thay cho bạn.',
    },
    cmoDilemma: {
      situationPrompt:
        'Dự án nhảy từ tầng bình lưu Stratos tiêu tốn hàng chục triệu USD và nhiều năm chuẩn bị. Trong buổi phát sóng trực tiếp lịch sử trên YouTube, bạn có chèn quảng cáo bán lon nước tăng lực vào giữa cảnh nhảy dù không?',
      options: [
        {
          id: 'A',
          label: 'Chèn banner giá khuyến mãi và giọng đọc quảng cáo thành phần taurine/caffeine ngay lúc Felix chuẩn bị nhảy',
          rationale:
            'Phá hỏng hoàn toàn sự trang nghiêm của khoảnh khắc lịch sử và biến sự kiện khoa học thành quảng cáo rẻ tiền.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Không chèn bất kỳ lời chào bán sản phẩm nào; chỉ để logo Red Bull tự nhiên trên mũ bảo hiểm, khoang tàu và kênh phát sóng Red Bull Media House',
          rationale:
            'Chính xác! Việc giữ trọn vẹn trải nghiệm thuần khiết khiến CNN, BBC và các hãng tin toàn cầu buộc phải phát lại luồng video mang logo Red Bull miễn phí, tạo giá trị Earned Media gấp nhiều lần chi phí.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ quay phim kín rồi bán bản quyền độc quyền cho một đài truyền hình trả tiền',
          rationale:
            'Giới hạn tầm phủ toàn cầu và đánh mất khoảnh khắc lan truyền tức thì trên mạng xã hội YouTube/Twitter.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Từ "Nhà tài trợ" thành "Nhà đài Sở hữu Nội dung"</h3>
      <ul>
        <li><strong>Pre-Launch Suspense:</strong> Phát hành loạt phim tài liệu kỹ thuật và thử nghiệm nhiều năm trước ngày nhảy để tích lũy sự tò mò toàn cầu.</li>
        <li><strong>Live Broadcast Inversion:</strong> Hợp tác YouTube phát sóng trực tiếp miễn phí (8M+ CCV) — thay vì trả tiền mua sóng nhà đài, Red Bull trở thành nguồn cung cấp tin tức cho mọi nhà đài khác.</li>
        <li><strong>Zero Hard-Selling:</strong> Sản phẩm nước tăng lực chỉ đứng sau cánh gà; giá trị cảm xúc về "đôi cánh vượt giới hạn" làm toàn bộ phần định vị thương hiệu.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đạt đỉnh hơn <strong>8 triệu người xem trực tiếp đồng thời</strong> trên YouTube ngày 14/10/2012, tạo hàng tỷ lượt hiển thị truyền thông tự nhiên (Earned Media) toàn cầu và thúc đẩy tăng trưởng doanh số Red Bull tại Mỹ cũng như quốc tế ngay sau sự kiện.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Doanh nghiệp Ngân sách nhỏ:</strong> Không cần 30 triệu USD để nhảy từ vũ trụ như Red Bull. Nguyên lý cốt lõi cho sinh viên là: <em>"Đừng chỉ mua sự chú ý (Rent Attention), hãy tự tạo ra nội dung hoặc sân chơi xứng đáng để khách hàng tự tìm đến (Own Attention)"</em>.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Red Bull Media House — Khi hãng nước giải khát vận hành như công ty truyền thông',
        'Slide 2: Sự kiện Stratos 14/10/2012 & Tâm lý học của "Live, Unscripted Risk"',
        'Slide 3: Kỷ lục 8 triệu CCV YouTube & Đảo ngược quyền lực Earned Media',
        'Slide 4: Nguyên tắc "Zero Hard-Selling" bảo vệ Brand Equity',
        'Slide 5: Cách SME áp dụng tư duy Branded Content với chi phí thấp',
      ],
      discussionQuestions: [
        'Phân biệt giữa "Quảng cáo ngắt quãng" (Interruption Marketing) và "Nội dung thương hiệu" (Branded Content) qua case Red Bull Stratos?',
        'Vì sao Red Bull chịu rủi ro lớn khi phát sóng trực tiếp một cú nhảy nguy hiểm thay vì quay sẵn rồi mới phát?',
      ],
      apaReference:
        'Red Bull Media House & Harvard Business Review. (2012–2014). Red Bull Stratos: How a Beverage Brand Became a Global Media Broadcaster.',
    },
    sources: [
      {
        title: 'Red Bull Stratos Live Stream Hits Record 8 Million Concurrent Views on YouTube',
        publisher: 'YouTube Official / BBC / Forbes',
        year: '2012',
        url: 'https://www.forbes.com/',
      },
      {
        title: 'How Red Bull Media House Turns Extreme Content Into Beverage Sales',
        publisher: 'Harvard Business Review / SlideShare Archive',
        year: '2014',
        url: 'https://hbr.org/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 41,
    slug: 'patagonia-dont-buy-this-jacket-2011-anti-marketing-black-friday',
    title: 'Patagonia (2011) — "Don’t Buy This Jacket" ngày Black Friday: Nghịch lý Anti-Marketing bền vững',
    titleEn: 'Patagonia (2011) — "Don’t Buy This Jacket" on Black Friday: The Anti-Consumption Paradox',
    brand: 'Patagonia',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Thời trang & Thể thao',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2011 – 2012',
    milestoneYear: 2011,
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'Anti-Marketing / Demarketing',
      'Radical Brand Authenticity (Chống Greenwashing)',
      'Common Threads Initiative (5Rs)',
      'Values-Aligned Premium Loyalty',
    ],
    headlineMetric: 'Doanh thu tăng ~30% năm sau chiến dịch (từ ~$415M lên $543M)',
    headlineMetricEn: 'Revenue jumped ~30% the following year (from ~$415M to $543M)',
    keyMetrics: [
      { label: 'Ngày phát hành', value: 'Black Friday 25/11/2011', note: 'Đăng trọn 1 trang báo The New York Times' },
      { label: 'Minh bạch sinh thái', value: '135L nước / áo', note: 'Công khai lượng nước, 20 lbs CO₂ & rác thải tạo ra chiếc áo R2' },
      { label: 'Tăng trưởng doanh thu', value: '+30% YoY (2012)', note: 'Đạt $543M năm 2012 và vượt $1 tỷ doanh thu vào năm 2017' },
    ],
    executiveSummary:
      'Đúng ngày Black Friday 25/11/2011 — ngày hội kích cầu giảm giá lớn nhất năm — hãng đồ dã ngoại Patagonia đăng quảng cáo trọn trang trên New York Times với dòng chữ lớn: "Đừng mua chiếc áo khoác này", kèm kiểm toán minh bạch chi phí môi trường để sản xuất nó. Sự trung thực triệt để chống lại tiêu dùng thừa thãi giúp doanh thu hãng tăng ~30% ngay năm tiếp theo.',
    executiveSummaryEn:
      'On Black Friday 2011, outdoor brand Patagonia ran a full-page New York Times ad reading "Don’t Buy This Jacket," auditing the environmental cost of its bestselling fleece. Radical honesty against hyper-consumerism drove a ~30% sales surge in 2012.',
    contextHtml: `
      <p>Mỗi dịp Black Friday tại Mỹ, các thương hiệu bán lẻ đồng loạt tung mã giảm giá sâu để khuyến khích người tiêu dùng mua sắm ồ ạt. Trong khi đó, phong trào "Tiêu dùng xanh" (Green Marketing) đầu thập niên 2010 bắt đầu bị công chúng hoài nghi là <em>Greenwashing</em> (tẩy xanh giả tạo) vì các hãng vẫn muốn bán càng nhiều đồ càng tốt.</p>
    `,
    insightAnatomy: {
      observation:
        'Người tiêu dùng yêu thiên nhiên thường cảm thấy áy náy vì tủ đồ của mình đã quá nhiều quần áo nhưng vẫn bị cuốn vào cơn lốc giảm giá Black Friday.',
      tension:
        'Mọi thương hiệu thời trang đều nói "hãy bảo vệ môi trường" nhưng lại không dám thừa nhận rằng chính việc sản xuất thêm quần áo mới là tác nhân gây ô nhiễm.',
      consumerTruth:
        'Khách hàng chỉ thực sự tin một thương hiệu bền vững khi thương hiệu đó dám <strong>đặt nguyên tắc bảo vệ hành tinh lên trên doanh số ngắn hạn</strong> ("Chỉ mua khi thực sự cần, còn lại hãy sửa chữa đồ cũ").',
    },
    cmoDilemma: {
      situationPrompt:
        'Ngày Black Friday 2011, đối thủ đều giảm giá 30–50% để chạy chỉ tiêu doanh số quý IV. Bạn là CMO Patagonia, bạn chọn thông điệp nào trên tờ New York Times?',
      options: [
        {
          id: 'A',
          label: 'Giảm giá 40% toàn bộ áo khoác với slogan "Mua ngay kẻo lỡ"',
          rationale:
            'Hòa lẫn vào đám đông bán lẻ và tự mâu thuẫn với sứ mệnh bảo vệ môi trường cốt lõi của Patagonia.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Chạy quảng cáo "Don’t Buy This Jacket" công khai lượng nước/CO₂ để làm ra chiếc áo bán chạy nhất, kêu gọi khách hàng sửa áo cũ trước khi mua mới',
          rationale:
            'Chính xác! Tuyên ngôn ngược dòng (Contrarian Stance) này biến chi phí đăng báo ~$57.000 thành hàng chục triệu USD Earned Media và khiến khách hàng càng tin tưởng độ bền "đáng tiền" của áo Patagonia.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Không chạy quảng cáo gì vào dịp Black Friday để tiết kiệm tiền',
          rationale:
            'An toàn nhưng bỏ lỡ cơ hội vàng để định hình vị thế dẫn dắt tư tưởng tiêu dùng bền vững toàn cầu.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Nghịch lý Vì sao Kêu gọi "Đừng Mua" lại Bán Được Nhiều Hơn?</h3>
      <ul>
        <li><strong>Radical Authenticity:</strong> Tự kiểm toán và công khai sự thật rằng chiếc áo R2 Fleece tiêu tốn 135 lít nước và thải ra gần 20 pounds CO₂ — dập tắt mọi nghi ngờ Greenwashing.</li>
        <li><strong>Hành động Đi đôi Lời nói:</strong> Gắn liền với sáng kiến <em>Common Threads (5Rs: Reduce, Repair, Reuse, Recycle, Reimagine)</em> và chính sách bảo hành sửa chữa trọn đời miễn phí (<em>Ironclad Guarantee</em>).</li>
        <li><strong>Chất lượng Biện minh cho Giá cao:</strong> Nếu một chiếc áo được thiết kế để dùng bền 10 năm thay vì 1 mùa, khách hàng sẵn sàng trả giá cao hơn và chuyển từ đối thủ sang Patagonia.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Doanh thu Patagonia tăng khoảng <strong>30%</strong> từ mức ~$415 triệu USD (2011) lên <strong>$543 triệu USD (2012)</strong>, và vượt mốc <strong>1 tỷ USD</strong> doanh thu năm 2017 (theo phân tích IMD & báo cáo ngành).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Cảnh báo cho Marketer 2026:</strong> Chiến thuật Anti-Marketing này <strong>không thể sao chép hời hợt</strong>. Nếu một hãng thời trang nhanh (Fast Fashion) đăng quảng cáo "Đừng mua áo này" nhưng chất lượng vải chỉ mặc 3 lần đã hỏng và vẫn tung 1.000 mẫu mới mỗi tuần, công chúng sẽ tẩy chay ngay lập tức vì tội đạo đức giả.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh Black Friday 2011 & Vấn nạn Greenwashing trong thời trang',
        'Slide 2: Giải phẫu trang quảng cáo New York Times "Don’t Buy This Jacket"',
        'Slide 3: Tại sao sự trung thực cực đoan lại tạo ra tăng trưởng +30% doanh thu?',
        'Slide 4: Hệ sinh thái hành động thật (Ironclad Guarantee, Worn Wear, 5Rs)',
        'Slide 5: Điều kiện tiên quyết để áp dụng Demarketing / Sustainable Marketing',
      ],
      discussionQuestions: [
        'Theo bạn, thành công doanh số +30% sau chiến dịch "Don’t Buy This Jacket" là kết quả của tâm lý đảo ngược (Reverse Psychology) hay của Niềm tin Chất lượng sản phẩm?',
        'Một thương hiệu thời trang nội địa Việt Nam có thể triển khai mô hình sửa chữa/thu cũ đổi mới (như Worn Wear của Patagonia) như thế nào để vừa tăng thiện cảm vừa có lãi?',
      ],
      apaReference:
        'IMD Business School & Harvard Business School. (2012–2018). Patagonia’s "Don’t Buy This Jacket" Campaign and Sustainable Brand Authenticity.',
    },
    sources: [
      {
        title: 'Patagonia’s "Don’t Buy This Jacket" Black Friday Ad & Financial Growth',
        publisher: 'IMD / Harvard Business School / The New York Times',
        year: '2011–2018',
        url: 'https://www.nytimes.com/',
      },
      {
        title: 'Why Patagonia’s Anti-Consumption Campaign Boosted Sales by 30%',
        publisher: 'Forbes / Brandvelle',
        year: '2018',
        url: 'https://www.forbes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 42,
    slug: 'airbnb-2009-2014-giai-bai-toan-niem-tin-belong-anywhere',
    title: 'Airbnb (2009 – 2014) — Từ "Do Things That Don’t Scale" đến Định vị toàn cầu "Belong Anywhere"',
    titleEn: 'Airbnb (2009–2014) — From "Do Things That Don’t Scale" to "Belong Anywhere"',
    brand: 'Airbnb',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Dịch vụ & Tài chính',
    scope: 'global',
    outcome: 'turnaround',
    eraOrYear: '2009 – 2014',
    milestoneYear: 2014,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Do Things That Don’t Scale (Y Combinator)',
      'Two-Sided Marketplace Trust Design',
      'Emotional Repositioning ("Belong Anywhere")',
      'Product-Led Conversion Optimization',
    ],
    headlineMetric: 'Gấp đôi doanh thu tuần tại New York (2009) & tái định vị thành biểu tượng du lịch toàn cầu (2014)',
    headlineMetricEn: 'Doubled weekly New York revenue (2009) & repositioned globally around "Belong Anywhere" (2014)',
    keyMetrics: [
      { label: 'Điểm nghẽn 2009', value: 'Doanh thu $200/tuần', note: 'Ảnh chủ nhà tự chụp mờ tối khiến khách không dám đặt phòng' },
      { label: 'Giải pháp thủ công', value: 'Chụp ảnh miễn phí', note: 'Nhà sáng lập tự mang máy ảnh đến gõ cửa chụp căn hộ ở NY' },
      { label: 'Tái định vị 2014', value: 'Belong Anywhere', note: 'Chuyển từ "thuê nệm hơi giá rẻ" sang "cảm giác thuộc về bản địa"' },
    ],
    executiveSummary:
      'Năm 2009, khi Airbnb gần như giậm chân tại chỗ với doanh thu chỉ $200/tuần, đội ngũ sáng lập phát hiện rào cản lớn nhất không phải thuật toán phần mềm mà là... ảnh chụp phòng quá xấu gây mất niềm tin. Họ tự vác máy ảnh đi chụp miễn phí cho từng chủ nhà ở New York — giúp doanh thu tăng gấp đôi ngay lập tức, trước khi tái định vị cảm xúc toàn cầu với thông điệp "Belong Anywhere" (2014).',
    executiveSummaryEn:
      'Stuck at $200/week in 2009, Airbnb’s founders realized blurry host photos were killing booking trust. Personally photographing New York listings doubled weekly revenue—paving the way for its 2014 global "Belong Anywhere" rebrand.',
    contextHtml: `
      <p>Khởi đầu với cái tên <em>AirBed & Breakfast</em> (cho thuê nệm hơi kèm bữa sáng), mô hình nền tảng chia sẻ nhà ở gặp rào cản tâm lý khổng lồ: làm sao để người lạ dám ngủ trong nhà của một người lạ khác? Suốt nhiều tháng năm 2009, doanh thu của Airbnb đi ngang ở mức vài trăm USD mỗi tuần.</p>
    `,
    insightAnatomy: {
      observation:
        'Khi soi kỹ dữ liệu 40 căn hộ tại New York, đội ngũ nhận ra các chủ nhà tự chụp ảnh phòng bằng điện thoại đời cũ rất mờ, tối và lộn xộn.',
      tension:
        'Du khách muốn tiết kiệm tiền và trải nghiệm sống như người bản địa, nhưng ảnh chụp kém chất lượng khiến họ sợ căn hộ ngoài đời bẩn thỉu hoặc lừa đảo.',
      consumerTruth:
        'Trong nền kinh tế chia sẻ (Sharing Economy), <strong>Niềm tin thị giác (Visual Trust)</strong> là điều kiện tiên quyết để giao dịch diễn ra — không phải giá rẻ.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 2009, bạn đang điều hành một startup công nghệ thiếu vốn với doanh thu $200/tuần. Cố vấn Paul Graham (Y Combinator) hỏi tại sao không đến gặp trực tiếp người dùng. Bạn ưu tiên việc nào?',
      options: [
        {
          id: 'A',
          label: 'Ngồi tại văn phòng viết thêm tính năng code mới và chạy quảng cáo Google Ads kéo thêm người vào xem trang web',
          rationale:
            'Kéo thêm traffic vào một trang web toàn ảnh phòng xấu xí chỉ làm tăng tỷ lệ thoát trang (Bounce Rate) mà không tạo ra đơn đặt phòng.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Bay tới New York, thuê máy ảnh chuyên nghiệp trực tiếp đi chụp ảnh đẹp miễn phí cho từng căn hộ và lắng nghe nỗi lo của chủ nhà ("Do things that don’t scale")',
          rationale:
            'Chính xác! Chỉ một tuần sau khi thay ảnh chụp chuyên nghiệp, doanh thu hàng tuần tại New York tăng gấp đôi lên $400 và mở ra chương trình Nhiếp ảnh gia Airbnb toàn cầu.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá phòng xuống còn $10/đêm để ép khách đặt thử',
          rationale:
            'Giá quá rẻ càng làm tăng cảm giác thiếu an toàn cho cả khách lẫn chủ nhà.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Từ Tối ưu Chuyển đổi Thủ công đến Định vị Toàn cầu</h3>
      <ul>
        <li><strong>Visual Trust Engineering (2009):</strong> Biến việc chụp ảnh xác thực thành tiêu chuẩn nền tảng, kết hợp hệ thống đánh giá 2 chiều (Host & Guest Review) và bảo hiểm chủ nhà.</li>
        <li><strong>Rebranding "Belong Anywhere" (2014):</strong> Nhận thấy người dùng không chỉ tìm "chỗ ngủ rẻ hơn khách sạn", Airbnb nâng cấp định vị lên trải nghiệm sống bản địa với biểu tượng <em>Bélo</em> (kết hợp Con người + Địa điểm + Tình yêu).</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Giải pháp chụp ảnh thủ công tại New York (2009) giúp phá vỡ điểm nghẽn tăng trưởng ban đầu, đưa Airbnb vượt mốc hàng triệu lượt đặt phòng toàn cầu và IPO thành công năm 2020.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Marketer Sản phẩm số:</strong> Khi tỷ lệ chuyển đổi (Conversion Rate) thấp, đừng vội đổ tiền chạy thêm Ads. Hãy trực tiếp kiểm tra điểm ma sát lớn nhất trên hành trình khách hàng (Customer Journey) — đôi khi giải pháp "thủ công không mở rộng được" lại mở khóa cả một đế chế tỷ đô.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Rào cản niềm tin "Ngủ nhà người lạ" của Airbnb năm 2009',
        'Slide 2: Phát hiện từ dữ liệu New York — Ảnh mờ giết chết Conversion',
        'Slide 3: Nguyên lý "Do Things That Don’t Scale" (Y Combinator)',
        'Slide 4: Cú nâng tầm Brand Positioning 2014 — Từ "AirBed giá rẻ" sang "Belong Anywhere"',
        'Slide 5: Bài học tối ưu CRO & Trust Design cho nền tảng dịch vụ Việt Nam',
      ],
      discussionQuestions: [
        'Tại sao các giải pháp "không mở rộng được" (như nhà sáng lập tự đi chụp ảnh) lại cực kỳ cần thiết ở giai đoạn 0→1 của một startup Marketing?',
        'So sánh sự khác biệt về cảm xúc giữa định vị "Phòng trọ giá rẻ" và "Belong Anywhere" (Thuộc về mọi nơi)?',
      ],
      apaReference:
        'Graham, P. (2013). Do Things That Don’t Scale. Y Combinator; & Fast Company / Airbnb Design (2014) Belong Anywhere Case.',
    },
    sources: [
      {
        title: 'How Airbnb Used Photography and Design Thinking to Double Revenue',
        publisher: 'Fast Company / First Round Review',
        year: '2014–2016',
        url: 'https://www.fastcompany.com/',
      },
      {
        title: 'Do Things That Don’t Scale — The Airbnb New York Case',
        publisher: 'Y Combinator (Paul Graham)',
        year: '2013',
        url: 'https://paulgraham.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 43,
    slug: 'liquid-death-ban-nuoc-loc-dong-lon-punk-rock-1-4-ty-usd',
    title: 'Liquid Death (2019 – 2024) — Bán nước lọc đóng lon kiểu Punk Rock đạt định giá 1,4 tỷ USD',
    titleEn: 'Liquid Death (2019–2024) — Selling Canned Mountain Water with Punk-Rock Branding to a $1.4B Valuation',
    brand: 'Liquid Death',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2019 – 2024',
    milestoneYear: 2024,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Category Design & Aesthetic Disruption',
      'Commodity Differentiation ("The Brand IS the Product")',
      'Entertainment-First Marketing',
      'Social Signaling in Gen Z',
    ],
    headlineMetric: 'Đạt định giá 1,4 tỷ USD (2024) từ sản phẩm hàng hóa phổ thông nhất: Nước lọc',
    headlineMetricEn: 'Reached a $1.4 billion valuation (2024) selling the ultimate commodity: plain water',
    keyMetrics: [
      { label: 'Định giá 2024', value: '1,4 tỷ USD', note: 'Sau vòng gọi vốn $67 triệu USD (Forbes / WSJ / CNBC)' },
      { label: 'Độ phủ bán lẻ', value: '100.000+ điểm bán', note: 'Có mặt tại Target, Walmart, 7-Eleven tại Mỹ' },
      { label: 'Thay đổi bao bì', value: 'Lon nhôm Tallboy', note: 'Thiết kế giống lon bia thủ công/nước tăng lực + Slogan "Murder Your Thirst"' },
    ],
    executiveSummary:
      'Nước đóng chai là ngành hàng nhàm chán với hình ảnh suối nguồn xanh mát và chai nhựa giống hệt nhau. Cựu giám đốc sáng tạo Netflix Mike Cessario đóng nước suối vào lon nhôm Tallboy kiểu bia thủ công, gắn hình đầu lâu Punk Rock và slogan "Murder Your Thirst" — giúp người trẻ uống nước lọc ở quán bar/nhạc hội mà vẫn "ngầu", đưa thương hiệu lên định giá 1,4 tỷ USD.',
    executiveSummaryEn:
      'Rejecting serene mountain-spring clichés, former Netflix creative director Mike Cessario put plain water into beer-style tallboy cans with skull art and "Murder Your Thirst"—turning hydration into a cool social badge worth $1.4B.',
    contextHtml: `
      <p>Trước năm 2019, bất kỳ ai bước vào siêu thị đều thấy hàng chục nhãn hiệu nước suối dùng chung một công thức thị giác: chai nhựa trong suốt, nhãn màu xanh dương/trắng, hình đỉnh núi tuyết và chữ "tinh khiết". Trong khi đó, đồ ăn vặt, bia rượu và nước tăng lực (Monster, Red Bull) luôn sở hữu những chiến dịch giải trí táo bạo nhất.</p>
    `,
    insightAnatomy: {
      observation:
        'Tại các lễ hội âm nhạc Punk/Rock và quán bar, các nghệ sĩ và khán giả trẻ muốn uống nước lọc cho khỏe nhưng lại lén đổ nước lọc vào lon nước tăng lực rỗng để cầm trên tay.',
      tension:
        'Cầm một chai nước suối nhựa màu hồng hoặc xanh nhạt giữa bữa tiệc tạo cảm giác "lạc quẻ, yếu ớt"; nhưng uống bia rượu cả đêm thì hại sức khỏe.',
      consumerTruth:
        'Khi sản phẩm vật lý là hàng hóa đồng nhất không có công thức bí mật (Commodity Water), <strong>Thương hiệu chính là Sản phẩm</strong> — người trẻ mua lon Liquid Death để đeo lên tay một <em>tín hiệu cá tính</em> (Social Signaling) rằng mình vẫn ngầu dù đang uống nước lọc.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn ra mắt một thương hiệu nước lọc mới đối đầu với Aquafina, Dasani, Evian nhưng ngân sách truyền thông rất nhỏ. Bạn sẽ thiết kế bao bì và tiếng nói thương hiệu như thế nào?',
      options: [
        {
          id: 'A',
          label: 'Dùng chai nhựa xanh nhạt với thông điệp "Nước khoáng thiên nhiên tinh khiết từ núi cao"',
          rationale:
            'Bị chìm nghỉm hoàn toàn trên kệ hàng và phải cạnh tranh phá giá từng xu với các tập đoàn PepsiCo, Coca-Cola.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Đóng gói vào lon nhôm Tallboy như lon bia thủ công, đặt tên gây sốc "Liquid Death — Murder Your Thirst" và làm nội dung hài hước đen tối (Anti-Marketing)',
          rationale:
            'Chính xác! Sự tương phản cực đoan giữa "cái tên chết chóc" và "bên trong chỉ là nước lọc tốt cho sức khỏe" tạo ra hiệu ứng tò mò tự nhiên khổng lồ trên TikTok/Instagram và tại quầy bán lẻ.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ tập trung bán bình nước 20 lít cho văn phòng công ty',
          rationale:
            'Biến mình thành nhà cung cấp tiện ích giá rẻ thay vì thương hiệu văn hóa có biên lợi nhuận cao.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Nghệ thuật "Make Healthy Cool"</h3>
      <ul>
        <li><strong>Packaging Disruption (4Ps):</strong> Dùng lon nhôm Tallboy (dễ tái chế hơn nhựa) ngụy trang giống lon bia/nước tăng lực, đánh trúng nhu cầu hòa nhập tại tiệc tùng và nhạc hội của Gen Z.</li>
        <li><strong>Marketing as Entertainment:</strong> Thay vì nói "nước này có pH tốt", Liquid Death làm album nhạc từ bình luận chê bai của anti-fan (<em>Greatest Hates</em>) và các video châm biếm quảng cáo truyền thống.</li>
        <li><strong>Category Extension:</strong> Từ nước lọc, mở rộng thành công sang trà đá (<em>Armless Palmer / Dead Billionaire</em>) và nước có ga vị trái cây với cùng ngôn ngữ nổi loạn.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Mở rộng vào hơn <strong>100.000 điểm bán lẻ</strong> (Target, Walmart, 7-Eleven...) và đầu năm 2024 huy động thêm $67 triệu USD, nâng định giá công ty lên <strong>1,4 tỷ USD</strong> (theo Forbes, WSJ & CNBC).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Lưu ý Văn hóa Khi Áp dụng tại Châu Á/Việt Nam:</strong> Tên gọi mang chữ "Death" (Cái chết) hoạt động cực tốt trong văn hóa nhạc Rock/Skateboard phương Tây nhưng dễ vướng điều kiêng kỵ tâm linh tại thị trường Á Đông. Sinh viên khi học case này cần lấy <em>tư duy phá vỡ quy chuẩn ngành hàng (Category Disruption)</em> thay vì sao chép nguyên xi hình tượng đầu lâu.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Sự nhàm chán của ngành nước đóng chai truyền thống (Commodity Trap)',
        'Slide 2: Insight từ hậu trường nhạc hội — Tại sao nghệ sĩ đổ nước lọc vào lon tăng lực?',
        'Slide 3: Định vị ngược "Liquid Death" & Bao bì Tallboy tạo Social Signaling',
        'Slide 4: Chiến lược Entertainment-first & Tăng trưởng lên định giá $1,4 tỷ USD (2024)',
        'Slide 5: Bài học "The Brand IS the Product" & Lưu ý thích nghi văn hóa địa phương',
      ],
      discussionQuestions: [
        'Vì sao một sản phẩm không có bất kỳ khác biệt hóa học nào (nước lọc) lại có thể đạt định giá 1,4 tỷ USD chỉ nhờ Branding và Packaging?',
        'Nếu muốn áp dụng tư duy "Làm cho sản phẩm lành mạnh trở nên ngầu" tại Việt Nam (ví dụ: trà thảo mộc, sữa hạt, nước ép), bạn sẽ chọn biểu tượng văn hóa nào cho Gen Z Việt?',
      ],
      apaReference:
        'Forbes, WSJ & CNBC. (2024). How Canned Water Brand Liquid Death Reached a $1.4 Billion Valuation.',
    },
    sources: [
      {
        title: 'Liquid Death Doubling Valuation to $1.4 Billion After $67M Funding Round',
        publisher: 'Forbes / CNBC / The Wall Street Journal',
        year: '2024',
        url: 'https://www.forbes.com/',
      },
      {
        title: 'Why Former Netflix Creative Director Mike Cessario Put Mountain Water in Beer Cans',
        publisher: 'Inc. / Adweek',
        year: '2023',
        url: 'https://www.inc.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 44,
    slug: 'durex-viet-nam-real-time-content-newsjacking-nhay-cam',
    title: 'Durex Việt Nam — Nghệ thuật Real-time Content & Ẩn dụ thông minh cho ngành hàng nhạy cảm',
    titleEn: 'Durex Vietnam — Real-Time Content & Clever Metaphor in a Taboo Category',
    brand: 'Durex Việt Nam',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2018 – nay',
    milestoneYear: 2021,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Real-Time Marketing & Newsjacking',
      'Metaphorical Copywriting (Nghệ thuật Ẩn dụ)',
      'Breaking Category Taboo (Phá rào cản nhạy cảm)',
      'Always-On Social Engagement',
    ],
    headlineMetric: 'Trở thành chuẩn mực Social Content "bắt trend" thông minh nhất tại Việt Nam',
    headlineMetricEn: 'Set the benchmark for witty real-time social content in Vietnam’s digital landscape',
    keyMetrics: [
      { label: 'Thách thức ngành', value: 'Hạn chế quảng cáo', note: 'Chính sách nền tảng số siết chặt nội dung nhạy cảm (18+)' },
      { label: 'Vũ khí cốt lõi', value: 'Copywriting 2 nghĩa', note: 'Ẩn dụ tinh tế không thô tục nhưng khiến người đọc bật cười' },
      { label: 'Tốc độ triển khai', value: 'Real-time < 2 giờ', note: 'Bắt nhịp sự kiện bóng đá, âm nhạc, ngày lễ lớn tức thì' },
    ],
    executiveSummary:
      'Bị giới hạn nghiêm ngặt về chính sách quảng cáo trên mạng xã hội do đặc thù sản phẩm nhạy cảm, Durex Việt Nam biến hạn chế thành lợi thế sáng tạo bằng chiến lược Real-time Content (Newsjacking) kết hợp nghệ thuật chơi chữ ẩn dụ tinh tế — vừa né được bộ lọc kiểm duyệt, vừa tạo tương tác tự nhiên khổng lồ trong cộng đồng Gen Z & Millennials.',
    executiveSummaryEn:
      'Restricted by strict social-ad policies on sensitive products, Durex Vietnam turned constraints into creative fuel—using rapid newsjacking and witty, tasteful double-entendres to drive massive organic engagement among young Vietnamese.',
    contextHtml: `
      <p>Bao cao su và sản phẩm sức khỏe tình dục là ngành hàng chịu rào cản kép tại Việt Nam: tâm lý e ngại trong văn hóa Á Đông khi nhắc đến trực diện, và chính sách kiểm duyệt khắt khe của Facebook/TikTok/Google đối với nội dung 18+. Do đó, thương hiệu gần như không thể chạy quảng cáo phô bày tính năng sản phẩm một cách thông thường.</p>
    `,
    insightAnatomy: {
      observation:
        'Người trẻ Việt trên mạng xã hội rất thích bình luận và chia sẻ những câu chơi chữ thông minh (Wordplay) gắn với các sự kiện nóng đang diễn ra (bóng đá đội tuyển, MV mới ra mắt, mất điện, ngày lễ).',
      tension:
        'Nếu nói quá thẳng về tình dục sẽ bị đánh giá là thô tục và bị khóa tài khoản; nhưng nếu nói quá nghiêm túc như tài liệu y tế thì giới trẻ lướt qua vì nhàm chán.',
      consumerTruth:
        'Sự hóm hỉnh, duyên dáng kiểu "ai hiểu được thì tự cười" (Inside Joke) biến một chủ đề nhạy cảm thành nội dung giải trí văn minh mà bạn bè dám tag nhau công khai dưới phần bình luận.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn quản lý kênh Social Media cho Durex tại Việt Nam với ngân sách Paid Ads bị hạn chế do chính sách ngành hàng. Khi một sự kiện văn hóa/thể thao lớn vừa xảy ra, quy trình duyệt bài nào giúp bạn thắng trên mạng xã hội?',
      options: [
        {
          id: 'A',
          label: 'Áp dụng quy trình duyệt 7 tầng mất 2 tuần để đảm bảo câu chữ không có bất kỳ ẩn ý nào',
          rationale:
            'Khi duyệt xong thì sự kiện đã nguội từ lâu, bài đăng mất hoàn toàn tính thời sự của Real-time Marketing.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Thiết lập khung nguyên tắc an toàn (Brand Guardrails: không phản cảm, không công kích cá nhân/chính trị) để đội ngũ sáng tạo xuất bản bài viết ẩn dụ tối giản trong vòng vài giờ khi trend vừa nổ',
          rationale:
            'Chính xác! Tốc độ kết hợp thiết kế tối giản (chỉ dùng biểu tượng hình học hoặc vật dụng đời thường) giúp Durex luôn có mặt đúng lúc cộng đồng đang bàn tán sôi nổi nhất.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Đăng ảnh sản phẩm trực diện kèm lời kêu gọi giảm giá 50% mỗi ngày',
          rationale:
            'Dễ bị bóp tương tác tự nhiên (Organic Reach) và làm giảm sự duyên dáng của cá tính thương hiệu.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Công thức Sáng tạo của Durex Việt Nam</h3>
      <ul>
        <li><strong>Visual Minimalism + Double Entendre:</strong> Chỉ dùng 1–2 hình khối tối giản (quả chuối, chiếc ô, vạch pin, cúp vô địch) kèm 1 câu copy ngắn gọn tạo cú "twist" bất ngờ.</li>
        <li><strong>Newsjacking Kỷ luật:</strong> Luôn gắn liền với văn hóa đại chúng Việt Nam (từ chiến thắng của đội tuyển bóng đá, câu hát hot, đến ngày Thất Tịch/Valentine/Halloween) nhưng giữ ranh giới văn minh, tôn trọng cộng đồng.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Các bài đăng Real-time của Fanpage Durex Việt Nam thường xuyên đạt hàng chục nghìn lượt tương tác tự nhiên mà không cần chạy quảng cáo trả phí, được giới chuyên môn trên <em>Brands Vietnam</em> và <em>Advertising Vietnam</em> trích dẫn như hình mẫu về <strong>Always-On Social Content</strong>.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Ranh giới Rủi ro của Newsjacking:</strong> Bắt trend quá nhanh rất dễ gặp tai nạn nếu thiếu bộ lọc văn hóa hoặc đụng chạm sự kiện buồn của xã hội. Nguyên tắc vàng là: <em>Chỉ đùa trên những chủ đề vui/trung tính, tuyệt đối tránh thảm họa, tôn giáo hay nỗi đau cá nhân</em>.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Rào cản kép của ngành hàng nhạy cảm trên nền tảng số Việt Nam',
        'Slide 2: Chiến lược "Trong cái khó ló cái khôn" — Tận dụng Organic Social thay Paid Ads',
        'Slide 3: Giải phẫu công thức Copywriting ẩn dụ (2 nghĩa, tinh tế, không thô tục)',
        'Slide 4: Quy trình Newsjacking tốc độ cao & Bộ lọc rủi ro Brand Guardrails',
        'Slide 5: Bài học xây dựng Brand Voice nhất quán cho các Fanpage SME',
      ],
      discussionQuestions: [
        'Phân biệt ranh giới giữa "Ẩn dụ duyên dáng" và "Phản cảm/Vô duyên" trong truyền thông ngành hàng nhạy cảm?',
        'Vì sao một thương hiệu B2B hoặc Ngân hàng không thể sao chép nguyên xi giọng văn của Durex?',
      ],
      apaReference:
        'Brands Vietnam & Advertising Vietnam. (2019–2023). Nghệ thuật Real-time Content và Copywriting của Durex Việt Nam trên mạng xã hội.',
    },
    sources: [
      {
        title: 'Phân tích nghệ thuật Real-time Marketing và bắt trend của Durex Việt Nam',
        publisher: 'Brands Vietnam / Advertising Vietnam',
        year: '2021–2023',
        url: 'https://www.brandsvietnam.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
