import type { MarketingCaseStudy } from '../../types';

export const vietnamAsiaBatch3BCases: MarketingCaseStudy[] = [
  {
    id: 26,
    slug: 'highlands-coffee-jollibee-2012-binh-dan-hoa-1000-cua-hang',
    title: 'Highlands Coffee (2012 – nay) — Cú xoay trục "Bình dân hóa" sau thương vụ Jollibee & Cột mốc 1.000+ cửa hàng',
    titleEn: 'Highlands Coffee (2012–Present) — Mass-Market Pivot Under Jollibee & Scaling Past 1,000 Stores',
    brand: 'Highlands Coffee',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'turnaround',
    eraOrYear: '2012 – nay',
    milestoneYear: 2012,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Repositioning: High-End → Accessible Premium',
      'Product Line Extension (Freeze & PhinDi)',
      'Store-Level Economics & Self-Service',
      'M&A Strategic Partnership (Jollibee)',
    ],
    headlineMetric: 'Từ 56 cửa hàng (2012) bứt phá vượt mốc 1.000 cửa hàng tại Việt Nam',
    headlineMetricEn: 'Scaled from 56 stores (2012) to over 1,000 stores across Vietnam',
    keyMetrics: [
      { label: 'Điểm xuất phát 2012', value: '56 cửa hàng', note: 'Thời điểm Jollibee rót vốn và chuyển hướng đại chúng' },
      { label: 'Quy mô đạt được', value: '1.000+ cửa hàng', note: 'Phục vụ hơn 100 triệu lượt khách/năm (CafeF / VTI)' },
      { label: 'Vũ khí mở rộng tệp', value: 'Freeze & PhinDi', note: 'Thu hút Gen Z & nhân viên văn phòng ngoài giờ cà phê sáng' },
    ],
    executiveSummary:
      'Trước năm 2012, Highlands Coffee định vị cao cấp cho giới doanh nhân và chỉ có 56 cửa hàng sau hơn 10 năm. Sau khi liên doanh cùng tập đoàn Jollibee (2012), thương hiệu thực hiện cú xoay trục táo bạo sang "Bình dân hóa cao cấp" (Accessible Premium): giảm giá tiếp cận, chuyển sang tự phục vụ nhanh, tung dòng đá xay Freeze & PhinDi để vươn lên vượt mốc 1.000 cửa hàng.',
    executiveSummaryEn:
      'Before 2012, Highlands Coffee targeted upper-income executives and had just 56 stores. After partnering with Jollibee, it pivoted to accessible premium—lowering entry prices, adopting self-service, and launching Freeze & PhinDi to surpass 1,000 stores.',
    contextHtml: `
      <p>Thành lập từ năm 1999 bởi doanh nhân David Thái, Highlands Coffee ban đầu gắn liền với các cao ốc văn phòng hạng A, phục vụ tại bàn với mức giá cao cấp dành cho giới doanh nhân và khách nước ngoài. Sau hơn một thập kỷ, đến năm 2012 chuỗi mới chỉ có khoảng <strong>56 cửa hàng</strong> — chạm trần tăng trưởng của phân khúc ngách thu nhập cao.</p>
    `,
    insightAnatomy: {
      observation:
        'Tầng lớp trung lưu trẻ, sinh viên và nhân viên văn phòng Việt Nam bùng nổ mạnh mẽ từ thập niên 2010, có nhu cầu tụ tập quán xá thương hiệu lớn với mức giá hợp túi tiền (39.000–55.000đ).',
      tension:
        'Họ muốn ngồi trong một thương hiệu cà phê uy tín ở vị trí đẹp, nhưng mức giá cao cấp cũ và thực đơn thuần cà phê đen/sữa đắng khiến nhiều bạn trẻ ngần ngại.',
      consumerTruth:
        'Khách hàng trẻ không cần phục vụ bàn kiểu nhà hàng sang trọng — họ cần một không gian hiện đại tự phục vụ nhanh, mức giá dễ tiếp cận hàng ngày và các món đồ uống mát lạnh, dễ uống (như Trà Sen Vàng, Freeze Trà Xanh).',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 2012, sau khi nhận vốn chiến lược từ Jollibee Foods Corporation, bạn muốn nhân rộng Highlands từ 56 cửa hàng lên quy mô toàn quốc. Bạn chọn định hướng nào?',
      options: [
        {
          id: 'A',
          label: 'Giữ nguyên định vị siêu cao cấp, phục vụ bàn sang trọng và chỉ mở trong khách sạn 5 sao',
          rationale:
            'Quy mô thị trường quá nhỏ để đạt con số hàng trăm đến hàng nghìn điểm bán.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Chuyển sang mô hình tự phục vụ (Self-service) tốc độ cao, hạ dải giá phổ thông hơn và tung dòng Freeze / Trà Sen Vàng / PhinDi để đón tệp khách trẻ & khách buổi chiều',
          rationale:
            'Chính xác! Cú chuyển dịch sang "Accessible Premium" kết hợp quản trị chuỗi chuẩn mực của Jollibee đã mở khóa tốc độ tăng trưởng từ 56 lên hơn 1.000 cửa hàng.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chuyển toàn bộ sang xe đẩy cà phê vỉa hè giá 15.000đ',
          rationale:
            'Phá hủy hoàn toàn tài sản thương hiệu không gian và vị thế dẫn đầu đã xây dựng suốt 13 năm.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4 Đòn bẩy Xoay trục từ Ngách sang Đại chúng</h3>
      <ul>
        <li><strong>Pricing & Format Shift:</strong> Áp dụng mô hình tự phục vụ (lấy thẻ rung tại quầy) giảm chi phí nhân sự bàn, đưa mức giá về ngưỡng "vừa túi tiền" của dân văn phòng và sinh viên.</li>
        <li><strong>Menu Expansion (Phá khung giờ sáng):</strong> Cà phê phin truyền thống chỉ bán mạnh buổi sáng; việc tung dòng <strong>Freeze (Đá xay)</strong>, <strong>Trà Sen Vàng</strong> và sau này là <strong>PhinDi</strong> (cà phê êm vị) giúp lấp đầy doanh thu buổi chiều – tối và mở rộng sang tệp khách nữ, Gen Z.</li>
        <li><strong>Store Network & Supply Chain:</strong> Chuẩn hóa nhà máy rang xay tập trung để đảm bảo hàng nghìn điểm bán từ Hà Nội đến TP.HCM giữ đồng bộ hương vị.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Từ 56 cửa hàng năm 2012, Highlands Coffee vượt mốc <strong>1.000 cửa hàng</strong>, trở thành chuỗi cà phê có quy mô điểm bán hàng đầu Việt Nam và phục vụ hơn 100 triệu lượt khách mỗi năm (theo CafeF / công bố doanh nghiệp).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho sinh viên Chiến lược STP:</strong> Khi doanh nghiệp chạm trần tăng trưởng ở phân khúc cao cấp, <em>Down-market Repositioning (Dịch chuyển xuống đại chúng có kiểm soát)</em> mà vẫn giữ được cảm giác "tự hào thương hiệu" là nghệ thuật khó nhưng mang lại quy mô doanh thu khổng lồ.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Highlands Coffee trước 2012 — Giới hạn trần của định vị cao cấp (56 cửa hàng)',
        'Slide 2: Bước ngoặt Jollibee (2012) & Tư duy thị trường đại chúng (Massification)',
        'Slide 3: Đổi mới 4Ps — Thẻ rung tự phục vụ, tối ưu mặt bằng & dải giá tiếp cận',
        'Slide 4: Vai trò chiến lược của Freeze, Trà Sen Vàng & PhinDi trong việc kéo Gen Z',
        'Slide 5: Quản trị chuỗi cung ứng khi quy mô vượt 1.000 điểm bán',
      ],
      discussionQuestions: [
        'Vì sao Highlands Coffee có thể giảm giá và chuyển sang tự phục vụ mà không bị khách hàng đánh giá là "mất chất"?',
        'So sánh cách Highlands Coffee xử lý bài toán mặt bằng & menu với The Coffee House trong giai đoạn 2022–2024?',
      ],
      apaReference:
        'CafeF & Brands Vietnam. (2012–2024). Highlands Coffee: Từ 56 cửa hàng đến đế chế hơn 1.000 điểm bán sau thương vụ Jollibee.',
    },
    sources: [
      {
        title: 'Highlands Coffee vượt mốc 1.000 cửa hàng và hành trình bình dân hóa sau thương vụ Jollibee',
        publisher: 'CafeF / MarketTimes',
        year: '2024–2025',
        url: 'https://cafef.vn/',
      },
      {
        title: 'Phân tích chiến lược tái định vị của Highlands Coffee',
        publisher: 'Brands Vietnam',
        year: '2022',
        url: 'https://www.brandsvietnam.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 27,
    slug: 'generali-song-nhu-y-brand-platform-music-marketing',
    title: 'Generali Việt Nam — Vũ trụ "Sống Như Ý": Phá vỡ định kiến khô khan của ngành Bảo hiểm Nhân thọ',
    titleEn: 'Generali Vietnam — "Song Nhu Y" Brand Platform: Humanizing Life Insurance Through Music & Emotion',
    brand: 'Generali Việt Nam',
    countryOrRegion: 'Việt Nam',
    industry: 'Dịch vụ & Tài chính',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2020 – nay',
    milestoneYear: 2021,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Long-Term Brand Platform ("Sống Như Ý")',
      'Music Marketing & Emotional Storytelling',
      'Category Tone Disruption',
      'Seasonal Contextualization (Tết 2020–2022)',
    ],
    headlineMetric: 'Giải Vàng MMA Smarties & Chiến dịch Tiếp thị của Năm (InsuranceAsia News)',
    headlineMetricEn: 'Won MMA Smarties Gold & InsuranceAsia News Marketing Initiative of the Year',
    keyMetrics: [
      { label: 'Giải thưởng chuyên môn', value: 'MMA Smarties Gold', note: 'Hạng mục Nhận diện thương hiệu & Tác động truyền thông' },
      { label: 'Ghi nhận ngành', value: 'InsuranceAsia News', note: 'Vinh danh Chiến dịch Tiếp thị của Năm' },
      { label: 'Độ bền ý tưởng', value: 'Xuyên suốt nhiều năm', note: 'Liên tục biến tấu góc nhìn qua từng mùa Tết & đại dịch' },
    ],
    executiveSummary:
      'Ngành bảo hiểm nhân thọ thường bị gắn với quảng cáo hù dọa rủi ro hoặc thuật ngữ tài chính khô khan. Generali Việt Nam đảo ngược hoàn toàn bằng nền tảng thương hiệu "Sống Như Ý" — kết hợp âm nhạc Tết giàu cảm xúc, tôn trọng lựa chọn sống riêng của giới trẻ và sự sẻ chia hậu đại dịch — giành giải Vàng MMA Smarties.',
    executiveSummaryEn:
      'Breaking away from fear-based life insurance ads, Generali Vietnam built the multi-year "Song Nhu Y" platform—blending emotional Tet music marketing with authentic stories of personal choice and resilience to win MMA Smarties Gold.',
    contextHtml: `
      <p>Tại Việt Nam, bảo hiểm nhân thọ là ngành hàng có độ nhạy cảm cao (High-anxiety category). Người tiêu dùng trẻ thường né tránh quảng cáo bảo hiểm vì cảm thấy nội dung nặng nề, bi lụy hoặc mang tính chèo kéo bán hàng.</p>
    `,
    insightAnatomy: {
      observation:
        'Mỗi dịp Tết, người trẻ thường chịu áp lực từ những câu hỏi so sánh của họ hàng ("Bao giờ lấy chồng?", "Lương tháng bao nhiêu?"), khiến lời chúc "Vạn sự như ý" trở thành gánh nặng.',
      tension:
        'Bảo hiểm truyền thống hay bán nỗi sợ ("lỡ có chuyện gì xảy ra"), nhưng giới trẻ chỉ muốn sống trọn vẹn và được tôn trọng lựa chọn hạnh phúc riêng của mình.',
      consumerTruth:
        'Không cần phải "vạn sự" hoàn hảo theo khuôn mẫu người khác — chỉ cần đủ an tâm để sống đúng với một điều <em>như ý</em> của chính mình (hoặc có người để tựa vào nhau trong năm biến động).',
    },
    cmoDilemma: {
      situationPrompt:
        'Để chinh phục nhóm khách hàng trẻ (25–35 tuổi) vốn dị ứng với quảng cáo bảo hiểm truyền thống, bạn sẽ xây dựng thông điệp Tết như thế nào?',
      options: [
        {
          id: 'A',
          label: 'Chiếu TVC cảnh tai nạn/bệnh viện để nhắc nhở tầm quan trọng của hợp đồng bảo hiểm',
          rationale:
            'Khai thác nỗi sợ (Fear Appeal) quá đà vào dịp Tết gây phản cảm và khiến người xem chuyển kênh ngay lập tức.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Xây dựng nền tảng "Sống Như Ý" dài hạn qua Music Marketing và phim ngắn đời thường (không ép bán hàng lộ liễu), mỗi năm thay đổi góc nhìn sát bối cảnh xã hội',
          rationale:
            'Chính xác! Năm 2020 là tự do lựa chọn; Tết 2021 hậu COVID là "Tựa vào nhau cho đời như ý" — giữ một sợi chỉ đỏ xuyên suốt nhưng luôn mới mẻ.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ chạy quảng cáo liệt kê bảng lãi suất và quyền lợi chi trả',
          rationale:
            'Khô khan, không tạo được sự khác biệt cảm xúc (Brand Affinity) so với các công ty bảo hiểm lâu đời.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Nghệ thuật Kể chuyện & Nhất quán Nền tảng Thương hiệu</h3>
      <ul>
        <li><strong>Music Marketing:</strong> Đầu tư các MV chất lượng điện ảnh kết hợp nghệ sĩ được yêu mến (NSƯT Hữu Châu, Thảo Tâm, Trọng Hiếu...) giúp thông điệp bảo hiểm đi vào lòng người một cách tự nhiên qua âm nhạc.</li>
        <li><strong>Contextual Agility:</strong> Gắn chặt một Big Idea duy nhất (<em>Sống Như Ý</em>) nhưng linh hoạt chuyển góc tiếp cận theo tâm trạng xã hội từng năm (từ cá nhân độc lập → nương tựa gia đình hậu đại dịch).</li>
        <li><strong>Đa định dạng số:</strong> Phối hợp MV dài trên YouTube với các đoạn cắt ngắn 6s/15s (Bumper Ads) và thảo luận trên mạng xã hội.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Giành giải Vàng tại <strong>MMA Smarties Awards</strong> hạng mục Nhận diện thương hiệu, giải <strong>Chiến dịch tiếp thị của năm</strong> từ <em>InsuranceAsia News</em>, và liên tục lọt bảng xếp hạng quảng cáo Tết nổi bật trên YouTube tại Việt Nam (theo Tuổi Trẻ / Brands Vietnam).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học Phản biện cho ngành Tài chính – Bảo hiểm:</strong> Quảng cáo cảm xúc tạo ra thiện cảm (Brand Love) rất tốt, nhưng để chuyển hóa bền vững thành doanh số, thương hiệu bắt buộc phải đảm bảo trải nghiệm dịch vụ tư vấn viên minh bạch và quy trình bồi thường nhanh chóng ở khâu hậu mãi.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Rào cản tâm lý của ngành Bảo hiểm Nhân thọ tại Việt Nam',
        'Slide 2: Giải phẫu Insight "Vạn sự như ý" vs. "Sống Như Ý" của giới trẻ',
        'Slide 3: Chiến lược Brand Platform đa năm (2020, 2021, 2022) — Nhất quán nhưng không lặp lại',
        'Slide 4: Music Marketing & Storytelling trong ngành High-Anxiety',
        'Slide 5: Kết quả MMA Smarties Gold & Bài toán đồng bộ trải nghiệm tư vấn viên',
      ],
      discussionQuestions: [
        'Tại sao các ngành hàng khô khan hoặc nhạy cảm (Bảo hiểm, Ngân hàng) ngày càng chuộng Music Marketing vào dịp Tết?',
        'Phân tích sự chuyển dịch thông điệp từ Tết 2020 sang Tết 2021 ("Tựa vào nhau cho đời như ý") của Generali?',
      ],
      apaReference:
        'Brands Vietnam & Báo Tuổi Trẻ. (2021–2023). Generali Việt Nam và chiến dịch "Sống Như Ý" tại MMA Smarties Awards.',
    },
    sources: [
      {
        title: 'Chiến dịch "Sống Như Ý" của Generali Việt Nam thắng giải thưởng quốc tế',
        publisher: 'Báo Tuổi Trẻ / InsuranceAsia News',
        year: '2021',
        url: 'https://tuoitre.vn/',
      },
      {
        title: 'Phân tích chuỗi chiến dịch Tết "Sống Như Ý" của Generali',
        publisher: 'Brands Vietnam / Buzzmetrics',
        year: '2021',
        url: 'https://www.brandsvietnam.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 28,
    slug: 'omo-ngai-gi-vet-ban-dirt-is-good-unilever',
    title: 'OMO — "Ngại gì vết bẩn" (Dirt is Good): Lật ngược tư duy ngành bột giặt tại Việt Nam & Châu Á',
    titleEn: 'OMO — "Dirt is Good": Flipping Laundry Category Norms Across Vietnam & Asia',
    brand: 'OMO (Unilever)',
    countryOrRegion: 'Việt Nam & Châu Á',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2004 – nay',
    milestoneYear: 2005,
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'Category Norm Disruption (Phá vỡ quy chuẩn ngành)',
      'Reframing Cultural Tension',
      'Brand Purpose ("Dirt is Good")',
      'Experiential Activation & CSR',
    ],
    headlineMetric: 'Giữ vị thế thương hiệu bột giặt dẫn đầu tại Việt Nam & tăng trưởng mạnh toàn Châu Á',
    headlineMetricEn: 'Cemented #1 laundry detergent leadership in Vietnam & strong Asia-wide growth',
    keyMetrics: [
      { label: 'Chuyển dịch thông điệp', value: 'Tẩy trắng → Trải nghiệm', note: 'Từ "hạt năng lượng đánh bay vết bẩn" sang "bẩn là tốt"' },
      { label: 'Tác động thái độ', value: '60–80% đồng thuận', note: 'Mục tiêu tin vết bẩn là phần tích cực của tuổi thơ (Unilever)' },
      { label: 'Độ bền chiến dịch', value: '20+ năm', note: 'Triển khai xuyên suốt từ 2004 đến các chiến dịch Tết hiện đại' },
    ],
    executiveSummary:
      'Khi mọi hãng bột giặt đều chỉ khoe "hạt tẩy trắng siêu mạnh" và xem vết bẩn là kẻ thù, OMO (Unilever) thực hiện cú lật ngược tư duy kinh điển với triết lý "Dirt is Good — Ngại gì vết bẩn": biến vết bùn đất trên áo trẻ em thành bằng chứng của sự trưởng thành và trải nghiệm tuổi thơ, qua đó thống lĩnh thị trường bột giặt Việt Nam và Châu Á.',
    executiveSummaryEn:
      'While competitors fought over whitening power and treated stains as enemies, OMO flipped the category norm with "Dirt is Good"—reframing mud and grass stains as badges of childhood learning and securing market leadership across Vietnam and Asia.',
    contextHtml: `
      <p>Trước khi chiến dịch <em>Dirt is Good</em> ra đời, quảng cáo bột giặt tại Việt Nam và châu Á gần như giống hệt nhau: một người mẹ mặc đồ trắng tinh, phơi chiếc áo trắng sáng lóa trong phòng thí nghiệm với các hình ảnh 3D "hạt năng lượng". Tại văn hóa Á Đông, vết bẩn trên quần áo trẻ nhỏ còn bị gắn với sự cẩu thả hoặc thiếu chăm chút của người mẹ.</p>
    `,
    insightAnatomy: {
      observation:
        'Các bà mẹ luôn nhắc con "đừng nghịch bẩn, giữ áo cho sạch", khiến nhiều đứa trẻ phải chơi thụ động trong nhà thay vì chạy nhảy ngoài trời.',
      tension:
        'Lý trí người mẹ muốn áo con sạch tinh tươm, nhưng sâu thẳm trong tim, mẹ hiểu con chỉ thực sự phát triển kỹ năng sống, sự sáng tạo và sức khỏe khi được tự do lăn lộn khám phá thế giới.',
      consumerTruth:
        'Vết bẩn không phải là điều xấu hổ — vết bẩn là <strong>dấu ấn của tuổi thơ đang học hỏi</strong>. Hãy để con tự do trải nghiệm cuộc sống, còn việc giặt sạch đã có OMO.',
    },
    cmoDilemma: {
      situationPrompt:
        'Thị trường bột giặt đang cạnh tranh khốc liệt về tính năng "giặt trắng sáng hơn". Để OMO tạo ra khoảng cách vượt trội và bền vững trong tâm trí người mẹ Việt, bạn chọn thông điệp nào?',
      options: [
        {
          id: 'A',
          label: 'Chạy quảng cáo chứng minh OMO tẩy trắng hơn đối thủ 15% trong phòng thí nghiệm',
          rationale:
            'Đối thủ có thể sao chép công thức tương tự trong vài tháng, kéo cả ngành vào cuộc chiến giảm giá.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tôn vinh giá trị của việc lấm bẩn ("Ngại gì vết bẩn" / "Trẻ học điều hay, ngại gì vết bẩn"): khuyến khích mẹ cho con chơi ngoài trời còn việc giặt giũ để OMO lo',
          rationale:
            'Chính xác! Cách tiếp cận này vừa ngầm khẳng định năng lực giặt sạch tuyệt đối của OMO (vì đủ tự tin mới dám khuyến khích trẻ chơi bẩn!), vừa chiếm trọn tầng cảm xúc giáo dục con cái.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Ngừng nói về giặt sạch mà chỉ nói về mùi hương nước hoa trên quần áo',
          rationale:
            'Rời xa nhu cầu cốt lõi (Functional Benefit) của ngành bột giặt trước các đối thủ mạnh về hương thơm.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Chiến lược Nhất quán Hàng Thập kỷ tại Việt Nam</h3>
      <ul>
        <li><strong>Emotional Reframing:</strong> Biến "vết bẩn" từ lỗi lầm thành huy chương của sự trưởng thành (<em>"Trẻ học điều hay, ngại gì vết bẩn"</em>).</li>
        <li><strong>Experiential & CSR:</strong> Xây dựng hàng loạt sân chơi miễn phí cho trẻ em, tổ chức ngày hội vận động tại trường học và các chiến dịch Tết nhân văn (<em>"Lấm bẩn gieo hy vọng", "Cùng OMO trồng cây"</em>).</li>
        <li><strong>Bảo chứng Tính năng ngầm định:</strong> Khi OMO dám cổ vũ trẻ em lăn lộn bùn đất, người tiêu dùng mặc định tin rằng sức mạnh giặt tẩy của OMO đủ mạnh để xử lý mọi vết bẩn cứng đầu nhất.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Theo hồ sơ tổng kết của Unilever & Brands Vietnam, <em>Dirt is Good</em> giúp doanh số OMO khu vực Châu Á tăng trưởng vượt bậc, củng cố vị thế thương hiệu bột giặt dẫn đầu tại Việt Nam suốt hơn hai thập kỷ.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho sinh viên:</strong> Sự khác biệt giữa một <em>Slogan hay</em> và một <em>Triết lý thương hiệu (Brand Philosophy)</em> nằm ở khả năng sống bền bỉ qua nhiều thế hệ khách hàng mà vẫn giữ nguyên tính thời sự (từ chơi bùn đất năm 2005 đến trồng rừng bảo vệ môi trường năm 2023+).</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Lối mòn quảng cáo bột giặt truyền thống & Định kiến "bẩn là xấu" tại Châu Á',
        'Slide 2: Giải phẫu Insight người mẹ — Cân bằng giữa Áo sạch và Tuổi thơ khám phá',
        'Slide 3: Cú lật ngược tư duy "Dirt is Good — Ngại gì vết bẩn"',
        'Slide 4: Chuỗi hoạt động CSR sân chơi trẻ em & Tết trồng cây tại Việt Nam',
        'Slide 5: Bài học Brand Purpose dài hạn cho ngành hàng tiêu dùng nhanh (FMCG)',
      ],
      discussionQuestions: [
        'Tại sao việc khuyến khích trẻ em "cứ lấm bẩn đi" lại đồng thời khẳng định sức mạnh lý tính (giặt sạch) của bột giặt OMO?',
        'Trong kỷ nguyên Gen Alpha chơi iPad nhiều hơn chơi ngoài trời, OMO đã làm mới thông điệp "Ngại gì vết bẩn" như thế nào?',
      ],
      apaReference:
        'Unilever & Brands Vietnam. (2005–2023). OMO "Dirt is Good" (Ngại gì vết bẩn) — Case study chiến lược thương hiệu FMCG tại Châu Á và Việt Nam.',
    },
    sources: [
      {
        title: 'Chiến dịch "Dirt is Good" (Ngại gì vết bẩn) của OMO và bài học lật ngược tư duy ngành',
        publisher: 'Brands Vietnam / MarketingAI',
        year: '2019',
        url: 'https://www.brandsvietnam.com/',
      },
      {
        title: 'Unilever Dirt is Good Global Purpose Report',
        publisher: 'Unilever Global',
        year: '2022',
        url: 'https://www.unilever.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 29,
    slug: 'soya-garden-mo-rong-nong-50-cua-hang-bai-hoc-product-market-fit',
    title: 'Soya Garden (2018 – 2021) — Mở rộng nóng 50 cửa hàng mặt bằng "kim cương" trước khi đạt Product-Market Fit',
    titleEn: 'Soya Garden (2018–2021) — Scaling to 50 Prime-Location Stores Before Achieving Product-Market Fit',
    brand: 'Soya Garden',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'classic_failure',
    eraOrYear: '2018 – 2021',
    milestoneYear: 2019,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Product-Market Fit (PMF) Failure',
      'Pricing vs. Perceived Value Gap',
      'Premature Scaling Trap (Mở rộng quá sớm)',
      'Fixed Cost & Cash Burn Risk',
    ],
    headlineMetric: 'Đạt mốc 50 cửa hàng năm 2019 rồi buộc phải đóng cửa hàng loạt giai đoạn 2020–2021',
    headlineMetricEn: 'Reached 50 stores in 2019 before shutting down most locations in 2020–2021',
    keyMetrics: [
      { label: 'Đỉnh quy mô', value: '50 cửa hàng', note: 'Mở rộng thần tốc vào tháng 7/2019 sau nguồn vốn gọi được' },
      { label: 'Định giá đồ uống', value: '40.000 – 60.000đ', note: 'Cho sản phẩm từ đậu nành hữu cơ (VnExpress / CafeF)' },
      { label: 'Nguyên nhân chính', value: 'Premature Scaling', note: 'Chi phí thuê mặt bằng đắt đỏ + tần suất mua lại chưa đủ cao' },
    ],
    executiveSummary:
      'Sau màn gọi vốn gây tiếng vang và nhận đầu tư lớn từ hệ sinh thái Egroup, Soya Garden mở rộng thần tốc lên 50 cửa hàng vào tháng 7/2019 với các mặt bằng "kim cương" đắt đỏ (như Ngã Sáu Phù Đổng, Q.1). Tuy nhiên, định vị sữa đậu nành cao cấp 40–60k chưa tạo được thói quen lặp lại đủ lớn, khiến chuỗi hụt dòng tiền và phải đóng cửa hàng loạt.',
    executiveSummaryEn:
      'Following high-profile funding, Soya Garden rapidly expanded to 50 flagship stores in prime locations by July 2019. However, premium-priced soy milk (40,000–60,000 VND) lacked sufficient repeat demand to cover massive rents, forcing widespread closures.',
    contextHtml: `
      <p>Khởi nghiệp với ý tưởng nâng tầm đậu nành hữu cơ thành chuỗi đồ uống hiện đại, Soya Garden thu hút sự chú ý lớn sau Shark Tank Việt Nam và nhận vốn đầu tư quy mô lớn. Được tiếp sức tài chính, ban lãnh đạo đặt tham vọng phủ sóng nhanh chóng ở phân khúc cao cấp, thuê nhiều mặt bằng lớn tại các vị trí đắc địa nhất TP.HCM và Hà Nội.</p>
    `,
    insightAnatomy: {
      observation:
        'Người tiêu dùng thành thị ngày càng quan tâm đến đồ uống tốt cho sức khỏe (Healthy Drinks) và không gian quán đẹp.',
      tension:
        'Trong tâm thức người Việt, sữa đậu nành là thức uống bình dân giá 10.000–15.000đ mỗi sáng, và không có tính gây nghiện hàng ngày mạnh như cà phê hay trà sữa.',
      consumerTruth:
        'Một sản phẩm ngách tốt cho sức khỏe có thể khiến khách hàng <em>tò mò thử 1 lần</em>, nhưng không dễ thuyết phục họ chi 50.000đ mỗi tuần để gánh chi phí thuê mặt bằng trung tâm 20.000–25.000 USD/tháng.',
    },
    cmoDilemma: {
      situationPrompt:
        'Startup F&B của bạn vừa nhận được khoản đầu tư lớn cho một dòng đồ uống ngách hoàn toàn mới (đậu nành hữu cơ). Bạn quyết định tốc độ mở rộng chuỗi như thế nào?',
      options: [
        {
          id: 'A',
          label: 'Dùng tiền đầu tư thuê ngay 50 mặt bằng đẹp nhất trung tâm trong vòng chưa đầy 2 năm để chiếm độ phủ thương hiệu',
          rationale:
            'Đây chính là bẫy "Premature Scaling" (Mở rộng quá sớm): khi mô hình 1 cửa hàng chưa chứng minh được khả năng sinh lời bền vững, mở 50 cửa hàng đồng nghĩa với nhân bản lỗ lên 50 lần.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Chạy thử nghiệm 3–5 cửa hàng vừa phải trong 1 năm để đo tỷ lệ khách quay lại (Retention) và tối ưu menu/giá bán trước khi nhân bản',
          rationale:
            'Hướng đi kỷ luật theo chuẩn Lean Startup: chỉ bấm nút mở rộng chuỗi khi Unit Economics tại điểm bán mẫu đã dương ổn định.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Chuyển hướng sang đóng chai bán trong siêu thị với mức giá phù hợp thói quen tiêu dùng',
          rationale:
            'Hợp lý về mặt thói quen giá cả cho sản phẩm đậu nành hơn là gánh chi phí chuỗi cửa hàng diện tích lớn.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Sai lầm Chiến lược Marketing & Vận hành</h3>
      <ul>
        <li><strong>Khoảng cách Giá trị Cảm nhận (Perceived Value Gap):</strong> Nâng giá sữa đậu nành lên 40.000–60.000đ nhưng chưa tạo đủ lý do để khách hàng uống lặp lại thường xuyên như cà phê sáng.</li>
        <li><strong>Gánh nặng Chi phí Cố định (Large-Format Flagship):</strong> Thuê các mặt bằng "kim cương" diện tích lớn để làm thương hiệu khiến điểm hòa vốn (Break-even Point) mỗi ngày bị đẩy lên quá cao.</li>
        <li><strong>Thiếu lớp đệm trước Biến cố Vĩ mô:</strong> Khi đại dịch COVID-19 ập đến năm 2020, mô hình phụ thuộc vào khách ngồi tại quán và chậm chuyển dịch sang kênh giao hàng tinh gọn đã khiến dòng tiền đứt gãy nhanh chóng.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đạt đỉnh <strong>50 cửa hàng</strong> vào tháng 7/2019, sau đó từ năm 2020–2021 Soya Garden buộc phải đóng cửa toàn bộ chi nhánh miền Nam (gồm flagship Ngã Sáu Phù Đổng) và thu hẹp dần hệ thống (theo VnExpress / CafeF).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học Xương máu cho Startup Marketing:</strong> Tiền gọi vốn là <em>nhiên liệu</em>, không phải là <em>doanh thu</em>. Trước khi chi ngân sách lớn vào "độ phủ mặt bằng", Marketer phải kiểm chứng được <strong>Repeat Purchase Rate (Tỷ lệ mua lại)</strong> không cần khuyến mãi.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Sự trỗi dậy của Soya Garden & Tham vọng chuỗi đồ uống đậu nành hữu cơ',
        'Slide 2: Phân tích Product-Market Fit — Sữa đậu nành 50.000đ vs. Thói quen tiêu dùng Việt',
        'Slide 3: Bẫy Premature Scaling (50 cửa hàng mặt bằng đắt đỏ trong thời gian ngắn)',
        'Slide 4: Tác động kép của chi phí cố định & Cú sốc COVID-19 (2020–2021)',
        'Slide 5: Checklist kiểm chứng Unit Economics trước khi mở rộng chuỗi F&B',
      ],
      discussionQuestions: [
        'So sánh định vị sản phẩm ngách của Phê La (Trà Ô Long đặc sản) với Soya Garden (Sữa đậu nành hữu cơ): vì sao một bên giữ được độ lặp lại cao còn một bên gặp khó khăn?',
        'Theo bạn, nếu Soya Garden bắt đầu bằng mô hình ki-ốt nhỏ 15m² thay vì mặt bằng flagship trung tâm, kết cục có thể khác đi không?',
      ],
      apaReference:
        'VnExpress & CafeF. (2019–2021). Soya Garden từ cột mốc 50 cửa hàng đến cuộc thu hẹp hệ thống và bài học mở rộng chuỗi F&B.',
    },
    sources: [
      {
        title: 'Soya Garden đóng cửa hàng loạt điểm bán sau giai đoạn mở rộng lên 50 cửa hàng',
        publisher: 'VnExpress Kinh doanh',
        year: '2020–2021',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'Bài học đốt tiền mở rộng mặt bằng từ câu chuyện Soya Garden',
        publisher: 'CafeF',
        year: '2021',
        url: 'https://cafef.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 30,
    slug: 'mon-hue-huy-viet-nam-2019-sup-do-chuoi-nha-hang',
    title: 'Món Huế / Huy Việt Nam (2019) — Cú sụp đổ đột ngột của chuỗi nhà hàng nhận vốn ngoại hàng chục triệu USD',
    titleEn: 'Mon Hue / Huy Vietnam (2019) — The Sudden Collapse of a VC-Backed Restaurant Chain',
    brand: 'Món Huế (Huy Việt Nam)',
    countryOrRegion: 'Việt Nam',
    industry: 'FMCG & F&B',
    scope: 'vietnam-asia',
    outcome: 'classic_failure',
    eraOrYear: '2014 – 2019',
    milestoneYear: 2019,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Multi-Brand Expansion Trap',
      'Corporate Governance & Financial Transparency',
      'Supply Chain & Creditor Trust Crisis',
      'Unit Economics in Casual Dining',
    ],
    headlineMetric: 'Đồng loạt đóng cửa hệ thống tháng 10/2019 & tranh chấp pháp lý với quỹ ngoại ~75 triệu USD',
    headlineMetricEn: 'Abruptly shut down stores in Oct 2019 amid ~$75M investor legal disputes',
    keyMetrics: [
      { label: 'Thời điểm sụp đổ', value: 'Tháng 10/2019', note: 'Đóng cửa hàng loạt chi nhánh Món Huế, Phở Ông Hùng...' },
      { label: 'Vốn gọi từ quỹ ngoại', value: '~75 triệu USD', note: 'Từ nhóm quỹ ADV Partners, AIF Capital, Fortress... (VnExpress)' },
      { label: 'Hệ quả xã hội', value: '1.500+ nhân sự', note: 'Cùng hàng chục nhà cung cấp căng băng rôn đòi nợ (VnExpress)' },
    ],
    executiveSummary:
      'Từng sở hữu hàng trăm điểm bán với các thương hiệu Món Huế, Phở Ông Hùng, Cơm Thố Cháy và gọi được khoảng 75 triệu USD từ các quỹ đầu tư quốc tế, Huy Việt Nam bất ngờ đóng cửa đồng loạt vào tháng 10/2019 — để lại bài học kinh điển về cái bẫy mở rộng đa thương hiệu bằng vốn ngoại khi thiếu kiểm soát chi phí và minh bạch quản trị.',
    executiveSummaryEn:
      'Operating multiple restaurant brands backed by ~$75M in foreign private equity, Huy Vietnam abruptly shuttered its Mon Hue chain in October 2019—becoming Vietnam’s cautionary tale on unchecked multi-brand expansion and governance failure.',
    contextHtml: `
      <p>Giai đoạn 2014–2018, Công ty Huy Việt Nam nổi lên như "ngôi sao" của ngành ẩm thực Việt Nam khi liên tục gọi vốn từ nhiều quỹ đầu tư ngoại lớn để nhân rộng chuỗi <strong>Món Huế</strong>, đồng thời mở thêm hàng loạt thương hiệu khác như <em>Phở Ông Hùng, Cơm Thố Cháy, Great Bánh Mì...</em> tại các khu đất vàng TP.HCM và Hà Nội.</p>
      <p>Thế nhưng đến giữa tháng 10/2019, toàn hệ thống đột ngột đóng cửa, kéo theo vụ kiện giữa nhóm quỹ đầu tư quốc tế và ban lãnh đạo cũ cùng hàng chục nhà cung cấp nguyên liệu đòi nợ.</p>
    `,
    insightAnatomy: {
      observation:
        'Thực khách đánh giá món ăn truyền thống (bún bò Huế, bánh bèo, phở) dễ ăn, nhưng chất lượng tại chuỗi nhà hàng công nghiệp thường không đồng đều và giá cao hơn quán địa phương.',
      tension:
        'Mở quá nhiều thương hiệu cùng lúc tại mặt bằng đắt đỏ đòi hỏi hệ thống bếp trung tâm, kiểm soát định lượng và quản trị dòng tiền cực kỳ chặt chẽ.',
      consumerTruth:
        'Trong ngành nhà hàng (Casual Dining), độ phủ biển hiệu lớn không đồng nghĩa với lòng trung thành khách hàng nếu trải nghiệm món ăn suy giảm do cắt giảm vận hành để gồng lỗ.',
    },
    cmoDilemma: {
      situationPrompt:
        'Khi chuỗi nhà hàng chủ lực đang có dấu hiệu chững lại và chi phí mặt bằng tăng cao, một số ý kiến đề xuất gọi thêm vốn để mở tiếp các thương hiệu mới (Phở, Cơm, Bánh mì) nhằm tăng định giá công ty. Bạn đánh giá rủi ro này thế nào?',
      options: [
        {
          id: 'A',
          label: 'Mở rộng đồng loạt 5–7 thương hiệu con tại các mặt bằng đắt đỏ để tăng tổng doanh thu bề mặt phục vụ gọi vốn tiếp theo',
          rationale:
            'Đây là nguyên nhân đẩy Huy Việt Nam vào vòng xoáy đốt tiền mất kiểm soát: mỗi thương hiệu con lại đòi hỏi chuỗi cung ứng, marketing và mặt bằng riêng trong khi lõi vận hành chưa có lãi.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Tạm dừng mở mới, tập trung chuẩn hóa 1 thương hiệu cốt lõi cho đến khi từng cửa hàng tự tạo dòng tiền dương và kiểm toán minh bạch định kỳ',
          rationale:
            'Nguyên tắc quản trị sống còn: chỉ nhân bản thứ đã hoàn thiện về chất lượng món ăn và hiệu quả tài chính.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Cắt giảm chất lượng nguyên liệu đầu vào để ép biên lợi nhuận ngắn hạn',
          rationale:
            'Khách hàng nhận ra ngay lập tức, làm sụp đổ tỷ lệ quay lại của thực khách.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Phân tích Nguyên nhân Đổ vỡ</h3>
      <ul>
        <li><strong>Bành trướng Đa thương hiệu Quá sức:</strong> Dàn trải nguồn lực sang nhiều chuỗi ẩm thực khác nhau khiến bộ máy vận hành cồng kềnh và mất kiểm soát chất lượng đồng bộ.</li>
        <li><strong>Gánh nặng Mặt bằng Trung tâm:</strong> Tỷ lệ chi phí thuê mặt bằng và nhân sự quá lớn khiến nhiều chi nhánh lỗ lũy kế kéo dài, buộc phải dùng vốn đầu tư để bù lỗ vận hành.</li>
        <li><strong>Khủng hoảng Quản trị & Niềm tin Chuỗi cung ứng:</strong> Tranh chấp minh bạch tài chính với nhà đầu tư ngoại và nợ đọng nhà cung cấp làm đứt gãy toàn bộ hệ sinh thái trong tích tắc.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tháng 10/2019, chuỗi Món Huế và các thương hiệu thuộc Huy Việt Nam đóng cửa hàng loạt; hơn 1.500 nhân viên mất việc và nhóm quỹ ngoại rót ~75 triệu USD khởi kiện ra tòa án TP.HCM (theo VnExpress, Tuổi Trẻ, CafeF).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho sinh viên Quản trị & Marketing:</strong> Tăng trưởng "số lượng điểm bán" (Vanity Metric) dễ đánh lừa cảm giác thành công nếu không đi kèm <strong>Chất lượng sản phẩm đồng nhất, Dòng tiền lành mạnh và Quản trị minh bạch</strong>.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bức tranh Huy Việt Nam (Món Huế, Phở Ông Hùng) & 75 triệu USD vốn ngoại',
        'Slide 2: Cạm bẫy mở rộng đa thương hiệu & Mặt bằng đất vàng',
        'Slide 3: Đứt gãy trải nghiệm khách hàng khi vận hành gồng lỗ',
        'Slide 4: Sự kiện tháng 10/2019 & Khủng hoảng quản trị – nhà cung cấp',
        'Slide 5: Bài học phân biệt "Doanh thu bề mặt" với "Sức khỏe tài chính chuỗi"',
      ],
      discussionQuestions: [
        'Tại sao trong ngành F&B, việc mở cùng lúc nhiều thương hiệu (Món Huế, Phở Ông Hùng, Cơm Thố Cháy) lại nguy hiểm hơn tập trung sâu một thương hiệu duy nhất?',
        'Khi một chuỗi nhà hàng vướng khủng hoảng nợ nhà cung cấp và đóng cửa đột ngột, tài sản thương hiệu bị ảnh hưởng như thế nào?',
      ],
      apaReference:
        'VnExpress, Tuổi Trẻ & CafeF. (2019). Chuỗi nhà hàng Món Huế đóng cửa hàng loạt và tranh chấp giữa nhóm quỹ đầu tư ngoại với Huy Việt Nam.',
    },
    sources: [
      {
        title: 'Chuỗi nhà hàng Món Huế đồng loạt đóng cửa, nhóm quỹ ngoại rót 75 triệu USD khởi kiện',
        publisher: 'VnExpress / Tuổi Trẻ',
        year: '2019',
        url: 'https://vnexpress.net/',
      },
      {
        title: 'Giải mã sự sụp đổ của hệ thống Huy Việt Nam (Món Huế)',
        publisher: 'CafeF / MarketTimes',
        year: '2019',
        url: 'https://cafef.vn/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
