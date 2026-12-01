import type { MarketingCaseStudy } from '../../types';

export const asiaBatch7BCases: MarketingCaseStudy[] = [
  {
    id: 65,
    slug: 'toyota-ra-mat-lexus-1989-kien-truc-thuong-hieu-tach-biet',
    title: 'Toyota ra mắt Lexus (1989) — Bài học Kiến trúc Thương hiệu Tách biệt để chinh phục phân khúc xe sang Mỹ',
    titleEn: 'Toyota Launching Lexus (1989) — Standalone Brand Architecture for the US Luxury Car Market',
    brand: 'Lexus (Toyota)',
    countryOrRegion: 'Nhật Bản & Mỹ',
    industry: 'Bán lẻ & TMĐT',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '1989 – 1995',
    milestoneYear: 1989,
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Brand Architecture (House of Brands vs. Branded House)',
      'Up-Market Brand Extension Barrier',
      'Separate Dealer Network & Service',
      'Product Benchmarking (LS 400 vs. Mercedes/BMW)',
    ],
    headlineMetric: 'Lexus LS 400 vượt qua Mercedes & BMW về doanh số xe sang nhập khẩu tại Mỹ đầu thập niên 1990',
    headlineMetricEn: 'Lexus LS 400 overtook Mercedes & BMW in US luxury import sales by the early 1990s',
    keyMetrics: [
      { label: 'Ra mắt lịch sử', value: 'Năm 1989 (LS 400)', note: 'Tách hoàn toàn tên gọi, logo chữ L và showroom khỏi Toyota' },
      { label: 'Định vị giá', value: '~$35.000 (1989)', note: 'Chất lượng ngang xe Đức giá $60.000+ nhưng êm ái & tin cậy hơn' },
      { label: 'Bài học cốt lõi', value: 'House of Brands', note: 'Tránh hiệu ứng trần nhận thức từ thương hiệu phổ thông mẹ' },
    ],
    executiveSummary:
      'Thập niên 1980, Toyota nổi tiếng tại Mỹ với xe bền bỉ giá rẻ nhưng không thể bán được một chiếc xe sang giá $40.000 mang logo Toyota. Thay vì cố kéo tên Toyota lên phân khúc cao cấp, hãng tạo lập thương hiệu hoàn toàn mới mang tên Lexus (1989) với logo, nhà máy lắp ráp và hệ thống đại lý tách biệt hoàn toàn — lật đổ sự thống trị của xe sang Đức tại Mỹ.',
    executiveSummaryEn:
      'In the 1980s, Toyota’s reliable economy reputation prevented it from selling $40k luxury cars under the Toyota badge. Launching Lexus as a completely separate brand and dealer network in 1989 allowed it to beat German luxury rivals in the US.',
    contextHtml: `
      <p>Thập niên 1980, khách hàng trung lưu mua xe Toyota Corolla hay Camry rất hài lòng về độ bền và tiết kiệm xăng, nhưng khi họ giàu lên và muốn mua xe sang giá $40.000–$60.000, họ lại chuyển sang Mercedes-Benz, BMW hoặc Cadillac để thể hiện địa vị xã hội.</p>
    `,
    insightAnatomy: {
      observation:
        'Người mua xe sang tại Mỹ sẵn sàng chi rất nhiều tiền cho chất lượng và sự tĩnh lặng, nhưng tên gọi "Toyota" trong tâm trí họ đã bị đóng khung vĩnh viễn là "xe bình dân thực dụng".',
      tension:
        'Kỹ sư Toyota hoàn toàn đủ năng lực chế tạo ra một chiếc sedan hạng sang đẳng cấp thế giới (dự án F1 / LS 400), nhưng khách hàng sẽ không trả giá cao nếu trên mũi xe vẫn gắn chữ Toyota.',
      consumerTruth:
        'Trong giáo trình Quản trị Thương hiệu (Brand Extension), việc kéo một thương hiệu đại chúng lên phân khúc xa xỉ gặp rào cản cực lớn — cách khôn ngoan nhất là <strong>tạo một thương hiệu độc lập (House of Brands) và tách luôn trải nghiệm showroom</strong>.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là ban lãnh đạo Toyota cuối thập niên 1980 chuẩn bị tung mẫu sedan siêu sang LS 400 vào thị trường Mỹ. Bạn đặt tên và bán chiếc xe này thế nào?',
      options: [
        {
          id: 'A',
          label: 'Đặt tên là "Toyota Crown Luxury" và bày bán ngay trong showroom Toyota cạnh xe bình dân để tiết kiệm chi phí mở đại lý',
          rationale:
            'Thất bại gần như chắc chắn: khách hàng xe sang không muốn bỏ $40.000 để mua một chiếc xe cùng tên và cùng quầy tiếp đón với xe giá $10.000.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Lập thương hiệu mới hoàn toàn "Lexus", xây dựng hệ thống đại lý sang trọng tách biệt và quảng cáo độ tĩnh lặng vượt trội (chồng ly champagne trên nắp capo đang chạy)',
          rationale:
            'Chính xác! Tách biệt hoàn toàn giúp Lexus tránh được định kiến "xe giá rẻ" của Toyota mẹ, đồng thời đánh chiếm ngôi đầu doanh số xe sang nhập khẩu tại Mỹ.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Mua lại một hãng xe Đức đang thua lỗ và giữ nguyên công nghệ cũ',
          rationale:
            'Không tận dụng được thế mạnh kỹ thuật sản xuất chính xác và độ bền huyền thoại của Toyota.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Bài học Kiến trúc Thương hiệu Kinh điển</h3>
      <ul>
        <li><strong>Standalone Brand Identity:</strong> Tên gọi <em>Lexus</em> (gợi liên tưởng Luxury + Elegance), không nhắc đến Toyota trong các quảng cáo đầu tiên.</li>
        <li><strong>Separate Dealer Experience:</strong> Hệ thống đại lý Lexus riêng biệt thiết kế như khách sạn 5 sao, đặt chuẩn mực mới về chăm sóc khách hàng ngành ô tô Mỹ.</li>
        <li><strong>Iconic Proof Point:</strong> TVC xếp tháp ly champagne trên nắp capo chiếc LS 400 khi động cơ đang chạy ở tốc độ cao mà không đổ giọt nào — minh chứng trực quan cho đẳng cấp kỹ thuật Nhật Bản.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Chỉ vài năm sau khi ra mắt (1989), Lexus vượt qua cả Mercedes-Benz và BMW để trở thành thương hiệu xe sang nhập khẩu bán chạy hàng đầu tại Mỹ đầu thập niên 1990 (theo tài liệu Kotler / Harvard Business School).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Liên hệ Thực tế Việt Nam:</strong> Đây cũng là lý do các tập đoàn lớn trên thế giới dùng chiến lược <em>House of Brands</em> khi muốn đánh nhiều phân khúc giá khác nhau (như Thiên Long dùng <em>Bizner</em> cho phân khúc cao cấp tách khỏi bút học sinh <em>Thiên Long / Điểm 10</em>).</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Giới hạn trần nhận thức của Toyota tại thị trường xe sang Mỹ thập niên 1980',
        'Slide 2: Lý thuyết Brand Architecture — Branded House vs. House of Brands',
        'Slide 3: Quyết định lập thương hiệu & hệ thống đại lý Lexus tách biệt (1989)',
        'Slide 4: TVC Tháp ly Champagne & Chiến thắng trước Mercedes / BMW',
        'Slide 5: Ứng dụng bài học tách thương hiệu cho doanh nghiệp Việt khi nâng cấp phân khúc',
      ],
      discussionQuestions: [
        'Vì sao Volkswagen gặp nhiều khó khăn khi bán mẫu xe siêu sang mang chính tên mình (VW Phaeton), trong khi Toyota lại thành công rực rỡ với Lexus?',
        'Khi một doanh nghiệp Việt Nam muốn mở rộng từ phân khúc bình dân lên cao cấp, khi nào nên giữ tên cũ và khi nào bắt buộc phải tạo tên thương hiệu mới?',
      ],
      apaReference:
        'Kotler, P., & Keller, K. L. (2016). Marketing Management (Lexus Brand Architecture Case); & Harvard Business School Publishing.',
    },
    sources: [
      {
        title: 'How Toyota Created Lexus to Conquer the US Luxury Car Market (1989)',
        publisher: 'Harvard Business School / Advertising Age',
        year: '1999–2015',
        url: 'https://www.hbs.edu/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 66,
    slug: '7-eleven-nhat-ban-tanpin-kanri-du-lieu-ban-le-vi-mo',
    title: '7-Eleven Nhật Bản — Nghệ thuật quản trị dữ liệu bán lẻ vi mô "Tanpin Kanri" theo từng khung giờ & thời tiết',
    titleEn: '7-Eleven Japan — Mastering Micro-Level Retail Data ("Tanpin Kanri") by Hour & Weather',
    brand: '7-Eleven Nhật Bản',
    countryOrRegion: 'Nhật Bản',
    industry: 'Bán lẻ & TMĐT',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '1980 – nay',
    milestoneYear: 1990,
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Tanpin Kanri (Item-by-Item Data Management)',
      'Hyper-Local Assortment Optimization',
      'Hypothesis-Testing at Store Level',
      'Just-in-Time Cold Supply Chain',
    ],
    headlineMetric: 'Dẫn đầu hiệu suất doanh thu trên mỗi m² cửa hàng tiện lợi toàn cầu',
    headlineMetricEn: 'Achieved world-leading revenue per square meter in convenience retail',
    keyMetrics: [
      { label: 'Diện tích tinh gọn', value: '~100 m²/quán', note: 'Chứa ~3.000 SKU nhưng vòng quay hàng hóa cực nhanh' },
      { label: 'Phương pháp lõi', value: 'Tanpin Kanri', note: 'Đặt giả thuyết & kiểm chứng dữ liệu theo từng giờ và thời tiết' },
      { label: 'Thay mới danh mục', value: '~70% SKU/năm', note: 'Liên tục loại bỏ món bán chậm và thử nghiệm món theo mùa' },
    ],
    executiveSummary:
      'Với diện tích cửa hàng trung bình chỉ khoảng 100m² tại Nhật Bản nhưng chứa ~3.000 mã sản phẩm, 7-Eleven Nhật Bản đạt hiệu suất bán lẻ hàng đầu thế giới nhờ hệ thống dữ liệu vi mô "Tanpin Kanri": kết nối POS theo thời gian thực với thời tiết, sự kiện địa phương và trao quyền cho nhân viên cửa hàng đặt hàng theo từng khung giờ sáng – trưa – tối.',
    executiveSummaryEn:
      'Operating ~100m² stores holding ~3,000 SKUs, 7-Eleven Japan achieved world-leading retail productivity through "Tanpin Kanri"—empowering store staff to test item-level hypotheses against real-time POS, weather, and hourly traffic.',
    contextHtml: `
      <p>Tại Nhật Bản, giá thuê mặt bằng đô thị cực kỳ đắt đỏ nên cửa hàng tiện lợi (Konbini) không thể làm kho chứa hàng lớn phía sau. Mỗi centimet trên kệ hàng đều là tiền bạc. Thách thức lớn nhất của 7-Eleven Nhật Bản (thuộc Seven & i Holdings) là làm sao để khách hàng bước vào lúc 7h sáng, 12h trưa hay 10h đêm luôn tìm thấy đúng món họ cần, không bị hết hàng món hot và cũng không bị tồn đọng đồ ăn tươi quá hạn.</p>
    `,
    insightAnatomy: {
      observation:
        'Nhu cầu của khách bước vào cửa hàng tiện lợi thay đổi hoàn toàn theo giờ (sáng mua cơm nắm/cà phê, trưa mua bento, tối mua đồ ăn nhẹ/bia) và theo thời tiết (trời nóng đột ngột mua kem/nước giải khát tăng vọt, trời mưa mua ô và lẩu oden).',
      tension:
        'Nếu giao việc đặt hàng cho một thuật toán cứng nhắc từ trụ sở chính hoặc đặt hàng đại khái theo cảm tính, cửa hàng sẽ luôn thiếu hàng ngày nắng và ế hàng ngày mưa.',
      consumerTruth:
        'Trong bán lẻ tiện lợi, dữ liệu lịch sử chỉ có giá trị khi kết hợp với <strong>giả thuyết tại chỗ (Hypothesis Testing)</strong> về thời tiết, lịch thi đấu, công trình xây dựng hay lễ hội diễn ra ngay quanh bán kính 500m của cửa hàng.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn là Giám đốc Vận hành & Merchandising của chuỗi 7-Eleven. Với diện tích kệ giới hạn ~100m², bạn tổ chức hệ thống đặt hàng và quản lý danh mục sản phẩm (Assortment) thế nào?',
      options: [
        {
          id: 'A',
          label: 'Ép mọi cửa hàng trên toàn quốc bày bán danh sách 3.000 món giống hệt nhau quanh năm',
          rationale:
            'Lãng phí diện tích kệ ở những khu vực có cơ cấu dân cư khác nhau (khu văn phòng vs. khu ký túc xá sinh viên).',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Triển khai hệ thống Tanpin Kanri: cung cấp dữ liệu POS theo giờ + dự báo thời tiết đến từng cửa hàng, đào tạo nhân viên đặt giả thuyết và điều chỉnh đơn hàng 3 lần/ngày',
          rationale:
            'Chính xác! Chu trình "Đặt giả thuyết → Đặt hàng → Kiểm tra doanh số thực tế" giúp 7-Eleven Nhật Bản đạt tỷ lệ vòng quay hàng tồn kho và doanh thu/m² thuộc nhóm cao nhất thế giới.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Xây kho lưu trữ khổng lồ phía sau mỗi cửa hàng để trữ hàng cả tháng',
          rationale:
            'Đội chi phí mặt bằng đô thị và làm hỏng chất lượng thực phẩm tươi sống (Bento, Onigiri).',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Cốt lõi Dữ liệu của Tanpin Kanri</h3>
      <ul>
        <li><strong>POS Data + Weather + Local Events:</strong> Hệ thống máy tính tiền ghi nhận không chỉ món gì bán được, mà còn độ tuổi/giới tính ước lượng, khung giờ và điều kiện thời tiết lúc mua.</li>
        <li><strong>Chu trình Thử nghiệm Hàng tuần:</strong> Cắt bỏ thẳng tay các sản phẩm đứng cuối bảng xếp hạng và thay thế liên tục (~70% danh mục được làm mới mỗi năm).</li>
        <li><strong>Giao hàng Chính xác (JIT):</strong> Phân luồng xe tải lạnh giao 3 lần/ngày cho cơm nắm, bánh mì tươi để kệ hàng luôn tươi mới.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Đưa 7-Eleven Nhật Bản trở thành hình mẫu quản trị chuỗi cung ứng và dữ liệu bán lẻ được giảng dạy kinh điển tại Harvard Business School và Wharton, tạo biên lợi nhuận cao vượt trội so với ngành bán lẻ truyền thống.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Sinh viên Retail & Data Marketing:</strong> Dữ liệu lớn (Big Data) sẽ vô dụng nếu nằm chết trong báo cáo của phòng IT. Sức mạnh của 7-Eleven nằm ở việc <strong>dân chủ hóa dữ liệu</strong> xuống tận nhân viên đứng quầy để họ ra quyết định nhanh mỗi ngày.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bài toán mặt bằng đắt đỏ 100m² của Konbini tại Nhật Bản',
        'Slide 2: Giải mã "Tanpin Kanri" — Quản trị dữ liệu đến từng mã hàng (SKU)',
        'Slide 3: Quy trình Đặt giả thuyết theo Thời tiết, Khung giờ & Sự kiện địa phương',
        'Slide 4: Chuỗi cung ứng lạnh giao 3 lần/ngày & Thay mới 70% SKU/năm',
        'Slide 5: Ứng dụng tư duy Data-driven Merchandising cho cửa hàng tiện lợi tại Việt Nam',
      ],
      discussionQuestions: [
        'Tại sao 7-Eleven Nhật Bản lại để nhân viên tại từng cửa hàng tham gia dự báo và đặt hàng thay vì tự động hóa 100% từ trụ sở?',
        'Nếu bạn quản lý một cửa hàng tiện lợi gần trường đại học tại TP.HCM/Hà Nội, bạn sẽ điều chỉnh kệ hàng thế nào vào mùa thi vs. mùa mưa?',
      ],
      apaReference:
        'Harvard Business School & Wharton. (2005–2018). 7-Eleven Japan: Tanpin Kanri and Item-by-Item Retail Data Management.',
    },
    sources: [
      {
        title: '7-Eleven Japan: Tanpin Kanri and Supply Chain Excellence',
        publisher: 'Harvard Business Review / Wharton',
        year: '2016',
        url: 'https://hbr.org/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 67,
    slug: 'gentle-monster-han-quoc-cua-hang-kinh-mat-bao-tang-nghe-thuat',
    title: 'Gentle Monster (Hàn Quốc) — Biến cửa hàng kính mắt thành Bảo tàng Nghệ thuật Siêu thực',
    titleEn: 'Gentle Monster (South Korea) — Turning Eyewear Stores into Surreal Art Museums',
    brand: 'Gentle Monster',
    countryOrRegion: 'Hàn Quốc & Toàn cầu',
    industry: 'Thời trang & Thể thao',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2011 – nay',
    milestoneYear: 2016,
    academicCategorySlug: 'imc-viral',
    frameworksUsed: [
      'Spatial Experiential Retail (70% Nghệ thuật – 30% Bán hàng)',
      'Store as Social Media Content Engine',
      'K-Wave & Celebrity Seeding (Jennie BLACKPINK)',
      'High-End Asian Luxury Positioning',
    ],
    headlineMetric: 'Mở rộng hàng chục flagship toàn cầu, nhận đầu tư từ LVMH (L Catterton) & tạo cơn sốt Jentle Salon',
    headlineMetricEn: 'Scaled global art-gallery flagships, backed by LVMH (L Catterton) & viral Jennie collabs',
    keyMetrics: [
      { label: 'Tỷ lệ không gian', value: '~70% Nghệ thuật', note: 'Dành phần lớn diện tích cho robot, điêu khắc siêu thực thay vì kệ kính' },
      { label: 'Bảo chứng xa xỉ', value: 'LVMH (L Catterton)', note: 'Quỹ đầu tư gắn liền tập đoàn xa xỉ LVMH rót vốn chiến lược' },
      { label: 'Cú hích Collab', value: 'Jentle Home / Salon', note: 'Hợp tác Jennie (BLACKPINK) tạo hàng dài xếp hàng tại Châu Á' },
    ],
    executiveSummary:
      'Thay vì nhồi nhét hàng nghìn gọng kính lên tủ kính giống mọi tiệm mắt truyền thống, Gentle Monster (Hàn Quốc) dành tới 70% diện tích các cửa hàng flagship cho tác phẩm nghệ thuật sắp đặt siêu thực, robot chuyển động và thay đổi chủ đề định kỳ — biến cửa hàng thành "bảo tàng miễn phí" khiến Gen Z tự nguyện xếp hàng chụp ảnh và chia sẻ lên Instagram/TikTok.',
    executiveSummaryEn:
      'Rejecting crowded optical displays, South Korea’s Gentle Monster dedicates ~70% of its flagship floor space to surreal kinetic art installations—turning retail stores into viral Instagram museums backed by LVMH-affiliated investors.',
    contextHtml: `
      <p>Trước khi Gentle Monster ra đời năm 2011 tại Seoul, thị trường kính mắt cao cấp thế giới bị độc chiếm bởi các thương hiệu châu Âu lâu đời (như tập đoàn Luxottica với Ray-Ban, Gucci, Prada). Cửa hàng kính truyền thống thường sáng đèn trắng, xếp dày đặc tủ kính và nhân viên đứng sát gây áp lực mua hàng.</p>
    `,
    insightAnatomy: {
      observation:
        'Người trẻ thành thị đi mua sắm cuối tuần thích khám phá những không gian triển lãm nghệ thuật độc đáo để chụp ảnh đăng mạng xã hội, và rất ngại bị nhân viên tiệm kính bám theo tư vấn.',
      tension:
        'Một thương hiệu kính mắt mới từ Châu Á rất khó thuyết phục khách hàng trả $250–$400 cho một cặp kính râm nếu chỉ bày bán trong tủ kính bình thường.',
      consumerTruth:
        'Khi biến cửa hàng thành <strong>Triển lãm Nghệ thuật Siêu thực (High-Experimentation Retail)</strong>, khách hàng bước vào với tâm thế thưởng thức tự do — và chính sự choáng ngợp thẩm mỹ đó nâng tầm giá trị cặp kính ngang hàng thương hiệu xa xỉ.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn thuê được một mặt bằng flagship đắt đỏ tại trung tâm Seoul hoặc Thượng Hải. Để tối đa hóa giá trị thương hiệu và lượng khách Gen Z tự tìm đến, bạn thiết kế không gian thế nào?',
      options: [
        {
          id: 'A',
          label: 'Lắp kín tường bằng 2.000 khay trưng bày kính và dán poster giảm giá 20% ngoài cửa',
          rationale:
            'Trông giống cửa hàng đại trà, không tạo ra bất kỳ lý do nào để báo chí thời trang hay giới trẻ chia sẻ.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Dành phần lớn diện tích cho các tác phẩm sắp đặt cơ khí siêu thực thay đổi định kỳ, giấu quầy kính gọn gàng và hợp tác bộ sưu tập giới hạn với biểu tượng K-Pop (Jennie BLACKPINK)',
          rationale:
            'Chính xác! Cửa hàng trở thành cỗ máy sản sinh nội dung (User-Generated Content) khổng lồ trên Instagram và TikTok mà không cần quảng cáo truyền thống.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ bán qua website, đóng cửa mọi cửa hàng vật lý để tiết kiệm tiền thuê nhà',
          rationale:
            'Kính mắt là phụ kiện gắn chặt với khuôn mặt cần thử trực tiếp và khó tạo hiệu ứng "xa xỉ nghệ thuật" nếu thiếu không gian vật lý.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Trụ cột Chiến lược "Future Retail"</h3>
      <ul>
        <li><strong>Retailtainment (Nghệ thuật hóa Điểm bán):</strong> Đầu tư đội ngũ thiết kế không gian riêng; mỗi flagship (Seoul, Bắc Kinh, Tokyo, London, New York...) có một cốt truyện viễn tưởng khác nhau.</li>
        <li><strong>Product Fit cho Khuôn mặt Châu Á:</strong> Thiết kế gọng kính tối ưu sống mũi và gò má người Châu Á (Low-bridge fit) — điểm đau thực tế khi người Châu Á đeo kính Âu Mỹ hay bị tuột.</li>
        <li><strong>Cultural Collab:</strong> Bắt tay Jennie (BLACKPINK) qua chuỗi dự án <em>Jentle Home, Jentle Garden, Jentle Salon</em> tạo cơn sốt sưu tầm toàn cầu.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Thu hút quỹ đầu tư gắn liền tập đoàn xa xỉ LVMH (L Catterton) rót vốn chiến lược, mở rộng thành công chuỗi flagship tại Châu Á, Châu Âu và Mỹ, trở thành case study tiêu biểu về <em>Experiential Luxury Retail</em> (theo Financial Times / Business of Fashion).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho Thương hiệu Thời trang Việt:</strong> Không phải cửa hàng nào cũng cần robot khổng lồ như Gentle Monster; bài học cốt lõi là <strong>chỉ cần dành một góc không gian kể câu chuyện thẩm mỹ độc đáo (Instagrammable Moment)</strong>, chính khách hàng sẽ trở thành kênh truyền thông miễn phí cho cửa hàng của bạn.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Thế độc tôn của kính mắt Châu Âu & Khoảng trống của Gentle Monster (2011)',
        'Slide 2: Triết lý "70% Nghệ thuật – 30% Bán hàng" (Spatial Retail)',
        'Slide 3: Lợi thế sản phẩm thấu hiểu khuôn mặt Châu Á (Low-bridge Fit)',
        'Slide 4: Đòn bẩy K-Wave Collab (Jennie BLACKPINK) & Cú bắt tay LVMH',
        'Slide 5: Ứng dụng Experiential Retail cho các Local Brand thời trang Việt',
      ],
      discussionQuestions: [
        'Vì sao Gentle Monster dám "lãng phí" tới 70% diện tích mặt bằng đắt đỏ chỉ để đặt tượng nghệ thuật không bán được?',
        'Phân tích sự kết hợp giữa không gian Offline (Cửa hàng) và lan tỏa Online (TikTok/Instagram) của chiến dịch Jentle Salon?',
      ],
      apaReference:
        'Financial Times & Business of Fashion. (2018–2024). How Gentle Monster’s Surreal Retail Spaces Built a Global Luxury Eyewear Brand.',
    },
    sources: [
      {
        title: 'How Gentle Monster Turned Eyewear Stores Into Viral Art Galleries',
        publisher: 'Financial Times / Business of Fashion',
        year: '2020–2024',
        url: 'https://www.ft.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 68,
    slug: 'pop-mart-labubu-blind-box-tam-ly-hoc-hop-mu-kidult',
    title: 'Pop Mart (Labubu & Blind Box) — Tâm lý học "Hộp mù" & Nền kinh tế Kidult càn quét Châu Á',
    titleEn: 'Pop Mart (Labubu & Blind Box) — The Behavioral Psychology of Mystery Boxes & Asia’s Kidult Boom',
    brand: 'Pop Mart',
    countryOrRegion: 'Châu Á & Việt Nam',
    industry: 'Bán lẻ & TMĐT',
    scope: 'vietnam-asia',
    outcome: 'iconic_success',
    eraOrYear: '2020 – 2025',
    milestoneYear: 2024,
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'Behavioral Economics: Variable Ratio Reward (Dopamine)',
      'Kidult Economy (Đồ chơi nghệ thuật cho người lớn)',
      'Artificial Scarcity (Secret Edition & Secondary Market)',
      'Celebrity Seeding (Lisa BLACKPINK -> Labubu)',
    ],
    headlineMetric: 'Doanh thu tăng trưởng bùng nổ & biến Labubu thành cơn sốt sưu tầm toàn Châu Á (2024)',
    headlineMetricEn: 'Explosive revenue growth turning Labubu into a pan-Asian collectible craze (2024)',
    keyMetrics: [
      { label: 'Cơ chế tâm lý', value: 'Blind Box (Hộp mù)', note: 'Không biết mẫu bên trong đến khi xé hộp + tỷ lệ rơi bản Secret hiếm' },
      { label: 'Tệp khách hàng', value: 'Kidult (18–35 tuổi)', note: 'Người trưởng thành có thu nhập sẵn sàng chi cho niềm vui sưu tầm' },
      { label: 'Chất xúc tác 2024', value: 'Lisa (BLACKPINK)', note: 'Đăng ảnh móc khóa Labubu lên Instagram kích hoạt cơn sốt khu vực' },
    ],
    executiveSummary:
      'Biến những món đồ chơi thiết kế (Art Toy) từ thú chơi kén người thành hiện tượng tiêu dùng đại chúng, Pop Mart kết hợp mô hình "Hộp mù" (Blind Box — kích hoạt Dopamine từ sự bất định và phiên bản hiếm Secret) với hệ thống IP bản quyền (Molly, Skullpanda, Labubu). Khi Lisa (BLACKPINK) đeo Labubu năm 2024, cơn sốt lan khắp Việt Nam và Châu Á.',
    executiveSummaryEn:
      'Transforming designer art toys into a mass retail phenomenon, Pop Mart combined mystery "Blind Boxes" (triggering variable-reward dopamine) with original IPs like Labubu—exploding across Vietnam and Asia in 2024 after celebrity sightings.',
    contextHtml: `
      <p>Ngành đồ chơi truyền thống thường chỉ nhắm vào trẻ em và phụ thuộc vào phim hoạt hình. Pop Mart nhận ra một tệp khách hàng bị bỏ ngỏ có sức mua lớn hơn nhiều: những người trẻ trưởng thành (<em>Kidult</em>, 18–35 tuổi) sống ở đô thị áp lực cao, có thu nhập riêng và khao khát những niềm vui nhỏ bé mang tính chữa lành và thể hiện cá tính.</p>
    `,
    insightAnatomy: {
      observation:
        'Người trẻ sẵn sàng bỏ ra 250.000–400.000đ mua một chiếc hộp kín dù không biết chắc bên trong là mẫu nhân vật nào, và quay lại mua tiếp để tìm đủ bộ sưu tập hoặc săn mẫu Secret.',
      tension:
        'Nếu bày bán công khai từng mẫu nhân vật trên kệ, khách chỉ mua đúng 1 con mình thích nhất rồi dừng lại; còn nếu bán mô hình nghệ thuật giá quá đắt thì khó tiếp cận số đông.',
      consumerTruth:
        'Giá trị của Blind Box không chỉ nằm ở bức tượng nhựa bên trong — nó nằm ở <strong>30 giây hồi hộp xé hộp (Unboxing Dopamine)</strong> và niềm tự hào khi sở hữu phiên bản hiếm để treo lên túi xách khoe với cộng đồng.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn xây dựng thương hiệu Art Toy nhắm vào giới trẻ thành thị. Làm sao tối đa hóa tần suất mua lặp lại (Repeat Purchase) cho mỗi bộ sưu tập 12 nhân vật?',
      options: [
        {
          id: 'A',
          label: 'Đóng hộp nhựa trong suốt để khách nhìn thấy rõ nhân vật nào nằm bên trong rồi chọn mua 1 con',
          rationale:
            'Khách chỉ mua 1–2 mẫu đẹp nhất; các mẫu còn lại trong bộ 12 con sẽ tồn kho nặng nề.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Đóng gói dạng Hộp mù (Blind Box) đồng giá vừa tầm, cài tỷ lệ hiếm "Secret Edition" (1/144) và hợp tác nghệ sĩ/người nổi tiếng tạo cộng đồng trao đổi thứ cấp',
          rationale:
            'Chính xác! Cơ chế phần thưởng biến thiên (Variable Ratio Reinforcement) kích thích mua nhiều hộp và tự sinh ra thị trường trao đổi (Secondary Market) giữ giá trị cho IP.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ bán cho trẻ em dưới 10 tuổi với giá siêu rẻ tại siêu thị đồ chơi',
          rationale:
            'Bỏ lỡ hoàn toàn tệp Kidult có khả năng tự chi trả cao và sức lan tỏa mạnh trên TikTok.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>3 Đòn bẩy Tăng trưởng của Pop Mart</h3>
      <ul>
        <li><strong>IP Ownership & Artist Incubation:</strong> Ký hợp đồng với các nghệ sĩ thiết kế (như Kasing Lung tạo ra <em>The Monsters / Labubu</em>) để sở hữu bản quyền hàng trăm nhân vật độc đáo.</li>
        <li><strong>Blind Box & Secret Ratio:</strong> Mức giá vừa túi tiền (~$10–$15/hộp) nhưng tạo cảm giác săn kho báu nhờ tỷ lệ rơi mẫu hiếm thấp, thúc đẩy nội dung "Đập hộp (Unboxing)" ngập tràn TikTok.</li>
        <li><strong>Lifestyle Accessory & Flagship:</strong> Mở cửa hàng flagship bắt mắt (bao gồm tại Việt Nam năm 2024) và biến móc khóa Labubu thành phụ kiện túi xách thời trang sau hiệu ứng từ Lisa (BLACKPINK).</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Doanh thu và vốn hóa Pop Mart tăng trưởng bứt phá vượt qua nhiều hãng đồ chơi truyền thống toàn cầu trong giai đoạn 2024, với cơn sốt Labubu lan rộng từ Thái Lan, Việt Nam đến Âu Mỹ (theo Bloomberg, Financial Times & VnExpress).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Cảnh báo Bền vững & Đạo đức Tiêu dùng (Bloomberg / FT):</strong> Giới tài chính từng ví cơn sốt đầu cơ Labubu với bong bóng thú bông <em>Beanie Babies</em> thập niên 1990 — rủi ro hạ nhiệt đột ngột khi hết trend hoặc phản ứng trái chiều về tâm lý kích thích "may rủi" quá đà với người trẻ tuổi.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Nền kinh tế "Kidult" — Khi người lớn mua đồ chơi chữa lành & thể hiện cá tính',
        'Slide 2: Tâm lý học Blind Box (Variable Ratio Reinforcement & Dopamine)',
        'Slide 3: Cơ chế Secret Edition & Thị trường thứ cấp giữ nhiệt cho IP',
        'Slide 4: Cú nổ Labubu 2024 qua hiệu ứng Lisa (BLACKPINK) tại Châu Á & Việt Nam',
        'Slide 5: Rủi ro "Beanie Babies" & Chiến lược đa dạng hóa IP đường dài',
      ],
      discussionQuestions: [
        'Phân tích điểm giống và khác nhau giữa cơ chế kích thích Dopamine của Blind Box (Pop Mart) với Lắc Xì (MoMo) hoặc Gacha trong game?',
        'Theo bạn, một cơn sốt sưu tầm dựa trên sự khan hiếm như Labubu cần làm gì để không bị xì hơi nhanh chóng như trào lưu trà chanh giã tay hay Beanie Babies?',
      ],
      apaReference:
        'Bloomberg, Financial Times & VnExpress. (2024). Pop Mart, cơn sốt Labubu và tâm lý học tiêu dùng đằng sau mô hình Blind Box.',
    },
    sources: [
      {
        title: 'Cơn sốt Labubu và bài toán doanh thu từ tâm lý học hộp mù của Pop Mart',
        publisher: 'VnExpress / VnEconomy (tổng hợp Bloomberg & FT)',
        year: '2024',
        url: 'https://vnexpress.net/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 69,
    slug: 'bphone-2015-bkav-khong-the-tin-noi-bai-hoc-quan-tri-ky-vong',
    title: 'Bphone (Bkav, 2015) — Hiện tượng Viral "Không thể tin nổi" & Bài học Quản trị Kỳ vọng Định vị',
    titleEn: 'Bphone (Bkav, 2015) — Viral "Unbelievable" Launch & Managing Positioning Expectations',
    brand: 'Bphone (Bkav)',
    countryOrRegion: 'Việt Nam',
    industry: 'Công nghệ & App',
    scope: 'vietnam-asia',
    outcome: 'classic_failure',
    eraOrYear: '2015',
    milestoneYear: 2015,
    academicCategorySlug: 'khung-hoang-that-bai',
    frameworksUsed: [
      'Brand Awareness vs. Brand Trust',
      'Expectation Management (Over-Promising Trap)',
      'Up-Market Entry Risk in Hardware',
      'Online Community Polarization (YouNet Media)',
    ],
    headlineMetric: 'Thống trị lượng thảo luận MXH (vượt Galaxy S6 lúc ra mắt) nhưng vấp rào cản định vị cao cấp',
    headlineMetricEn: 'Dominated social buzz at launch yet faced steep trust barriers in premium pricing',
    keyMetrics: [
      { label: 'Sự kiện ra mắt', value: '26/05/2015', note: 'Quy tụ ~2.000 khách mời tại Trung tâm Hội nghị Quốc gia' },
      { label: 'Sức nóng MXH', value: 'Vượt Galaxy S6', note: 'Đứng đầu lượng thảo luận thời điểm ra mắt (YouNet Media / Brands VN)' },
      { label: 'Mức giá thế hệ 1', value: '~10 triệu+ VNĐ', note: 'Định vị cận cao cấp/cao cấp so sánh với iPhone 6 & Galaxy S6' },
    ],
    executiveSummary:
      'Tháng 5/2015, Bkav tạo cơn bão truyền thông chưa từng có cho chiếc smartphone Việt đầu tiên — Bphone — với sự kiện 2.000 khách mời và câu nói viral "Thật không thể tin nổi". Dù đạt độ nhận diện (Awareness) tuyệt đối vượt cả flagship ngoại lúc ra mắt, việc định vị cao cấp quá sớm và khoảng cách giữa lời hứa truyền thông với trải nghiệm thực tế thế hệ đầu đã tạo phản ứng ngược gay gắt.',
    executiveSummaryEn:
      'In May 2015, Bkav generated unprecedented viral buzz for Vietnam’s Bphone with its "Unbelievable" launch. While achieving massive awareness, premature premium positioning against iPhone/Samsung and an expectation-reality gap triggered intense community scrutiny.',
    contextHtml: `
      <p>Tháng 5/2015, giữa thị trường smartphone Việt Nam bị chi phối bởi Apple, Samsung, Sony, HTC và các hãng Trung Quốc, Tập đoàn Bkav (nổi tiếng với phần mềm diệt virus) tổ chức lễ ra mắt chiếc điện thoại Bphone thế hệ đầu tiên với quy mô hoành tráng 2.000 khách mời tại Trung tâm Hội nghị Quốc gia, định vị là "smartphone hàng đầu thế giới" với mức giá từ gần 10 triệu đồng (chưa VAT).</p>
    `,
    insightAnatomy: {
      observation:
        'Người Việt Nam rất tự hào nếu có một sản phẩm công nghệ cao "Make in Vietnam", nhưng đồng thời người dùng công nghệ trẻ (Tech-savvy) lại cực kỳ khắt khe khi bỏ ra 10 triệu đồng.',
      tension:
        'Một thương hiệu chưa từng có tiền lệ sản xuất phần cứng di động lại chọn định vị ngang hàng với iPhone 6 và Samsung Galaxy S6 ngay ở sản phẩm đầu tay.',
      consumerTruth:
        'Truyền thông khuếch đại (Hype) có thể kéo hàng triệu người nhìn vào sân khấu, nhưng khi kỳ vọng bị đẩy lên quá cao mà sản phẩm thực tế chưa hoàn hảo tuyệt đối, <strong>Khoảng cách Kỳ vọng (Expectation Gap)</strong> sẽ kích hoạt làn sóng soi xét khắc nghiệt gấp bội.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 2015, bạn chuẩn bị ra mắt chiếc smartphone thương hiệu Việt đầu tiên cho một công ty vốn xuất phát từ phần mềm bảo mật. Bạn định vị phân khúc và thông điệp ra mắt như thế nào?',
      options: [
        {
          id: 'A',
          label: 'Tuyên bố sản phẩm "nhất thế giới", so sánh trực diện iPhone 6 & Galaxy S6 và đặt giá cận/cao cấp ngay thế hệ 1',
          rationale:
            'Đây là hướng đi thực tế năm 2015: tạo được lượng thảo luận (Buzz Volume) kỷ lục nhưng khiến cộng đồng công nghệ phản ứng ngược gay gắt trước từng lỗi nhỏ của sản phẩm.',
          isActualChoice: true,
        },
        {
          id: 'B',
          label: 'Định vị khiêm tốn ở phân khúc tầm trung bền bỉ – bảo mật cao, tập trung hoàn thiện trải nghiệm thực tế để người dùng tự khen trước khi bước lên cao cấp',
          rationale:
            'Hướng đi an toàn và bền vững hơn: giữ khoảng trống kỳ vọng tích cực (Under-promise, Over-deliver) để tích lũy niềm tin phần cứng qua từng thế hệ.',
          isActualChoice: false,
        },
        {
          id: 'C',
          label: 'Không tổ chức sự kiện ra mắt và không làm truyền thông để tiết kiệm chi phí',
          rationale:
            'Sản phẩm công nghệ mới rất khó tiếp cận kênh phân phối bán lẻ nếu thiếu tiếng vang thương hiệu.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Phân tích Hai Mặt của Chiến dịch Bphone 2015</h3>
      <ul>
        <li><strong>Thành công về Buzz & Awareness:</strong> Teaser nhỏ giọt từ CES 2015 tại Mỹ, sự kiện 2.000 khách và meme <em>"Thật không thể tin nổi"</em> giúp Bphone đạt lượng thảo luận vượt cả Galaxy S6 tại thời điểm ra mắt (theo YouNet Media).</li>
        <li><strong>Lệch pha Định vị & Kênh phân phối:</strong> Bán online hoàn toàn cho sản phẩm giá ~10 triệu+ đồng ở năm 2015 khiến khách hàng không được cầm thử máy; trong khi cộng đồng công nghệ (Voz, Tinhte) phản ứng trái chiều với các tuyên bố so sánh đỉnh cao.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Bphone 2015 trở thành case study kinh điển nhất tại Việt Nam về sự khác biệt giữa <strong>Độ nhận diện (Brand Awareness)</strong> và <strong>Ý định mua hàng (Purchase Intent)</strong>, được trích dẫn rộng rãi trên Brands Vietnam và VnExpress.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Góc nhìn Công bằng cho Sinh viên:</strong> Cần ghi nhận nỗ lực tiên phong về thiết kế và công nghệ nội địa của đội ngũ kỹ sư Bkav năm 2015. Bài học rút ra thuần túy ở góc độ Marketing là nguyên tắc <strong>Quản trị Kỳ vọng (Expectation Management)</strong>: <em>"Under-promise, Over-deliver"</em> luôn bền vững hơn <em>"Over-promise"</em> trong ngành phần cứng công nghệ.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh ra mắt Bphone 26/05/2015 & Cú nổ truyền thông 2.000 khách mời',
        'Slide 2: Phân tích Buzz Volume (YouNet Media) — Thành công tuyệt đối về Awareness',
        'Slide 3: Bẫy "Over-Promising" & Khoảng cách kỳ vọng khi định vị ngang iPhone 6',
        'Slide 4: Phân hóa cộng đồng (Báo chính thống ủng hộ hàng Việt vs. Cộng đồng Tech khắt khe)',
        'Slide 5: Bài học "Under-promise, Over-deliver" cho sản phẩm công nghệ mới',
      ],
      discussionQuestions: [
        'Phân biệt giữa "Viral / Nổi tiếng" (Awareness) và "Niềm tin chuyển đổi thành đơn hàng" (Trust & Conversion) qua case Bphone 2015?',
        'Theo bạn, một thương hiệu mới bước vào ngành phần cứng nên đi từ phân khúc tầm trung lên cao cấp hay định vị cao cấp ngay từ đầu?',
      ],
      apaReference:
        'Brands Vietnam, YouNet Media & VnExpress. (2015). Phân tích hiệu ứng truyền thông và định vị thương hiệu Bphone thế hệ đầu tiên.',
    },
    sources: [
      {
        title: 'Phân tích phản ứng cộng đồng mạng với Bphone 2015 (dữ liệu YouNet Media)',
        publisher: 'Brands Vietnam',
        year: '2015',
        url: 'https://www.brandsvietnam.com/',
      },
      {
        title: 'Nhìn lại sự kiện ra mắt Bphone và bài học định vị sản phẩm công nghệ Việt',
        publisher: 'VnExpress Số hóa',
        year: '2015–2017',
        url: 'https://vnexpress.net/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
