import type { MarketingCaseStudy } from '../../types';

export const classicsBatch8ACases: MarketingCaseStudy[] = [
  {
    id: 70,
    slug: 'de-beers-1947-a-diamond-is-forever-tao-chuan-muc-cau-hon',
    title: 'De Beers (1947) — "A Diamond Is Forever": Kiến tạo chuẩn mực nhẫn cầu hôn kim cương toàn cầu',
    titleEn: 'De Beers (1947) — "A Diamond Is Forever": Engineering the Global Diamond Engagement Tradition',
    brand: 'De Beers',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Thời trang & Thể thao',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '1947 – 1999',
    milestoneYear: 1947,
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'Cultural Norm Engineering (Kiến tạo chuẩn mực xã hội)',
      'Secondary Market Prevention (Chống bán lại)',
      'Emotional Anchoring (Slogan #1 thế kỷ 20)',
      'Salary Anchoring Rule (Quy tắc 1–2 tháng lương)',
    ],
    headlineMetric: 'Đưa tỷ lệ cô dâu Mỹ đeo nhẫn đính hôn kim cương lên >80% & Slogan #1 thế kỷ 20 (AdAge)',
    headlineMetricEn: 'Drove US diamond engagement ring adoption past 80% & named #1 slogan of the 20th century (AdAge)',
    keyMetrics: [
      { label: 'Slogan lịch sử', value: 'Năm 1947', note: 'Copywriter Frances Gerety (N.W. Ayer) sáng tác trong một đêm' },
      { label: 'Thay đổi văn hóa', value: '>80% cô dâu Mỹ', note: 'Biến nhẫn kim cương từ xa xỉ phẩm hiếm thành chuẩn mực cầu hôn' },
      { label: 'Vinh danh', value: '#1 Thế kỷ 20', note: 'Advertising Age bình chọn khẩu hiệu quảng cáo xuất sắc nhất (1999)' },
    ],
    executiveSummary:
      'Sau Đại suy thoái và Thế chiến II, doanh số kim cương sụt giảm nghiêm trọng và bị đe dọa bởi thị trường bán lại đồ cũ. De Beers cùng agency N.W. Ayer (và copywriter Frances Gerety năm 1947) đã gắn chặt viên đá carbon với tình yêu vĩnh cửu qua câu khẩu hiệu "A Diamond Is Forever" — biến nhẫn kim cương thành nghi thức cầu hôn bắt buộc và ngăn người mua bán lại.',
    executiveSummaryEn:
      'Facing post-war slumps and resale threats, De Beers and N.W. Ayer copywriter Frances Gerety coined "A Diamond Is Forever" in 1947—fusing diamonds with eternal romance and making resale emotionally unthinkable.',
    contextHtml: `
      <p>Đầu thế kỷ 20, phần lớn nhẫn đính hôn tại Mỹ không hề có kim cương, và kim cương bị xem là món trang sức phô trương của giới siêu giàu. Đáng lo ngại hơn với tập đoàn khai thác De Beers: nếu người dân mua kim cương rồi đem bán lại trên thị trường thứ cấp, nguồn cung dồi dào sẽ làm sụp đổ giá trị độc quyền của họ.</p>
    `,
    insightAnatomy: {
      observation:
        'Các chàng trai trẻ muốn chứng tỏ tình yêu và năng lực tài chính với bạn gái nhưng không biết thước đo nào được xã hội công nhận.',
      tension:
        'Nếu coi kim cương là món đồ đầu tư tài chính, người ta sẽ bán lại khi chia tay hoặc cần tiền; còn nếu coi là trang sức thông thường thì dễ bị cắt giảm khi kinh tế khó khăn.',
      consumerTruth:
        'Chỉ có một thứ không bao giờ được đem ra định giá bán lại: <strong>ký ức tình yêu vĩnh cửu</strong>. Khi viên kim cương trở thành hiện thân vật lý của lời thề trọn đời, việc bán lại nó trở thành điều cấm kỵ về mặt cảm xúc.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 1947, doanh số kim cương ảm đạm vì bị coi là xa xỉ phẩm không thiết yếu. Bạn là giám đốc sáng tạo N.W. Ayer phụ trách chiến dịch cho De Beers, bạn chọn góc tiếp cận nào?',
      options: [
        {
          id: 'A',
          label: 'Quảng cáo giảm giá kim cương 30% và nhấn mạnh "có thể bán lại giữ giá"',
          rationale:
            'Kích thích thị trường mua đi bán lại đồ cũ, tự phá hủy nhu cầu mua kim cương mới từ De Beers.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Gắn chặt kim cương với nghi thức cầu hôn và thông điệp "A Diamond Is Forever" — một viên đá vĩnh cửu không bao giờ bán lại, kết hợp quy tắc neo giá theo tháng lương',
          rationale:
            'Chính xác! Slogan năm 1947 của Frances Gerety kết hợp chiến dịch đặt sản phẩm trên phim Hollywood đã biến nhẫn kim cương thành chuẩn mực văn hóa suốt thế kỷ 20.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ bán kim cương cho nam giới làm khuy măng-sét công sở',
          rationale:
            'Dung lượng thị trường quá nhỏ so với nghi thức hôn nhân đại chúng.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Đòn bẩy Kiến tạo Văn hóa Tiêu dùng</h3>
      <ul>
        <li><strong>Emotional Lock-In ("A Diamond Is Forever", 1947):</strong> Đóng khung viên kim cương là vật gia bảo vĩnh cửu, triệt tiêu động lực bán lại đồ cũ.</li>
        <li><strong>Hollywood & PR Seeding:</strong> Cho các minh tinh Hollywood mượn kim cương dự sự kiện và đưa tin rầm rộ về lễ đính hôn của người nổi tiếng.</li>
        <li><strong>Price Anchoring (Quy tắc 1–2 tháng lương):</strong> Gợi ý một tiêu chuẩn chi tiêu xã hội cho nam giới khi chọn mua nhẫn cầu hôn.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đưa tỷ lệ cô dâu Mỹ đeo nhẫn đính hôn kim cương lên hơn 80% vào cuối thế kỷ 20 và được <em>Advertising Age</em> vinh danh là <strong>Slogan số 1 thế kỷ 20</strong> năm 1999.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Góc nhìn Phản biện Hiện đại:</strong> Bước sang thế kỷ 21, chiến dịch này cũng đối mặt với sự giám sát gắt gao về đạo đức nguồn gốc ("Kim cương máu") và sự trỗi dậy của kim cương nhân tạo (Lab-grown Diamonds) từ Gen Z — nhắc nhở rằng ngay cả chuẩn mực văn hóa mạnh nhất cũng phải thích nghi với giá trị minh bạch mới.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bài toán kép của De Beers 1947 — Sụt giảm hậu chiến & Nguy cơ thị trường bán lại',
        'Slide 2: Frances Gerety & Khoảnh khắc ra đời "A Diamond Is Forever"',
        'Slide 3: Tại sao câu slogan này triệt tiêu hoàn toàn động lực bán lại kim cương?',
        'Slide 4: Hollywood Seeding & Quy tắc neo giá theo tháng lương',
        'Slide 5: Phản biện thế kỷ 21 — Lab-grown Diamonds & Tính bền vững',
      ],
      discussionQuestions: [
        'Phân tích hai tầng mục tiêu (Cảm xúc & Kinh tế) ẩn sau câu khẩu hiệu 4 từ "A Diamond Is Forever"?',
        'Kể tên một nghi thức tiêu dùng hiện đại khác cũng được kiến tạo bởi Marketing (ví dụ: ngày Độc thân 11/11, Black Friday, Valentine)?',
      ],
      apaReference:
        'Advertising Age & Epstein, E. J. (1982/1999). Have You Ever Tried to Sell a Diamond? & Top Slogans of the 20th Century.',
    },
    sources: [
      {
        title: 'De Beers "A Diamond Is Forever" — #1 Advertising Slogan of the 20th Century',
        publisher: 'Advertising Age / The Atlantic',
        year: '1999',
        url: 'https://adage.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 71,
    slug: 'volkswagen-beetle-1959-think-small-ddb-bill-bernbach',
    title: 'Volkswagen Beetle (1959) — "Think Small": Chiến dịch Quảng cáo Số 1 Thế kỷ 20 của DDB',
    titleEn: 'Volkswagen Beetle (1959) — "Think Small": DDB’s Radical Honesty Named #1 Campaign of the 20th Century',
    brand: 'Volkswagen',
    countryOrRegion: 'Đức & Mỹ',
    industry: 'Bán lẻ & TMĐT',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '1959 – 1970',
    milestoneYear: 1959,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'The Creative Revolution (Bill Bernbach / DDB)',
      'Turning Weakness into Strength (Think Small & Lemon)',
      'Minimalist Layout & White Space',
      'Conversational Honesty (Tôn trọng trí tuệ người đọc)',
    ],
    headlineMetric: 'Xếp hạng #1 Chiến dịch Quảng cáo xuất sắc nhất Thế kỷ 20 (Advertising Age, 1999)',
    headlineMetricEn: 'Ranked #1 Advertising Campaign of the 20th Century by Advertising Age (1999)',
    keyMetrics: [
      { label: 'Agency sáng tạo', value: 'DDB (1959)', note: 'Bill Bernbach, Art Director Helmut Krone & Copywriter Julian Koenig' },
      { label: 'Bố cục đột phá', value: 'Ảnh nhỏ + Nền trắng', note: 'Ảnh đen trắng chiếc Beetle nhỏ xíu giữa trang báo trắng mênh mông' },
      { label: 'Vinh danh', value: '#1 Thế kỷ 20', note: 'Mở màn cuộc Cách mạng Sáng tạo (Creative Revolution) ngành quảng cáo' },
    ],
    executiveSummary:
      'Cuối thập niên 1950, giữa nước Mỹ cuồng những chiếc ô tô khổng lồ mạ chrome bóng loáng, Volkswagen Beetle trông nhỏ bé, kỳ cục và mang xuất thân từ Đức hậu Thế chiến. Thay vì che giấu, agency DDB (Bill Bernbach) đặt một bức ảnh đen trắng nhỏ xíu giữa trang giấy trắng tinh kèm dòng tiêu đề 2 từ "Think Small" — khai sinh kỷ nguyên quảng cáo hiện đại trung thực và hóm hỉnh.',
    executiveSummaryEn:
      'In late-1950s America obsessed with giant chrome cruisers, DDB turned the tiny German Beetle’s flaws into charm—placing a tiny black-and-white photo in vast white space under the headline "Think Small," sparking advertising’s Creative Revolution.',
    contextHtml: `
      <p>Thập niên 1950 tại Mỹ, các hãng xe Detroit (GM, Ford, Chrysler) chạy đua sản xuất những chiếc xe dài thượt, đuôi cá lớn, ngốn xăng như biểu tượng của sự giàu sang. Trong bối cảnh đó, chiếc Volkswagen Beetle nhỏ xíu, dáng tròn như con bọ và có nguồn gốc sản xuất tại Đức gần như bị coi là "không thể bán nổi" ở thị trường Mỹ.</p>
    `,
    insightAnatomy: {
      observation:
        'Quảng cáo ô tô thời đó luôn dùng hình vẽ minh họa tô hồng chiếc xe thật lớn, thật bóng bẩy kèm những lời tâng bốc sáo rỗng khiến người đọc bắt đầu hoài nghi.',
      tension:
        'Người tiêu dùng thông minh mệt mỏi với sự phô trương và chi phí xăng dầu, sửa chữa tốn kém của xe cỡ lớn, nhưng lại ngại bị chê "nghèo" nếu mua xe nhỏ.',
      consumerTruth:
        'Sự trung thực tự giễu ("Đúng, xe chúng tôi nhỏ, thậm chí chiếc bị xước sơn gọi là Lemon") khiến người đọc cảm thấy được tôn trọng trí tuệ — biến việc lái xe nhỏ tiết kiệm xăng thành biểu tượng của <strong>sự thông minh và không chạy theo đám đông</strong>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 1959, bạn là đội ngũ sáng tạo DDB được giao nhiệm vụ bán chiếc VW Beetle nhỏ bé cho người Mỹ đang mê xe lớn. Bạn chọn cách thể hiện nào trên trang báo in?',
      options: [
        {
          id: 'A',
          label: 'Chụp góc cận cảnh thật to để chiếc xe trông đồ sộ hơn thực tế và dùng màu sắc sặc sỡ như xe Detroit',
          rationale:
            'Cố giả làm thứ mình không phải sẽ bị khách hàng phát hiện ngay khi ra showroom và thua trong cuộc chơi của các hãng Mỹ.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Đặt bức ảnh đen trắng chiếc Beetle nhỏ xíu giữa nền trắng mênh mông với tiêu đề "Think Small", viết nội dung ngắn gọn trung thực về lợi ích đỗ xe dễ và ít tốn xăng',
          rationale:
            'Chính xác! Bố cục tối giản cực đoan khiến trang quảng cáo nổi bật tuyệt đối khi lật tạp chí, và giọng văn trung thực mở màn cho "Cuộc cách mạng Sáng tạo" toàn ngành.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ liệt kê bảng thông số động cơ phía sau xe',
          rationale:
            'Khô khan và không phá bỏ được định kiến văn hóa về kích thước xe.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Di sản Bất hủ của DDB & Bill Bernbach</h3>
      <ul>
        <li><strong>Visual Disruption (Khoảng trắng quyền lực):</strong> Lần đầu tiên quảng cáo báo chí dùng ảnh chụp thật đen trắng kích thước nhỏ trên nền trắng rộng lớn thay vì tranh vẽ màu mè.</li>
        <li><strong>Honesty & Self-Deprecation:</strong> Tiếp nối <em>"Think Small"</em> là mẫu quảng cáo huyền thoại <em>"Lemon"</em> — thừa nhận thẳng một chiếc xe bị lỗi nhỏ ở khâu kiểm định nên bị giữ lại nhà máy, chứng minh kỷ luật chất lượng nghiêm ngặt của Đức.</li>
        <li><strong>Art + Copy Synergy:</strong> Lần đầu tiên Art Director (Helmut Krone) và Copywriter (Julian Koenig) ngồi cùng bàn làm việc như một cặp bài trùng sáng tạo.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đưa Volkswagen Beetle trở thành mẫu xe nhập khẩu bán chạy hàng đầu tại Mỹ và được <em>Advertising Age</em> bình chọn là <strong>Chiến dịch Quảng cáo Số 1 Thế kỷ 20</strong>.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Copywriter & Designer 2026:</strong> Khi mọi đối thủ trên Newsfeed đều dùng phông chữ lớn, màu neon chói lọi và lời hứa phóng đại bằng AI, <strong>Sự tối giản + Giọng văn trung thực dám thừa nhận giới hạn sản phẩm</strong> lại là thứ giữ mắt người đọc lâu nhất.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh nước Mỹ 1959 — Chủ nghĩa "Bigger is Better" & Nhược điểm của Beetle',
        'Slide 2: Giải phẫu Print Ad "Think Small" (Helmut Krone & Julian Koenig)',
        'Slide 3: Tại sao sự trung thực ("Lemon") lại xây dựng niềm tin mạnh hơn lời khen?',
        'Slide 4: Cuộc Cách mạng Sáng tạo (Creative Revolution) — Art Director x Copywriter',
        'Slide 5: Ứng dụng tư duy "Biến điểm yếu thành điểm nhận diện" trong kỷ nguyên số',
      ],
      discussionQuestions: [
        'Vì sao trong trang báo "Think Small", DDB lại cố tình để tới ~80% diện tích là khoảng trắng trống?',
        'Thử viết lại một tiêu đề kiểu "Think Small" (biến nhược điểm thành ưu điểm trung thực) cho một thương hiệu Việt Nam mà bạn biết?',
      ],
      apaReference:
        'Advertising Age. (1999). Top 100 Advertising Campaigns of the 20th Century (#1: Volkswagen "Think Small", DDB, 1959).',
    },
    sources: [
      {
        title: 'Volkswagen "Think Small" (1959) — #1 Campaign of the 20th Century',
        publisher: 'Advertising Age / Britannica',
        year: '1999',
        url: 'https://adage.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 72,
    slug: 'michelin-guide-1900-ong-to-cua-content-marketing',
    title: 'Michelin Guide (1900) — Ông tổ 120+ năm tuổi của Content Marketing từ một hãng bán lốp xe',
    titleEn: 'Michelin Guide (1900) — The 120-Year-Old Origin of Content Marketing Built by a Tire Maker',
    brand: 'Michelin',
    countryOrRegion: 'Pháp & Toàn cầu',
    industry: 'Dịch vụ & Tài chính',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '1900 – 1931',
    milestoneYear: 1900,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Content Marketing Origin (Bán lý do sử dụng sản phẩm)',
      'Ecosystem Friction Removal (Giải quyết nỗi lo đường dài)',
      'Perceived Value Pricing (Chuyển từ miễn phí sang thu phí 1920)',
      'Cultural Authority (Hệ thống Sao Michelin)',
    ],
    headlineMetric: 'Tạo ra chuẩn mực ẩm thực quyền lực nhất hành tinh để... kích thích khách hàng mòn lốp xe',
    headlineMetricEn: 'Created the world’s highest culinary authority simply to encourage drivers to wear down tires',
    keyMetrics: [
      { label: 'Ấn bản đầu tiên', value: '35.000 bản (1900)', note: 'Phát miễn phí cho tài xế Pháp khi cả nước có <3.000 ô tô' },
      { label: 'Bước ngoặt 1920', value: 'Bắt đầu bán 7 Francs', note: 'Sau khi thấy garage dùng sách miễn phí kê bàn làm việc bị lệch' },
      { label: 'Hệ thống 1–3 Sao', value: '1926 – 1931', note: 'Đánh giá nhà hàng xứng đáng lái xe đường dài tới thưởng thức' },
    ],
    executiveSummary:
      'Năm 1900 khi cả nước Pháp chỉ có chưa tới 3.000 chiếc ô tô, anh em nhà sản xuất lốp xe Michelin nhận ra: người dân không lái xe đi xa thì lốp sẽ không mòn để mua lốp mới. Họ xuất bản 35.000 cuốn Cẩm nang Đỏ Michelin Guide chỉ dẫn bản đồ, trạm xăng, cách vá lốp và nhà hàng ngon — đặt nền móng cho Content Marketing hiện đại và hệ thống Sao Michelin danh giá.',
    executiveSummaryEn:
      'In 1900, with fewer than 3,000 cars in France, the Michelin brothers realized drivers wouldn’t replace tires unless they drove farther. Publishing 35,000 free travel and dining guides birthed modern content marketing and the iconic Michelin Star system.',
    contextHtml: `
      <p>Năm 1900, ô tô vẫn là món đồ chơi xa xỉ hiếm hoi tại Pháp (<3.000 xe trên cả nước), đường sá gồ ghề và gần như không có biển chỉ dẫn hay bản đồ trạm xăng/thợ sửa xe. Nếu hãng lốp Michelin chỉ chạy quảng cáo "lốp chúng tôi rất bền", doanh số cũng không thể tăng vì xe toàn đắp chiếu trong nhà.</p>
    `,
    insightAnatomy: {
      observation:
        'Chủ xe ô tô ngại lái xe đi du lịch liên tỉnh vì sợ hết xăng giữa đường, hỏng lốp không biết gọi ai và không biết ăn ngủ ở đâu.',
      tension:
        'Người có xe muốn tận hưởng tự do du lịch, nhưng sự thiếu hụt thông tin hạ tầng biến mỗi chuyến đi xa thành cơn ác mộng.',
      consumerTruth:
        'Đừng chỉ bán chiếc lốp xe — hãy <strong>xóa bỏ mọi nỗi lo trên hành trình lái xe</strong> và trao cho họ một lý do hấp dẫn để nổ máy đi xa ("Nhà hàng 3 sao này đáng để thực hiện một chuyến đi riêng tới đó!").',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 1920, sau 20 năm phát miễn phí cuốn cẩm nang Michelin Guide, đồng sáng lập André Michelin bước vào một tiệm sửa xe và thấy cuốn sách của mình bị dùng để kê chân bàn làm việc bị kênh. Ông rút ra bài học gì?',
      options: [
        {
          id: 'A',
          label: 'Ngừng xuất bản vĩnh viễn vì tài xế không trân trọng nội dung miễn phí',
          rationale:
            'Đánh mất công cụ truyền thông giá trị nhất đã nuôi dưỡng thói quen du lịch đường dài.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Chuyển sang bán cuốn cẩm nang (giá 7 Francs), loại bỏ quảng cáo trả tiền bên trong và thuê thanh tra ẩn danh chấm 1–3 Sao Michelin để tạo uy tín tuyệt đối',
          rationale:
            'Chính xác! "Con người chỉ thực sự trân trọng thứ họ phải trả tiền" — quyết định năm 1920 biến cẩm nang khuyến mãi thành thẩm quyền ẩm thực số 1 thế giới.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Nhận tiền tài trợ của các nhà hàng để viết bài khen ngợi họ trong sách',
          rationale:
            'Phá hủy hoàn toàn sự độc lập và lòng tin của độc giả vào bảng xếp hạng.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Nguyên lý Content Marketing Bất biến từ Năm 1900</h3>
      <ul>
        <li><strong>Utility First (Hữu ích Trước, Bán hàng Sau):</strong> Ấn bản 1900 gồm 400 trang hướng dẫn thay lốp, bản đồ thành phố, danh sách bác sĩ và trạm xăng — giải quyết đúng nỗi đau của người dùng mục tiêu.</li>
        <li><strong>Ecosystem Creation:</strong> Hệ thống Sao Michelin (1 sao năm 1926, mở rộng 3 sao năm 1931) được định nghĩa theo quãng đường lái xe: <em>1 sao = nhà hàng rất ngon trên đường đi; 2 sao = đáng đi đường vòng; 3 sao = xứng đáng cho một chuyến đi riêng!</em></li>
        <li><strong>Editorial Integrity:</strong> Từ năm 1920, sách không nhận quảng cáo và dùng thanh tra ẩn danh tự trả tiền ăn để giữ 100% sự khách quan.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Trở thành một trong những tài sản truyền thông quyền lực và sống dai nhất lịch sử kinh doanh (hơn 125 năm), giúp thương hiệu Michelin duy trì vị thế hàng đầu ngành lốp xe toàn cầu và thậm chí mở rộng đến Việt Nam (Michelin Guide Hà Nội, TP.HCM, Đà Nẵng).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Content Marketer 2026:</strong> Khi viết blog hay làm kênh TikTok cho thương hiệu, đừng chỉ nói về sản phẩm của bạn. Hãy hỏi: <em>"Nội dung nào giúp khách hàng sử dụng sản phẩm của mình nhiều hơn, tự tin hơn và thích thú hơn?"</em></p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh nước Pháp 1900 (<3.000 ô tô) & Bài toán tăng tần suất mòn lốp',
        'Slide 2: 35.000 cuốn Cẩm nang Đỏ miễn phí đầu tiên — Giải quyết nỗi lo tài xế',
        'Slide 3: Sự cố kê chân bàn năm 1920 & Bước ngoặt thu phí + bỏ quảng cáo',
        'Slide 4: Định nghĩa 1–2–3 Sao Michelin gắn trực tiếp với "quãng đường lái xe"',
        'Slide 5: Tư duy Content Marketing 125 năm áp dụng cho Marketing hiện đại',
      ],
      discussionQuestions: [
        'Tại sao định nghĩa 1, 2 và 3 Sao Michelin lại liên quan mật thiết đến việc bán lốp xe?',
        'Trong kỷ nguyên nội dung miễn phí tràn ngập Internet, bài học "bắt đầu thu phí năm 1920" của André Michelin gợi ý điều gì về Perceived Value?',
      ],
      apaReference:
        'Michelin Archives & Content Marketing Institute. (1900–2023). The Michelin Guide: A Century of Content Marketing.',
    },
    sources: [
      {
        title: 'History of the Michelin Guide — From 1900 Tire Promotion to Culinary Authority',
        publisher: 'Michelin Official / Content Marketing Institute',
        year: '2023',
        url: 'https://guide.michelin.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 73,
    slug: 'loreal-1971-because-im-worth-it-tuyen-ngon-nu-quyen',
    title: 'L’Oréal (1971 – 1973) — "Because I’m Worth It": Tuyên ngôn tự tin thay đổi lịch sử ngành làm đẹp',
    titleEn: 'L’Oréal (1971–1973) — "Because I’m Worth It": The Self-Worth Anthem That Transformed Beauty Ads',
    brand: 'L’Oréal Paris',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '1971 – nay',
    milestoneYear: 1973,
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'First-Person Female Empowerment (Thay đổi góc nhìn ngôi thứ nhất)',
      'Value Justification for Premium Pricing',
      'Breaking Category Tropes ("Male Gaze" → "Self-Worth")',
      'Tagline Evolution (I’m → You’re → We’re Worth It)',
    ],
    headlineMetric: 'Khẩu hiệu chạy bền bỉ hơn 50 năm & được dịch sang hơn 40 ngôn ngữ toàn cầu',
    headlineMetricEn: 'World’s longest-running beauty tagline (50+ years), translated into 40+ languages',
    keyMetrics: [
      { label: 'Tác giả sáng tạo', value: 'Ilon Specht (23 tuổi)', note: 'Nữ copywriter tại McCann Erickson viết trong bối cảnh Mad Men' },
      { label: 'Bài toán giá bán', value: 'Thuốc nhuộm đắt hơn', note: 'L’Oréal Préférence đắt hơn đối thủ dẫn đầu Clairol Nice ’n Easy' },
      { label: 'Độ phủ toàn cầu', value: '40+ ngôn ngữ', note: 'Từ "I’m worth it" (1973) tiến hóa thành "You’re / We’re worth it"' },
    ],
    executiveSummary:
      'Đầu thập niên 1970, quảng cáo mỹ phẩm toàn do nam giới viết kịch bản với giọng đọc đàn ông khuyên phụ nữ làm đẹp để chiều lòng chồng/bạn trai. Khi L’Oréal tung dòng thuốc nhuộm tóc tại nhà Préférence giá đắt hơn đối thủ Clairol, nữ copywriter 23 tuổi Ilon Specht tại McCann đã viết lời thoại trực diện: "Tôi dùng loại đắt hơn... Vì tôi xứng đáng" ("Because I’m Worth It") — tạo nên tuyên ngôn bất hủ hơn 50 năm.',
    executiveSummaryEn:
      'In the male-dominated 1970s ad era, 23-year-old copywriter Ilon Specht broke beauty conventions for L’Oréal Préférence—having a woman speak directly to camera to justify a higher price with "Because I’m Worth It," a line now spanning 40+ languages.',
    contextHtml: `
      <p>Năm 1971–1973, khi L’Oréal chuẩn bị đưa dòng thuốc nhuộm tóc tại nhà <em>Préférence</em> vào thị trường Mỹ, đối thủ Clairol đang thống trị với <em>Nice ’n Easy</em>. Sản phẩm của L’Oréal có chất lượng tốt nhưng giá bán lẻ cao hơn hẳn. Trong phòng họp sáng tạo của agency McCann toàn nam giới, mọi ý tưởng ban đầu vẫn đi theo lối mòn: quay cảnh phụ nữ im lặng mỉm cười dưới giọng đọc trầm ấm của đàn ông.</p>
    `,
    insightAnatomy: {
      observation:
        'Phụ nữ thập niên 1970 đang bước ra xã hội, đi làm, tự chủ tài chính nhưng quảng cáo làm đẹp vẫn coi họ như đối tượng thụ động làm đẹp cho ánh nhìn của đàn ông.',
      tension:
        'Chi trả một số tiền đắt hơn cho thuốc nhuộm tóc tại nhà dễ bị xem là phù phiếm nếu không có lý do tâm lý xứng đáng.',
      consumerTruth:
        'Phụ nữ không chi thêm tiền để mua hóa chất nhuộm tóc — họ đầu tư cho chính <strong>giá trị bản thân và sự tự tin của mình</strong> ("Because I’m Worth It").',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn cần thuyết phục phụ nữ Mỹ chọn mua thuốc nhuộm tóc L’Oréal Préférence có giá cao hơn đối thủ đang dẫn đầu thị trường. Bạn chọn hướng kịch bản TVC nào?',
      options: [
        {
          id: 'A',
          label: 'Thuê giọng đọc nam giới khen ngợi mái tóc mượt để thu hút ánh nhìn của phái mạnh',
          rationale:
            'Cũ kỹ, đi ngược lại làn sóng nữ quyền đang lên và không giải thích được tại sao sản phẩm lại đắt hơn Clairol.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Để chính người phụ nữ nhìn thẳng vào ống kính, tự tin nói: "Nó đắt hơn, nhưng tôi xứng đáng" (Because I’m Worth It)',
          rationale:
            'Chính xác! Lần đầu tiên trong lịch sử quảng cáo mỹ phẩm, người phụ nữ tự cất tiếng nói bằng ngôi thứ nhất ("Tôi"), biến mức giá cao thành niềm tự hào về giá trị bản thân.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá ngang bằng Clairol để tránh giải thích về giá',
          rationale:
            'Đánh mất biên lợi nhuận cao cấp và lợi thế định vị chất lượng vượt trội.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Sức mạnh của Góc nhìn Ngôi thứ nhất ("I" → "You" → "We")</h3>
      <ul>
        <li><strong>First-Person Empowerment (1973):</strong> Phá vỡ quy chuẩn "Male Gaze" trong ngành quảng cáo thập niên 70.</li>
        <li><strong>Price Justification:</strong> Biến rào cản "giá đắt hơn" thành bằng chứng của sự trân trọng bản thân.</li>
        <li><strong>Tiến hóa cùng Thời đại:</strong> Sau này L’Oréal chuyển dần từ <em>"Because I’m Worth It"</em> sang <em>"Because You’re Worth It"</em> (tôn vinh từng khách hàng) và <em>"We’re All Worth It"</em> (tinh thần đa dạng & hòa nhập).</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Giúp L’Oréal Préférence bứt phá thị phần tại Mỹ và trở thành câu khẩu hiệu dài hơi bậc nhất lịch sử ngành làm đẹp toàn cầu (hơn 50 năm, dịch sang hơn 40 ngôn ngữ), được vinh danh lại qua phim tài liệu ngắn <em>The Final Copy of Ilon Specht</em> (2024–2025).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Ngành Sáng tạo:</strong> Đôi khi góc nhìn đột phá nhất đến từ việc <strong>trao quyền lên tiếng cho đúng người tiêu dùng thật</strong> trong phòng họp sáng tạo — thay vì để một nhóm không phải đối tượng mục tiêu đoán mò cảm xúc của họ.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh ngành quảng cáo thập niên 1970 & Bài toán giá cao của L’Oréal Préférence',
        'Slide 2: Ilon Specht (23 tuổi) & Cuộc nổi loạn chống lại lối mòn "Male Gaze"',
        'Slide 3: Phân tích kịch bản "It’s more expensive... Because I’m Worth It"',
        'Slide 4: Tiến hóa 50 năm: "I’m" → "You’re" → "We’re Worth It" (40+ ngôn ngữ)',
        'Slide 5: Bài học dùng Emotional Value để bảo vệ Premium Pricing',
      ],
      discussionQuestions: [
        'Vì sao câu nói "Tôi xứng đáng" lại hiệu quả hơn gấp nhiều lần so với việc liệt kê thành phần dưỡng tóc đắt tiền để biện minh cho giá cao?',
        'Theo bạn, sự chuyển đổi từ "I’m worth it" sang "You’re worth it" và "We’re worth it" phản ánh sự thay đổi gì của văn hóa tiêu dùng?',
      ],
      apaReference:
        'L’Oréal Paris & Forbes / McCann. (1973–2025). Ilon Specht and the History of "Because I’m Worth It".',
    },
    sources: [
      {
        title: 'The Story Behind L’Oréal’s "Because I’m Worth It" and Ilon Specht',
        publisher: 'L’Oréal Paris / Forbes',
        year: '2024–2025',
        url: 'https://www.forbes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 74,
    slug: 'harley-davidson-1983-cong-dong-hog-tribal-marketing',
    title: 'Harley-Davidson (1983) — Cộng đồng H.O.G & Đỉnh cao "Tribal Marketing" lội ngược dòng trước xe Nhật',
    titleEn: 'Harley-Davidson (1983) — The H.O.G. Community & Tribal Marketing Revival Against Japanese Bikes',
    brand: 'Harley-Davidson',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Bán lẻ & TMĐT',
    scope: 'global',
    outcome: 'turnaround',
    eraOrYear: '1983 – 2000',
    milestoneYear: 1983,
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'Tribal Marketing & Brand Community (H.O.G.)',
      'Lifestyle & Identity Selling (Bán lối sống tự do)',
      'Co-Creation with Customers (Lắng nghe trực tiếp tại Rally)',
      'Turnaround from Bankruptcy',
    ],
    headlineMetric: 'Xây dựng cộng đồng H.O.G hàng trăm nghìn thành viên & hồi sinh từ bờ vực phá sản',
    headlineMetricEn: 'Built the global H.O.G. rider tribe and engineered one of America’s greatest brand turnarounds',
    keyMetrics: [
      { label: 'Thành lập cộng đồng', value: 'H.O.G (1983)', note: 'Harley Owners Group — gắn kết chủ xe toàn cầu qua các sự kiện Rally' },
      { label: 'Lợi thế cảm xúc', value: 'Tình anh em (Brotherhood)', note: 'Khách hàng xăm logo thương hiệu lên cơ thể vì niềm tự hào bộ lạc' },
      { label: 'Đối thủ lúc đó', value: 'Honda, Yamaha, Kawasaki', note: 'Xe Nhật bền, êm, rẻ hơn nhưng Harley thắng bằng bản sắc văn hóa' },
    ],
    executiveSummary:
      'Đầu thập niên 1980, Harley-Davidson đứng bên bờ vực phá sản vì không thể cạnh tranh về độ êm, giá rẻ và công nghệ với xe mô-tô Nhật Bản (Honda, Kawasaki, Yamaha). Thay vì đấu thông số kỹ thuật, ban lãnh đạo thành lập câu lạc bộ Harley Owners Group (H.O.G.) năm 1983, biến khách hàng thành một "bộ lạc" gắn kết suốt đời xoay quanh giá trị tự do và tiếng gầm động cơ.',
    executiveSummaryEn:
      'Near bankruptcy in the early 1980s against reliable Japanese motorcycles, Harley-Davidson stopped competing on specs and launched the Harley Owners Group (H.O.G.) in 1983—building an intensely loyal lifestyle tribe.',
    contextHtml: `
      <p>Đầu những năm 1980, xe mô-tô Nhật Bản tràn vào Mỹ với chất lượng ổn định, ít hỏng vặt và giá rẻ hơn nhiều so với Harley-Davidson. Nếu chỉ so sánh hiệu năng trên giá tiền (Price-to-Performance), khách hàng không có lý do lý tính nào để mua một chiếc Harley nặng nề và đắt đỏ.</p>
    `,
    insightAnatomy: {
      observation:
        'Chủ xe Harley không chỉ mua xe để đi từ điểm A đến điểm B; họ thích tụ tập cuối tuần cùng nhau đi phượt đường dài, mặc áo da và chia sẻ niềm tự hào chung.',
      tension:
        'Nếu chỉ bán một chiếc xe cơ khí thuần túy, Harley sẽ thua xe Nhật; nhưng nếu bán một "tấm vé gia nhập cộng đồng anh em tự do", xe Nhật không có bản sắc lịch sử đó.',
      consumerTruth:
        'Trong những ngành hàng giàu tính biểu tượng, <strong>Cộng đồng người dùng (Brand Tribe)</strong> chính là sản phẩm thật sự — chiếc xe chỉ là phương tiện để kết nối những tâm hồn đồng điệu.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 1983, Harley-Davidson vừa thoát khỏi cuộc khủng hoảng suýt phá sản, trong khi xe Nhật vẫn êm hơn và rẻ hơn. Bạn đầu tư ngân sách Marketing vào đâu?',
      options: [
        {
          id: 'A',
          label: 'Cố chế tạo xe máy giá rẻ cỡ nhỏ cạnh tranh trực diện với Honda',
          rationale:
            'Đánh mất linh hồn thương hiệu và không thể thắng được năng lực sản xuất chi phí thấp của các hãng Nhật.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Thành lập Harley Owners Group (H.O.G) năm 1983, cử lãnh đạo cấp cao tự lái xe đi ăn ngủ cùng khách hàng tại các buổi Rally để xây dựng cộng đồng bộ lạc trung thành tuyệt đối',
          rationale:
            'Chính xác! H.O.G. biến khách hàng từ người mua đơn lẻ thành thành viên trọn đời, tạo ra tỷ lệ khách hàng quay lại mua xe mới và phụ kiện cực cao.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chuyển sang quảng cáo nhấn mạnh xe Harley tiết kiệm xăng nhất thị trường',
          rationale:
            'Sai sự thật sản phẩm và lệch hoàn toàn khỏi hình mẫu Kẻ nổi loạn tự do (The Outlaw).',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Nghệ thuật Tribal Marketing của H.O.G.</h3>
      <ul>
        <li><strong>Cộng đồng Chính thức (1983):</strong> Ra mắt <em>Harley Owners Group</em> với tạp chí riêng, thẻ thành viên, các chuyến đi (Chapters) tại từng địa phương và lễ hội Rally hàng năm.</li>
        <li><strong>Leadership Participation:</strong> Các giám đốc điều hành (như Willie G. Davidson) trực tiếp mặc áo da, lái xe tham dự sự kiện cùng khách hàng để lắng nghe phản hồi cải tiến chất lượng xe.</li>
        <li><strong>Merchandising Empire:</strong> Áo khoác, mũ, huy hiệu mang logo Harley trở thành nguồn doanh thu phụ trợ khổng lồ và biển quảng cáo di động.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>H.O.G phát triển lên hàng trăm nghìn (vượt mốc triệu lượt thành viên qua các thập kỷ) trên toàn cầu, giúp Harley-Davidson hồi sinh ngoạn mục, thống trị phân khúc xe mô-tô hạng nặng tại Mỹ và trở thành case study kinh điển về <em>Tribal Marketing</em> tại Harvard Business School.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Thách thức Thế hệ Kế cận:</strong> Khi tệp "bộ lạc" cốt lõi từ thập niên 80–90 lớn tuổi dần, bài toán khó nhất của Harley-Davidson trong kỷ nguyên hiện đại là làm sao mở rộng sang khách hàng trẻ (Gen Z) và xe điện mà không làm phật lòng cộng đồng cũ trung thành.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Khủng hoảng đầu thập niên 1980 trước làn sóng xe Nhật (Honda, Kawasaki)',
        'Slide 2: Tại sao Harley không thể thắng bằng thông số kỹ thuật lý tính?',
        'Slide 3: Sự ra đời của H.O.G (1983) & Nguyên lý Tribal Marketing',
        'Slide 4: "Hơn cả một chiếc xe" — Phụ kiện, Rally & Sự gắn kết trọn đời',
        'Slide 5: Thách thức già hóa tệp khách hàng & Bài học cộng đồng cho thương hiệu Việt',
      ],
      discussionQuestions: [
        'Phân biệt giữa "Danh sách khách hàng (CRM Database)" và một "Cộng đồng bộ lạc (Brand Tribe)" như H.O.G?',
        'Theo bạn, một thương hiệu xe máy điện hoặc đồ thể thao tại Việt Nam có thể xây dựng cộng đồng tương tự H.O.G như thế nào?',
      ],
      apaReference:
        'Harvard Business School & Fournier, S. (2001). Building Brand Community on the Harley-Davidson Posse Ride. HBR.',
    },
    sources: [
      {
        title: 'Harley-Davidson & The H.O.G. Community: Building Brand Tribes',
        publisher: 'Harvard Business Review / HBS Publishing',
        year: '2001–2015',
        url: 'https://hbr.org/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
