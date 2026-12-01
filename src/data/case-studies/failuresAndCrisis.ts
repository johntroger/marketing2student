import type { MarketingCaseStudy } from '../../types';

export const failuresAndCrisisCases: MarketingCaseStudy[] = [
  {
    id: 10,
    slug: 'the-coffee-house-tai-cau-truc-bai-hoc-mo-hinh-4ps',
    title: 'The Coffee House (2024) — Bài học Tái cấu trúc chuỗi F&B: Khi định vị "Ngôi nhà thứ 3" đối mặt áp lực chi phí',
    titleEn: 'The Coffee House (2024) — F&B Chain Restructuring: Balancing "Third Place" Positioning & Unit Economics',
    brand: 'The Coffee House',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'classic_failure',
    eraOrYear: '2021 – 2024',
    milestoneYear: 2024,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      '4Ps Place & Unit Economics',
      'Value Proposition vs. Cost Structure',
      'Competitive Pressure (Low-cost Chains)',
      'Channel Restructuring',
    ],
    headlineMetric: 'Đóng cửa toàn bộ chi nhánh tại Cần Thơ, Đà Nẵng & thu hẹp điểm bán năm 2024',
    headlineMetricEn: 'Closed all stores in Can Tho, Da Nang & streamlined store footprint in 2024',
    keyMetrics: [
      { label: 'Điều chỉnh 2024', value: 'Thu hẹp điểm bán', note: 'Rút khỏi Cần Thơ, đóng một số cửa hàng tại Đà Nẵng, Hà Nội, TP.HCM' },
      { label: 'Áp lực cạnh tranh', value: 'Chuỗi tinh gọn', note: 'Phúc Long, Katinat, Cheese Coffee & chuỗi trà giá mềm 25–35k' },
      { label: 'Bài học cốt lõi', value: 'Unit Economics', note: 'Chi phí thuê mặt bằng đẹp khó bù đắp nếu khách ngồi lâu nhưng giá trị đơn thấp' },
    ],
    executiveSummary:
      'Từng là hình mẫu chuỗi cà phê khởi nghiệp thành công nhất Việt Nam với định vị "Ngôi nhà thứ 3" (không gian đẹp, wifi mạnh, phục vụ tận tâm), giai đoạn 2023–2024 The Coffee House phải thu hẹp hệ thống cửa hàng để tái cấu trúc — để lại bài học thực chiến đắt giá về sự cân bằng giữa Trải nghiệm thương hiệu (4Ps Place) và Hiệu quả kinh tế trên từng điểm bán.',
    executiveSummaryEn:
      'Once Vietnam’s flagship coffee startup built around the "Third Place" positioning, The Coffee House had to downsize its store network in 2023–2024—offering a critical lesson on balancing brand experience with store-level unit economics.',
    contextHtml: `
      <p>Ra đời năm 2014, The Coffee House (TCH) nhanh chóng chiếm trọn cảm tình của sinh viên và dân văn phòng Việt Nam nhờ định vị <em>"Đi cà phê là đi gặp gỡ, làm việc"</em> — không gian rộng rãi ở các ngã tư đắc địa, ổ cắm điện đầy đủ và dịch vụ thân thiện.</p>
      <p>Tuy nhiên, hậu đại dịch và bước vào giai đoạn 2023–2024, thị trường F&B Việt Nam phân hóa mạnh: một bên là các chuỗi mở rộng với giá bán cạnh tranh hoặc mô hình ki-ốt tinh gọn (take-away), bên kia là các thương hiệu mới đánh mạnh vào đồ uống xu hướng (Phê La, Katinat). Theo báo chí kinh tế trong nước, đến giữa năm 2024, TCH phải thực hiện tái cấu trúc mạnh mẽ, đóng cửa toàn bộ các chi nhánh tại Cần Thơ, một số điểm tại Đà Nẵng, Hà Nội và TP.HCM để tối ưu vận hành.</p>
    `,
    insightAnatomy: {
      observation:
        'Khách hàng trẻ đến quán cà phê có không gian đẹp để học tập và làm việc thường ngồi từ 2–4 tiếng chỉ với một ly nước 45.000–55.000đ.',
      tension:
        'Khách hàng yêu thích không gian rộng rãi, miễn phí wifi và máy lạnh, nhưng lại nhạy cảm về giá khi các đối thủ mới liên tục tung đồ uống sáng tạo hoặc giá rẻ hơn.',
      consumerTruth:
        'Một lời hứa thương hiệu tuyệt vời ("Ngôi nhà thứ 3") vẫn có thể thất bại về mặt tài chính nếu mô hình doanh thu (Ticket Size & Seat Turnover) không gánh nổi chi phí mặt bằng đắc địa.',
    },
    cmoDilemma: {
      situationPrompt:
        'Khi doanh thu trên mỗi cửa hàng giảm sút do chi phí mặt bằng ngã tư quá cao và khách hàng chuyển dần sang mua mang đi hoặc chuỗi đối thủ, bạn sẽ ưu tiên giải pháp nào?',
      options: [
        {
          id: 'A',
          label: 'Tiếp tục vay vốn mở thêm thật nhiều cửa hàng mặt tiền lớn để giữ độ phủ thương hiệu',
          rationale:
            'Làm trầm trọng thêm dòng tiền âm vì mỗi cửa hàng không tối ưu sẽ tiếp tục đốt chi phí cố định hàng tháng.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Mạnh dạn đóng các mặt bằng kém hiệu quả, tinh gọn danh mục và chuyển trọng tâm sang tối ưu chi phí + đẩy mạnh kênh đặt hàng online/bán lẻ đóng gói',
          rationale:
            'Chính xác! Đây là hướng tái cấu trúc thực tế TCH buộc phải lựa chọn trong năm 2024 để cắt lỗ các điểm bán không hiệu quả và bảo toàn nguồn lực.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá toàn bộ menu xuống 20.000đ nhưng vẫn giữ nguyên mặt bằng rộng 300m²',
          rationale:
            'Biên lợi nhuận gộp sụp đổ hoàn toàn khi chi phí cố định (thuê nhà, nhân sự) vẫn ở mức cao.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Bài học Chiến lược Marketing từ Câu chuyện TCH</h3>
      <ul>
        <li><strong>Bẫy "Ngôi nhà thứ 3" (The Third Place Trap):</strong> Khi định vị bằng không gian lớn, bạn phải giải được bài toán vòng quay bàn (Seat Turnover) hoặc bán thêm đồ ăn/bánh để tăng giá trị hóa đơn trung bình (AOV).</li>
        <li><strong>Biến động Sản phẩm & Nhân sự chủ chốt:</strong> Việc thay đổi liên tục định hướng từ chuỗi bán lẻ cà phê sang mô hình F&B đa dạng rồi thu hẹp khiến bản sắc sản phẩm cốt lõi (Signature Drink) bị mờ nhạt so với các đối thủ chuyên sâu trà sữa hay trà ô long.</li>
        <li><strong>Bài học 4Ps đồng bộ:</strong> Chiến lược <em>Place</em> (chọn mặt bằng) phải gắn chặt với <em>Pricing</em> (định giá) và <em>Product</em> (tốc độ phục vụ & biên lợi nhuận).</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đến tháng 8/2024, TCH xác nhận đóng cửa các cửa hàng tại Cần Thơ và thu gọn mạng lưới xuống dưới 100 điểm bán để tập trung vào các thị trường cốt lõi và tối ưu hiệu quả vận hành (theo VnExpress / CafeF).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Góc nhìn công bằng cho sinh viên:</strong> Tái cấu trúc không đồng nghĩa với xóa sổ thương hiệu — đó là bước điều chỉnh bắt buộc của doanh nghiệp khi chu kỳ thị trường thay đổi. Sinh viên cần tránh nhìn nhận một chiều mà phải biết đọc cả báo cáo tài chính, chi phí thuê mặt bằng và hành vi tiêu dùng hậu đại dịch.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Thời kỳ hoàng kim của The Coffee House & Định vị "Ngôi nhà thứ 3"',
        'Slide 2: Áp lực kép 2022–2024 (Chi phí mặt bằng + Chuỗi tinh gọn + Đối thủ mới)',
        'Slide 3: Phân tích Unit Economics — Vì sao khách đông nhưng vẫn khó có lãi?',
        'Slide 4: Quyết định tái cấu trúc mạng lưới điểm bán năm 2024',
        'Slide 5: Bài học cho sinh viên khởi nghiệp F&B về sự khớp nối giữa Brand Positioning & Tài chính',
      ],
      discussionQuestions: [
        'So sánh mô hình mặt bằng lớn của The Coffee House với mô hình tinh gọn/đặc sản của Phê La hoặc Katinat?',
        'Nếu là CMO của TCH sau tái cấu trúc, bạn sẽ chọn "Signature Product" hay "Trải nghiệm công nghệ/App" làm mũi nhọn quay lại?',
      ],
      apaReference:
        'VnExpress & CafeF. (2024). The Coffee House đóng cửa toàn bộ chi nhánh ở Cần Thơ, thu hẹp điểm bán để tái cấu trúc.',
    },
    sources: [
      {
        title: 'The Coffee House đóng cửa toàn bộ chi nhánh ở Cần Thơ',
        publisher: 'VnExpress Kinh doanh',
        year: '2024',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'Chuỗi cà phê Việt Nam và bài toán tái cấu trúc mặt bằng giai đoạn 2023–2024',
        publisher: 'CafeF / Nhịp Cầu Đầu Tư',
        year: '2024',
        url: 'https://cafef.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 11,
    slug: 'new-coke-1985-sai-lam-nghien-cuu-thi-truong',
    title: 'Coca-Cola — "New Coke" (1985): Thất bại 79 ngày vì tin mù quáng vào Blind Taste Test',
    titleEn: 'Coca-Cola — "New Coke" (1985): The 79-Day Failure of Blind Taste Testing',
    brand: 'Coca-Cola',
    countryOrRegion: 'Mỹ',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '1985',
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Market Research Bias (Sai lệch Nghiên cứu)',
      'Blind Taste Test vs. Brand Equity',
      'Emotional Attachment',
      'Crisis Recovery (Coca-Cola Classic)',
    ],
    headlineMetric: 'Hủy bỏ chỉ sau 79 ngày vì làn sóng tẩy chay dữ dội',
    headlineMetricEn: 'Discontinued after just 79 days following massive consumer backlash',
    keyMetrics: [
      { label: 'Quy mô thử nghiệm', value: '190.000+ mẫu', note: 'Thử mù vị giác cho thấy khách hàng thích vị ngọt mới hơn' },
      { label: 'Thời gian tồn tại', value: '79 ngày', note: 'Ra mắt 23/04/1985, phải khôi phục công thức cũ ngày 11/07/1985' },
      { label: 'Phản ứng công chúng', value: '40.000+ thư/gọi', note: 'Đường dây nóng bị quá tải bởi khiếu nại và người dân tích trữ lon cũ' },
    ],
    executiveSummary:
      'Tháng 4/1985, Coca-Cola quyết định khai tử công thức 99 năm tuổi để thay bằng "New Coke" dựa trên 190.000 bài thử vị giác mù (Blind Taste Test). Kết quả là một cuộc nổi giận lịch sử buộc hãng phải đưa công thức gốc trở lại chỉ sau 79 ngày — minh chứng kinh điển về sai lầm nghiên cứu thị trường bỏ qua gắn kết cảm xúc thương hiệu.',
    executiveSummaryEn:
      'In April 1985, Coca-Cola replaced its 99-year-old formula with "New Coke" based on 190,000 blind taste tests. Consumer outrage forced the company to bring back the original formula as "Coca-Cola Classic" just 79 days later.',
    contextHtml: `
      <p>Đầu thập niên 1980, chiến dịch "Pepsi Challenge" (thử mù cho thấy người dùng thích vị ngọt hơn của Pepsi) liên tục bào mòn thị phần của Coca-Cola tại Mỹ. Lo sợ mất ngôi vương, ban lãnh đạo Coca-Cola quyết định tạo ra một công thức mới ngọt và mượt hơn, đồng thời tổ chức cuộc khảo sát vị giác mù quy mô khổng lồ với gần 200.000 người tham gia.</p>
    `,
    insightAnatomy: {
      observation:
        'Trong bài thử mù (không nhìn thấy vỏ lon), đa số người tham gia thích ngụm đầu tiên của công thức New Coke hơn cả Coca-Cola cũ lẫn Pepsi.',
      tension:
        'Ban lãnh đạo cho rằng "khẩu vị thắng = thị trường thắng", nhưng họ chưa bao giờ hỏi khách hàng câu này: "Bạn cảm thấy thế nào nếu chúng tôi xóa bỏ hoàn toàn Coca-Cola cũ?"',
      consumerTruth:
        'Người tiêu dùng không chỉ uống nước giải khát — họ tiêu dùng ký ức, bản sắc và sự gắn bó cảm xúc với một biểu tượng văn hóa.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn có trong tay 190.000 phiếu thử vị giác mù chứng minh công thức mới ngon hơn công thức cũ. Để đối phó với Pepsi Challenge, bạn sẽ tung công thức mới theo cách nào?',
      options: [
        {
          id: 'A',
          label: 'Khai tử hoàn toàn công thức cũ và thay thế toàn bộ bằng New Coke để dồn lực một thương hiệu',
          rationale:
            'Đây chính là sai lầm thực tế năm 1985 của Coca-Cola: tước đi quyền lựa chọn và kích hoạt tâm lý mất mát (Loss Aversion) dữ dội của hàng triệu khách hàng trung thành.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Tung công thức mới như một dòng sản phẩm mở rộng (Line Extension), giữ nguyên Coca-Cola truyền thống',
          rationale:
            'Hợp lý hơn rất nhiều: vừa đáp ứng nhóm thích vị ngọt mới, vừa không phản bội tệp khách hàng trung thành với công thức gốc.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Không đổi công thức, tập trung phản công bằng chiến dịch thương hiệu nhấn mạnh giá trị nguyên bản (Authenticity)',
          rationale:
            'Hướng đi bảo toàn Brand Equity tốt nhất, tránh rủi ro tốn kém hàng triệu USD đổi dây chuyền và khủng hoảng PR.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Sai lầm Phương pháp Nghiên cứu Thị trường (Research Flaws)</h3>
      <ul>
        <li><strong>Sip Test Bias (Thiên lệch ngụm đầu):</strong> Uống thử 1 ngụm nhỏ (Sip test) luôn ưu ái vị ngọt đậm hơn, nhưng khi uống cả lon 330ml thì vị ngọt gắt lại dễ gây ngán.</li>
        <li><strong>Tách rời Thương hiệu khỏi Sản phẩm:</strong> Thử mù (Blind Test) đã loại bỏ hoàn toàn biến số quan trọng nhất của Coca-Cola: <em>Brand Equity</em>.</li>
        <li><strong>Bỏ qua Hiệu ứng Phản kháng (Reactance):</strong> Khi người dùng cảm thấy bị tước đoạt thứ quen thuộc, giá trị của thứ sắp mất tăng vọt trong tâm trí họ.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Sau 79 ngày đối mặt với 40.000+ thư/cuộc gọi phản đối và các nhóm người tiêu dùng lập hội đòi lại Coke cũ, ngày 11/07/1985 Coca-Cola phải tổ chức họp báo đưa công thức gốc trở lại dưới tên <strong>Coca-Cola Classic</strong>.</li>
        <li>Nghịch lý thú vị: Sự kiện này vô tình chứng minh sức mạnh gắn bó thương hiệu sâu sắc đến mức khiến doanh số Coca-Cola Classic tăng vọt sau khi quay lại.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho sinh viên môn Nghiên cứu Thị trường:</strong> Đừng bao giờ thiết kế bảng hỏi hoặc thử nghiệm sản phẩm tách rời bối cảnh tiêu dùng thực tế và yếu tố cảm xúc thương hiệu.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Áp lực từ Pepsi Challenge & Quyết định đổi công thức năm 1985',
        'Slide 2: Phân tích sai lệch trong 190.000 bài Blind Taste Test (Sip Test Bias)',
        'Slide 3: Làn sóng phản ứng 79 ngày & Tâm lý Loss Aversion',
        'Slide 4: Cuộc rút lui lịch sử — Ra đời Coca-Cola Classic (11/07/1985)',
        'Slide 5: Nguyên tắc thiết kế Nghiên cứu Thị trường chuẩn cho sinh viên',
      ],
      discussionQuestions: [
        'Tại sao kết quả thử vị giác một ngụm nhỏ lại khác với hành vi mua cả thùng nước ngọt của người tiêu dùng?',
        'Theo bạn, câu nói nổi tiếng "Chúng tôi không hề thông minh đến mức dàn dựng được vụ này" của lãnh đạo Coca-Cola mang hàm ý gì về Brand Equity?',
      ],
      apaReference:
        'The Coca-Cola Company Archives & Schindler, R. M. (1992). The Real Lesson of New Coke: The Value of Focus Groups for Predicting the Effects of Social Influence. Marketing Research.',
    },
    sources: [
      {
        title: 'The Story of One of the Most Memorable Marketing Blunders Ever (New Coke)',
        publisher: 'The Coca-Cola Company / Harvard Business Review',
        year: '1985–2012',
        url: 'https://www.coca-colacompany.com/',
      },
      {
        title: 'New Coke: 79 Days That Shook the Beverage World',
        publisher: 'The New York Times / History.com',
        year: '1985',
        url: 'https://www.nytimes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 12,
    slug: 'kodak-marketing-myopia-thien-can-marketing',
    title: 'Kodak (2012) — Cái bẫy của Kẻ dẫn đầu & Học thuyết "Thiển cận Marketing" (Marketing Myopia)',
    titleEn: 'Kodak (2012) — The Incumbent’s Trap & Theodore Levitt’s Marketing Myopia',
    brand: 'Kodak',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Công nghệ & App',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '1975 – 2012',
    milestoneYear: 2012,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Marketing Myopia (Theodore Levitt)',
      'Innovator’s Dilemma (Clayton Christensen)',
      'Cannibalization Fear',
      'Product vs. Customer Need Definition',
    ],
    headlineMetric: 'Nộp đơn xin bảo hộ phá sản Chapter 11 tháng 01/2012',
    headlineMetricEn: 'Filed for Chapter 11 bankruptcy protection in January 2012',
    keyMetrics: [
      { label: 'Phát minh lịch sử', value: 'Năm 1975', note: 'Kỹ sư Steven Sasson của chính Kodak chế tạo máy ảnh số đầu tiên' },
      { label: 'Đỉnh cao quá khứ', value: '~90% thị phần Mỹ', note: 'Thống trị ngành phim & giấy ảnh thập niên 1970–1980' },
      { label: 'Cột mốc sụp đổ', value: 'Tháng 1/2012', note: 'Nộp đơn phá sản Chapter 11 sau khi bỏ lỡ kỷ nguyên số' },
    ],
    executiveSummary:
      'Chính kỹ sư của Kodak đã phát minh ra máy ảnh kỹ thuật số đầu tiên năm 1975, nhưng ban lãnh đạo lại cất giữ phát minh này vì sợ nó "ăn mòn" doanh thu bán phim cuộn siêu lợi nhuận. Định nghĩa mình là "công ty bán phim" thay vì "công ty lưu giữ ký ức" đã đẩy Kodak đến bờ vực phá sản năm 2012.',
    executiveSummaryEn:
      'Kodak’s own engineer invented the first digital camera in 1975, yet leadership shelved it out of fear of cannibalizing high-margin film sales. Defining itself as a film business rather than a memory-sharing business led to Kodak’s 2012 bankruptcy.',
    contextHtml: `
      <p>Trong gần một thế kỷ, Kodak gần như đồng nghĩa với nhiếp ảnh ("Kodak Moment"), nắm giữ tới ~90% thị phần phim ảnh tại Mỹ và thu về biên lợi nhuận khổng lồ từ mô hình "dao cạo và lưỡi dao" (bán máy rẻ, thu tiền phim và tráng rửa). Năm 1975, kỹ sư Steven Sasson tại phòng thí nghiệm Kodak tạo ra chiếc máy ảnh kỹ thuật số đầu tiên trên thế giới.</p>
    `,
    insightAnatomy: {
      observation:
        'Người tiêu dùng chụp ảnh để lưu giữ và chia sẻ khoảnh khắc đáng nhớ với người thân, bạn bè.',
      tension:
        'Các nhà quản trị Kodak tin rằng khách hàng luôn yêu thích cảm giác cầm bức ảnh giấy trên tay và xem công nghệ số là mối đe dọa cho mảng phim.',
      consumerTruth:
        'Khách hàng không mua cuộn phim hay hóa chất tráng ảnh — họ mua <strong>sự lưu giữ và chia sẻ ký ức tức thì</strong>. Khi công nghệ số (và sau này là smartphone) giải quyết nhu cầu đó nhanh hơn, rẻ hơn, cuộn phim lập tức trở nên lỗi thời.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là thành viên ban điều hành Kodak khi kỹ sư nội bộ trình lên nguyên mẫu máy ảnh không cần dùng phim (Digital Camera). Mảng phim truyền thống đang mang lại tỷ suất lợi nhuận cực cao. Bạn chọn hướng nào?',
      options: [
        {
          id: 'A',
          label: 'Cất giữ bằng sáng chế, hạn chế đầu tư máy ảnh số để bảo vệ doanh thu bán phim và giấy ảnh hiện tại',
          rationale:
            'Đây là quyết định lịch sử của Kodak — điển hình cho "Marketing Myopia": tự bảo vệ sản phẩm cũ trong khi đối thủ (Sony, Canon, và sau đó là Apple iPhone) tiến thẳng vào tương lai.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Chủ động tự "ăn mòn" chính mình (Self-cannibalization): thương mại hóa máy ảnh số và nền tảng chia sẻ ảnh trực tuyến sớm nhất',
          rationale:
            'Đau đớn trong ngắn hạn về biên lợi nhuận, nhưng là con đường duy nhất để giữ vai trò dẫn dắt khi ngành hàng chuyển dịch công nghệ.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Chạy quảng cáo chê bai chất lượng ảnh kỹ thuật số để giữ chân người dùng phim',
          rationale:
            'Không thể chống lại quy luật cải tiến công nghệ (định luật cải thiện độ phân giải và giảm giá thành chip cảm biến).',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Giải phẫu qua Học thuyết "Marketing Myopia" (Theodore Levitt, 1960)</h3>
      <ul>
        <li><strong>Sai lầm Định nghĩa Ngành hàng:</strong> Kodak tự đóng khung mình trong ngành <em>Hóa chất & Phim ảnh</em> thay vì ngành <em>Kể chuyện & Chia sẻ Hình ảnh (Visual Storytelling)</em>.</li>
        <li><strong>Cạm bẫy Mô hình Kinh doanh cũ:</strong> Mô hình thu tiền liên tục từ phim và in ảnh khiến Kodak ngần ngại chuyển sang phần cứng số và phần mềm chia sẻ ảnh (thậm chí Kodak từng mua trang chia sẻ ảnh Ofoto năm 2001 nhưng lại chỉ dùng nó để khuyến khích người ta... in ảnh giấy!).</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tháng 1/2012, Eastman Kodak nộp đơn xin bảo hộ phá sản theo Chương 11 (Chapter 11) tại Mỹ, bán đi hàng loạt bằng sáng chế để tái cấu trúc thành công ty in ấn công nghiệp.</li>
        <li>Trở thành ví dụ số 1 trong mọi giáo trình Nguyên lý Marketing khi giảng dạy bài "Định nghĩa thị trường theo Nhu cầu khách hàng thay vì theo Sản phẩm".</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Câu hỏi phản tư cho sinh viên năm 2026:</strong> Hãy nhìn vào các ngành hiện nay đang bị AI và nền tảng số thách thức (như báo chí truyền thống, trung tâm ngoại ngữ, dịch vụ thiết kế cơ bản). Thương hiệu nào đang lặp lại "căn bệnh Kodak" khi cố bảo vệ quy trình cũ thay vì phục vụ nhu cầu mới của khách hàng?</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Đế chế Kodak & Mô hình "Dao cạo – Lưỡi dao" siêu lợi nhuận',
        'Slide 2: Nghịch lý 1975 — Phát minh ra máy ảnh số nhưng lại cất vào ngăn kéo',
        'Slide 3: Phân tích theo học thuyết Marketing Myopia (Theodore Levitt)',
        'Slide 4: Sai lầm với Ofoto (2001) & Cú sụp đổ Chapter 11 (2012)',
        'Slide 5: Liên hệ bài học chuyển đổi số & AI cho doanh nghiệp hiện đại',
      ],
      discussionQuestions: [
        'So sánh cách định nghĩa ngành hàng của Kodak ("bán phim") với Fujifilm ("công nghệ vật liệu & chăm sóc sức khỏe") để thấy vì sao Fujifilm sống sót còn Kodak sụp đổ?',
        'Theo bạn, một công ty đang có lợi nhuận rất cao làm thế nào để vượt qua nỗi sợ Self-cannibalization?',
      ],
      apaReference:
        'Levitt, T. (1960). Marketing Myopia. Harvard Business Review; & Mui, C. (2012). How Kodak Failed. Forbes.',
    },
    sources: [
      {
        title: 'How Kodak Failed — Why Kodak’s Leadership Missed the Digital Revolution',
        publisher: 'Forbes / Harvard Business Review',
        year: '2012',
        url: 'https://www.forbes.com/',
      },
      {
        title: 'Eastman Kodak Files for Chapter 11 Bankruptcy Protection',
        publisher: 'The New York Times / Reuters',
        year: '2012',
        url: 'https://www.nytimes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
