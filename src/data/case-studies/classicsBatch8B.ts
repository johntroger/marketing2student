import type { MarketingCaseStudy } from '../../types';

export const classicsBatch8BCases: MarketingCaseStudy[] = [
  {
    id: 75,
    slug: 'mastercard-1997-priceless-gan-100-quoc-gia',
    title: 'Mastercard (1997) — Chiến dịch "Priceless": Biến thẻ tín dụng thành chất xúc tác cho khoảnh khắc vô giá',
    titleEn: 'Mastercard (1997) — "Priceless": Repositioning Credit Cards Around Moments Money Can’t Buy',
    brand: 'Mastercard',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Dịch vụ & Tài chính',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '1997 – nay',
    milestoneYear: 1997,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Global Brand Platform (Chạy tại ~100+ quốc gia)',
      'Category Anxiety Reframing (Nợ nần → Khoảnh khắc gia đình)',
      'Repeatable Copy Formula (Item A: $X, Item B: $Y, Moment: Priceless)',
      'Cultural Localization',
    ],
    headlineMetric: 'Triển khai tại hơn 100 quốc gia & Đảo ngược đà mất thị phần trước Visa, Amex',
    headlineMetricEn: 'Rolled out across 100+ countries & reversed market share decline against Visa and Amex',
    keyMetrics: [
      { label: 'Ra mắt lịch sử', value: 'Năm 1997', note: 'Sáng tạo bởi McCann Erickson với công thức liệt kê giá + "Vô giá"' },
      { label: 'Độ phủ toàn cầu', value: '100+ quốc gia', note: 'Bản địa hóa linh hoạt nhưng giữ nguyên cấu trúc cảm xúc' },
      { label: 'Giải thưởng', value: 'Effie & Cannes', note: 'Một trong những nền tảng quảng cáo tài chính bền bỉ nhất lịch sử' },
    ],
    executiveSummary:
      'Năm 1997, Mastercard đứng thứ 2 và mất dần thị phần vào tay Visa và American Express vì thẻ tín dụng thường bị gắn với nỗi lo nợ nần, lãi suất. Bằng công thức kể chuyện đơn giản nhưng thiên tài ("Hai vé bóng chày: $28... Chuyện trò cùng con trai: Vô giá"), Mastercard biến chiếc thẻ thanh toán thành cầu nối cho những trải nghiệm cảm xúc mà tiền không mua được.',
    executiveSummaryEn:
      'Losing ground to Visa and Amex in 1997, Mastercard overcame credit-card debt stigma with its "Priceless" formula—listing everyday costs before culminating in a human moment money cannot buy across 100+ countries.',
    contextHtml: `
      <p>Cuối thập niên 1990, người tiêu dùng nhìn nhận thẻ tín dụng theo hai thái cực: công cụ khoe đẳng cấp xa hoa (American Express) hoặc gánh nặng chi tiêu nợ nần (lãi suất thẻ). Trong cuộc chiến đó, Mastercard bị kẹt ở giữa và đánh mất bản sắc riêng.</p>
    `,
    insightAnatomy: {
      observation:
        'Người bình thường quẹt thẻ không phải để mua những món đồ xa xỉ khoe mẽ, mà để trả tiền vé xem trận bóng cùng con, mua bó hoa tặng mẹ hoặc một chuyến đi cuối tuần với bạn thân.',
      tension:
        'Quảng cáo thẻ tín dụng hay khoe cảnh tiêu tiền sang chảnh khiến số đông cảm thấy xa lạ hoặc lo sợ lối sống tiêu hoang.',
      consumerTruth:
        'Có những thứ trong cuộc đời cần tiền (và chiếc thẻ) để mở khóa cánh cửa, nhưng <strong>khoảnh khắc kết nối con người đằng sau giao dịch đó mới là thứ Vô giá (Priceless)</strong>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 1997, American Express chiếm lĩnh hình ảnh "đẳng cấp", còn Visa chiếm lĩnh hình ảnh "chấp nhận mọi nơi". Bạn là CMO Mastercard, bạn chọn góc định vị cảm xúc nào?',
      options: [
        {
          id: 'A',
          label: 'Chạy đua làm thẻ kim loại mạ vàng cạnh tranh trực tiếp hình ảnh người giàu với Amex',
          rationale:
            'Khó thắng được di sản xa xỉ lâu đời của Amex và thu hẹp tệp khách hàng trung lưu.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Xây dựng công thức "There are some things money can’t buy. For everything else, there’s Mastercard" (Priceless) tôn vinh khoảnh khắc đời thường của mọi người',
          rationale:
            'Chính xác! Cấu trúc liệt kê giá món đồ vật chất rồi chốt bằng khoảnh khắc "Vô giá" vừa nhắc tới vai trò thanh toán của thẻ một cách tự nhiên, vừa chạm vào trái tim hàng tỷ người dùng toàn cầu.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ quảng cáo lãi suất trả góp 0% trong các tờ rơi',
          rationale:
            'Chỉ mang tính khuyến mãi ngắn hạn, không xây dựng được Brand Equity toàn cầu.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Sức mạnh của Một Cấu trúc Copywriting Dễ Nhân bản</h3>
      <ul>
        <li><strong>Universal Formula:</strong> Bất kỳ quốc gia nào cũng có thể thay 3 món đồ bản địa vào công thức: <em>[Món 1: Giá tiền] + [Món 2: Giá tiền] + [Khoảnh khắc cảm xúc: Vô giá]</em>.</li>
        <li><strong>Humility & Humanity:</strong> Thừa nhận tiền (và thẻ Mastercard) chỉ là phương tiện phục vụ điều quan trọng hơn là tình cảm con người.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Triển khai tại hơn 100 quốc gia với hàng trăm biến thể văn hóa địa phương, đảo ngược đà sụt giảm thị phần cuối thập niên 90 và duy trì sức sống thương hiệu suốt gần 3 thập kỷ (theo Effie Awards & HBR).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Marketer Toàn cầu hóa:</strong> Để một chiến dịch chạy được ở nhiều nền văn hóa khác nhau mà vẫn đồng nhất thương hiệu, hãy thiết kế một <strong>Khung sườn (Creative Template) đủ chặt về cấu trúc nhưng đủ mở về nội dung bản địa</strong>.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh 1997 — Mastercard bị kẹt giữa Visa và American Express',
        'Slide 2: Giải phẫu Insight — Tiền là phương tiện, Khoảnh khắc mới là mục đích',
        'Slide 3: Công thức Copywriting "Priceless" & Khả năng nhân bản tại 100+ quốc gia',
        'Slide 4: Sự chuyển hóa hình ảnh từ "Nợ thẻ tín dụng" sang "Người bạn đồng hành"',
        'Slide 5: Thực hành viết lại kịch bản "Priceless" cho bối cảnh gia đình Việt Nam',
      ],
      discussionQuestions: [
        'Tại sao cấu trúc liệt kê giá tiền các món đồ bình dân trước khi nói "Vô giá" lại giúp Mastercard không bị mang tiếng cổ súy tiêu xài hoang phí?',
        'Hãy thử sáng tác một kịch bản 30 giây theo công thức "Priceless" cho một thương hiệu Việt Nam?',
      ],
      apaReference:
        'McCann Erickson & Mastercard. (1997–2015). "Priceless" Global Brand Platform Case Study (Effie Awards).',
    },
    sources: [
      {
        title: 'How Mastercard’s "Priceless" Campaign Transformed Brand Loyalty Across 100+ Countries',
        publisher: 'Effie Awards / Harvard Business Review',
        year: '2012',
        url: 'https://www.effie.org/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 76,
    slug: 'guinness-1999-good-things-come-to-those-who-wait',
    title: 'Guinness (1999) — "Good Things Come to Those Who Wait": Biến nhược điểm chờ 119,5 giây thành đẳng cấp',
    titleEn: 'Guinness (1999) — "Good Things Come to Those Who Wait": Turning a 119.5-Second Pour into Prestige',
    brand: 'Guinness',
    countryOrRegion: 'Ireland & Anh',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '1999',
    milestoneYear: 1999,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Reframing Product Weakness into Ritual',
      'Sensory & Storytelling Craftsmanship (Surfer Ad)',
      'IPA Effectiveness Grand Prix',
      'Premium Wait-Time Psychology',
    ],
    headlineMetric: 'Thắng IPA Effectiveness Grand Prix & biến 119,5 giây chờ rót bia thành nghi thức cao cấp',
    headlineMetricEn: 'Won IPA Effectiveness Grand Prix & turned a 119.5-second pour delay into a luxury ritual',
    keyMetrics: [
      { label: 'Điểm yếu lý tính', value: '119,5 giây rót bia', note: 'Lâu hơn nhiều so với bia lager rót nhanh khiến khách mất kiên nhẫn' },
      { label: 'Đổi khung nhận thức', value: 'Nghi thức thưởng thức', note: '"Good things come to those who wait" (Điều tốt đẹp đáng để chờ)' },
      { label: 'Giải thưởng hiệu quả', value: 'IPA Grand Prix', note: 'Tăng trưởng doanh số mạnh tại Anh & vinh danh quảng cáo kinh điển' },
    ],
    executiveSummary:
      'Một ly bia đen Guinness chuẩn vị đòi hỏi quy trình rót 2 bước mất đúng 119,5 giây để bọt kem lắng xuống — lâu hơn hẳn bia thường khiến khách hàng tại quán pub mất kiên nhẫn bỏ sang gọi bia khác. Thay vì rút ngắn quy trình làm hỏng chất lượng, Guinness biến thời gian chờ thành nghi thức tự hào qua chiến dịch "Good Things Come to Those Who Wait" (TVC Surfer 1999).',
    executiveSummaryEn:
      'Pouring a proper pint of Guinness takes 119.5 seconds—frustrating impatient pub-goers. Instead of rushing the pour, Guinness reframed the delay as a badge of craftsmanship with its 1999 "Good Things Come to Those Who Wait" campaign.',
    contextHtml: `
      <p>Tại các quán pub ở Anh và Ireland cuối thập niên 1990, tốc độ phục vụ là yếu tố sống còn vào giờ cao điểm. Trong khi các loại bia vàng (Lager) chỉ mất vài chục giây để rót đầy ly, bia đen Guinness với lớp bọt nitơ mịn đặc trưng bắt buộc phải rót làm 2 lần và chờ lắng tổng cộng gần 2 phút (119,5 giây). Khách hàng trẻ thường bực bội và chuyển sang gọi loại bia khác nhanh hơn.</p>
    `,
    insightAnatomy: {
      observation:
        'Khách đứng tại quầy bar sốt ruột nhìn nhân viên rót nửa ly Guinness rồi để sang một bên chờ bọt lắng mới rót tiếp.',
      tension:
        'Nếu ép bartender rót nhanh một lần thì mất lớp bọt kem biểu tượng; nhưng giữ quy trình 2 phút thì khách hàng mất kiên nhẫn.',
      consumerTruth:
        'Con người ghét <em>chờ đợi vô nghĩa</em>, nhưng họ sẵn sàng và tự hào chờ đợi khi biết sự chờ đợi đó là <strong>nghi thức tạo nên một tuyệt tác xứng đáng</strong>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Thời gian rót bia 119,5 giây đang làm giảm tốc độ gọi món của khách hàng trẻ tại quán pub. Là giám đốc thương hiệu Guinness năm 1999, bạn giải quyết thế nào?',
      options: [
        {
          id: 'A',
          label: 'Thay đổi công thức giảm bọt để rót nhanh trong 15 giây giống bia phổ thông',
          rationale:
            'Đánh mất kết cấu kem mịn đặc trưng làm nên linh hồn của bia Guinness.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Giữ nguyên 119,5 giây và tung chiến dịch "Good Things Come to Those Who Wait" (phim ngắn Surfer huyền thoại) để biến 2 phút chờ đợi thành biểu tượng của sự điềm tĩnh và chất lượng',
          rationale:
            'Chính xác! Khách hàng bắt đầu ngắm nhìn dòng bọt lắng xuống trong ly như một màn trình diễn nghệ thuật thay vì phàn nàn chậm chạp.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá 50% cho những ai chịu khó đứng đợi',
          rationale:
            'Tự nhận việc chờ đợi là trải nghiệm tệ cần đền bù bằng tiền, làm giảm giá trị thương hiệu.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Nghệ thuật Reframing (Đổi Khung Nhận thức)</h3>
      <ul>
        <li><strong>Ritualization (Nghi thức hóa):</strong> Đặt tên và phổ biến quy trình rót 2 bước 119,5 giây như tiêu chuẩn vàng của người sành bia.</li>
        <li><strong>TVC "Surfer" (1999):</strong> Hình ảnh những vận động viên lướt sóng kiên nhẫn chờ đợi ngọn sóng hoàn hảo giữa biển động (ẩn dụ bọt bia trắng như bờm ngựa trên sóng), lồng ghép triết lý <em>"Good things come to those who wait"</em>.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Giành giải thưởng hiệu quả cao nhất <strong>IPA Effectiveness Grand Prix</strong>, giúp Guinness đảo ngược nhận thức về thời gian chờ và thúc đẩy tăng trưởng doanh số mạnh mẽ tại thị trường Anh quốc.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Ứng dụng cho Ngành F&B Việt Nam:</strong> Nếu món ăn/đồ uống thủ công của quán bạn mất 10–15 phút để chuẩn bị (như cà phê pha syphon, bánh nướng tại lò), đừng xin lỗi vì chậm — hãy <strong>kể câu chuyện quy trình thủ công</strong> để khách thấy 15 phút chờ đợi là đáng giá!</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Nỗi đau vận hành tại quán pub — 119,5 giây rót bia Guinness',
        'Slide 2: Tâm lý chờ đợi (Occupied vs. Unoccupied Time & Perceived Value)',
        'Slide 3: Phân tích TVC "Surfer" (1999) — Ẩn dụ ngọn sóng và lớp bọt bia',
        'Slide 4: Biến nhược điểm thành Nghi thức Đẳng cấp ("Good Things Come to Those Who Wait")',
        'Slide 5: Ứng dụng Reframing thời gian chờ cho quán F&B tại Việt Nam',
      ],
      discussionQuestions: [
        'Vì sao nói Guinness đã giải quyết bài toán vận hành bằng công cụ Marketing tâm lý thay vì thay đổi dây chuyền sản xuất?',
        'Kể tên một thương hiệu Việt Nam đã biến thời gian chờ đợi (xếp hàng/chờ chế biến) thành yếu tố tăng giá trị cảm nhận?',
      ],
      apaReference:
        'IPA Effectiveness Awards & Abbott Mead Vickers BBDO. (1999–2000). Guinness: Good Things Come to Those Who Wait Case Study.',
    },
    sources: [
      {
        title: 'Guinness "Surfer" & "Good Things Come to Those Who Wait" — IPA & Cannes Classic',
        publisher: 'IPA / Campaign UK / Cannes Lions',
        year: '2000',
        url: 'https://ipa.co.uk/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 77,
    slug: 'salesforce-1999-no-software-du-kich-b2b-khai-sinh-saas',
    title: 'Salesforce (1999 – 2000) — Chiến dịch "No Software": Du kích B2B trước cổng đối thủ Siebel khai sinh kỷ nguyên SaaS',
    titleEn: 'Salesforce (1999–2000) — "No Software": B2B Guerrilla Stunt Against Siebel That Ignited SaaS',
    brand: 'Salesforce',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Công nghệ & App',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '1999 – 2001',
    milestoneYear: 2000,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'B2B Guerrilla Marketing & PR Stunt',
      'Category Creation ("End of Software" → SaaS)',
      'Enemy Positioning (Biến phần mềm cài đặt cũ thành kẻ thù)',
      'Earned Media ROI',
    ],
    headlineMetric: 'Chiếm trọn trang nhất WSJ, NYT & BusinessWeek với ngân sách du kích siêu nhỏ (02/2000)',
    headlineMetricEn: 'Captured front-page WSJ, NYT & BusinessWeek coverage on a tiny startup guerrilla budget (Feb 2000)',
    keyMetrics: [
      { label: 'Sự kiện lịch sử', value: '22/02/2000', note: 'Thuê diễn viên "biểu tình" ngay trước hội nghị Siebel Systems' },
      { label: 'Biểu tượng cốt lõi', value: 'No Software', note: 'Hộp đĩa phần mềm bị gạch chéo đỏ (giống biển cấm Ghostbusters)' },
      { label: 'Tác động ngành', value: 'Khai sinh SaaS', note: 'Thay đổi mô hình B2B từ mua license cài đặt sang thuê bao Cloud' },
    ],
    executiveSummary:
      'Năm 1999, phần mềm doanh nghiệp (CRM) đòi hỏi mua máy chủ đắt đỏ và mất nhiều tháng cài đặt từ đĩa CD bởi các ông lớn như Siebel, Oracle, SAP. Nhà sáng lập Marc Benioff tung khẩu hiệu "No Software" (dấu gạch chéo đỏ qua chữ Software) và thuê đoàn người "biểu tình giả" ngay trước cửa hội nghị khách hàng của đối thủ Siebel ngày 22/02/2000 — đưa startup non trẻ lên trang nhất báo chí tài chính toàn cầu.',
    executiveSummaryEn:
      'In 1999, enterprise CRM meant costly servers and months of installation. Marc Benioff branded Salesforce with a crossed-out "No Software" logo and staged a mock protest outside rival Siebel’s Feb 2000 conference—winning front-page press and launching SaaS.',
    contextHtml: `
      <p>Khi Marc Benioff rời Oracle lập ra Salesforce trong một căn hộ thuê ở San Francisco năm 1999, ngành CRM B2B nằm dưới sự thống trị của Siebel Systems. Bán một phần mềm B2B qua trình duyệt web theo gói thuê bao hàng tháng lúc đó bị giới doanh nghiệp nghi ngờ là "đồ chơi thiếu an toàn". Với ngân sách Marketing ít ỏi, Salesforce không thể mua quảng cáo truyền thống đọ với Siebel hay SAP.</p>
    `,
    insightAnatomy: {
      observation:
        'Các giám đốc công nghệ và kinh doanh cực kỳ mệt mỏi vì phải trả hàng trăm nghìn USD tiền bản quyền trả trước, chờ 6–12 tháng thuê tư vấn viên cài đặt phần mềm rồi lại tốn tiền nâng cấp.',
      tension:
        'B2B Marketing truyền thống quá khô khan, toàn nói về tính năng kỹ thuật trong các phòng hội thảo đóng kín.',
      consumerTruth:
        'Ngay cả trong B2B, người ra quyết định vẫn bị thu hút bởi <strong>một cuộc cách mạng tư tưởng rõ ràng ("Chấm dứt nỗi đau cài đặt phần mềm")</strong> và những màn đối đầu David vs. Goliath đầy kịch tính.',
    },
    cmoDilemma: {
      situationPrompt:
        'Ngày 22/02/2000, đối thủ số 1 Siebel Systems tổ chức hội nghị khách hàng khổng lồ tại Moscone Center (San Francisco). Bạn muốn mọi khách hàng của Siebel biết tới Salesforce ngay hôm đó với chi phí thấp nhất. Bạn làm gì?',
      options: [
        {
          id: 'A',
          label: 'Gửi email giới thiệu tính năng sản phẩm dài 3 trang cho danh sách doanh nghiệp',
          rationale:
            'Bị chìm trong hộp thư rác và không tạo được bất kỳ tiếng vang truyền thông nào.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Thuê diễn viên mặc áo "No Software" cầm biển biểu tình vui nhộn ngay trước cổng hội nghị Siebel kèm đội quay phim tin tức giả lập "Channel 22" để thu hút báo chí',
          rationale:
            'Chính xác! Khi Siebel hoảng hốt cho xe tải lớn đậu che chắn thì vô tình che luôn biển hiệu của chính mình và càng thu hút báo giới; hôm sau WSJ, NYT và BusinessWeek đồng loạt đưa tin miễn phí cho Salesforce.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Mua gian hàng nhỏ ở góc cuối hội chợ của Siebel',
          rationale:
            'Không được đối thủ cho phép và hoàn toàn lép vế trước sân nhà của họ.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Nguyên tắc B2B Guerrilla Marketing của Marc Benioff</h3>
      <ul>
        <li><strong>Tạo Kẻ thù Rõ ràng (Polarizing Enemy):</strong> Không chống lại một công ty cụ thể trên logo, mà chống lại mô hình cũ (<em>"No Software"</em> — chấm dứt phần mềm cài đặt cồng kềnh).</li>
        <li><strong>Manufacture a News Moment:</strong> Biến sự kiện của đối thủ thành sân khấu của mình bằng hành động thị giác gây tò mò (biểu tình hòa bình hài hước).</li>
        <li><strong>Từ B2B Khô khan sang Phong trào:</strong> Chuyển câu chuyện bán công cụ CRM thành cuộc giải phóng doanh nghiệp khỏi gánh nặng IT.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Giành được trang nhất của <em>Wall Street Journal, New York Times, BusinessWeek</em> (gọi Salesforce là "con kiến tại buổi dã ngoại") với chi phí siêu thấp, mở đường đưa Salesforce trở thành gã khổng lồ SaaS hàng trăm tỷ USD (theo <em>Behind the Cloud</em> & Forbes).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Lưu ý Rủi ro Du kích B2B:</strong> Chiến thuật "tấn công sân nhà đối thủ" chỉ thắng khi bạn có <strong>ý tưởng hài hước, văn minh, hợp pháp</strong> và thực sự có sản phẩm đột phá đằng sau để giữ chân khách hàng dùng thử (nếu sản phẩm kém, báo chí chú ý càng nhanh càng phản tác dụng).</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Nỗi đau ngành phần mềm doanh nghiệp năm 1999 (On-premise CRM)',
        'Slide 2: Định vị "No Software" — Biến quy trình cũ thành kẻ thù chung',
        'Slide 3: Màn biểu tình du kích ngày 22/02/2000 trước cổng hội nghị Siebel',
        'Slide 4: Phản ứng sai lầm của Siebel (đậu xe tải che chắn) & Cơn mưa Earned Media',
        'Slide 5: Bài học B2B Marketing không cần khô khan cho Startup SaaS Việt',
      ],
      discussionQuestions: [
        'Vì sao khẩu hiệu "No Software" lại hiệu quả hơn việc đặt tên là "Web-Based CRM Software"?',
        'Nếu một startup B2B SaaS tại Việt Nam muốn áp dụng tinh thần Guerrilla Marketing văn minh trước các tập đoàn cũ, họ có thể làm những hoạt động nào?',
      ],
      apaReference:
        'Benioff, M., & Adler, C. (2009). Behind the Cloud: The Untold Story of How Salesforce.com Went from Idea to Billion-Dollar Company. Jossey-Bass.',
    },
    sources: [
      {
        title: 'How Marc Benioff’s "No Software" Protest Against Siebel Launched the SaaS Era',
        publisher: 'Forbes / Behind the Cloud (Marc Benioff)',
        year: '2009–2020',
        url: 'https://www.forbes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 78,
    slug: 'hubspot-2006-inbound-marketing-tu-khoa-nganh-b2b',
    title: 'HubSpot (2006 – nay) — Khai sinh khái niệm "Inbound Marketing" & Cỗ máy giáo dục thị trường B2B',
    titleEn: 'HubSpot (2006–Present) — Coining "Inbound Marketing" & Building a B2B Education Growth Engine',
    brand: 'HubSpot',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Công nghệ & App',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2006 – nay',
    milestoneYear: 2006,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Category Design (Đặt tên khái niệm "Inbound Marketing")',
      'Engineering as Marketing (Free Tool: Website Grader)',
      'Academy & Certification Flywheel',
      'Freemium SaaS Acquisition',
    ],
    headlineMetric: 'Sở hữu từ khóa "Inbound Marketing" toàn cầu & phát triển thành nền tảng CRM tỷ USD',
    headlineMetricEn: 'Owned the "Inbound Marketing" category globally & scaled into a multi-billion-dollar CRM platform',
    keyMetrics: [
      { label: 'Thành lập', value: 'Năm 2006 (MIT)', note: 'Brian Halligan & Dharmesh Shah tạo ra thuật ngữ Inbound Marketing' },
      { label: 'Công cụ mồi miễn phí', value: 'Website Grader', note: 'Chấm điểm SEO/Website miễn phí để thu thập hàng triệu lead B2B' },
      { label: 'Hệ sinh thái giáo dục', value: 'HubSpot Academy', note: 'Cấp chứng chỉ miễn phí biến sinh viên & Marketer thành đại sứ' },
    ],
    executiveSummary:
      'Thành lập năm 2006, thay vì gọi mình là "phần mềm gửi email và SEO", HubSpot tự định nghĩa một phạm trù hoàn toàn mới mang tên "Inbound Marketing" (đối lập với Outbound làm phiền như gọi điện lạnh hay spam thư). Hãng kết hợp công cụ chấm điểm website miễn phí (Website Grader) với học viện cấp chứng chỉ HubSpot Academy để thu hút hàng triệu Marketer toàn cầu tự tìm đến.',
    executiveSummaryEn:
      'Founded in 2006, HubSpot avoided competing in crowded software categories by coining "Inbound Marketing"—pairing free utility tools like Website Grader with HubSpot Academy certifications to turn marketers into lifelong advocates.',
    contextHtml: `
      <p>Năm 2006, thị trường phần mềm tiếp thị cho doanh nghiệp vừa và nhỏ (SMB) bị phân mảnh giữa hàng trăm công cụ email, blog và SEO rời rạc. Hai nhà sáng lập Brian Halligan và Dharmesh Shah nhận ra khách hàng đã quá mệt mỏi với các cuộc gọi chào hàng lạnh (Cold Calling) và thư rác (Outbound), nhưng lại thiếu một từ khóa chung cho cách làm Marketing thu hút tự nhiên.</p>
    `,
    insightAnatomy: {
      observation:
        'Chủ doanh nghiệp và nhân viên Marketing liên tục tìm kiếm trên Google cách làm SEO, viết blog, tối ưu trang đích để kéo khách hàng tự tìm đến mà không biết gom chung vào chiến lược nào.',
      tension:
        'Nếu bán phần mềm dưới tên gọi "Phần mềm tự động hóa email", HubSpot sẽ phải cạnh tranh trực diện về giá với hàng chục công ty đã có mặt từ trước.',
      consumerTruth:
        'Người làm Marketing muốn học hỏi một <strong>phương pháp luận mới đáng tự hào ("Inbound Marketing")</strong> và thích thử nghiệm các công cụ chẩn đoán miễn phí trước khi mua phần mềm trả phí.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 2006–2008, bạn điều hành HubSpot với ngân sách B2B hạn chế. Làm sao để chứng minh triết lý "Inbound Marketing" hiệu quả và thu hút hàng trăm nghìn doanh nghiệp dùng thử phần mềm?',
      options: [
        {
          id: 'A',
          label: 'Thuê đội ngũ gọi điện lạnh (Cold Call) liên tục làm phiền 10.000 chủ doanh nghiệp mỗi ngày',
          rationale:
            'Tự mâu thuẫn với chính triết lý "không làm phiền khách hàng" của Inbound Marketing.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Phát hành công cụ miễn phí "Website Grader" (chấm điểm SEO/hiệu suất web trong 10 giây) + Xuất bản sách, blog chuyên sâu và mở HubSpot Academy cấp chứng chỉ miễn phí',
          rationale:
            'Chính xác! "Engineering as Marketing" (dùng công cụ nhỏ miễn phí thu lead) kết hợp giáo dục thị trường biến HubSpot thành chuẩn mực đào tạo của cả ngành Digital Marketing.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Mua biển quảng cáo ngoài trời dọc đường cao tốc',
          rationale:
            'Lãng phí ngân sách cho đối tượng B2B đặc thù và không đo lường được chuyển đổi phễu.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Trụ cột của Cỗ máy Inbound Growth</h3>
      <ul>
        <li><strong>Category Naming ("Inbound vs. Outbound"):</strong> Viết sách, tổ chức hội nghị <em>INBOUND</em> và định vị mình là người dẫn đường cho phương pháp mới.</li>
        <li><strong>Engineering as Marketing:</strong> Công cụ <em>Website Grader</em> miễn phí giúp chủ doanh nghiệp thấy ngay lỗi website của mình — từ đó tự phát sinh nhu cầu dùng phần mềm HubSpot để sửa lỗi.</li>
        <li><strong>HubSpot Academy Flywheel:</strong> Đào tạo và cấp chứng chỉ miễn phí cho hàng trăm nghìn sinh viên và Marketer trẻ; khi họ đi làm ở doanh nghiệp, họ tự động đề xuất công ty mua HubSpot CRM.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>HubSpot niêm yết thành công trên sàn NYSE, trở thành một trong những nền tảng CRM & Marketing Automation B2B hàng đầu thế giới và là case study kinh điển tại Harvard Business School.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Hệ sinh thái Giáo dục & B2B:</strong> Mô hình <em>Tool + Academy + Community</em> của HubSpot chứng minh rằng cách bán phần mềm B2B bền vững nhất là <strong>giúp khách hàng (và sinh viên tương lai) giỏi hơn trong nghề của họ miễn phí</strong>.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh 2006 — Nỗi chán ngán với Outbound Marketing (Cold Call & Spam)',
        'Slide 2: Nghệ thuật Category Design — Đặt tên "Inbound Marketing"',
        'Slide 3: Engineering as Marketing — Công cụ Website Grader thu lead tự động',
        'Slide 4: Vòng lặp HubSpot Academy — Đào tạo sinh viên & Marketer thành người ủng hộ',
        'Slide 5: Ứng dụng tư duy Inbound cho doanh nghiệp B2B/SaaS tại Việt Nam',
      ],
      discussionQuestions: [
        'Giải thích tại sao việc cấp chứng chỉ HubSpot Academy miễn phí cho sinh viên đại học lại là một khoản đầu tư B2B thông minh cho 3–5 năm sau?',
        'Theo bạn, khi AI tạo nội dung tràn lan năm 2026, chiến lược Inbound Marketing (Content & SEO) cần thay đổi điều gì để vẫn hiệu quả?',
      ],
      apaReference:
        'Harvard Business School. (2009–2016). HubSpot: Inbound Marketing and Web 2.0 (Case Study).',
    },
    relatedToolSlugs: ['hubspot-crm'],
    sources: [
      {
        title: 'HubSpot: Inbound Marketing and Web 2.0 Case Study',
        publisher: 'Harvard Business School Publishing',
        year: '2009–2016',
        url: 'https://www.hbs.edu/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 79,
    slug: 'tropicana-2009-tham-hoa-doi-bao-bi-boc-hoi-20-phan-tram-doanh-so',
    title: 'Tropicana (PepsiCo, 2009) — Thảm họa Đổi Bao bì 35 triệu USD làm bốc hơi 20% doanh số sau 60 ngày',
    titleEn: 'Tropicana (2009) — The $35M Packaging Redesign Disaster That Cut Sales 20% in 60 Days',
    brand: 'Tropicana (PepsiCo)',
    countryOrRegion: 'Mỹ',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'classic_failure',
    eraOrYear: '2009',
    milestoneYear: 2009,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Distinctive Brand Assets (Byron Sharp)',
      'Visual Shelf Recognition (Nhận diện trong tích tắc)',
      'Packaging Amnesia Risk',
      'Fast Crisis Reversal (Thu hồi sau 47 ngày)',
    ],
    headlineMetric: 'Doanh số giảm 20% (~$30M–$33M thiệt hại) & phải thu hồi về bao bì cũ chỉ sau 47 ngày',
    headlineMetricEn: 'Sales dropped 20% (~$30M–$33M lost) & forced a full reversal to old packaging in just 47 days',
    keyMetrics: [
      { label: 'Chi phí chiến dịch', value: '35 triệu USD', note: 'Chiến dịch làm mới bao bì dòng Pure Premium tháng 01/2009' },
      { label: 'Sụt giảm doanh số', value: '-20% trong 2 tháng', note: 'Mất ~$30M–$33M doanh thu, đối thủ Minute Maid hưởng lợi' },
      { label: 'Thời gian rút lui', value: 'Chỉ 47 ngày', note: 'PepsiCo tuyên bố quay lại hình ảnh quả cam cắm ống hút cũ' },
    ],
    executiveSummary:
      'Tháng 1/2009, PepsiCo chi 35 triệu USD thiết kế lại bao bì cho dòng nước cam tỷ đô Tropicana Pure Premium: xóa bỏ hình ảnh biểu tượng "quả cam tươi cắm ống hút", xoay dọc chữ Tropicana nhỏ lại và thay bằng ly nước cam tối giản. Khách hàng không thể nhận ra sản phẩm quen thuộc trên kệ siêu thị khiến doanh số rơi 20% trong 2 tháng, buộc hãng phải quay lại bao bì cũ chỉ sau 47 ngày.',
    executiveSummaryEn:
      'In Jan 2009, PepsiCo spent $35M stripping Tropicana’s iconic straw-in-an-orange graphic for a minimalist juice glass. Shoppers couldn’t recognize the carton on shelves, cutting sales 20% and forcing a reversal in 47 days.',
    contextHtml: `
      <p>Tropicana Pure Premium là thương hiệu nước cam hàng đầu tại Mỹ với doanh thu hơn 700 triệu USD/năm. Đầu năm 2009, PepsiCo thuê agency Arnell thiết kế lại toàn bộ vỏ hộp với mục tiêu hiện đại hóa thương hiệu theo phong cách tối giản (Minimalism). Tuy nhiên, cuộc "đại tu" này đã vô tình xóa sạch những dấu hiệu thị giác mà người mua dùng để nhận ra Tropicana suốt nhiều thập kỷ.</p>
    `,
    insightAnatomy: {
      observation:
        'Người đi siêu thị chỉ mất trung bình 2–3 giây liếc mắt qua dãy tủ lạnh để nhặt hộp nước cam quen thuộc bỏ vào xe đẩy.',
      tension:
        'Đội ngũ thiết kế muốn hộp sữa/nước cam trông sang trọng tối giản như mỹ phẩm, nhưng lại quên mất thói quen tìm kiếm bằng "phím tắt thị giác" (Visual Shortcut) của người tiêu dùng.',
      consumerTruth:
        'Khách hàng không đọc chữ trên vỏ hộp ở siêu thị — họ tìm <strong>quả cam cắm ống hút và dòng chữ ngang Tropicana</strong>. Khi xóa bỏ tài sản nhận diện đặc trưng đó, họ tưởng đây là thương hiệu rẻ tiền của siêu thị (Private Label) và bỏ sang mua Minute Maid.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là giám đốc nhãn hàng Tropicana Pure Premium (doanh thu $700M+/năm). Agency trình mẫu bao bì mới bỏ hẳn hình quả cam cắm ống hút để thay bằng ly nước cam tối giản, xoay dọc logo. Bạn duyệt không?',
      options: [
        {
          id: 'A',
          label: 'Thay đổi đồng loạt 100% vỏ hộp ngay lập tức trên toàn nước Mỹ và chi $35M quảng cáo',
          rationale:
            'Đây chính là thảm họa tháng 01/2009 của PepsiCo: gây ra chứng "mất trí nhớ bao bì" (Packaging Amnesia), làm bốc hơi 20% doanh số trong 2 tháng trước khi phải quay đầu sau 47 ngày.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Giữ nguyên Tài sản nhận diện cốt lõi (quả cam cắm ống hút + chữ ngang Tropicana), chỉ tinh chỉnh nhẹ độ nét và thử nghiệm A/B ở một vài siêu thị trước',
          rationale:
            'Nguyên tắc vàng của Byron Sharp: "Refresh, don’t erase" — làm mới nhưng tuyệt đối không xóa bỏ Distinctive Brand Assets đã ăn sâu vào trí nhớ khách hàng.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Đổi luôn tên thương hiệu thành "100% Orange"',
          rationale:
            'Xóa sạch toàn bộ tài sản thương hiệu tích lũy nhiều thập kỷ.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Sai lầm Chí mạng Trong Thiết kế Bao bì</h3>
      <ul>
        <li><strong>Xóa bỏ Biểu tượng Cốt lõi:</strong> Thay thế quả cam cắm ống hút (tượng trưng cho độ tươi nguyên chất vắt trực tiếp từ trái) bằng một chiếc ly thủy tinh chung chung giống hàng giá rẻ.</li>
        <li><strong>Xoay dọc Logo:</strong> Đẩy chữ <em>Tropicana</em> thành hàng dọc nhỏ bên hông, làm giảm khả năng đọc lướt từ xa trên kệ siêu thị.</li>
        <li><strong>Thiếu Kiểm thử Kệ hàng Thực tế (Shelf-impact Test):</strong> Đánh giá mẫu thiết kế trên màn hình máy tính đẹp mắt nhưng không kiểm chứng tốc độ nhận diện giữa hàng chục đối thủ trong tủ lạnh siêu thị.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Doanh số Tropicana Pure Premium giảm <strong>20%</strong> (thiệt hại khoảng <strong>$30–33 triệu USD</strong> doanh thu) chỉ trong 2 tháng, trong khi Minute Maid và Florida’s Natural tăng trưởng mạnh; PepsiCo buộc phải thông báo quay lại bao bì cũ chỉ sau <strong>47 ngày</strong> (theo New York Times & The Branding Journal).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Đối chiếu với Vinamilk (2023):</strong> Khi đổi nhận diện thương hiệu, cần phân biệt sản phẩm mở rộng tầm nhìn (như Vinamilk giữ chữ ký tên thương hiệu cực lớn và màu xanh/trắng quen thuộc, kết hợp chiến dịch giải thích trước) với việc tự ý xóa sạch biểu tượng nhận diện tại kệ siêu thị trong im lặng như Tropicana 2009.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh Tropicana Pure Premium ($700M+/năm) & Chiến dịch $35M tháng 01/2009',
        'Slide 2: So sánh Bao bì cũ (Cam cắm ống hút) vs. Bao bì mới (Minimalist Glass)',
        'Slide 3: Khái niệm "Distinctive Brand Assets" & Tốc độ quét mắt 3 giây tại siêu thị',
        'Slide 4: Hệ quả -20% doanh số & Cú quay xe lịch sử sau 47 ngày',
        'Slide 5: Checklist "Làm mới bao bì không tự sát" cho doanh nghiệp FMCG',
      ],
      discussionQuestions: [
        'Tại sao một thiết kế được giới nghệ thuật khen "tối giản, hiện đại" trên màn hình lại thất bại thảm hại trên kệ siêu thị thực tế?',
        'Theo bạn, Tropicana có đáng được khen ngợi ở khâu "dũng cảm sửa sai sau 47 ngày" không? Vì sao?',
      ],
      apaReference:
        'The New York Times & Byron Sharp. (2009/2010). Tropicana’s $35 Million Packaging Redesign Failure & How Brands Grow.',
    },
    sources: [
      {
        title: 'Tropicana Discovers Some Buyers Are Passionate About Packaging',
        publisher: 'The New York Times / The Branding Journal',
        year: '2009',
        url: 'https://www.nytimes.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
