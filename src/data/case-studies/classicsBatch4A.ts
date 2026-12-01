import type { MarketingCaseStudy } from '../../types';

export const classicsBatch4ACases: MarketingCaseStudy[] = [
  {
    id: 31,
    slug: 'apple-1984-super-bowl-think-different-1997',
    title: 'Apple — "1984" & "Think Different" (1997): Định vị Kẻ nổi loạn & Màn hồi sinh từ bờ vực phá sản',
    titleEn: 'Apple — "1984" & "Think Different" (1997): Rebel Positioning & Returning from the Brink',
    brand: 'Apple',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Công nghệ & App',
    scope: 'global',
    outcome: 'turnaround',
    eraOrYear: '1984 & 1997',
    milestoneYear: 1997,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Brand Archetype: The Outlaw / Creator',
      'Emotional Positioning (Value-Based vs. Spec-Based)',
      'Super Bowl Event Marketing (1984)',
      'Brand Turnaround Strategy (1997)',
    ],
    headlineMetric: 'Đảo ngược đà thua lỗ tỷ USD năm 1997, đặt nền móng cho iMac, iPod, iPhone',
    headlineMetricEn: 'Reversed massive 1997 losses and laid the brand foundation for iMac, iPod & iPhone',
    keyMetrics: [
      { label: 'Quảng cáo Super Bowl', value: '22/01/1984', note: 'Phát 1 lần tại Super Bowl XVIII mở màn cho Macintosh' },
      { label: 'Bối cảnh 1997', value: 'Cách phá sản ~90 ngày', note: 'Steve Jobs trở lại tinh gọn danh mục & tung Think Different' },
      { label: 'Thông điệp cốt lõi', value: 'Values > Specs', note: 'Không nói chip MHz/RAM, chỉ tôn vinh "những kẻ khác biệt"' },
    ],
    executiveSummary:
      'Từ quảng cáo Super Bowl "1984" thách thức thế độc tôn của IBM đến chiến dịch "Think Different" năm 1997 khi Apple chỉ còn cách phá sản vài tháng, Steve Jobs và agency TBWA\\Chiat\\Day chứng minh sức mạnh tối thượng của Brand Positioning: không bán thông số kỹ thuật khô khan, mà bán hệ giá trị chung cho những người dùng sáng tạo.',
    executiveSummaryEn:
      'From the 1984 Super Bowl spot challenging IBM to 1997’s "Think Different" campaign when Apple was months from bankruptcy, Steve Jobs proved the power of values-based positioning over technical specs.',
    contextHtml: `
      <p>Năm 1984, máy tính cá nhân bị thống trị bởi IBM với hình ảnh đồng phục công sở cứng nhắc. Năm 1997, khi Steve Jobs trở lại Apple sau hơn một thập kỷ vắng bóng, công ty đang thua lỗ nặng nề, thị phần PC rơi xuống dưới 5% và danh mục sản phẩm dàn trải hàng chục mẫu mã rời rạc. Lúc này, quảng cáo máy tính trên thị trường chỉ toàn so sánh tốc độ chip, dung lượng RAM và giá bán.</p>
    `,
    insightAnatomy: {
      observation:
        'Các hãng PC đối thủ thi nhau liệt kê thông số kỹ thuật khô khan (Megahertz, Megabytes) mà phần lớn người dùng phổ thông không hiểu hết.',
      tension:
        'Apple khi đó yếu thế về thị phần doanh nghiệp và phần mềm so với liên minh Wintel (Windows + Intel) — nếu đấu bằng thông số và giá, Apple chắc chắn thua.',
      consumerTruth:
        'Khách hàng trung thành với Apple không mua máy tính chỉ để gõ bảng tính — họ muốn công cụ giúp mình <strong>sáng tạo và thay đổi thế giới</strong> ("The people who are crazy enough to think they can change the world are the ones who do").',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 1997, Apple đang lỗ nặng, sắp hết tiền mặt và chưa có iMac hay iPhone để bán ngay. Bạn là Steve Jobs chuẩn bị ra mắt chiến dịch tái định vị "Think Different" — bạn sẽ nói gì với công chúng?',
      options: [
        {
          id: 'A',
          label: 'Chạy quảng cáo so sánh trực tiếp rằng chip PowerPC của Apple nhanh hơn Intel Pentium của đối thủ',
          rationale:
            'Kéo Apple vào cuộc chiến thông số kỹ thuật đầy rủi ro và không trả lời được câu hỏi "Tại sao Apple tồn tại?".',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tạm gác sản phẩm, tôn vinh những biểu tượng sáng tạo lịch sử (Einstein, Gandhi, Picasso, John Lennon...) qua thông điệp "Think Different" để nhắc lại linh hồn thương hiệu',
          rationale:
            'Chính xác! Chiến dịch "Here’s to the crazy ones" không hề chiếu hình chiếc máy tính nào, nhưng đã vực dậy niềm tự hào của nhân viên nội bộ lẫn cộng đồng sáng tạo toàn cầu trước khi iMac G3 ra mắt năm 1998.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá máy Mac xuống mức PC giá rẻ để giành thị phần doanh nghiệp',
          rationale:
            'Phá hủy biên lợi nhuận và đánh mất định vị cao cấp sáng tạo.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Bài học Brand Positioning Kinh điển</h3>
      <ul>
        <li><strong>Tinh gọn Danh mục (Product Rationalization):</strong> Trước khi truyền thông, Jobs cắt bỏ 70% dòng sản phẩm thừa (kể cả Newton), chỉ giữ lại ma trận 4 ô đơn giản (Consumer/Pro x Desktop/Portable).</li>
        <li><strong>Values-Based Branding:</strong> Quảng cáo <em>"Think Different"</em> (1997) tôn vinh những con người dám nghĩ khác để đẩy nhân loại tiến lên — gắn chặt bản sắc người dùng Mac với trí tuệ và nghệ thuật.</li>
        <li><strong>Di sản từ 1984:</strong> Spot <em>"1984"</em> do Ridley Scott đạo diễn chỉ phát một lần tại Super Bowl XVIII nhưng trở thành sự kiện tin tức trên toàn nước Mỹ, định vị Apple là kẻ giải phóng cá nhân khỏi sự độc đoán.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Chiến dịch <em>Think Different</em> thắng giải Emmy và Grand Effie, ổn định tâm lý thị trường trước khi iMac G3 (1998) giúp Apple có lãi trở lại, mở đường cho kỷ nguyên iPod (2001) và iPhone (2007).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Lưu ý cho sinh viên:</strong> Quảng cáo <em>Think Different</em> sẽ chỉ là lời sáo rỗng nếu năm 1998 Apple không tung ra chiếc <strong>iMac G3</strong> thiết kế vỏ nhựa trong suốt đầy đột phá. Truyền thông chỉ có tác dụng mở đường và giữ niềm tin; sản phẩm xuất sắc mới là thứ khóa chặt chiến thắng.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Từ Super Bowl "1984" đến khủng hoảng sinh tồn của Apple năm 1997',
        'Slide 2: Bước 1 trước khi làm Marketing — Cắt 70% sản phẩm thừa',
        'Slide 3: Tại sao "Think Different" không nói một lời nào về cấu hình máy tính?',
        'Slide 4: Hình mẫu Kẻ nổi loạn & Sáng tạo (Outlaw / Creator Archetype)',
        'Slide 5: Sự cộng hưởng giữa Brand Story (1997) và Product Innovation (iMac 1998)',
      ],
      discussionQuestions: [
        'Tại sao thông điệp "Think Different" lại hiệu quả hơn khi kết hợp với sự trở lại của Steve Jobs và sau đó là iMac?',
        'Một thương hiệu công nghệ Việt Nam có nên dùng chiến lược "Values-Based Branding" ngay từ đầu khi chưa có độ phủ sản phẩm như Apple năm 1997 không?',
      ],
      apaReference:
        'Isaacson, W. (2011). Steve Jobs. Simon & Schuster; & TBWA\\Chiat\\Day. (1997). Apple "Think Different" Campaign Case Study.',
    },
    sources: [
      {
        title: 'The Story Behind Apple’s "Think Different" Campaign and 1997 Turnaround',
        publisher: 'Harvard Business Review / AdAge',
        year: '2011',
        url: 'https://hbr.org/',
      },
      {
        title: 'Apple "1984" Super Bowl Commercial History',
        publisher: 'Advertising Age / Smithsonian',
        year: '2014',
        url: 'https://adage.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 32,
    slug: 'sony-walkman-1979-tao-nhu-cau-moi-khong-qua-focus-group',
    title: 'Sony Walkman (1979) — Khai sinh văn hóa nghe nhạc cá nhân dù kết quả nghiên cứu thị trường phản đối',
    titleEn: 'Sony Walkman (1979) — Creating Personal Audio Culture Against Market Research Skepticism',
    brand: 'Sony',
    countryOrRegion: 'Nhật Bản & Toàn cầu',
    industry: 'Công nghệ & App',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '1979 – 1990',
    milestoneYear: 1979,
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      'Market-Driving vs. Market-Driven',
      'Limits of Traditional Focus Groups',
      'Innovation by Elimination (Lược bỏ tính năng ghi âm)',
      'Street Experiential & Influencer Seeding',
    ],
    headlineMetric: 'Bán hàng trăm triệu máy Walkman & định hình ngành công nghiệp âm thanh di động',
    headlineMetricEn: 'Sold hundreds of millions of units & created the portable personal audio industry',
    keyMetrics: [
      { label: 'Ra mắt nguyên bản', value: '01/07/1979', note: 'Mẫu TPS-L2 tại Nhật Bản không có chức năng ghi âm & loa ngoài' },
      { label: 'Nghịch lý nghiên cứu', value: 'Khảo sát nghi ngờ', note: 'Khách hàng nói không mua máy nghe nhạc chỉ dùng tai nghe' },
      { label: 'Cách tiếp cận GTM', value: 'Experiential Seeding', note: 'Đưa nhân viên & ngôi sao đeo Walkman đi dạo phố cho dùng thử' },
    ],
    executiveSummary:
      'Năm 1979, khi Sony phát triển máy nghe băng cassette bỏ túi Walkman (TPS-L2) không có chức năng thu âm và loa ngoài, đội ngũ bán hàng lẫn khảo sát người dùng đều nghi ngờ. Đồng sáng lập Akio Morita khẳng định khách hàng không thể hình dung thứ họ chưa từng thấy, và dùng chiến thuật gieo hạt trải nghiệm đường phố để biến Walkman thành biểu tượng văn hóa toàn cầu.',
    executiveSummaryEn:
      'In 1979, skeptics doubted a cassette player without recording or speakers would sell. Sony co-founder Akio Morita argued consumers cannot articulate desires for things they have never imagined, launching street-level experiential marketing to turn Walkman into a global icon.',
    contextHtml: `
      <p>Trước năm 1979, nghe nhạc di động đồng nghĩa với việc vác trên vai những chiếc đài radio cassette (Boombox) cồng kềnh phát loa lớn ra xung quanh. Từ nhu cầu cá nhân của đồng sáng lập Masaru Ibuka muốn nghe nhạc cổ điển trên các chuyến bay dài, kỹ sư Sony đã tháo bỏ bộ phận ghi âm và loa ngoài của máy ghi âm phóng viên (Pressman) để tạo ra chiếc <strong>Walkman TPS-L2</strong> nhỏ gọn với tai nghe stereo nhẹ.</p>
    `,
    insightAnatomy: {
      observation:
        'Trong các buổi hỏi ý kiến truyền thống năm 1979, người tiêu dùng cho rằng "một chiếc máy cassette không thu âm được và phải đeo tai nghe một mình ngoài đường thật kỳ quặc".',
      tension:
        'Nghe nhạc ngoài trời bằng loa lớn gây phiền hà cho người khác, nhưng đeo tai nghe nơi công cộng lại bị xem là lập dị vì chưa từng có tiền lệ văn hóa.',
      consumerTruth:
        'Con người khao khát có một "không gian âm nhạc riêng tư" mang theo bên mình khi đi bộ, đi tàu xe — chỉ cần biến việc đeo tai nghe thành biểu tượng thời thượng (Cool), hành vi mới sẽ bùng nổ.',
    },
    cmoDilemma: {
      situationPrompt:
        'Tháng đầu ra mắt tháng 7/1979, doanh số Walkman rất chậm vì nhân viên bán hàng và công chúng không hiểu tại sao lại mua máy phát băng không ghi âm được. Bạn là Akio Morita, bạn chọn cách nào?',
      options: [
        {
          id: 'A',
          label: 'Ngừng sản xuất ngay theo kết quả khảo sát ban đầu để tránh thua lỗ',
          rationale:
            'Bỏ lỡ một trong những phát minh thay đổi văn hóa tiêu dùng lớn nhất thế kỷ 20.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Giữ nguyên thiết kế tối giản, tặng máy cho nghệ sĩ/người dẫn đầu xu hướng và cử nhân viên đeo Walkman đi bộ trên phố mời người qua đường cắm tai nghe thứ hai vào nghe thử',
          rationale:
            'Chính xác! Thiết kế Walkman TPS-L2 có tới 2 giắc cắm tai nghe để hai người cùng chia sẻ nhạc — biến trải nghiệm đường phố thành công cụ truyền miệng trực quan nhất.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Lắp thêm loa ngoài lớn và bộ ghi âm vào máy cho giống các sản phẩm cũ',
          rationale:
            'Làm máy to nặng trở lại và xóa bỏ hoàn toàn giá trị cốt lõi nhỏ gọn của Walkman.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Market-Driving Strategy & Đổi mới bằng Phép trừ</h3>
      <ul>
        <li><strong>Innovation by Elimination:</strong> Thay vì nhồi nhét thêm tính năng, Sony cắt bỏ loa và đầu ghi để đạt kích thước bỏ túi và chất lượng âm thanh stereo thuần túy.</li>
        <li><strong>Lifestyle Positioning:</strong> Đặt quảng cáo trẻ trung tại các công viên, ga tàu, gắn Walkman với trượt patin và phong cách sống năng động của giới trẻ Tokyo.</li>
        <li><strong>Seeding & Two-Headphone Jack:</strong> Thiết kế 2 lỗ cắm tai nghe cho phép người dùng chia sẻ trải nghiệm âm thanh tức thì cho bạn bè — cơ chế "Product-led Word-of-Mouth" nguyên thủy.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Sau cú hích trải nghiệm đường phố, Walkman cháy hàng tại Nhật và bùng nổ toàn cầu, bán ra hàng trăm triệu máy qua các thế hệ (Cassette, Discman, Minidisc) và đưa từ "Walkman" vào từ điển tiếng Anh Oxford.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Đối chiếu Bài học Nghiên cứu Thị trường:</strong> Sinh viên cần phân biệt hai bối cảnh: với <em>cải tiến gia tăng (Incremental Innovation)</em>, khảo sát khách hàng rất hữu ích; nhưng với <em>đổi mới đột phá tạo thị trường mới (Disruptive / Market-Driving Innovation)</em> như Walkman hay iPhone, Focus Group truyền thống thường bị giới hạn bởi trí tưởng tượng hiện tại của người dùng.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Nguồn gốc Sony Walkman 1979 — Giải quyết nỗi đau cá nhân của nhà sáng lập',
        'Slide 2: Phát ngôn nổi tiếng của Akio Morita về giới hạn của Nghiên cứu Thị trường',
        'Slide 3: "Innovation by Elimination" — Cắt bỏ chức năng ghi âm & loa ngoài',
        'Slide 4: Chiến thuật Seeding đường phố & 2 giắc cắm tai nghe tạo truyền miệng',
        'Slide 5: Bài học Market-Driving vs. Market-Driven cho doanh nghiệp công nghệ',
      ],
      discussionQuestions: [
        'Khi nào Marketer nên tin vào dữ liệu khảo sát (Focus Group), và khi nào nên đặt cược vào trực giác tạo thị trường mới như Akio Morita?',
        'Vì sao thiết kế 2 giắc cắm tai nghe trên chiếc Walkman đầu tiên lại là một quyết định Marketing xuất sắc?',
      ],
      apaReference:
        'Morita, A. (1986). Made in Japan: Akio Morita and Sony. Dutton; & Harvard Business Review case frameworks on Market-Driving Innovation.',
    },
    sources: [
      {
        title: 'Made in Japan: Akio Morita and the Birth of the Sony Walkman',
        publisher: 'Sony Global Archives / Harvard Business Review',
        year: '1986–2019',
        url: 'https://www.sony.com/',
      },
      {
        title: 'Why Market Research Failed to Predict the Sony Walkman',
        publisher: 'Innovation Management / Financial Times',
        year: '2018',
        url: 'https://www.ft.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 33,
    slug: 'muji-1980-thuong-hieu-khong-nhan-mac-anti-branding',
    title: 'MUJI (1980) — Nghịch lý "Thương hiệu Không nhãn mác" (No-Brand Quality Goods) từ Nhật Bản',
    titleEn: 'MUJI (1980) — The "No-Brand Quality Goods" Anti-Branding Paradox',
    brand: 'MUJI (Ryohin Keikaku)',
    countryOrRegion: 'Nhật Bản & Châu Á',
    industry: 'Bán lẻ & TMĐT',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '1980 – nay',
    milestoneYear: 1980,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Anti-Branding Paradox',
      '3 Pillars (Materials, Processes, Packaging)',
      'SPA Vertical Integration',
      'Minimalist Aesthetic ("Kore de ii" — This will do)',
    ],
    headlineMetric: 'Từ 40 sản phẩm năm 1980 mở rộng lên 7.000+ SKU tại hàng trăm cửa hàng toàn cầu',
    headlineMetricEn: 'Expanded from 40 items in 1980 to 7,000+ SKUs across global flagship stores',
    keyMetrics: [
      { label: 'Khởi đầu lịch sử', value: '40 sản phẩm (1980)', note: '9 đồ gia dụng & 31 thực phẩm tại siêu thị Seiyu Nhật Bản' },
      { label: 'Khẩu hiệu gốc', value: 'Lower priced for a reason', note: 'Giá hợp lý nhờ bỏ chi phí bao bì màu mè & logo' },
      { label: 'Danh mục hiện nay', value: '7.000+ mặt hàng', note: 'Từ văn phòng phẩm, quần áo, nội thất đến nhà ở & khách sạn' },
    ],
    executiveSummary:
      'Ra đời tại Nhật năm 1980 giữa cơn sốt chuộng hàng hiệu xa xỉ ngoại nhập, MUJI (Mujirushi Ryohin — Hàng chất lượng không nhãn hiệu) chọn lối đi ngược hoàn toàn: xóa bỏ logo, dùng vật liệu thô chưa tẩy trắng, tối giản bao bì và từ chối quảng cáo rầm rộ — biến sự "không thương hiệu" thành một trong những thương hiệu tối giản quyền lực nhất thế giới.',
    executiveSummaryEn:
      'Launched in Japan in 1980 amid a luxury-logo craze, MUJI ("No-Brand Quality Goods") stripped away logos, excessive packaging, and celebrity ads—turning pure functional minimalism into one of Asia’s most iconic retail brands.',
    contextHtml: `
      <p>Năm 1980, nước Nhật ở thời kỳ tăng trưởng kinh tế mạnh mẽ, người tiêu dùng bị kẹt giữa hai thái cực: hàng xa xỉ phương Tây gắn logo đắt đỏ để khoe đẳng cấp, và hàng giá rẻ chất lượng kém. Tập đoàn bán lẻ Seiyu khởi xướng dòng nhãn hàng riêng <strong>Mujirushi Ryohin (MUJI)</strong> với đúng 40 sản phẩm thiết yếu nhằm phản biện lại chủ nghĩa tiêu dùng phô trương.</p>
    `,
    insightAnatomy: {
      observation:
        'Người tiêu dùng bỏ thêm rất nhiều tiền chỉ để trả cho vỏ hộp in màu bóng bẩy, logo thương hiệu lớn và chi phí quảng cáo của các hãng.',
      tension:
        'Nhiều người mệt mỏi với áp lực phải khoe logo hàng hiệu, nhưng cũng không muốn dùng hàng gia dụng rẻ tiền kém thẩm mỹ.',
      consumerTruth:
        'Sản phẩm tốt nhất là một <em>"Chiếc bình rỗng" (Empty Vessel)</em> không áp đặt cái tôi của nhà sản xuất lên khách hàng — mang lại sự hài lòng tĩnh tại rằng <em>"Thế này là đủ tốt rồi" (Kore de ii)</em>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 1980, mọi đối thủ bán lẻ đều chi đậm cho bao bì bắt mắt và in logo thật lớn để tăng nhận diện. Làm sao MUJI nổi bật với ngân sách tối giản?',
      options: [
        {
          id: 'A',
          label: 'Thiết kế logo vàng ánh kim thật lớn và thuê siêu sao phương Tây quảng cáo để cạnh tranh phân khúc sang trọng',
          rationale:
            'Đi ngược lại hoàn toàn triết lý phản biện chủ nghĩa tiêu dùng và đội giá bán sản phẩm.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Loại bỏ hoàn toàn logo trên sản phẩm, chuẩn hóa 3 nguyên tắc: Chọn vật liệu thô tinh tế – Tối giản quy trình – Bao bì giấy kraft/trong suốt chỉ in thông tin thật',
          rationale:
            'Chính xác! Chính sự vắng mặt của logo và màu sắc sặc sỡ trên kệ hàng lại khiến khu vực trưng bày của MUJI nổi bật tuyệt đối giữa rừng bao bì sặc sỡ xung quanh.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm chất lượng vật liệu để bán giá siêu rẻ ngang hàng chợ',
          rationale:
            'Đánh mất chữ "Ryohin" (Hàng chất lượng tốt) — yếu tố giữ chân khách hàng trung lưu trí thức.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Trụ cột Sản phẩm & Mô hình SPA</h3>
      <ul>
        <li><strong>Selection of Materials (Sozai):</strong> Sử dụng vật liệu tự nhiên, giấy không tẩy trắng, bông hữu cơ hoặc tận dụng nguyên liệu phụ bị bỏ qua nhưng chất lượng tốt (như mì vụn, nấm gãy chân với giá hợp lý).</li>
        <li><strong>Streamlining of Processes (Kotei):</strong> Loại bỏ mọi công đoạn trang trí thừa không tăng công năng sử dụng.</li>
        <li><strong>Simplification of Packaging (Hoso):</strong> Bao bì đồng nhất trong suốt hoặc giấy tái chế, biến chính sự sắp xếp ngăn nắp trên kệ cửa hàng thành phương tiện truyền thông (Store as Media).</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tách ra thành công ty độc lập Ryohin Keikaku (1989), mở rộng từ 40 sản phẩm lên hơn 7.000 mặt hàng tại hàng trăm cửa hàng khắp Châu Á (bao gồm các cửa hàng flagship lớn tại Việt Nam), Châu Âu và Bắc Mỹ.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Nghịch lý Giá khi Ra quốc tế (Global Pricing Paradox):</strong> Tại Nhật Bản, MUJI là hàng thiết yếu giá phải chăng; nhưng khi xuất khẩu sang Âu Mỹ hay Đông Nam Á (kèm thuế nhập khẩu và mặt bằng trung tâm thương mại lớn), MUJI lại thường được định vị ở phân khúc Lifestyle trung – cao cấp, đồng thời phải đối mặt với nhiều chuỗi sao chép thẩm mỹ tối giản ở mức giá rẻ hơn.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh Nhật Bản 1980 — Cơn sốt hàng hiệu vs. Hàng giá rẻ',
        'Slide 2: Giải mã tên gọi "Mujirushi Ryohin" & Triết lý "This will do" (Kore de ii)',
        'Slide 3: 3 Nguyên tắc bất biến từ 1980 (Vật liệu – Quy trình – Bao bì)',
        'Slide 4: Store as Media — Cửa hàng thay thế quảng cáo truyền thống',
        'Slide 5: Nghịch lý "Không thương hiệu" trở thành Thương hiệu tỷ đô & Thách thức khi toàn cầu hóa',
      ],
      discussionQuestions: [
        'Vì sao một thương hiệu chủ trương "Không logo, không quảng cáo rầm rộ" lại có độ nhận diện cao đến mức người ta gọi đó là "phong cách MUJI"?',
        'Phân tích thách thức của MUJI tại thị trường quốc tế khi đối thủ giá rẻ sao chép giao diện tối giản của hãng?',
      ],
      apaReference:
        'Ryohin Keikaku Co., Ltd. & Harvard Business School. (2015–2023). MUJI: Marketing the "No-Brand" Brand.',
    },
    sources: [
      {
        title: 'MUJI Corporate Philosophy: No-Brand Quality Goods Since 1980',
        publisher: 'Ryohin Keikaku / MUJI Official',
        year: '2023',
        url: 'https://www.ryohin-keikaku.jp/',
      },
      {
        title: 'The Paradox of MUJI’s Anti-Branding Strategy',
        publisher: 'Martin Roll / Harvard Business School',
        year: '2020',
        url: 'https://martinroll.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 34,
    slug: 'samsung-1993-tuyen-ngon-frankfurt-lot-xac-thuong-hieu',
    title: 'Samsung Electronics (1993) — Tuyên ngôn Frankfurt & Cú lột xác từ hàng giá rẻ thành đế chế công nghệ',
    titleEn: 'Samsung (1993) — The Frankfurt Declaration: Transforming from Low-Cost Imitator to Global Tech Leader',
    brand: 'Samsung',
    countryOrRegion: 'Hàn Quốc & Toàn cầu',
    industry: 'Công nghệ & App',
    scope: 'vietnam-asia',
    outcome: 'turnaround',
    eraOrYear: '1993 – 2012',
    milestoneYear: 1993,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Brand Turnaround & Quality-First Pivot',
      'Internal Marketing & Symbolic Action (1995 Burning)',
      'Design-Led Brand Elevation',
      'From OEM / Low-Cost to Global Brand Equity',
    ],
    headlineMetric: 'Lột xác từ "hàng rẻ góc kệ" thành nhà sản xuất smartphone & TV dẫn đầu thế giới',
    headlineMetricEn: 'Transformed from discount-shelf imitator to #1 global smartphone & TV leader',
    keyMetrics: [
      { label: 'Cột mốc lịch sử', value: 'Tháng 6/1993', note: 'Tuyên ngôn Frankfurt: "Thay đổi tất cả trừ vợ và con"' },
      { label: 'Hành động biểu tượng', value: 'Đốt 150.000 máy (1995)', note: 'Tiêu hủy hàng lỗi trị giá ~50 triệu USD tại nhà máy Gumi' },
      { label: 'Kết quả dài hạn', value: 'Top 5 Global Brand', note: 'Lọt nhóm thương hiệu giá trị nhất toàn cầu (Interbrand)' },
    ],
    executiveSummary:
      'Đầu thập niên 1990, Samsung bị xem là nhà sản xuất đồ điện tử giá rẻ chất lượng trung bình, nằm phủ bụi ở góc tối siêu thị Mỹ trong khi Sony chiếm vị trí đẹp nhất. Tuyên ngôn Frankfurt (1993) của Chủ tịch Lee Kun-hee cùng sự kiện tiêu hủy 150.000 thiết bị lỗi (1995) đã xoay trục toàn bộ tập đoàn sang chất lượng, thiết kế và bán dẫn để vươn lên ngôi đầu toàn cầu.',
    executiveSummaryEn:
      'In the early 1990s, Samsung sat in dusty discount corners behind Sony. Chairman Lee Kun-hee’s 1993 Frankfurt Declaration and the 1995 burning of 150,000 defective devices ignited a quality-and-design overhaul that made Samsung a global tech titan.',
    contextHtml: `
      <p>Đầu những năm 1990, Samsung theo đuổi chiến lược sản lượng (Volume-driven): sản xuất thật nhanh, giá rẻ để bán số lượng lớn. Hệ quả là tỷ lệ sản phẩm lỗi cao (có dòng điện thoại đầu đời lỗi tới ~12%). Khi Chủ tịch Lee Kun-hee đi thị sát các cửa hàng điện máy tại Mỹ, ông thấy TV Samsung bị xếp ở góc khuất giảm giá trong khi Sony và Panasonic chiếm trọn kệ trung tâm.</p>
    `,
    insightAnatomy: {
      observation:
        'Nhân viên và quản lý nhà máy chỉ chạy theo chỉ tiêu sản lượng hàng tháng, sẵn sàng cho xuất xưởng sản phẩm lỗi nhẹ để kịp tiến độ.',
      tension:
        'Nếu tiếp tục bán hàng giá rẻ dựa trên lợi thế nhân công, Samsung sẽ mãi bị kẹt ở tầng đáy biên lợi nhuận và bị các đối thủ chi phí thấp hơn thay thế.',
      consumerTruth:
        'Người tiêu dùng toàn cầu không trả tiền cao cho "một bản sao rẻ hơn của Sony" — họ chỉ tin tưởng và tôn trọng thương hiệu mang lại <strong>chất lượng hoàn hảo và thiết kế dẫn đầu</strong>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Dù đã phát đi thông điệp "Ưu tiên chất lượng" từ năm 1993, thói quen chạy theo số lượng ở các nhà máy vẫn không thay đổi. Đầu năm 1995, lô hàng điện thoại Anycall mới có tỷ lệ lỗi cao. Bạn sẽ xử lý thế nào để thay đổi tư duy toàn tập đoàn?',
      options: [
        {
          id: 'A',
          label: 'Âm thầm giảm giá bán lô hàng lỗi để thu hồi vốn và gửi email nhắc nhở quản lý nhà máy',
          rationale:
            'Gửi tín hiệu ngầm tới toàn bộ nhân viên rằng "chất lượng chỉ là khẩu hiệu, doanh số ngắn hạn vẫn quan trọng hơn".',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tập hợp 2.000 nhân viên tại nhà máy Gumi, dùng búa đập nát và đốt bỏ toàn bộ 150.000 thiết bị lỗi (~50 triệu USD) trước mắt tập thể',
          rationale:
            'Chính xác! Hành động biểu tượng cực mạnh ngày 09/03/1995 tạo cú sốc tâm lý không thể quên, buộc toàn bộ hệ thống từ kỹ sư đến Marketing chuyển sang chuẩn "Quality First".',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Tăng ngân sách quảng cáo tại Mỹ để che lấp các đánh giá tiêu cực về lỗi sản phẩm',
          rationale:
            'Quảng cáo tốt cho một sản phẩm chất lượng kém chỉ làm khách hàng phát hiện ra sự thật nhanh hơn và mất lòng tin vĩnh viễn.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Lộ trình Nâng tầm Thương hiệu Toàn cầu (1993 – 2012)</h3>
      <ul>
        <li><strong>Internal Branding & Cú sốc Văn hóa:</strong> Tuyên ngôn Frankfurt (06/1993) và sự kiện đốt 150.000 máy tại Gumi (03/1995) đặt nền móng kỷ luật chất lượng tuyệt đối.</li>
        <li><strong>Đầu tư Thiết kế & R&D Lõi:</strong> Thành lập các trung tâm thiết kế quốc tế, làm chủ công nghệ màn hình OLED/AMOLED và chip nhớ bán dẫn — biến điểm yếu phần cứng thành lợi thế cạnh tranh.</li>
        <li><strong>Global Brand Elevation:</strong> Hợp nhất các agency toàn cầu, tài trợ Olympic và tung dòng TV Bordeaux / Galaxy S, đưa Samsung từ "thương hiệu giá rẻ Hàn Quốc" ngang hàng với Sony và Apple.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Vượt qua Nokia (2012) trở thành nhà sản xuất điện thoại lớn nhất thế giới về sản lượng, giữ ngôi đầu thị trường TV toàn cầu nhiều năm liên tiếp và lọt Top 5 thương hiệu giá trị nhất thế giới theo bảng xếp hạng Interbrand.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Doanh nghiệp Châu Á & Việt Nam:</strong> Mọi chiến dịch tái định vị từ <em>Giá rẻ</em> lên <em>Cao cấp</em> đều thất bại nếu chỉ thay đổi quảng cáo bên ngoài. Cuộc lột xác thương hiệu phải bắt đầu từ <strong>Internal Marketing</strong> (thay đổi văn hóa chất lượng bên trong) và năng lực lõi R&D/Thiết kế.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Samsung đầu thập niên 1990 — Nỗi đau "hàng giá rẻ góc kệ" tại Mỹ',
        'Slide 2: Tuyên ngôn Frankfurt (1993) — "Thay đổi tất cả trừ vợ và con"',
        'Slide 3: Sự kiện Gumi 1995 (Đốt 150.000 máy lỗi) & Sức mạnh của Hành động Biểu tượng',
        'Slide 4: Đầu tư Design + Bán dẫn + Tài trợ Olympic để nâng tầm Brand Equity',
        'Slide 5: Bài học chuyển dịch từ OEM giá rẻ sang Thương hiệu Toàn cầu cho doanh nghiệp Việt',
      ],
      discussionQuestions: [
        'Tại sao thông điệp "Thay đổi chất lượng" bằng văn bản năm 1993 không hiệu quả bằng hành động đốt 150.000 máy năm 1995?',
        'Theo bạn, một thương hiệu điện tử hoặc gia dụng Việt Nam muốn thoát khỏi phân khúc giá rẻ cần ưu tiên thay đổi yếu tố nào trước?',
      ],
      apaReference:
        'Harvard Business Review & Bloomberg Businessweek. (2011–2018). Samsung’s 1993 Frankfurt Declaration and Brand Transformation.',
    },
    sources: [
      {
        title: 'How Samsung Transformed From a Low-Cost Imitator to a Global Brand Leader',
        publisher: 'Harvard Business Review / Business Insider',
        year: '2014',
        url: 'https://hbr.org/',
      },
      {
        title: 'Samsung History: 1993 New Management Initiative & 1995 Quality Burning',
        publisher: 'Samsung Global Newsroom / Korea Herald',
        year: '2020',
        url: 'https://news.samsung.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 35,
    slug: 'honda-super-cub-1963-you-meet-the-nicest-people-on-a-honda',
    title: 'Honda Super Cub (1963) — "You Meet the Nicest People on a Honda": Xóa định kiến xe máy tại Mỹ',
    titleEn: 'Honda Super Cub (1963) — "You Meet the Nicest People on a Honda": Redefining Motorcycling in America',
    brand: 'Honda',
    countryOrRegion: 'Nhật Bản & Mỹ',
    industry: 'Bán lẻ & TMĐT',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '1959 – 1966',
    milestoneYear: 1963,
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'Category Reframing (Xóa định kiến văn hóa)',
      'Market Expansion (Tạo phân khúc đại chúng mới)',
      'Bottom-Up / Emergent Strategy',
      '4Ps Product Adaptation (Super Cub 50cc)',
    ],
    headlineMetric: 'Mở rộng thị trường xe máy Mỹ lên hàng trăm nghìn xe/năm & chiếm >60% thị phần Mỹ thập niên 1960',
    headlineMetricEn: 'Expanded US motorcycle market & captured >60% US market share in the 1960s',
    keyMetrics: [
      { label: 'Thay đổi nhận thức', value: 'Băng đảng → Gia đình', note: 'Đưa hình ảnh bà nội trợ, sinh viên, nhân viên văn phòng lên xe Honda' },
      { label: 'Sản phẩm mở khóa', value: 'Super Cub 50cc', note: 'Xe nhẹ, dễ đi, không bắn bùn, giá rẻ dễ tiếp cận' },
      { label: 'Di sản Châu Á', value: 'Biểu tượng "Xe Honda"', note: 'Tại Việt Nam, tên Honda từng trở thành danh từ chung cho xe máy' },
    ],
    executiveSummary:
      'Cuối thập niên 1950, thị trường xe máy Mỹ bị đóng khung với hình ảnh các băng đảng mô-tô phân khối lớn hung hãn, khiến phần lớn người dân Mỹ e ngại xe hai bánh. Honda mang chiếc Super Cub 50cc nhỏ gọn kết hợp chiến dịch "You Meet the Nicest People on a Honda" (1963) chiếu cảnh sinh viên, bác sĩ, bà nội trợ vui vẻ đi xe, khai sinh thị trường xe máy đại chúng.',
    executiveSummaryEn:
      'In the late 1950s, US motorcycling was stigmatized by outlaw biker gangs. Honda paired its lightweight Super Cub 50cc with the 1963 "You Meet the Nicest People on a Honda" campaign—featuring everyday families and students—unlocking a massive mainstream market.',
    contextHtml: `
      <p>Khi Honda bước chân vào thị trường Mỹ năm 1959, thị trường xe máy Mỹ rất nhỏ bé (~60.000 xe/năm), bị thống trị bởi xe phân khối lớn (Harley-Davidson, Triumph) và gắn liền với định kiến xã hội tiêu cực về các băng nhóm quậy phá áo da. Ban đầu Honda cố bán xe mô-tô lớn nhưng gặp lỗi động cơ, trong khi nhân viên Honda dùng chiếc <strong>Super Cub 50cc</strong> nhỏ nhắn để chạy việc vặt lại liên tục được người dân Los Angeles hỏi mua.</p>
    `,
    insightAnatomy: {
      observation:
        'Người dân Mỹ bình thường (sinh viên đại học, người đi làm ngoại ô) cần một phương tiện nhỏ gọn, tiết kiệm xăng để đi lại quãng ngắn, nhưng họ tuyệt đối không muốn bước chân vào các tiệm bán xe mô-tô hầm hố.',
      tension:
        'Xe máy gắn với mác "nổi loạn, nguy hiểm", nên người bình thường cảm thấy xấu hổ hoặc sợ gia đình phản đối nếu mua xe hai bánh.',
      consumerTruth:
        'Để bán xe hai bánh cho số đông, đừng cố chứng minh xe mình "ngầu" hơn đối thủ — hãy <strong>bình thường hóa và làm đẹp hình ảnh người đi xe máy</strong> ("Những người tử tế nhất đều đi Honda").',
    },
    cmoDilemma: {
      situationPrompt:
        'Các đại lý xe máy truyền thống tại Mỹ chê chiếc Super Cub 50cc là "xe đồ chơi yếu ớt" không dành cho dân chơi xe thực thụ. Bạn là lãnh đạo Honda tại Mỹ năm 1963, bạn chọn bán cho ai?',
      options: [
        {
          id: 'A',
          label: 'Ngừng bán Super Cub 50cc, dồn tiền làm xe mô-tô phân khối lớn cạnh tranh trực diện với Harley-Davidson tại các hội mô-tô',
          rationale:
            'Cạnh tranh trong một cái ao nhỏ đầy định kiến và đối đầu trực tiếp với biểu tượng văn hóa bản địa.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Mở kênh phân phối mới qua cửa hàng đồ thể thao/bách hóa và tung chiến dịch "You Meet the Nicest People on a Honda" nhắm vào sinh viên, phụ nữ, gia đình trung lưu',
          rationale:
            'Chính xác! Chiến dịch hợp tác cùng agency Grey Advertising (lấy cảm hứng từ bài luận của sinh viên UCLA) đã mở ra hàng triệu khách hàng hoàn toàn mới chưa từng nghĩ mình sẽ mua xe máy.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ bán cho các công ty giao hàng công nghiệp',
          rationale:
            'Bỏ lỡ thị trường tiêu dùng cá nhân khổng lồ.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Cú Đảo Chiều Định Kiến Ngành Hàng</h3>
      <ul>
        <li><strong>Product Design:</strong> Chiếc <em>Super Cub</em> có yếm chắn bùn giữ sạch quần áo công sở, hộp số bán tự động không cần bóp côn, ai cũng lái được sau 5 phút.</li>
        <li><strong>New Channel (Place):</strong> Vì đại lý mô-tô cũ từ chối trưng bày, Honda bán qua các cửa hàng dụng cụ thể thao, cửa hàng thiết bị gia đình — nơi phụ nữ và sinh viên thoải mái bước vào.</li>
        <li><strong>IMC Image Shift:</strong> Chuỗi quảng cáo in và TV (bùng nổ tại lễ trao giải Oscar 1964) chiếu cảnh đôi vợ chồng đi dạo biển, bà mẹ đi chợ, sinh viên đến trường trên chiếc Honda đỏ – trắng thân thiện.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Được Harvard Business School đưa vào làm case study kinh điển về <em>Emergent Strategy (Chiến lược nổi lên từ thực tế)</em>: giúp Honda chiếm lĩnh phần lớn thị phần xe máy Mỹ thập niên 1960 và biến Super Cub thành mẫu xe cơ giới bán chạy nhất lịch sử thế giới (hơn 100 triệu chiếc toàn cầu).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Liên hệ Việt Nam:</strong> Chính sự bền bỉ, dễ sử dụng và chiến lược tiếp cận đại chúng của dòng Super Cub đã tạo nên di sản thương hiệu sâu đậm đến mức nhiều thế hệ người Việt Nam gọi chung mọi loại xe máy là <em>"xe Honda"</em>.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Định kiến "Biker Gang" tại Mỹ cuối thập niên 1950 & Thất bại ban đầu với xe phân khối lớn',
        'Slide 2: Phát hiện cơ hội ngẫu nhiên từ chiếc Super Cub 50cc chạy việc vặt',
        'Slide 3: Chiến dịch "You Meet the Nicest People on a Honda" (1963) — Thay đổi hoàn toàn chân dung người dùng',
        'Slide 4: Đột phá kênh phân phối ngoài đại lý mô-tô truyền thống',
        'Slide 5: Bài học Emergent Strategy & Di sản tại thị trường Việt Nam',
      ],
      discussionQuestions: [
        'Tại sao việc chuyển kênh bán từ "tiệm sửa/bán mô-tô" sang "cửa hàng đồ thể thao" lại mang tính quyết định cho thành công của Super Cub?',
        'Trong giáo trình Quản trị Chiến lược, câu chuyện Honda tại Mỹ minh họa cho khái niệm gì về sự linh hoạt trước phản hồi thực tế của thị trường?',
      ],
      apaReference:
        'Pascale, R. T. (1984). Perspectives on Strategy: The Real Story Behind Honda’s Success. California Management Review / Harvard Business School.',
    },
    sources: [
      {
        title: 'The Real Story Behind Honda’s Success in America (Super Cub 1963)',
        publisher: 'Harvard Business School / California Management Review',
        year: '1984–2010',
        url: 'https://hbr.org/',
      },
      {
        title: 'Honda Super Cub: How "You Meet the Nicest People" Changed Marketing',
        publisher: 'Honda Global / Advertising Age',
        year: '2017',
        url: 'https://global.honda/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
