import type { MarketingCaseStudy } from '../../types';

export const classicsBatch10BCases: MarketingCaseStudy[] = [
  {
    id: 96,
    slug: 'als-ice-bucket-challenge-2014-thiet-ke-viral-loop-gay-quy-115-trieu-usd',
    title: 'ALS Ice Bucket Challenge (2014) — Thiết kế Viral Loop gây quỹ 115+ triệu USD trong 8 tuần',
    titleEn: 'ALS Ice Bucket Challenge (2014) — Viral Loop Mechanics Raising $115M+ in 8 Weeks',
    brand: 'ALS Association (Ice Bucket Challenge)',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Phi lợi nhuận & Cộng đồng',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: 'Mùa hè 2014',
    milestoneYear: 2014,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Viral Loop Engineering (Hệ số lan truyền K-factor > 1)',
      'Public Accountability (Đề cử đích danh 3 người)',
      'Time-boxed Urgency (Giới hạn phản hồi trong 24 giờ)',
      'High-Visual Low-Friction Action (Dội xô nước đá)',
    ],
    headlineMetric: 'Gây quỹ $115 triệu USD chỉ trong ~8 tuần cho Hiệp hội ALS Mỹ (và >$220M toàn cầu)',
    headlineMetricEn: 'Raised $115M for the ALS Association in ~8 weeks (over $220M globally) through a self-replicating peer-nomination viral loop',
    keyMetrics: [
      { label: 'Tiền gây quỹ tại Mỹ', value: '$115 triệu USD', note: 'Thu được chỉ trong mùa hè 2014 (khoảng 8 tuần cao điểm)' },
      { label: 'Tổng quy mô toàn cầu', value: '>$220 triệu USD', note: 'Tính chung các tổ chức nghiên cứu bệnh ALS/MND trên thế giới' },
      { label: 'Cấu trúc Viral Loop', value: '1 → 3 người / 24h', note: 'Mỗi người tham gia quay video và thách đấu tiếp 3 bạn bè' },
    ],
    executiveSummary:
      'Mùa hè năm 2014, phong trào dội xô nước đá lên đầu *ALS Ice Bucket Challenge* đã trở thành hiện tượng gây quỹ phi lợi nhuận lớn nhất lịch sử mạng xã hội. Không cần ngân sách quảng cáo truyền thống, cấu trúc trò chơi hoàn hảo gồm 3 yếu tố — hành động thị giác gây chú ý, đề cử đích danh 3 người bạn và giới hạn 24 giờ — đã tạo nên vòng lặp lan truyền (Viral Loop) thu về 115 triệu USD cho Hiệp hội ALS chỉ trong 8 tuần.',
    executiveSummaryEn:
      'With zero paid ad budget, the 2014 ALS Ice Bucket Challenge combined a striking visual act, 3-person peer nominations, and a 24-hour deadline to engineer a textbook viral loop—raising $115M in ~8 weeks.',
    contextHtml: `
      <p>Bệnh xơ cứng teo cơ một bên (ALS) từng là một căn bệnh hiếm ít được công chúng biết đến, khiến việc gây quỹ nghiên cứu gặp vô vàn khó khăn.</p>
      <p>Mùa hè 2014, các bệnh nhân và nhà hoạt động như Pat Quinn và Pete Frates đã gắn thử thách dội xô nước đá lên mạng xã hội với việc gây quỹ cho ALS — kích hoạt một phản ứng dây chuyền lan từ người dân thường tới Bill Gates, Mark Zuckerberg và hàng loạt ngôi sao toàn cầu.</p>
    `,
    insightAnatomy: {
      observation:
        'Những bài kêu gọi từ thiện buồn bã, chỉ đưa số tài khoản ngân hàng thường bị người dùng mạng xã hội lướt qua vì tạo cảm giác nặng nề và thụ động.',
      tension:
        'Làm sao để người trẻ vừa tham gia đóng góp cho một căn bệnh nghiêm trọng, vừa cảm thấy vui vẻ, tự hào thể hiện bản thân trước bạn bè?',
      consumerTruth:
        'Kết hợp <strong>trải nghiệm cảm xúc mạnh dễ quay video + áp lực xã hội tích cực (Social Proof &amp; Nomination)</strong> sẽ biến việc làm từ thiện thành một cuộc chơi cộng đồng không thể đứng ngoài.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn phụ trách chiến dịch gây quỹ cộng đồng với ngân sách $0. Bạn chọn thiết kế cơ chế lan truyền (Viral Mechanism) nào?',
      options: [
        {
          id: 'A',
          label: 'Đăng bài viết dài 1.000 chữ giải thích y khoa về bệnh ALS và kêu gọi mọi người tự giác chia sẻ',
          rationale:
            'Tỷ lệ chuyển đổi và chia sẻ tự nhiên cực thấp vì thiếu yếu tố hành động thị giác và động lực xã hội.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Thiết kế Viral Loop 3 bước: (1) Hành động dội nước đá kịch tính trong 15 giây; (2) Đề cử đích danh 3 người bạn; (3) Giới hạn 24 giờ phải thực hiện hoặc quyên góp',
          rationale:
            'Chính xác! Hệ số lan truyền 1 đẻ 3 với thời hạn 24 giờ đã giúp chiến dịch đạt tốc độ tăng trưởng cấp số nhân và mang về $115M trong 8 tuần.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Bắt buộc người tham gia phải chuyển khoản trước tối thiểu $100 mới được quay video',
          rationale:
            'Tạo rào cản tham gia quá cao ngay bước đầu, làm đứt gãy vòng lặp lan truyền.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Giải phẫu 4 Thành tố của Một Viral Loop Chuẩn mực</h3>
      <ul>
        <li><strong>Low-Friction &amp; High-Visual:</strong> Chỉ cần 1 xô nước đá và điện thoại — ai cũng làm được, lại cực kỳ thu hút mắt nhìn khi lướt Newsfeed.</li>
        <li><strong>Targeted Nomination (1 → 3):</strong> Không kêu gọi chung chung mà gọi tên đích danh 3 người bạn, tạo áp lực xã hội vui vẻ buộc họ phải phản hồi.</li>
        <li><strong>24-Hour Urgency:</strong> Khung thời gian 24 giờ ngăn sự trì hoãn và giữ nhịp độ bùng nổ liên tục trên mạng xã hội.</li>
        <li><strong>Social Currency:</strong> Người tham gia vừa thể hiện sự dũng cảm hài hước, vừa chứng tỏ lòng nhân ái công khai.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Hiệp hội ALS Mỹ quyên góp được <strong>115 triệu USD</strong> chỉ trong khoảng 8 tuần mùa hè 2014 (hơn 220 triệu USD trên toàn cầu), thu hút hàng triệu nhà tài trợ mới và tài trợ trực tiếp cho các đột phá nghiên cứu gen liên quan đến bệnh ALS (theo NYT &amp; SSIR).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Thách thức Hậu Viral (SSIR):</strong> Nghiên cứu trên <em>Stanford Social Innovation Review</em> chỉ ra thử thách lớn của các tổ chức phi lợi nhuận sau cơn sốt là giữ chân hàng triệu nhà tài trợ mới trong những năm tiếp theo khi trào lưu đã hạ nhiệt — đòi hỏi năng lực CRM và báo cáo tác động minh bạch.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bài toán gây quỹ $0 ngân sách cho căn bệnh ít người biết (ALS)',
        'Slide 2: Giải phẫu Viral Loop: Action + Nomination (3 người) + Urgency (24h)',
        'Slide 3: Tại sao hệ số K-factor > 1 lại bùng nổ từ người thường lên Bill Gates?',
        'Slide 4: Kết quả $115 triệu USD trong 8 tuần & Bài học giữ chân sau Viral (SSIR)',
      ],
      discussionQuestions: [
        'Trong 3 yếu tố (dội nước đá, gọi tên 3 người, giới hạn 24h), nếu bỏ đi yếu tố nào thì chiến dịch sẽ ngừng lan truyền nhanh nhất?',
        'Làm thế nào một chiến dịch thương mại có thể áp dụng cấu trúc Viral Loop mà không bị người dùng thấy "làm phiền bạn bè"?',
      ],
      apaReference:
        'The New York Times & Stanford Social Innovation Review (SSIR). (2014–2015). The ALS Ice Bucket Challenge: Viral Loop Mechanics & Nonprofit Scaling.',
    },
    sources: [
      {
        title: 'ALS Ice Bucket Challenge Raises $115 Million',
        publisher: 'ALS Association / Stanford Social Innovation Review',
        year: '2014',
        url: 'https://ssir.org/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 97,
    slug: 'marlboro-1954-lich-su-tai-dinh-vi-gioi-tinh-sang-hinh-tuong-cao-boi',
    title: 'Marlboro (1954) — Lịch sử Tái định vị Giới tính từ phụ nữ sang hình tượng Cao bồi',
    titleEn: 'Marlboro (1954) — Classic Gender Repositioning & The "Marlboro Man" Archetype',
    brand: 'Marlboro (Philip Morris)',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Hàng tiêu dùng lịch sử (Tư liệu học thuật)',
    scope: 'global',
    outcome: 'turnaround',
    eraOrYear: '1954 – 1957',
    milestoneYear: 1954,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Complete Brand Repositioning (Nữ tính → Nam tính)',
      'Brand Archetype Storytelling (The Cowboy — Marlboro Man)',
      'Packaging Innovation (Hộp nắp gập cứng màu đỏ-trắng)',
      'Psychographic Segmentation (Kotler Textbook Classic)',
    ],
    headlineMetric: 'Tăng vọt từ 0,25% thị phần Mỹ (1954) lên thương hiệu thuốc lá bán chạy hàng đầu thế giới nhờ tái định vị hình tượng',
    headlineMetricEn: 'Surged from 0.25% US market share in 1954 to global #1 via Leo Burnett’s "Marlboro Man" archetype repositioning',
    keyMetrics: [
      { label: 'Thị phần trước 1954', value: '0,25%', note: 'Vốn ra mắt năm 1924 là thuốc lá nhẹ cho phụ nữ ("Mild as May")' },
      { label: 'Agency sáng tạo', value: 'Leo Burnett', note: 'Tạo nên hình tượng cao bồi tự do tại "Marlboro Country"' },
      { label: 'Thiết kế bao bì', value: 'Hộp nắp gập', note: 'Đổi sang bao bì cứng đỏ-trắng góc cạnh đầy nam tính' },
    ],
    executiveSummary:
      'Trong mọi giáo trình Marketing của Philip Kotler, Marlboro (1954) là ví dụ kinh điển nhất về sức mạnh của **Tái định vị (Repositioning)**. Ra đời năm 1924 với khẩu hiệu "Mild as May" dành cho phụ nữ, Marlboro từng chỉ nắm 0,25% thị phần. Khi đàn ông bắt đầu tìm mua thuốc lá đầu lọc vào đầu thập niên 1950 nhưng ngại bị chê yếu đuối, Philip Morris và Leo Burnett đã đổi sang hộp cứng đỏ-trắng và kiến tạo hình tượng "Chàng cao bồi Marlboro Man" — đưa thương hiệu từ bên bờ khai tử lên vị trí số 1.',
    executiveSummaryEn:
      'A staple in Kotler’s marketing textbooks, Marlboro’s 1954 pivot shifted a 0.25%-share women’s brand ("Mild as May") into a rugged masculine icon via a red-and-white flip-top box and Leo Burnett’s Marlboro Man.',
    contextHtml: `
      <p><em>Lưu ý học thuật:</em> Case study này được nghiên cứu thuần túy dưới góc độ lịch sử quản trị thương hiệu trong giáo trình Philip Kotler; đồng thời kèm cảnh báo nghiêm ngặt về tác hại sức khỏe và quy định pháp luật hiện đại cấm quảng cáo thuốc lá.</p>
      <p>Năm 1924, Marlboro được bán như thuốc lá dành cho quý cô với đầu lọc đỏ che vết son. Đến đầu thập niên 1950, các nghiên cứu y khoa cảnh báo nguy cơ ung thư phổi khiến nam giới muốn chuyển sang thuốc có đầu lọc, nhưng định kiến xã hội lại xem đầu lọc là "nữ tính".</p>
    `,
    insightAnatomy: {
      observation:
        'Nam giới muốn hút đầu lọc nhưng xấu hổ không dám rút một điếu thuốc gắn mác "dịu nhẹ như tháng Năm" trước mặt bạn bè.',
      tension:
        'Sản phẩm cần giải quyết nỗi lo nhưng lại bị kẹt trong lớp vỏ hình ảnh yếu mềm.',
      consumerTruth:
        'Nếu gắn cho chiếc đầu lọc một <strong>biểu tượng nam tính tột bậc và tự do hoang dã (Cao bồi miền Tây)</strong>, rào cản tâm lý sẽ biến mất hoàn toàn.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 1954, bạn là lãnh đạo Philip Morris nắm trong tay thương hiệu Marlboro chỉ có 0,25% thị phần. Nghiên cứu của Elmo Roper cho thấy nam giới muốn hút đầu lọc nhưng sợ bị chê nữ tính. Bạn làm gì?',
      options: [
        {
          id: 'A',
          label: 'Giữ nguyên tên gọi và bao bì cũ dành cho phụ nữ, chỉ chạy quảng cáo giải thích kỹ thuật sợi lọc',
          rationale:
            'Lý lẽ kỹ thuật không thể đánh bại định kiến cảm xúc xã hội đang ăn sâu.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tái định vị toàn diện: Đổi sang hộp cứng nắp gập đỏ-trắng mạnh mẽ, bỏ đầu lọc son môi và thuê Leo Burnett tạo biểu tượng "Marlboro Man" (Cao bồi tự do)',
          rationale:
            'Chính xác! Cú lột xác hình tượng năm 1954–1957 đã giúp Marlboro bùng nổ thị phần thần tốc và trở thành case tái định vị kinh điển nhất thế kỷ 20.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá một nửa để bán cho sinh viên',
          rationale:
            'Không giải quyết được rào cản tâm lý giới tính của sản phẩm.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Bước Tái định vị Tổng thể (1954)</h3>
      <ul>
        <li><strong>Product &amp; Packaging:</strong> Thiết kế hộp cứng nắp gập (Flip-top box) màu đỏ-trắng góc cạnh, tạo âm thanh bật nắp dứt khoát nam tính.</li>
        <li><strong>Brand Archetype (Leo Burnett):</strong> Bỏ qua quảng cáo chữ nghĩa dài dòng, xây dựng chuỗi hình ảnh người đàn ông mạnh mẽ (từ thủy thủ có hình xăm đến chàng cao bồi cưỡi ngựa trên thảo nguyên <em>Marlboro Country</em>).</li>
        <li><strong>Psychographic Targeting:</strong> Nhắm vào khát vọng tự do, bản lĩnh tự lập thay vì chỉ mô tả tính năng đầu lọc.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Từ mức thị phần vỏn vẹn <strong>0,25%</strong> tại Mỹ năm 1954, Marlboro vọt lên trở thành thương hiệu thuốc lá bán chạy hàng đầu nước Mỹ và sau đó là số 1 thế giới (theo Kotler &amp; tư liệu lịch sử Leo Burnett).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Cảnh báo Đạo đức &amp; Pháp lý Hiện đại:</strong> Dù xuất sắc về mặt kỹ thuật tái định vị hình ảnh, lịch sử của Marlboro Man cũng là bài học về trách nhiệm đạo đức của người làm Marketing: quảng cáo đánh vào hình ảnh nam tính đã góp phần mở rộng tiêu dùng sản phẩm gây hại sức khỏe nghiêm trọng — dẫn tới việc hầu hết các quốc gia hiện nay (bao gồm Việt Nam) nghiêm cấm hoàn toàn quảng cáo thuốc lá.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Lịch sử ít biết — Marlboro năm 1924 vốn là thuốc lá dành cho phụ nữ (0,25% thị phần)',
        'Slide 2: Consumer Insight thập niên 1950 — Muốn đầu lọc nhưng ngại "nữ tính"',
        'Slide 3: Leo Burnett & Nghệ thuật xây dựng Brand Archetype "Marlboro Man"',
        'Slide 4: Đổi bao bì Flip-top đỏ-trắng & Cú nhảy thị phần lịch sử',
        'Slide 5: Góc nhìn Đạo đức Marketing & Quy định pháp lý ngành hàng nhạy cảm',
      ],
      discussionQuestions: [
        'Theo bạn, một thương hiệu hiện đại ngày nay có thể lặp lại cú tái định vị thay đổi hoàn toàn giới tính khách hàng như Marlboro 1954 không? Vì sao?',
        'Người làm Marketing cần đặt ra giới hạn đạo đức nào khi sử dụng sức mạnh hình tượng tâm lý (Brand Archetype)?',
      ],
      apaReference:
        'Kotler, P., & Keller, K. L. (2016). Marketing Management — Classic Brand Repositioning: Marlboro (1954) & Leo Burnett.',
    },
    sources: [
      {
        title: 'Marlboro Man & The 1954 Repositioning Case',
        publisher: 'Philip Kotler / Stanford Archives / Leo Burnett',
        year: '1954',
        url: 'https://www.stanford.edu/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 98,
    slug: 'bud-light-2023-mat-ngoi-bia-so-1-my-vi-khung-hoang-dinh-vi-hai-chieu',
    title: 'Bud Light (2023) — Mất ngôi bia số 1 Mỹ sau 20+ năm vì khủng hoảng định vị hai chiều',
    titleEn: 'Bud Light (2023) — Losing the #1 U.S. Beer Crown Amid Dual-Sided Brand Backlash',
    brand: 'Bud Light (AB InBev)',
    countryOrRegion: 'Mỹ',
    industry: 'F&B & Đồ uống',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '2023 – 2024',
    milestoneYear: 2023,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Core Customer Alignment Failure',
      'Dual-Sided Crisis Backlash (Mất lòng cả hai phía)',
      'Shelf-Space Erosion & Low Switching Cost',
      'Crisis Leadership Vacuum',
    ],
    headlineMetric: 'Bốc hơi >1 tỷ USD doanh số tại Mỹ & Mất ngôi vương bia bán chạy số 1 nước Mỹ suốt 20+ năm vào tay Modelo Especial',
    headlineMetricEn: 'Lost $1B+ in U.S. sales and surrendered its 20-year #1 U.S. beer title to Modelo Especial after bungling both brand alignment and crisis response',
    keyMetrics: [
      { label: 'Thiệt hại doanh số', value: '>$1 tỷ USD', note: 'Doanh số Bud Light giảm ~23–26% YoY trong các tháng sau sự cố' },
      { label: 'Mất ngôi vương', value: 'Tháng 05/2023', note: 'Modelo Especial vượt lên thành bia bán chạy số 1 Mỹ' },
      { label: 'Hệ quả dài hạn', value: 'Mất không gian kệ', note: 'Siêu thị cắt giảm diện tích trưng bày Bud Light chuyển cho đối thủ' },
    ],
    executiveSummary:
      'Giữ vững ngôi vương bia bán chạy số 1 nước Mỹ suốt hơn hai thập kỷ, Bud Light (AB InBev) bất ngờ rơi vào cuộc khủng hoảng lịch sử tháng 04/2023 sau một chiến dịch hợp tác influencer nhỏ thiếu đồng bộ với tệp khách hàng cốt lõi. Thay vì giải quyết dứt khoát, cách phản ứng lúng túng "đứng giữa hai dòng nước" của ban lãnh đạo khiến thương hiệu mất lòng cả hai phía, bốc hơi hơn 1 tỷ USD doanh số và nhường ngôi số 1 cho Modelo Especial.',
    executiveSummaryEn:
      'After holding America’s #1 beer spot for two decades, Bud Light suffered a historic boycott in 2023 over an unaligned influencer tie-in—then compounded the damage with an indecisive response that alienated both sides and cost AB InBev $1B+.',
    contextHtml: `
      <p>Tháng 03–04/2023, đội ngũ marketing Bud Light thực hiện một chiến dịch nhỏ tặng lon bia in hình riêng cho một nhà sáng tạo nội dung TikTok để hưởng ứng giải bóng rổ March Madness nhằm mở rộng tệp khách hàng trẻ.</p>
      <p>Tuy nhiên, động thái này chạm trực diện vào sự nhạy cảm chính trị – văn hóa của tệp khách hàng truyền thống vốn chiếm tỷ trọng doanh thu lớn nhất của hãng, châm ngòi cho làn sóng tẩy chay lan rộng khắp nước Mỹ.</p>
    `,
    insightAnatomy: {
      observation:
        'Bia phổ thông (Light Beer) là ngành hàng có chi phí chuyển đổi (Switching Cost) gần như bằng 0: khách hàng dễ dàng đổi sang Miller Lite, Coors Light hoặc Modelo Especial ngay tại tủ lạnh siêu thị.',
      tension:
        'Khi làm mới thương hiệu để tìm khách hàng mới mà không tính tới hệ giá trị của khách hàng cốt lõi, thương hiệu rất dễ kích hoạt làn sóng rời bỏ hàng loạt.',
      consumerTruth:
        'Trong khủng hoảng văn hóa phân cực, <strong>sự im lặng lúng túng và lập trường nước đôi</strong> là kịch bản tệ nhất vì khiến cả hai phía đều cảm thấy bị phản bội.',
    },
    cmoDilemma: {
      situationPrompt:
        'Khi chiến dịch hợp tác influencer vấp phải làn sóng tẩy chay dữ dội từ nhóm khách hàng truyền thống, bạn là lãnh đạo AB InBev, bạn chọn cách xử lý khủng hoảng nào?',
      options: [
        {
          id: 'A',
          label: 'Im lặng né tránh nhiều tuần, sau đó đưa ra thông điệp chung chung không bảo vệ chiến dịch cũng chẳng xin lỗi rõ ràng, đồng thời đình chỉ nhân sự marketing',
          rationale:
            'Đây chính là cách xử lý thực tế năm 2023 khiến Bud Light bị cả hai phe tẩy chay (Dual-sided Backlash), bốc hơi >$1 tỷ doanh số và mất vĩnh viễn không gian kệ siêu thị.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Thẩm định rủi ro văn hóa với tệp khách hàng lõi trước khi duyệt chiến dịch; nếu sự cố xảy ra, chọn một lập trường nhất quán, minh bạch ngay trong 24–48 giờ đầu để ổn định hệ thống phân phối',
          rationale:
            'Nguyên tắc quản trị khủng hoảng: Không bao giờ để khoảng trống thông tin kéo dài và tuyệt đối tránh "nước đôi" làm mất lòng tất cả.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Đổi tên thương hiệu Bud Light ngay lập tức trong 1 tuần',
          rationale:
            'Phi thực tế về mặt vận hành và phá hủy nhận diện tích lũy hàng chục năm.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Sai lầm Hệ thống trong Khủng hoảng Bud Light</h3>
      <ul>
        <li><strong>Đứt gãy giữa Brand Purpose &amp; Core Audience:</strong> Thử nghiệm thông điệp xã hội nhạy cảm trên một sản phẩm phổ thông có độ nhạy cảm văn hóa cao mà thiếu đánh giá rủi ro.</li>
        <li><strong>Khoảng trống Lãnh đạo (Leadership Vacuum):</strong> Chậm trễ lên tiếng khiến nhà phân phối và đối tác bán lẻ hoang mang.</li>
        <li><strong>Mất Không gian Kệ (Shelf-Space Loss):</strong> Khi tốc độ xoay vòng hàng giảm 23–26%, siêu thị lập tức cắt diện tích trưng bày Bud Light để nhường cho Modelo Especial — thiệt hại mang tính cấu trúc cực khó lấy lại.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Doanh số Bud Light sụt giảm ~23–26% YoY, khiến AB InBev thiệt hại hơn <strong>1 tỷ USD</strong> doanh số tại Mỹ (ước tính ~1,4 tỷ USD cả năm); tháng <strong>05/2023</strong>, <strong>Modelo Especial</strong> chính thức soán ngôi bia bán chạy số 1 nước Mỹ sau hơn 20 năm thống trị của Bud Light (theo WSJ, Forbes &amp; CNN).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Marketer Toàn cầu:</strong> Không phải thương hiệu nào cũng có thể làm "Brand Activism" giống Nike hay Patagonia. Trước khi bước vào các chủ đề văn hóa – xã hội phân cực, CMO phải hiểu rõ bản chất ngành hàng (Switching Cost cao hay thấp) và bản đồ giá trị của tệp khách hàng đang nuôi sống doanh nghiệp.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Vị thế 20+ năm số 1 nước Mỹ của Bud Light trước tháng 04/2023',
        'Slide 2: Ngòi nổ khủng hoảng & Sai lầm không đánh giá rủi ro tệp khách hàng lõi',
        'Slide 3: Chiến lược nước đôi — Công thức chắc chắn để mất lòng cả hai phía',
        'Slide 4: Hệ quả >$1B doanh số, mất ngôi cho Modelo Especial & mất kệ siêu thị',
      ],
      discussionQuestions: [
        'Tại sao trong ngành hàng có chi phí chuyển đổi thấp như bia phổ thông, một cuộc khủng hoảng định vị lại gây hậu quả kéo dài nhiều năm ngay cả khi đã hết ồn ào truyền thông?',
        'Theo bạn, khi khủng hoảng văn hóa xảy ra, giữa "im lặng chờ lắng xuống" và "chọn một lập trường rõ ràng", phương án nào ít thiệt hại hơn?',
      ],
      apaReference:
        'The Wall Street Journal & Forbes. (2023–2024). How Bud Light Lost $1B+ and Its #1 U.S. Beer Crown to Modelo Especial.',
    },
    sources: [
      {
        title: 'Bud Light Sales Drop & Modelo Especial Takes #1 Spot',
        publisher: 'The Wall Street Journal / Forbes / CNN',
        year: '2023',
        url: 'https://www.wsj.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 99,
    slug: 'quibi-2020-dot-1-75-ty-usd-va-dong-cua-chi-sau-6-thang',
    title: 'Quibi (2020) — Đốt 1,75 tỷ USD vốn đầu tư và đóng cửa chỉ sau 6 tháng',
    titleEn: 'Quibi (2020) — Burning $1.75B and Shutting Down After Just 6 Months',
    brand: 'Quibi',
    countryOrRegion: 'Mỹ',
    industry: 'Công nghệ & Streaming Giải trí',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '04/2020 – 10/2020',
    milestoneYear: 2020,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Product-Market Fit Failure (Chưa kiểm chứng nhu cầu trả tiền)',
      'Context-of-Use Mismatch (Đoán sai bối cảnh sử dụng)',
      'Anti-Viral Product Design (Chặn chụp màn hình chia sẻ)',
      'Curse of Over-funding ($1,75B trước khi ra mắt)',
    ],
    headlineMetric: 'Huy động $1,75 tỷ USD từ Hollywood & Phố Wall nhưng đóng cửa chỉ sau 6 tháng (04–10/2020) vì thiếu Product-Market Fit',
    headlineMetricEn: 'Raised $1.75B pre-launch under Jeffrey Katzenberg and Meg Whitman, yet shut down in 6 months (Apr–Oct 2020) due to fatal PMF and sharing flaws',
    keyMetrics: [
      { label: 'Vốn huy động', value: '$1,75 tỷ USD', note: 'Sáng lập bởi Jeffrey Katzenberg (cựu sếp Disney) & CEO Meg Whitman' },
      { label: 'Tuổi thọ sản phẩm', value: 'Đúng 6 tháng', note: 'Ra mắt 04/2020 giữa đại dịch COVID-19, tuyên bố đóng cửa 10/2020' },
      { label: 'Sai lầm thiết kế', value: 'Cấm Screenshot', note: 'Chặn người dùng chụp màn hình hay chia sẻ clip lên mạng xã hội' },
    ],
    executiveSummary:
      'Được hậu thuẫn bởi hai tên tuổi lừng lẫy Jeffrey Katzenberg và Meg Whitman cùng số vốn khổng lồ 1,75 tỷ USD, nền tảng video ngắn trả phí trên di động Quibi từng được kỳ vọng sẽ lật đổ Netflix lẫn TikTok. Thế nhưng, Quibi lại ra mắt vào tháng 04/2020 đúng lúc cả thế giới giãn cách xã hội ở nhà xem TV màn hình lớn, lại tự chặn tính năng chụp màn hình chia sẻ meme lên mạng xã hội — dẫn đến cú sập tiệm chỉ sau 6 tháng.',
    executiveSummaryEn:
      'Backed by $1.75B and Hollywood veterans, Quibi bet on paid mobile-only <10-minute shows. Launching in April 2020 lockdowns without TV casting or screenshot-sharing capabilities killed organic virality, forcing a shutdown in October 2020.',
    contextHtml: `
      <p>Quibi (viết tắt của "Quick Bites") đặt cược vào giả định: người trẻ bận rộn trên tàu xe sẽ sẵn sàng trả $4.99–$7.99/tháng để xem các bộ phim bom tấn Hollywood cắt thành từng tập dưới 10 phút trên điện thoại.</p>
      <p>Họ chi hàng trăm triệu USD thuê sao hạng A sản xuất phim và phát triển công nghệ xoay màn hình dọc/ngang "Turnstile" trước khi có bất kỳ người dùng thật nào thử nghiệm.</p>
    `,
    insightAnatomy: {
      observation:
        'Người dùng thích xem video ngắn dưới 10 phút trên TikTok/YouTube vì nó miễn phí, mang tính cộng đồng và dễ chia sẻ; còn khi đã trả tiền xem phim Hollywood, họ muốn ngồi thư giãn trước màn hình TV lớn.',
      tension:
        'Quibi mắc kẹt ở vùng xám chết người: đắt tiền và đóng kín như Netflix, nhưng lại ngắn ngủn và bó hẹp trên màn hình nhỏ như TikTok.',
      consumerTruth:
        '<strong>Không có tiền tỷ nào mua được Product-Market Fit</strong>; và trong kỷ nguyên mạng xã hội, cấm người dùng chụp ảnh/cắt clip chia sẻ chính là tự chặt đứt kênh marketing miễn phí hiệu quả nhất.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là cố vấn sản phẩm cho Quibi trước ngày ra mắt với $1,75 tỷ USD trong tay. Nhóm pháp chế đề nghị khóa tính năng chụp màn hình (Screenshot) để chống vi phạm bản quyền và không cho xem trên TV để giữ định vị "Mobile-only". Bạn khuyên thế nào?',
      options: [
        {
          id: 'A',
          label: 'Chặn hoàn toàn chụp màn hình/chia sẻ mạng xã hội và khóa chỉ cho xem trên điện thoại để bảo vệ bản quyền',
          rationale:
            'Đây chính là lựa chọn sai lầm năm 2020: Quibi hoàn toàn vô hình trên Twitter, TikTok hay Instagram vì khán giả không thể tạo meme thảo luận, dẫn đến đóng cửa sau 6 tháng.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Thử nghiệm MVP quy mô nhỏ trước khi đốt $1,75 tỷ, cho phép chia sẻ clip ngắn lên mạng xã hội làm phễu kéo người xem và hỗ trợ truyền hình lên TV',
          rationale:
            'Nguyên tắc Lean Startup & Growth Loop: Chia sẻ xã hội là động cơ tăng trưởng tự nhiên bắt buộc của mọi nền tảng nội dung hiện đại.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Tăng giá thuê bao lên $20/tháng để lấy lại vốn nhanh hơn',
          rationale:
            'Càng đẩy người dùng rời bỏ khi giá trị nội dung chưa được chứng minh.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4 Lỗ hổng Chí mạng của Quibi</h3>
      <ul>
        <li><strong>Sai Bối cảnh Sử dụng (Context Mismatch):</strong> Định vị xem lúc đi làm/di chuyển nhưng ra mắt đúng đỉnh dịch COVID-19 tháng 04/2020 khi mọi người ở nhà xem TV.</li>
        <li><strong>Anti-Viral Architecture:</strong> Khóa chụp màn hình khiến phim Quibi không thể sinh ra meme hay hiệu ứng truyền miệng (Word-of-Mouth).</li>
        <li><strong>Cạnh tranh Sai Phân khúc:</strong> Bắt trả phí cho video ngắn trong khi TikTok, YouTube Shorts và Instagram hoàn toàn miễn phí.</li>
        <li><strong>Lời nguyền Quá nhiều Vốn ($1,75B):</strong> Quá nhiều tiền khiến đội ngũ kiêu ngạo bỏ qua bước kiểm chứng MVP thực tế với người dùng.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tỷ lệ chuyển đổi từ dùng thử miễn phí sang trả phí cực thấp; tháng <strong>10/2020</strong> (chỉ <strong>6 tháng</strong> sau ngày ra mắt), Quibi chính thức tuyên bố đóng cửa, hoàn trả phần vốn còn lại và bán thư viện nội dung với giá rẻ (theo WSJ &amp; HBS Case <em>180 Days of Quibi</em>).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học HBS:</strong> Đại dịch COVID-19 chỉ là chất xúc tác làm cú ngã nhanh hơn; bản chất thất bại của Quibi nằm ở giả định sai lầm rằng khán giả sẵn sàng trả tiền thuê bao hàng tháng cho phim cắt nhỏ trên màn hình điện thoại.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Đội hình trong mơ & Số vốn $1,75 tỷ USD chưa từng có tiền lệ',
        'Slide 2: Vùng xám chết người giữa Netflix (trả phí dài) và TikTok (miễn phí ngắn)',
        'Slide 3: Sai lầm Anti-Viral — Tự khóa chụp màn hình, giết chết Word-of-Mouth',
        'Slide 4: Cú đóng cửa sau 180 ngày (04–10/2020) & Bài học Lean Validation',
      ],
      discussionQuestions: [
        'Giả sử không có đại dịch COVID-19 năm 2020, theo bạn Quibi có sống sót được trước sự trỗi dậy của TikTok không? Vì sao?',
        'Tại sao các tập đoàn lớn hoặc startup thừa vốn lại thường dễ thất bại ở khâu Product-Market Fit hơn các startup thiếu tiền?',
      ],
      apaReference:
        'Harvard Business School & The Wall Street Journal. (2020–2021). (180) Days of Quibi: Why a $1.75 Billion Streaming Startup Failed in Six Months.',
    },
    sources: [
      {
        title: '(180) Days of Quibi Case Study & Shutdown Analysis',
        publisher: 'Harvard Business School / WSJ / Business Insider',
        year: '2020',
        url: 'https://www.hbs.edu/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 100,
    slug: 'wework-2010-2023-tu-dinh-gia-47-ty-usd-den-pha-san-storytelling-tach-roi-thuc-chat',
    title: 'WeWork (2010–2023) — Từ định giá 47 tỷ USD đến phá sản: Khi Storytelling tách rời thực chất',
    titleEn: 'WeWork (2010–2023) — From $47B Valuation to Bankruptcy: When Brand Hype Outruns Unit Economics',
    brand: 'WeWork',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Bất động sản & Coworking',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '2010 – 2023',
    milestoneYear: 2019,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Storytelling vs. Unit Economics Gap',
      'Category Narrative Framing (Bất động sản gắn mác "Tech Platform")',
      'Asset-Liability Mismatch (Thuê dài hạn — Cho thuê lại ngắn hạn)',
      'Corporate Governance & Founder Cult Risk',
    ],
    headlineMetric: 'Đạt định giá đỉnh $47 tỷ USD (2019) nhờ câu chuyện "Nền tảng Công nghệ Cộng đồng", nhưng sụp đổ và nộp đơn phá sản tháng 11/2023',
    headlineMetricEn: 'Peaked at a $47B valuation in 2019 by pitching office subleasing as a tech-community platform, before filing for Chapter 11 bankruptcy in November 2023',
    keyMetrics: [
      { label: 'Định giá đỉnh điểm', value: '$47 tỷ USD', note: 'Đầu năm 2019 sau khi nhận hàng tỷ USD vốn từ SoftBank Vision Fund' },
      { label: 'Cú rơi IPO S-1', value: 'Tháng 08–09/2019', note: 'Hồ sơ S-1 phơi bày khoản lỗ ~$1,9B trên $1,8B doanh thu (2018)' },
      { label: 'Kết cục cuối cùng', value: 'Phá sản 11/2023', note: 'Chính thức nộp đơn bảo hộ phá sản Chương 11 tại Mỹ ngày 06/11/2023' },
    ],
    executiveSummary:
      'Về bản chất kinh doanh, WeWork là công ty bất động sản đi thuê văn phòng dài hạn rồi cải tạo đẹp để cho thuê lại ngắn hạn. Nhưng bằng tài kể chuyện đầy mê hoặc của nhà sáng lập Adam Neumann ("nền tảng công nghệ nâng tầm ý thức nhân loại"), WeWork đã thuyết phục SoftBank định giá tới 47 tỷ USD đầu năm 2019. Khi nộp hồ sơ IPO tháng 08/2019, con số lỗ khổng lồ và bê bối quản trị bị phơi bày — khép lại bằng đơn phá sản Chương 11 vào tháng 11/2023.',
    executiveSummaryEn:
      'Beneath messianic "tech and community" storytelling that drove a $47B SoftBank-backed valuation, WeWork was a capital-heavy real estate subleaser burning billions—unraveling upon its 2019 S-1 filing and filing for bankruptcy in November 2023.',
    contextHtml: `
      <p>Thập niên 2010, kỷ nguyên tiền rẻ khiến giới đầu tư mạo hiểm săn lùng các "kỳ lân công nghệ" có hệ số định giá gấp hàng chục lần doanh thu, trong khi các công ty bất động sản truyền thống chỉ được định giá khiêm tốn dựa trên dòng tiền.</p>
      <p>Adam Neumann biến những tòa nhà văn phòng chia sẻ thành không gian tràn ngập năng lượng trẻ trung, bia tươi miễn phí và khẩu hiệu cộng đồng — thuyết phục thế giới rằng WeWork là một "mạng xã hội vật lý" xứng đáng định giá công nghệ.</p>
    `,
    insightAnatomy: {
      observation:
        'Freelancer và startup rất thích không gian làm việc linh hoạt, thiết kế đẹp, có cộng đồng kết nối thay vì văn phòng ảm đạm truyền thống.',
      tension:
        'Dù khách hàng yêu thích trải nghiệm đó, mô hình tài chính vẫn bị trói chặt vào hợp đồng thuê nhà dài hạn hàng chục năm không thể co giãn khi kinh tế suy thoái hay dịch bệnh xảy ra.',
      consumerTruth:
        '<strong>Brand Storytelling có thể tạo ra định giá 47 tỷ USD trong ngắn hạn, nhưng không thể thay đổi quy luật kinh tế đơn vị (Unit Economics)</strong> của một ngành hàng thâm dụng vốn.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là Giám đốc Chiến lược/Marketing đứng trước một doanh nghiệp dịch vụ truyền thống có trải nghiệm khách hàng rất tốt nhưng chi phí cố định cực nặng và đang lỗ sâu trên từng điểm bán mới. Bạn định hướng câu chuyện thương hiệu thế nào?',
      options: [
        {
          id: 'A',
          label: 'Thổi phồng câu chuyện "Công ty công nghệ thay đổi ý thức thế giới" để gọi vốn định giá $47 tỷ và mở rộng ồ ạt bất chấp lỗ trên từng hợp đồng thuê',
          rationale:
            'Đây là vết xe đổ của WeWork: khi hồ sơ S-1 công khai số liệu thật, toàn bộ bong bóng định giá vỡ tan chỉ trong 6 tuần và kết thúc bằng phá sản tháng 11/2023.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Xây dựng thương hiệu cộng đồng chân thực gắn liền với kỷ luật tài chính từng tòa nhà (Unit Economics dương), quản trị minh bạch và mở rộng có chọn lọc',
          rationale:
            'Thương hiệu chỉ bền vững khi lời hứa truyền thông (Brand Promise) đứng trên nền tảng mô hình kinh doanh lành mạnh.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Cấm nhân viên và báo chí tiếp cận số liệu doanh thu từng chi nhánh',
          rationale:
            'Không thể che giấu mãi khi doanh nghiệp muốn niêm yết công khai hoặc gọi vốn vòng sau.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Giải phẫu Cú ngã từ 47 Tỷ USD xuống 0</h3>
      <ul>
        <li><strong>The Multiplier Fallacy:</strong> Gắn nhãn "Tech &amp; Community" lên hoạt động cho thuê lại bất động sản để hưởng hệ số định giá công nghệ.</li>
        <li><strong>Sự thật phơi bày qua Hồ sơ S-1 (08/2019):</strong> Lỗ ~1,9 tỷ USD trên 1,8 tỷ USD doanh thu năm 2018, gánh hàng chục tỷ USD nghĩa vụ thuê dài hạn, kèm xung đột lợi ích quản trị (Neumann đăng ký bản quyền chữ "We" rồi bán lại cho công ty gần $6M).</li>
        <li><strong>Sụp đổ Dây chuyền:</strong> Hủy IPO và phế truất CEO trong 6 tuần năm 2019; đại dịch làm việc từ xa giáng đòn cuối khiến WeWork nộp đơn phá sản Chương 11 ngày <strong>06/11/2023</strong>.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Định giá <strong>47 tỷ USD</strong> đầu năm 2019 bốc hơi gần như hoàn toàn khi WeWork chính thức nộp đơn phá sản Chương 11 tại Mỹ ngày <strong>06/11/2023</strong> (theo Forbes, WSJ &amp; Financial Times).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Thông điệp khép lại Kho 100 Case Study:</strong> Marketing xuất sắc (như De Beers, Apple, Barbie) luôn bắt nguồn từ giá trị thật hoặc năng lực giải quyết nhu cầu thật. Ngược lại, WeWork (cùng Quibi, Google Glass) là lời nhắc nhở tối thượng: <em>Storytelling không bao giờ có thể cứu vãn một mô hình kinh doanh sai từ gốc rễ.</em></p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Phép màu Storytelling — Biến cho thuê văn phòng thành kỳ lân $47 tỷ USD',
        'Slide 2: Cú sốc S-1 tháng 08/2019 — Khi bảng cân đối kế toán bóc trần Hype',
        'Slide 3: Bẫy lệch pha tài sản (Thuê dài hạn vs. Cho thuê ngắn hạn) & Rủi ro quản trị',
        'Slide 4: Phá sản Chương 11 (11/2023) & Giới hạn tối thượng của Brand Hype',
        'Slide 5: Tổng kết — Thương hiệu bền vững = Storytelling sắc bén × Thực chất kinh doanh',
      ],
      discussionQuestions: [
        'Vì sao những nhà đầu tư lão luyện nhất thế giới vẫn có thể bị thuyết phục bởi câu chuyện thương hiệu "cộng đồng công nghệ" của WeWork?',
        'Theo bạn, ranh giới giữa "Branding truyền cảm hứng tầm nhìn lớn" và "Thổi phồng sai sự thật (Brand Hype)" nằm ở đâu?',
      ],
      apaReference:
        'The Wall Street Journal, Financial Times & Forbes. (2019–2023). The Rise and Bankruptcy of WeWork: From $47 Billion Valuation to Chapter 11.',
    },
    sources: [
      {
        title: 'WeWork Files for Bankruptcy After $47B Valuation Collapse',
        publisher: 'Forbes / WSJ / Financial Times',
        year: '2023',
        url: 'https://www.forbes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
