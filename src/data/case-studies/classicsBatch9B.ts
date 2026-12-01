import type { MarketingCaseStudy } from '../../types';

export const classicsBatch9BCases: MarketingCaseStudy[] = [
  {
    id: 85,
    slug: 'duolingo-2020-2024-cu-xanh-unhinged-tiktok-mascot-va-vong-lap-streak',
    title: 'Duolingo (2020–2024) — Cú xanh "Unhinged TikTok Mascot" & Vòng lặp Streak',
    titleEn: 'Duolingo (2020–2024) — Unhinged TikTok Mascot Strategy & Streak Retention Loop',
    brand: 'Duolingo',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'EdTech & Ứng dụng di động',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2020 – 2024',
    milestoneYear: 2021,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Social-First Mascot Persona ("Unhinged" Duo the Owl)',
      'Meme Hijacking & Gen Z Speed (Zero Multi-Layer Approval)',
      'Gamification Retention Loop (Loss Aversion & Streak)',
      'Organic Virality to DAU/MAU Growth',
    ],
    headlineMetric: 'Tài khoản TikTok tăng từ ~50K lên >16 triệu follow & Thúc đẩy tăng trưởng MAU từ ~37M lên 110M+',
    headlineMetricEn: 'Grew TikTok from ~50K to 16M+ followers while reinforcing streak retention as MAUs climbed from ~37M to 110M+',
    keyMetrics: [
      { label: 'Bùng nổ TikTok', value: '50K → 16M+', note: 'Dưới sự dẫn dắt của Zaria Parvez từ năm 2021' },
      { label: 'Quy mô người dùng', value: '37M → 110M+ MAU', note: 'Tăng trưởng DAU/MAU gắn chặt với hiệu ứng lan truyền tự nhiên' },
      { label: 'Cốt lõi giữ chân', value: 'Chuỗi Streak', note: 'Linh vật Cú Duo biến meme "nhắc bài ráo riết" thành bản sắc' },
    ],
    executiveSummary:
      'Thay vì thuê người nổi tiếng hay chạy TVC giáo dục nghiêm túc, Duolingo trao quyền cho một quản trị viên Gen Z mới ra trường (Zaria Parvez) khoác bộ đồ linh vật Cú xanh Duo, quậy tưng bừng trên TikTok từ năm 2021. Bằng cách tự nhận mình là chú cú "lầy lội, bám đuôi đòi học bài", Duolingo vừa thu hút hơn 16 triệu người theo dõi TikTok, vừa củng cố trực tiếp cơ chế giữ chân người dùng quan trọng nhất trong app: chuỗi Streak.',
    executiveSummaryEn:
      'Empowering Gen Z social lead Zaria Parvez to turn Duo the Owl into an "unhinged" TikTok persona, Duolingo turned user memes about aggressive streak reminders into 16M+ followers and surging daily active engagement.',
    contextHtml: `
      <p>Các ứng dụng học ngoại ngữ thường quảng cáo theo khuôn mẫu: cam kết "nói lưu loát sau 3 tháng" bằng giọng điệu sư phạm trang trọng, chi phí quảng cáo cài đặt app (CPI) ngày càng đắt đỏ.</p>
      <p>Trong khi đó, trên mạng xã hội, người dùng Duolingo tự chế hàng loạt meme hài hước rằng chú cú xanh Duo sẽ "tìm đến tận nhà" nếu họ quên học bài làm đứt chuỗi Streak.</p>
    `,
    insightAnatomy: {
      observation:
        'Người dùng Gen Z chán ghét các thương hiệu nói giọng công ty cứng nhắc ("corporate speak"), nhưng lại cực kỳ hào hứng khi thấy chính nhãn hàng tự giễu mình bằng meme của cộng đồng.',
      tension:
        'Quy trình duyệt bài nhiều tầng truyền thống ở các tập đoàn sẽ bóp chết mọi nội dung bắt trend trước khi kịp đăng lên TikTok.',
      consumerTruth:
        '<strong>Để nhân vật linh vật (Mascot) hành xử như một người bạn lầy lội</strong> và trao tốc độ phản ứng nhanh cho nhân sự trẻ sẽ tạo ra độ lan truyền tự nhiên rẻ hơn quảng cáo truyền thống hàng chục lần.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là CMO Duolingo năm 2021. Nhân viên Gen Z đề xuất mặc bộ đồ Cú xanh đi nhảy twerk, cà khịa cả đội pháp chế công ty và bình luận "nhắc học bài" dưới video của ca sĩ nổi tiếng trên TikTok. Bạn có dám duyệt?',
      options: [
        {
          id: 'A',
          label: 'Bắt buộc mọi video TikTok phải qua 4 vòng kiểm duyệt của phòng Pháp chế & PR trước khi đăng',
          rationale:
            'Trend TikTok chỉ sống vài ngày; quy trình duyệt chậm chạp sẽ khiến kênh trở nên nhạt nhòa và lỗi thời.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Trao quyền tự chủ sáng tạo cao cho Zaria Parvez, biến Cú Duo thành "Unhinged Mascot" đồng bộ với cơ chế giữ chân Streak trong ứng dụng',
          rationale:
            'Chính xác! Sự tin tưởng của ban lãnh đạo đã giúp Duolingo mở ra kỷ nguyên "Social-first Brand" được cả Fast Company và WSJ ca ngợi.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ đăng các bài giảng ngữ pháp tiếng Anh dài 3 phút lên TikTok',
          rationale:
            'Sai ngữ cảnh nền tảng giải trí nhanh của TikTok, khó tạo hiệu ứng lan truyền đại chúng.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Công thức Growth từ TikTok về App</h3>
      <ul>
        <li><strong>Lean into the Meme:</strong> Không né tránh mà ôm trọn hình tượng Cú Duo "ám ảnh chuỗi Streak", biến điểm gây áp lực trong app thành trò vui ngoài đời.</li>
        <li><strong>Comment Marketing:</strong> Cú Duo đi bình luận dạo hài hước khắp các video viral, thu hút hàng triệu lượt thích mà không tốn 1 đồng quảng cáo.</li>
        <li><strong>Product-Marketing Sync:</strong> Viral bên ngoài luôn dẫn về tính năng cốt lõi bên trong (Widget Cú thay đổi biểu cảm theo giờ, Streak Freeze).</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Kênh TikTok tăng từ ~50.000 lên hơn <strong>16 triệu follower</strong>; lượng người dùng hoạt động hàng tháng (MAU) tăng trưởng từ ~37 triệu lên hơn <strong>110 triệu</strong> cùng mức tăng DAU kỷ lục (theo Fast Company, The Drum &amp; WSJ).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Góc nhìn Quản trị Rủi ro (WSJ):</strong> Khi linh vật có cá tính quá mạnh và gắn với một nhân sự vận hành cụ thể, thương hiệu đối mặt hai bài toán: (1) Áp lực kiệt sức (burnout) của người làm nội dung "always-on" như Zaria Parvez, và (2) Phản ứng ngược nếu quyết định kinh doanh thực tế (như cắt giảm cộng tác viên sang AI) đi ngược hình ảnh thân thiện của linh vật.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh EdTech & Chi phí quảng cáo app tăng cao',
        'Slide 2: Zaria Parvez & Bước ngoặt "Unhinged Owl" năm 2021',
        'Slide 3: Tại sao phải bỏ bớt tầng duyệt bài để thắng trên TikTok?',
        'Slide 4: Kết nối Viral ngoài xã hội với Vòng lặp giữ chân Streak trong app',
        'Slide 5: Mặt trái & Rủi ro khi Brand Voice phụ thuộc quá nhiều vào linh vật',
      ],
      discussionQuestions: [
        'Doanh nghiệp truyền thống (ví dụ ngân hàng hoặc bảo hiểm) có nên học theo phong cách "lầy lội" của Duolingo trên TikTok không? Ranh giới an toàn nằm ở đâu?',
        'Làm thế nào để giữ chất lượng sáng tạo khi người tạo nên linh hồn cho kênh TikTok (như Zaria Parvez) chuyển sang công ty khác?',
      ],
      apaReference:
        'Fast Company & The Wall Street Journal. (2022–2025). How Duolingo’s Unhinged TikTok Owl Mascot Drove App Growth.',
    },
    sources: [
      {
        title: 'Duolingo’s TikTok Strategy & Mascot Growth',
        publisher: 'Fast Company / The Drum / WSJ',
        year: '2024',
        url: 'https://www.fastcompany.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 86,
    slug: 'barbie-mattel-2023-phu-hong-toan-cau-va-hien-tuong-barbenheimer',
    title: 'Barbie — Mattel (2023) — Chiến dịch phủ hồng toàn cầu & Hiện tượng "Barbenheimer"',
    titleEn: 'Barbie — Mattel (2023) — Global Pink Takeover, 100+ Collabs & "Barbenheimer"',
    brand: 'Barbie (Mattel & Warner Bros.)',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Giải trí & Đồ chơi IP',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2023',
    milestoneYear: 2023,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'IP Ecosystem & Cultural Takeover ("Barbiecore")',
      '100+ Co-branding Partnerships (Airbnb, Zara, Xbox, Aldo)',
      'UGC AI Meme Generator ("This Barbie is a...")',
      'Counter-Programming Synergy ("Barbenheimer")',
    ],
    headlineMetric: 'Doanh thu phòng vé toàn cầu ~1,44 tỷ USD & Chiến dịch đồng thương hiệu phủ khắp 100+ nhãn hàng',
    headlineMetricEn: '$1.44B global box office backed by 100+ brand partnerships and the organic "Barbenheimer" meme wave',
    keyMetrics: [
      { label: 'Doanh thu phòng vé', value: '$1,44 tỷ USD', note: 'Phim doanh thu cao nhất lịch sử Warner Bros. & nữ đạo diễn solo' },
      { label: 'Hợp tác thương hiệu', value: '100+ đối tác', note: 'Từ Airbnb Malibu DreamHouse, Zara, Xbox đến NYX, Burger King' },
      { label: 'Công cụ viral UGC', value: 'AI Selfie Generator', note: 'Trình tạo poster "This Barbie is a..." phủ sóng mạng xã hội' },
    ],
    executiveSummary:
      'Từ một dòng búp bê 64 năm tuổi từng bị chỉ trích vì chuẩn mực hình thể phi thực tế và sụt giảm doanh số, Mattel cùng Warner Bros. biến bộ phim *Barbie* (2023) thành sự kiện văn hóa đại chúng lớn nhất năm. Bằng mạng lưới hơn 100 đối tác đồng thương hiệu, biển quảng cáo màu hồng trơn không chữ và làn sóng meme cộng hưởng "Barbenheimer" (công chiếu cùng ngày với *Oppenheimer*), *Barbie* thu về 1,44 tỷ USD toàn cầu.',
    executiveSummaryEn:
      'Turning a 64-year-old doll IP into a cultural event, Mattel and Warner Bros. orchestrated 100+ brand collabs, minimalist all-pink billboards, and a viral selfie generator—riding "Barbenheimer" to $1.44B globally.',
    contextHtml: `
      <p>Trước năm 2023, búp bê Barbie đối mặt nguy cơ bị Gen Z xem là biểu tượng lỗi thời của quá khứ. Mattel đặt mục tiêu chuyển mình từ nhà sản xuất đồ chơi thuần túy thành tập đoàn quản trị tài sản trí tuệ (IP Entertainment Company).</p>
      <p>Thách thức đặt ra cho chiến dịch ra mắt phim của đạo diễn Greta Gerwig là làm sao thu hút cả trẻ em, người hâm mộ lâu năm lẫn khán giả trưởng thành khó tính — thậm chí cả những người vốn ghét Barbie.</p>
    `,
    insightAnatomy: {
      observation:
        'Sắc hồng rực (Barbie Pink) là tài sản thị giác mạnh đến mức chỉ cần nhìn màu sắc là công chúng nhận ra ngay thương hiệu mà không cần đọc tên.',
      tension:
        'Nếu chỉ chạy trailer phim truyền thống, *Barbie* sẽ bị đóng khung là phim giải trí đơn thuần và khó chạm tới tầng lớp văn hóa đại chúng rộng lớn.',
      consumerTruth:
        'Hãy biến <strong>"Barbie" thành một sân chơi cộng đồng cho mọi người tự định nghĩa bản thân</strong> ("This Barbie is a...") và biến thế giới thực thành không gian phủ hồng để các nhãn hàng khác cùng trả tiền cộng hưởng.',
    },
    cmoDilemma: {
      situationPrompt:
        'Hãng đối thủ đặt lịch chiếu bộ phim lịch sử u tối *Oppenheimer* trùng đúng ngày 21/07/2023 với *Barbie*. Bạn là đội ngũ Marketing Mattel/Warner Bros., bạn xử lý thế nào?',
      options: [
        {
          id: 'A',
          label: 'Hoảng sợ dời lịch chiếu sang tháng khác để tránh cạnh tranh trực tiếp',
          rationale:
            'Đánh mất cơ hội truyền thông đối lập có một không hai trong lịch sử điện ảnh.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Giữ nguyên ngày chiếu, đón nhận trào lưu meme "Barbenheimer" biến hai phim thành combo trải nghiệm cuối tuần và mở rộng 100+ màn hợp tác thương hiệu',
          rationale:
            'Chính xác! Sự đối lập giữa hồng rực và bom nguyên tử tạo ra cơn sốt văn hóa miễn phí, giúp cả hai phim cùng thắng lớn và đưa Barbie đạt mốc 1,44 tỷ USD.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ bán đồ chơi búp bê trong siêu thị, không hợp tác với thời trang hay du lịch',
          rationale:
            'Thu hẹp phạm vi tiếp cận, bỏ lỡ tệp khán giả người lớn chi tiêu cao.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Cỗ máy Marketing Đa kênh "Barbiecore"</h3>
      <ul>
        <li><strong>Co-branding Quy mô Khổng lồ:</strong> Hơn 100 thương hiệu (Zara, Aldo, Airbnb, Xbox, Burger King Brazil...) tự bỏ ngân sách sản xuất bộ sưu tập và quảng bá ăn theo sắc hồng, nhân rộng độ phủ mà Warner Bros. không phải trả toàn bộ hóa đơn.</li>
        <li><strong>AI Selfie Generator:</strong> Công cụ chế ảnh "This Barbie is a..." biến hàng triệu người dùng và người nổi tiếng thành đại sứ lan tỏa miễn phí trước giờ công chiếu.</li>
        <li><strong>OOH Tối giản Tự tin:</strong> Biển quảng cáo ngoài trời chỉ có một nền hồng rực và dòng ngày chiếu nhỏ xíu, chứng minh sức mạnh tuyệt đối của Distinctive Color Asset.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Thu về khoảng <strong>1,44 tỷ USD</strong> phòng vé toàn cầu, trở thành phim ăn khách nhất lịch sử Warner Bros.; CEO Mattel Ynon Kreiz được vinh danh <em>Entertainment Person of the Year</em> tại <strong>Cannes Lions 2024</strong>.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Cảnh báo cho thương hiệu ăn theo:</strong> Thành công của *Barbie* dựa trên di sản nhận diện màu hồng tích lũy suốt 64 năm. Một thương hiệu mới tinh chưa có màu sắc độc quyền nếu làm biển quảng cáo trơn không chữ sẽ chỉ gây lãng phí ngân sách.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bài toán tái sinh IP 64 năm tuổi của Mattel',
        'Slide 2: Sức mạnh của Distinctive Color Asset (Màu hồng Barbie không cần logo)',
        'Slide 3: Mạng lưới 100+ Co-branding Partners & AI Selfie Generator',
        'Slide 4: Hiện tượng "Barbenheimer" — Nghệ thuật biến cạnh tranh thành cộng hưởng',
        'Slide 5: Kết quả $1,44 tỷ USD & Mô hình chuyển dịch từ Đồ chơi sang IP Ecosystem',
      ],
      discussionQuestions: [
        'Vì sao hơn 100 nhãn hàng sẵn sàng tự bỏ tiền chạy chiến dịch "Barbiecore" dù Warner Bros. là bên hưởng lợi lớn nhất ở phòng vé?',
        'Theo bạn, thành công của phim *Barbie* có dễ dàng lặp lại với các thương hiệu đồ chơi khác của Mattel (như Hot Wheels hay Uno) không?',
      ],
      apaReference:
        'Variety, WSJ & Cannes Lions. (2023–2024). How Mattel and Warner Bros. Engineered the $1.44B Barbie Marketing Phenomenon.',
    },
    sources: [
      {
        title: 'Barbie $1.44B Box Office & Cannes Lions Entertainment Honor',
        publisher: 'Variety / Shorty Awards / Cannes Lions',
        year: '2024',
        url: 'https://variety.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 87,
    slug: 'stanley-quencher-2020-2024-doi-tep-phu-nu-tang-doanh-thu-gap-10-lan',
    title: 'Stanley Quencher (2020–2024) — Đổi tệp sang Phụ nữ tăng doanh thu từ ~$70M lên ~$750M',
    titleEn: 'Stanley Quencher (2020–2024) — Pivoting to Women & Scaling Revenue from ~$70M to ~$750M',
    brand: 'Stanley (PMI Worldwide)',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Đồ gia dụng & Thời trang Phụ kiện',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2020 – 2024',
    milestoneYear: 2020,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'STP Market Pivot (Công nhân nam → Phụ nữ hiện đại)',
      'Micro-Influencer Co-validation (The Buy Guide)',
      'Drop & Scarcity Model (Bản giới hạn theo màu Pastel)',
      'Product-as-Fashion Accessory Repositioning',
    ],
    headlineMetric: 'Doanh thu tăng vọt từ ~$70 triệu USD (2019) lên hơn ~$750 triệu USD (2023) nhờ xoay trục tệp khách hàng nữ',
    headlineMetricEn: 'Annual revenue surged from ~$70M (2019) to over ~$750M (2023) by pivoting a rugged outdoor brand to female consumers',
    keyMetrics: [
      { label: 'Bứt phá doanh thu', value: '$70M → $750M+', note: 'Tăng trưởng hơn 10 lần chỉ trong 4 năm (CNBC / NYT)' },
      { label: 'Điểm bùng phát', value: 'The Buy Guide', note: '3 nữ blogger Utah tự đặt sỉ 5.000 chiếc và bán hết veo trong vài ngày' },
      { label: 'Kiến trúc sư trưởng', value: 'Terence Reilly', note: 'Cựu lãnh đạo Crocs gia nhập làm Chủ tịch Stanley năm 2020' },
    ],
    executiveSummary:
      'Suốt hơn 100 năm từ 1913, Stanley gắn liền với bình giữ nhiệt màu xanh rêu thô kệch cho công nhân xây dựng và dân cắm trại nam. Mẫu ly Quencher 40oz ra mắt năm 2016 từng ế ẩm đến mức suýt bị khai tử năm 2019 — cho tới khi nhóm blogger nữ *The Buy Guide* ở Utah chứng minh phụ nữ cực kỳ mê chiếc ly có quai cầm vừa hốc để ly xe hơi. Chủ tịch mới Terence Reilly (cựu sếp Crocs) lập tức xoay trục STP, đổi sang bảng màu Pastel và biến bình giữ nhiệt thành phụ kiện thời trang gây sốt toàn cầu.',
    executiveSummaryEn:
      'Founded in 1913 for blue-collar workers, Stanley nearly discontinued its 40oz Quencher in 2019 until Utah bloggers The Buy Guide proved massive female demand. President Terence Reilly pivoted to pastel drops, scaling revenue from ~$70M to ~$750M+.',
    contextHtml: `
      <p>Năm 2019, doanh thu của Stanley đi ngang quanh mức 70 triệu USD/năm. Dòng ly giữ nhiệt 40oz Quencher ra mắt trước đó bị xem là thất bại vì quá cồng kềnh đối với dân leo núi truyền thống, khiến hãng ngừng tiếp thị và tính chuyện bỏ mẫu.</p>
      <p>Nhưng 3 người phụ nữ đứng sau trang blog mua sắm *The Buy Guide* ở Utah lại phát hiện chiếc ly này giải quyết đúng nhu cầu uống đủ nước cả ngày của các bà mẹ và dân văn phòng nữ.</p>
    `,
    insightAnatomy: {
      observation:
        'Khi *The Buy Guide* thuyết phục Stanley cho mua sỉ 5.000 chiếc Quencher để bán cho độc giả nữ của mình, toàn bộ lô hàng cháy sạch chỉ trong vài ngày.',
      tension:
        'Đội ngũ cũ của Stanley giữ định kiến thương hiệu trăm năm là "đồ cho đàn ông đi rừng", suýt bỏ qua một mỏ vàng tăng trưởng gấp 10 lần.',
      consumerTruth:
        'Người phụ nữ hiện đại không mua "bình đựng nước công trường" — họ mua một <strong>phụ kiện phong cách sống (Lifestyle Accessory) đồng màu với trang phục tập gym, móng tay và nội thất xe hơi</strong>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là Terence Reilly, tân Chủ tịch Stanley năm 2020. Nhóm blogger nữ *The Buy Guide* chứng minh Quencher bán cực chạy cho phụ nữ, nhưng ban quản trị cũ lo ngại việc làm bình màu hồng Pastel sẽ làm mất chất "đàn ông thép" trăm năm của hãng. Bạn chọn hướng nào?',
      options: [
        {
          id: 'A',
          label: 'Khai tử mẫu Quencher để giữ hình ảnh thuần túy dành cho thợ xây và thợ săn nam',
          rationale:
            'Giữ được bản sắc cũ nhưng tự đóng sập cánh cửa thị trường tỷ đô rộng lớn hơn nhiều.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Chính thức hợp tác cùng The Buy Guide, giữ nguyên di sản bền bỉ (bằng chứng vụ cháy xe vẫn còn đá) nhưng mở rộng sang bảng màu Pastel và mô hình "Drop" giới hạn như sneaker',
          rationale:
            'Chính xác! Áp dụng đúng bài học từ Crocs, Terence Reilly đã đưa doanh thu Stanley từ ~$70M lên ~$750M+ chỉ trong 4 năm.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá 50% chiếc bình màu xanh rêu cũ để bán thanh lý cho phụ nữ',
          rationale:
            'Giá rẻ và màu thô không đáp ứng được nhu cầu thẩm mỹ thời trang của tệp khách hàng mới.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Đòn bẩy Biến Bình Giữ Nhiệt thành Phụ kiện Thời trang</h3>
      <ul>
        <li><strong>Lắng nghe Tín hiệu Thị trường (Market-led Pivot):</strong> Thay vì áp đặt định kiến cũ, Stanley tin vào dữ liệu bán hết 5.000 chiếc của <em>The Buy Guide</em> để mở rộng kênh Affiliate &amp; Influencer nữ.</li>
        <li><strong>Color-Drop Scarcity:</strong> Hợp tác Target, Starbucks tung các phiên bản màu Pastel giới hạn (hồng phấn, tím oải hương...), kích thích hành vi sưu tầm nhiều chiếc thay vì chỉ mua 1 cái dùng 10 năm.</li>
        <li><strong>Bằng chứng Chất lượng Đỉnh cao:</strong> Tận dụng video TikTok chiếc xe hơi bị cháy rụi nhưng bình Stanley bên trong vẫn còn nguyên đá lạnh để tặng hẳn xe mới cho chủ nhân — củng cố niềm tin sản phẩm bền vượt trội.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Doanh thu hàng năm của Stanley bùng nổ từ khoảng <strong>70 triệu USD (2019) lên hơn 750 triệu USD (2023)</strong> (theo CNBC &amp; New York Times), trở thành hiện tượng bán lẻ đình đám nhất trên TikTok.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học phản biện về Chu kỳ Hype:</strong> Mô hình tạo khan hiếm màu sắc giúp tăng mạnh tần suất mua lặp lại, nhưng cũng đối mặt rủi ro bão hòa xu hướng (fad fatigue) và tranh cãi môi trường khi khách hàng tích trữ hàng chục chiếc bình tái sử dụng trong tủ.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Stanley 1913–2019 — Thương hiệu trăm năm dậm chân ở mức $70M',
        'Slide 2: Bước ngoặt 5.000 chiếc bình của 3 bà mẹ blogger Utah (The Buy Guide)',
        'Slide 3: Cú xoay trục STP của Terence Reilly — Từ công cụ thợ xây sang phụ kiện thời trang',
        'Slide 4: Mô hình "Sneaker Drop" màu Pastel & Cú hích TikTok cháy xe còn đá',
        'Slide 5: Doanh thu $750M+ và rủi ro bão hòa xu hướng sưu tầm bình nước',
      ],
      discussionQuestions: [
        'Làm thế nào một thương hiệu di sản lâu đời có thể mở rộng sang tệp khách hàng hoàn toàn mới mà không làm mất đi giá trị cốt lõi (độ bền) của sản phẩm?',
        'Theo bạn, cơn sốt Stanley Quencher là xu hướng ngắn hạn (fad) hay một sự thay đổi hành vi tiêu dùng dài hạn?',
      ],
      apaReference:
        'CNBC & The New York Times. (2023–2024). How Stanley Transformed a 100-Year-Old Thermos Brand from $70M to $750M.',
    },
    sources: [
      {
        title: 'How the Stanley Quencher Went From Flop to $750M Viral Phenomenon',
        publisher: 'CNBC / U.S. Chamber of Commerce',
        year: '2024',
        url: 'https://www.cnbc.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 88,
    slug: 'gap-logo-redesign-2010-tham-hoa-doi-logo-ton-tai-dung-6-ngay',
    title: 'Gap Logo Redesign (2010) — Thảm họa Đổi Logo tồn tại đúng 6 ngày',
    titleEn: 'Gap Logo Redesign (2010) — The 6-Day Rebranding Disaster ("Gapgate")',
    brand: 'Gap',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Thời trang & Bán lẻ',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: 'Tháng 10/2010',
    milestoneYear: 2010,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Brand Equity & Heritage Preservation',
      'Rebranding Rollout Governance Failure',
      'Panic Crowdsourcing Backfire',
      'Distinctive Brand Assets',
    ],
    headlineMetric: 'Thay logo hộp xanh 20 năm tuổi trong đêm, vấp bão chê bai và phải thu hồi quay về logo cũ sau đúng 6 ngày',
    headlineMetricEn: 'Replaced its 20-year blue-box logo overnight without context; forced to revert just 6 days later amid viral backlash',
    keyMetrics: [
      { label: 'Tuổi thọ logo mới', value: 'Đúng 6 ngày', note: 'Thay khoảng 04–06/10/2010, thu hồi ngày 11–12/10/2010' },
      { label: 'Agency thực hiện', value: 'Laird + Partners', note: 'Chuyển từ hộp xanh serif kinh điển sang chữ Helvetica "gap" + ô vuông nhỏ' },
      { label: 'Hệ quả quản trị', value: 'Mất ghế lãnh đạo', note: 'Chủ tịch Gap Bắc Mỹ Marka Hansen từ chức không lâu sau đó' },
    ],
    executiveSummary:
      'Tháng 10/2010, hãng thời trang Gap bất ngờ âm thầm thay thế chiếc logo hộp xanh dương đậm 20 năm tuổi bằng dòng chữ thường Helvetica "gap" kèm một ô vuông gradient nhỏ lơ lửng góc chữ p. Không chiến dịch giải thích, không cải tiến sản phẩm đi kèm, thiết kế lạc quẻ này bị cộng đồng mạng chế giễu dữ dội đến mức Gap phải hoảng loạn kêu gọi dân mạng tự thiết kế hộ rồi âm thầm quay về logo cũ chỉ sau 6 ngày.',
    executiveSummaryEn:
      'In October 2010, Gap quietly replaced its iconic 20-year navy-blue box logo with lowercase Helvetica and a tiny gradient square. After fierce backlash and a panicked crowdsourcing misstep, Gap reverted to the original logo in just 6 days.',
    contextHtml: `
      <p>Sau giai đoạn doanh số sụt giảm hậu khủng hoảng 2008, ban lãnh đạo Gap muốn chứng tỏ thương hiệu đang "hiện đại, trẻ trung hơn" so với hình ảnh thời trang thập niên 90.</p>
      <p>Tuy nhiên, thay vì cải tổ chất lượng quần áo, phom dáng hay trải nghiệm cửa hàng, họ chọn cách thay đổi logo trên website ngay trong đêm mà không hề tham khảo hay báo trước cho khách hàng trung thành.</p>
    `,
    insightAnatomy: {
      observation:
        'Logo hộp xanh chữ serif của Gap chứa đựng ký ức văn hóa của cả một thế hệ, trong khi logo mới trông giống một mẫu PowerPoint làm vội trên font Helvetica đại trà.',
      tension:
        'Khi doanh nghiệp gặp khó khăn về sản phẩm và doanh số, ban lãnh đạo thường mắc ảo tưởng rằng chỉ cần "đổi áo logo" là khách hàng sẽ tự động thấy thương hiệu mới mẻ.',
      consumerTruth:
        '<strong>Khách hàng coi biểu tượng thương hiệu lâu năm là một phần ký ức chung của họ</strong>; thay đổi đột ngột mà không có câu chuyện chiến lược rõ ràng sẽ bị xem là hành động xóa bỏ di sản.',
    },
    cmoDilemma: {
      situationPrompt:
        'Sau khi tung logo mới lên website được 48 giờ, hàng chục nghìn bình luận phẫn nộ và tài khoản Twitter nhại lại xuất hiện. Bạn là lãnh đạo Gap lúc đó, bạn xử lý khủng hoảng thế nào?',
      options: [
        {
          id: 'A',
          label: 'Đăng bài kêu gọi cộng đồng mạng gửi mẫu thiết kế logo khác (Crowdsourcing) như một cách chữa cháy lúng túng',
          rationale:
            'Đây là sai lầm kép của Gap năm 2010: vừa tỏ ra thiếu định hướng chiến lược, vừa chọc giận giới thiết kế chuyên nghiệp trước khi vẫn phải quay về logo cũ sau 6 ngày.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Không bao giờ đổi logo khi chưa thử nghiệm thị trường và chưa có cuộc cải tổ sản phẩm/câu chuyện thương hiệu tương xứng',
          rationale:
            'Bài học phòng ngừa tốt nhất: Nhận diện chỉ là lớp vỏ, phải đi cùng thay đổi thực chất và lộ trình truyền thông giải thích rõ ràng.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Khóa bình luận trên toàn bộ mạng xã hội trong 6 tháng',
          rationale:
            'Không ngăn được làn sóng chế giễu lan truyền bên ngoài kênh chính thức và làm trầm trọng thêm khủng hoảng PR.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Bài học Đắt giá từ "Gapgate"</h3>
      <ul>
        <li><strong>Đổi vỏ không cứu được ruột:</strong> Nếu quần áo chưa hấp dẫn hơn, thay logo chỉ khiến khách hàng nhận ra sự bế tắc của doanh nghiệp.</li>
        <li><strong>Im lặng là tự sát khi Rebrand:</strong> Một thương hiệu đại chúng thay đổi di sản 20 năm nhưng không có lấy một thông cáo hay câu chuyện chuyển giao để dẫn dắt cảm xúc công chúng.</li>
        <li><strong>Sai lầm Crowdsourcing chữa cháy:</strong> Kêu gọi công chúng thiết kế lại logo giữa cơn bão chỉ trích cho thấy chính ban lãnh đạo cũng không tin vào chiến lược của mình.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Logo mới bị khai tử sau đúng <strong>6 ngày</strong> tồn tại (10/2010); ước tính tổn thất chi phí thiết kế, vận hành và thiệt hại uy tín lên tới hàng chục triệu USD (một số phân tích ước lượng tổng tác động ~100 triệu USD), kèm việc Chủ tịch Gap Bắc Mỹ Marka Hansen rời vị trí sau đó (theo AdAge &amp; The Branding Journal).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Đối chiếu Tropicana (2009) &amp; Gap (2010):</strong> Hai vụ việc cách nhau chỉ hơn 1 năm đã trở thành cặp bài học kinh điển cảnh tỉnh mọi CMO: <em>Không bao giờ được đánh đổi tài sản nhận diện tích lũy nhiều thập kỷ lấy một thiết kế tối giản vô hồn trên màn hình họp nội bộ.</em></p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh Gap 2010 & Ảo tưởng "Đổi logo để trông hiện đại hơn"',
        'Slide 2: So sánh Logo hộp xanh 1990 vs. Logo Helvetica "gap" 2010',
        'Slide 3: Diễn biến 6 ngày bão tố & Sai lầm chữa cháy bằng Crowdsourcing',
        'Slide 4: 4 nguyên tắc vàng trước khi quyết định Rebrand thương hiệu lâu đời',
      ],
      discussionQuestions: [
        'Tại sao những thương hiệu như Airbnb hay Mastercard đổi logo thành công, còn Gap 2010 lại sụp đổ chỉ trong 6 ngày?',
        'Khi nào một doanh nghiệp thực sự nên đổi logo, và khi nào chỉ nên giữ nguyên logo để tập trung cải thiện sản phẩm?',
      ],
      apaReference:
        'Advertising Age & The Branding Journal. (2010). Gap’s 6-Day Logo Redesign Disaster & Lessons in Brand Equity.',
    },
    sources: [
      {
        title: 'Gap Logo Redesign Disaster: Why It Lasted Only 6 Days',
        publisher: 'The Branding Journal / AdAge',
        year: '2010',
        url: 'https://www.thebrandingjournal.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 89,
    slug: 'google-glass-2013-2015-that-bai-nguyen-mau-1500-usd-thieu-chap-nhan-xa-hoi',
    title: 'Google Glass (2013–2015) — Thất bại khi bán nguyên mẫu $1.500 thiếu sự chấp nhận xã hội',
    titleEn: 'Google Glass (2013–2015) — $1,500 Prototype Launch & Social Privacy Backlash',
    brand: 'Google (Google X)',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Công nghệ & Phần cứng',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '2013 – 2015',
    milestoneYear: 2013,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Technology Adoption Lifecycle (The Chasm / Early Majority)',
      'Social Acceptance & Privacy Friction ("Glasshole")',
      'Premature Commercialization of Beta Hardware ($1.500)',
      'B2C Failure → B2B Enterprise Pivot',
    ],
    headlineMetric: 'Bán bản thử nghiệm giá $1.500 nhưng bị cấm tại quán bar/rạp phim và phải khai tử bản tiêu dùng vào 01/2015',
    headlineMetricEn: 'Priced a beta prototype at $1,500 only to trigger privacy bans ("Glasshole" stigma) and halt consumer sales in Jan 2015',
    keyMetrics: [
      { label: 'Giá bán Explorer', value: '$1.500 USD', note: 'Đắt đỏ nhưng pin yếu, nóng máy và thiếu tính năng thiết yếu' },
      { label: 'Rào cản văn hóa', value: 'Nỗi sợ quay lén', note: 'Bị cấm tại hàng loạt nhà hàng, rạp chiếu phim, sòng bạc' },
      { label: 'Đóng cửa bản B2C', value: 'Tháng 01/2015', note: 'Ngừng bán bản Explorer, sau đó chuyển hướng sang Enterprise' },
    ],
    executiveSummary:
      'Được trình diễn ngoạn mục bằng màn nhảy dù trực tiếp tại Google I/O 2012, kính thông minh Google Glass từng được kỳ vọng thay thế smartphone. Thế nhưng khi mở bán chương trình Explorer giá $1.500 năm 2013, sản phẩm lại vấp phải làn sóng tẩy chay xã hội vì gắn camera ngay trước mắt gây sợ hãi bị quay lén (sản sinh từ lóng "Glasshole"), kèm pin kém và công dụng mờ nhạt — buộc Google phải ngừng bán bản tiêu dùng vào tháng 01/2015.',
    executiveSummaryEn:
      'Hyped as the future beyond smartphones, the $1,500 Google Glass Explorer Edition collided with social privacy fears, venue bans, the "Glasshole" stigma, and weak battery/utility—forcing Google to halt consumer sales in January 2015.',
    contextHtml: `
      <p>Google Glass là sản phẩm tham vọng từ phòng thí nghiệm Google X: một chiếc kính có màn hình lăng kính nhỏ và camera gắn gọng giúp chụp ảnh, chỉ đường và đọc thông báo rảnh tay.</p>
      <p>Sai lầm nằm ở cách tung sản phẩm ra thị trường: dù mới ở trạng thái nguyên mẫu thử nghiệm (beta), Google lại thổi phồng truyền thông như một biểu tượng tương lai xa xỉ giá $1.500.</p>
    `,
    insightAnatomy: {
      observation:
        'Người đeo Google Glass có thể ra lệnh chụp ảnh, quay phim chỉ bằng cái nháy mắt hoặc giọng nói nhỏ khiến người đối diện không biết mình có đang bị ghi hình bí mật hay không.',
      tension:
        'Các kỹ sư tại Thung lũng Silicon say mê sức mạnh công nghệ rảnh tay mà quên mất chuẩn mực giao tiếp xã hội: con người cần cảm giác an toàn và riêng tư khi trò chuyện trực tiếp.',
      consumerTruth:
        'Một thiết bị đeo trên khuôn mặt không chỉ giải quyết bài toán công nghệ cho người đeo, mà còn phải vượt qua <strong>bài kiểm tra chấp nhận xã hội (Social Acceptability)</strong> của những người xung quanh.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 2013, bạn là Giám đốc Sản phẩm/Marketing Google Glass. Sản phẩm mới hoàn thiện ở mức nguyên mẫu (pin chưa tới 1 ngày, thiết kế cục mịch, camera chưa có đèn báo quay rõ ràng). Bạn tung ra thị trường thế nào?',
      options: [
        {
          id: 'A',
          label: 'Thổi phồng truyền thông đại chúng và mở bán bản Explorer giá $1.500 cho nhóm người tiên phong đeo ra đường hàng ngày',
          rationale:
            'Đây chính là lựa chọn năm 2013: kỳ vọng cao gặp phần cứng chưa chín muồi và nỗi sợ bị quay lén, tạo ra định kiến "Glasshole" giết chết sản phẩm B2C vào 01/2015.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Triển khai thử nghiệm kín tại môi trường công nghiệp/kho vận/y tế (nơi cần làm việc rảnh tay và không vướng riêng tư nơi công cộng) trước khi nghĩ tới người tiêu dùng',
          rationale:
            'Thực tế sau thất bại B2C, Google đã phải xoay trục sang Glass Enterprise Edition và tìm thấy giá trị thật trong nhà máy, bệnh viện.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Ép các quán bar và nhà hàng phải cho phép người đeo kính vào cửa',
          rationale:
            'Đi ngược quyền riêng tư của địa điểm tư nhân và càng kích động sự tẩy chay của công chúng.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4 Nguyên nhân Khiến Google Glass B2C Sụp đổ</h3>
      <ul>
        <li><strong>Thiếu Chấp nhận Xã hội (Social Friction):</strong> Camera ngay tầm mắt tạo ra thuật ngữ miệt thị <em>"Glasshole"</em> và lệnh cấm ở quán bar, rạp phim.</li>
        <li><strong>Bẫy Over-hype Nguyên mẫu $1.500:</strong> Giá cao ngất ngưởng nhưng pin nhanh hết, máy nóng và màn hình gây mỏi mắt.</li>
        <li><strong>Không có "Killer Use Case" cho số đông:</strong> Việc rút điện thoại từ túi quần mất 2 giây vốn đã quá tiện lợi so với việc đeo chiếc kính kỳ quặc lên mặt.</li>
        <li><strong>Bắt tay Thời trang quá muộn:</strong> Khi đã mang tiếng xấu công nghệ dị biệt, việc hợp tác nhà thiết kế gọng kính sau đó không cứu nổi hình ảnh.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tháng <strong>01/2015</strong>, Google chính thức ngừng bán Google Glass bản tiêu dùng (Explorer Program) và chuyển dự án ra khỏi Google X, sau đó tái định vị hẹp sang phiên bản doanh nghiệp <em>Glass Enterprise Edition</em> (theo NYT, Forbes &amp; The Guardian).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Kỷ nguyên Kính AI hiện đại:</strong> Thất bại của Google Glass năm 2013–2015 đã dạy cho các thế hệ sau (như Ray-Ban Meta) bài học sống còn: phải ngụy trang công nghệ vào gọng kính thời trang bình thường, có đèn LED báo hiệu khi quay phim rõ ràng và mức giá phổ thông.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Màn ra mắt nhảy dù Google I/O 2012 & Kỳ vọng thay thế smartphone',
        'Slide 2: Cú va chạm thực tế 2013 — Giá $1.500 cho phần cứng chưa hoàn thiện',
        'Slide 3: Khủng hoảng Chấp nhận Xã hội & Nỗi sợ quay lén ("Glasshole")',
        'Slide 4: Đóng cửa B2C (01/2015) & Cú xoay trục sang B2B Enterprise',
        'Slide 5: So sánh Google Glass (2013) vs. Kính thông minh thời trang hiện nay',
      ],
      discussionQuestions: [
        'Tại sao một công nghệ vượt trội về mặt kỹ thuật vẫn có thể thất bại hoàn toàn nếu vi phạm chuẩn mực giao tiếp xã hội (Social Norms)?',
        'Theo bạn, nếu Google tung Google Glass vào môi trường B2B (bác sĩ, kỹ sư nhà máy) ngay từ đầu năm 2013, số phận thương hiệu sẽ khác thế nào?',
      ],
      apaReference:
        'The New York Times & Forbes. (2015). Why Google Glass Failed as a Consumer Product and Pivoted to Enterprise.',
    },
    sources: [
      {
        title: 'Why Google Glass Broke Down: Privacy, Price & Social Friction',
        publisher: 'The New York Times / Forbes',
        year: '2015',
        url: 'https://www.nytimes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
