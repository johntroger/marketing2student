import type { MarketingCaseStudy } from '../../types';

export const globalClassicsCases: MarketingCaseStudy[] = [
  {
    id: 6,
    slug: 'dove-campaign-for-real-beauty-insight-tu-ti',
    title: 'Dove — "Campaign for Real Beauty" (2004): Khai phá Purpose-Driven Marketing từ nỗi tự ti toàn cầu',
    titleEn: 'Dove — "Campaign for Real Beauty" (2004): Pioneering Purpose-Driven Marketing',
    brand: 'Dove (Unilever)',
    countryOrRegion: 'Toàn cầu',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2004 – nay',
    academicCategorySlug: 'thuong-hieu-insight',
    frameworksUsed: [
      'Purpose-Driven Marketing',
      'Global Market Research Insight',
      'Emotional Positioning',
      'Earned Media & PR',
    ],
    headlineMetric: 'Doanh thu tăng từ 2,5 tỷ USD lên hơn 4 tỷ USD trong thập kỷ tiếp theo',
    headlineMetricEn: 'Revenue grew from $2.5B to over $4B in the decade following launch',
    keyMetrics: [
      { label: 'Nghiên cứu nền tảng', value: 'Chỉ 2% phụ nữ', note: 'Tự nhận mình "đẹp" trong khảo sát 3.200 phụ nữ ở 10 quốc gia' },
      { label: 'Tăng trưởng doanh thu', value: '2,5B → 4B+ USD', note: 'Theo báo cáo của Unilever & Harvard Business Review' },
      { label: 'Giải thưởng', value: 'Cannes Lions Grand Prix', note: 'Được công nhận là một trong những chiến dịch vĩ đại nhất thế kỷ 21' },
    ],
    executiveSummary:
      'Dựa trên nghiên cứu thị trường toàn cầu phát hiện chỉ 2% phụ nữ tự nhận mình đẹp, Dove phá vỡ chuẩn mực quảng cáo mỹ phẩm chỉnh sửa quá đà bằng chiến dịch "Vẻ đẹp đích thực" (Real Beauty), biến sản phẩm xà phòng dưỡng ẩm thành biểu tượng tôn vinh sự tự tin.',
    executiveSummaryEn:
      'Backed by global research finding that only 2% of women described themselves as beautiful, Dove challenged airbrushed beauty norms with "Real Beauty," transforming a moisturizing bar into a global symbol of self-esteem.',
    contextHtml: `
      <p>Đầu những năm 2000, ngành mỹ phẩm và chăm sóc cá nhân toàn cầu thống trị bởi hình ảnh các siêu mẫu hoàn hảo, phi thực tế. Các quảng cáo thường bán nỗi sợ ("nếu không dùng kem này, bạn sẽ già/xấu") để kích thích mua hàng. Dove — vốn nổi tiếng với bánh xà phòng chứa 1/4 kem dưỡng ẩm — đứng trước nguy cơ bị xem là thương hiệu "bình dân, nhàm chán".</p>
    `,
    insightAnatomy: {
      observation:
        'Nghiên cứu do Dove thực hiện trên 3.200 phụ nữ tại 10 quốc gia (2004) cho thấy chỉ 2% phụ nữ tự mô tả mình là "xinh đẹp" (beautiful).',
      tension:
        'Phụ nữ khao khát được chăm sóc bản thân, nhưng lại cảm thấy mệt mỏi và tự ti vì những chuẩn mực sắc đẹp phi thực tế trên tạp chí thời trang.',
      consumerTruth:
        'Vẻ đẹp không phải là một khuôn mẫu đồng nhất để chạy theo — vẻ đẹp đến từ sự tự tin với chính cơ thể tự nhiên của mỗi người.',
    },
    cmoDilemma: {
      situationPrompt:
        'Kết quả nghiên cứu thị trường cho thấy 98% phụ nữ không tự nhận mình đẹp. Nếu bạn là Giám đốc Thương hiệu của Dove, bạn sẽ dùng phát hiện này như thế nào?',
      options: [
        {
          id: 'A',
          label: 'Dùng người mẫu trẻ đẹp hơn và hứa hẹn "sản phẩm giúp bạn lọt top 2% xinh đẹp"',
          rationale:
            'Đi vào lối mòn của hàng trăm đối thủ mỹ phẩm khác — tiếp tục khoét sâu vào nỗi tự ti thay vì giải phóng khách hàng.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Đưa phụ nữ thật với mọi vóc dáng, tuổi tác lên biển quảng cáo ngoài trời kèm câu hỏi tương tác ("Quá khổ hay Tuyệt đẹp?")',
          rationale:
            'Chính xác! Cách tiếp cận này tạo ra cuộc thảo luận xã hội khổng lồ trên truyền hình, báo chí và biến Dove thành thương hiệu tiên phong cho "Real Beauty".',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giữ nguyên quảng cáo tập trung vào công thức "1/4 kem dưỡng ẩm" để an toàn',
          rationale:
            'Chỉ nói về lý tính sản phẩm (Product Feature) sẽ không tạo được lợi thế định vị dài hạn trước các đối thủ giá rẻ.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Từ Nghiên cứu Thị trường đến Chiến dịch Biểu tượng</h3>
      <ul>
        <li><strong>Nghiên cứu dẫn đường (Research-first):</strong> Công bố báo cáo <em>"The Real Truth About Beauty"</em> hợp tác cùng các học giả từ ĐH Harvard và LSE để tạo nền tảng uy tín khoa học.</li>
        <li><strong>OOH Tương tác (2004):</strong> Treo biển bảng lớn chụp phụ nữ bình thường kèm hai ô bình chọn (VD: <em>"Wrinkled? / Wonderful?"</em> — Nhăn nheo hay Tuyệt vời?) để công chúng nhắn tin bình chọn.</li>
        <li><strong>Mở rộng hệ sinh thái:</strong> Phát triển các video viral kinh điển như <em>"Evolution"</em> (2006 — lột trần công nghệ Photoshop) và <em>"Real Beauty Sketches"</em> (2013), kết hợp Quỹ Tự tin Dove (Dove Self-Esteem Project).</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Doanh thu toàn cầu của Dove tăng từ khoảng 2,5 tỷ USD (2004) lên hơn 4 tỷ USD trong vòng 10 năm sau chiến dịch.</li>
        <li>Đoạt giải Grand Prix tại Liên hoan Sáng tạo Cannes Lions và được đưa vào giảng dạy tại Harvard Business School.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Tranh luận học thuật (Brand Purpose vs. Hypocrisy):</strong> Giới phê bình từng chỉ ra mâu thuẫn khi tập đoàn mẹ Unilever đồng thời sở hữu các nhãn hàng từng quảng cáo sản phẩm làm trắng da hoặc nhấn mạnh hình thể lý tưởng. Bài học cho sinh viên: <em>Purpose-driven Marketing</em> đòi hỏi sự nhất quán trong toàn bộ danh mục sản phẩm và hành động doanh nghiệp, tránh "Purpose-washing".</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Bối cảnh ngành mỹ phẩm đầu thập niên 2000 & Nỗi tự ti truyền thông',
        'Slide 2: Phát hiện nghiên cứu "Chỉ 2% phụ nữ tự nhận mình đẹp" (3.200 mẫu, 10 quốc gia)',
        'Slide 3: Triển khai OOH tương tác & Viral Film ("Evolution", "Real Beauty Sketches")',
        'Slide 4: Tác động doanh thu (2,5 tỷ → 4 tỷ+ USD) & Giá trị thương hiệu',
        'Slide 5: Phản biện: Ranh giới giữa Purpose-Driven Marketing và Purpose-Washing',
      ],
      discussionQuestions: [
        'Vì sao nghiên cứu thị trường định lượng (chỉ 2%) lại đóng vai trò đòn bẩy PR mạnh mẽ đến vậy cho chiến dịch này?',
        'Theo bạn, chiến dịch "Real Beauty" có thể áp dụng nguyên bản cho thế hệ Gen Z hiện nay trên TikTok không, hay cần điều chỉnh điều gì?',
      ],
      apaReference:
        'Etcoff, N., Orbach, S., Scott, J., & D’Agostino, H. (2004). The Real Truth About Beauty: A Global Report. Dove / Unilever.',
    },
    sources: [
      {
        title: 'The Real Truth About Beauty: A Global Report & Campaign Results',
        publisher: 'Unilever / Harvard Business Review',
        year: '2004–2014',
        url: 'https://www.unilever.com/',
      },
      {
        title: 'Dove Campaign for Real Beauty Case Study',
        publisher: 'Cannes Lions / Effie Awards Archive',
        year: '2007',
        url: 'https://www.effie.org/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 7,
    slug: 'coca-cola-share-a-coke-ca-nhan-hoa-bao-bi',
    title: 'Coca-Cola — "Share a Coke" (2011): Cá nhân hóa bao bì đại chúng kích hoạt UGC toàn cầu',
    titleEn: 'Coca-Cola — "Share a Coke" (2011): Mass Personalization Driving Global UGC',
    brand: 'Coca-Cola',
    countryOrRegion: 'Úc & Toàn cầu',
    industry: 'FMCG & F&B',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2011 – 2014',
    academicCategorySlug: 'chien-luoc-4ps',
    frameworksUsed: [
      '4Ps Packaging Innovation',
      'Mass Personalization (Cá nhân hóa đại chúng)',
      'User-Generated Content (UGC)',
      'O2O Activation',
    ],
    headlineMetric: 'Tăng 7% lượng tiêu thụ ở giới trẻ Úc & đảo ngược đà giảm doanh số Mỹ',
    headlineMetricEn: '+7% consumption among young adults in Australia & reversed US sales decline',
    keyMetrics: [
      { label: 'Thị trường Úc (2011)', value: '+7% tiêu thụ', note: 'Ở nhóm người trưởng thành trẻ tuổi; bán hơn 250 triệu lon/chai' },
      { label: 'Thị trường Mỹ (2014)', value: '+2% doanh số', note: 'Lần tăng trưởng trở lại đầu tiên sau hơn 10 năm sụt giảm' },
      { label: 'Nội dung UGC', value: '500.000+ ảnh', note: 'Ảnh chia sẻ với hashtag #ShareaCoke toàn cầu' },
    ],
    executiveSummary:
      'Khởi đầu tại Úc năm 2011, Coca-Cola lần đầu tiên trong lịch sử gỡ bỏ logo kinh điển trên thân chai để thay bằng 150 tên riêng phổ biến nhất, biến bao bì sản phẩm (4Ps Packaging) thành kênh truyền thông xã hội và đảo ngược đà sụt giảm doanh số đồ uống có ga.',
    executiveSummaryEn:
      'Starting in Australia in 2011, Coca-Cola replaced its iconic logo on bottles with 150 popular first names, turning product packaging into a social media trigger and reversing a decade-long sales slump.',
    contextHtml: `
      <p>Năm 2011 tại Úc, mức tiêu thụ nước ngọt có ga ở nhóm khách hàng trẻ tuổi (18–29) liên tục suy giảm do xu hướng sống lành mạnh. Dù Coca-Cola vẫn là thương hiệu được yêu thích, giới trẻ cảm thấy thương hiệu này quá "xa cách, công nghiệp" và thiếu sự gắn kết cá nhân.</p>
    `,
    insightAnatomy: {
      observation:
        'Người trẻ thường chụp ảnh đồ ăn thức uống đẹp mắt hoặc có chi tiết liên quan đến bản thân để đăng lên mạng xã hội, đồng thời thích gắn thẻ (tag) bạn bè.',
      tension:
        'Một lon nước ngọt sản xuất hàng loạt trông giống hệt nhau ở mọi siêu thị, không tạo ra lý do cảm xúc nào để người tiêu dùng cầm lên tìm kiếm hay khoe với bạn bè.',
      consumerTruth:
        'Không có âm thanh hay hình ảnh nào ngọt ngào hơn việc nhìn thấy <em>chính tên mình</em> (hoặc tên người thương) xuất hiện trên một biểu tượng đại chúng toàn cầu.',
    },
    cmoDilemma: {
      situationPrompt:
        'Agency đề xuất xóa chữ "Coca-Cola" trên mặt trước lon/chai để in tên riêng khách hàng (John, Sarah, Hùng, Linh...). Ban lãnh đạo lo ngại việc gỡ logo trăm tuổi sẽ làm mất nhận diện thương hiệu tại kệ siêu thị. Bạn bảo vệ phương án nào?',
      options: [
        {
          id: 'A',
          label: 'Giữ nguyên logo lớn và chỉ in thêm tên khách hàng nhỏ xíu ở mặt sau hoặc nắp chai',
          rationale:
            'An toàn cho logo nhưng triệt tiêu hoàn toàn yếu tố bất ngờ thị giác trên kệ hàng — khách hàng sẽ không dừng lại để tìm tên mình.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Thay thế dòng chữ Coca-Cola bằng tên riêng với đúng font chữ đặc trưng của hãng, giữ nguyên màu đỏ và hình dáng chai Contour',
          rationale:
            'Chính xác! Màu đỏ Coca-Cola và đường cong chai Contour là Tài sản thương hiệu đặc trưng đủ mạnh để người tiêu dùng vẫn nhận ra ngay lập tức dù không có chữ logo.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Chỉ làm chiến dịch in tên trên website ảo, không thay đổi bao bì vật lý ngoài siêu thị',
          rationale:
            'Bỏ qua khoảnh khắc ra quyết định tại điểm bán (POSM) — nơi diễn ra phần lớn hành vi mua hàng ngẫu hứng của ngành giải khát.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>4Ps Packaging Biến Thành Kênh Media</h3>
      <ul>
        <li><strong>Product / Packaging:</strong> In 150 tên phổ biến nhất tại Úc (sau đó mở rộng sang 70+ quốc gia, bao gồm cả Việt Nam năm 2014 với "Trao Coca-Cola, Kết nối bạn bè").</li>
        <li><strong>Personalization Kiosk (O2O):</strong> Đặt các ki-ốt in tên theo yêu cầu tại trung tâm thương mại cho những người có tên hiếm không có trên kệ.</li>
        <li><strong>Call-to-Action "Share":</strong> Không chỉ là <em>"Buy a Coke"</em>, lời kêu gọi là <em>"Share a Coke with..."</em> — thúc đẩy mua 2 chai thay vì 1 chai và đăng ảnh gắn thẻ bạn bè.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Tại Úc (2011): Bán hơn 250 triệu chai/lon có tên riêng (trong dân số 23 triệu người), tiêu thụ ở nhóm trẻ tăng 7%, lượt truy cập Facebook Coca-Cola tăng vọt.</li>
        <li>Tại Mỹ (2014): Giúp doanh số Coca-Cola tăng hơn 2% sau hơn một thập kỷ đi ngang và sụt giảm.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học về Vận hành & Tái sử dụng:</strong> Khi áp dụng mô hình này tại Việt Nam (2014), chiến dịch cũng tạo cơn sốt lớn nhưng cho thấy bài học về <em>Vòng đời ý tưởng</em>: nếu lặp lại in tên nhiều lần sẽ mất đi sự mới mẻ, buộc nhãn hàng phải chuyển sang in lời chúc, biểu tượng cảm xúc hoặc câu hát.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Thách thức tăng trưởng của Coca-Cola tại Úc năm 2011',
        'Slide 2: Tâm lý học đằng sau "Tên riêng" & Sức mạnh của Bao bì (Packaging as Media)',
        'Slide 3: Cách giữ nhận diện thương hiệu khi tạm ẩn Logo (Màu đỏ + Font + Chai Contour)',
        'Slide 4: Cơ chế O2O Kiosk & Call-to-action tăng số lượng mua (Basket Size)',
        'Slide 5: Số liệu kết quả tại Úc, Mỹ và bài học bản địa hóa tại Việt Nam',
      ],
      discussionQuestions: [
        'Vì sao Coca-Cola dám bỏ chữ logo mà vẫn không bị nhầm lẫn với Pepsi tại kệ hàng?',
        'Chiến dịch "Share a Coke" làm thay đổi hành vi mua hàng từ "mua cho mình" sang "mua cho người khác" như thế nào?',
      ],
      apaReference:
        'Coca-Cola South Pacific & Ogilvy Australia. (2011–2014). Share a Coke Campaign Case Study. Cannes Lions & Wall Street Journal.',
    },
    sources: [
      {
        title: 'Coca-Cola "Share a Coke" campaign boosts US sales after decade of decline',
        publisher: 'The Wall Street Journal / Forbes',
        year: '2014',
        url: 'https://www.wsj.com/',
      },
      {
        title: 'Share a Coke Case Study — Australia Launch Results',
        publisher: 'Marketing Week / Ogilvy',
        year: '2012',
        url: 'https://www.marketingweek.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 8,
    slug: 'nike-just-do-it-emotional-branding',
    title: 'Nike — "Just Do It" (1988): Từ giày chạy bộ chuyên dụng đến biểu tượng văn hóa toàn cầu',
    titleEn: 'Nike — "Just Do It" (1988): From Niche Running Shoes to a Cultural Icon',
    brand: 'Nike',
    countryOrRegion: 'Mỹ & Toàn cầu',
    industry: 'Thời trang & Thể thao',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '1988 – nay',
    academicCategorySlug: 'stp-tai-dinh-vi',
    frameworksUsed: [
      'Emotional Branding (Thương hiệu Cảm xúc)',
      'Market Expansion (Mở rộng tệp STP)',
      'Brand Archetype: The Hero',
      'Tagline Positioning',
    ],
    headlineMetric: 'Thị phần giày thể thao Bắc Mỹ tăng từ 18% lên 43% (1988–1998)',
    headlineMetricEn: 'North American athletic footwear market share grew from 18% to 43% (1988–1998)',
    keyMetrics: [
      { label: 'Thị phần Bắc Mỹ', value: '18% → 43%', note: 'Trong thập kỷ sau khi ra mắt "Just Do It"' },
      { label: 'Doanh thu toàn cầu', value: '877M → 9,2B USD', note: 'Giai đoạn 1988 – 1998 (tăng hơn 10 lần)' },
      { label: 'Tệp khách hàng', value: 'Mở rộng đại chúng', note: 'Từ vận động viên marathon sang mọi người tập luyện' },
    ],
    executiveSummary:
      'Năm 1988, khi bị Reebok vượt mặt vì cơn sốt tập thể dục nhịp điệu (Aerobics), Nike cùng agency Wieden+Kennedy tung khẩu hiệu "Just Do It", mở rộng định vị từ giày cho vận động viên chuyên nghiệp sang lời hiệu triệu tinh thần vượt qua sự trì hoãn cho tất cả mọi người.',
    executiveSummaryEn:
      'In 1988, trailing Reebok during the aerobics boom, Nike and Wieden+Kennedy launched "Just Do It," expanding its positioning from elite athletes to an empowering rallying cry for everyday people.',
    contextHtml: `
      <p>Cuối thập niên 1980, Nike gặp khủng hoảng tăng trưởng và phải sa thải nhân sự khi đối thủ Reebok chiếm ngôi vương nhờ nắm bắt làn sóng tập Aerobics của phụ nữ. Sản phẩm của Nike khi đó bị đóng khung là "dành cho dân chạy bộ marathon chuyên nghiệp" — một thị trường ngách quá chật hẹp.</p>
    `,
    insightAnatomy: {
      observation:
        'Hàng triệu người bình thường muốn tập thể dục để khỏe đẹp hơn, nhưng phần lớn bỏ cuộc ngay từ ý định vì ngại khó, ngại thời tiết xấu hoặc tự ti về thể lực.',
      tension:
        'Quảng cáo thể thao lúc bấy giờ chỉ tôn vinh những nhà vô địch hoàn hảo, vô tình khiến người bình thường cảm thấy thể thao không dành cho mình.',
      consumerTruth:
        'Ai cũng có một "vận động viên" bên trong mình — rào cản lớn nhất không phải đôi giày đắt tiền mà là sự chần chừ trước khi bước ra khỏi cửa.',
    },
    cmoDilemma: {
      situationPrompt:
        'Năm 1988, Reebok đang dẫn đầu thị trường nhờ đánh mạnh vào nhóm khách hàng nữ tập thể dục thẩm mỹ. Nike nên tái định vị như thế nào?',
      options: [
        {
          id: 'A',
          label: 'Sao chép Reebok, tập trung toàn bộ ngân sách làm giày thời trang màu pastel cho lớp tập Aerobics',
          rationale:
            'Chạy theo đối thủ trên sân nhà của họ khiến Nike đánh mất bản sắc hiệu năng thể thao (Performance Heritage).',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Giữ cốt lõi tinh thần thể thao nhưng mở rộng định nghĩa "vận động viên" cho tất cả mọi người qua thông điệp "Just Do It"',
          rationale:
            'Chính xác! Spot quảng cáo đầu tiên chiếu cảnh cụ ông Walt Stack 80 tuổi chạy bộ qua cầu Golden Gate đã chứng minh: bất kể tuổi tác hay giới tính, chỉ cần bạn hành động.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Giảm giá giày Nike xuống dưới mức giá của Reebok để giành lại thị phần',
          rationale:
            'Phá vỡ biên lợi nhuận và định vị cao cấp về công nghệ đệm khí (Nike Air).',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Sức mạnh của Định vị Cảm xúc & Biểu tượng</h3>
      <ul>
        <li><strong>Mở rộng STP:</strong> Từ phân khúc hẹp (Hardcore Runners) sang tệp đại chúng (Mass Fitness) mà không làm loãng chất lượng chuyên môn nhờ ký hợp đồng với siêu sao Michael Jordan, Bo Jackson.</li>
        <li><strong>Khẩu hiệu 3 từ kinh điển:</strong> <em>"Just Do It"</em> đủ ngắn để in lên mọi áo thun, đủ mở để áp dụng cho mọi môn thể thao và mọi hoàn cảnh vượt khó.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Thị phần giày thể thao Bắc Mỹ của Nike tăng từ 18% (1988) lên 43% (1998).</li>
        <li>Doanh thu toàn cầu tăng từ 877 triệu USD (1988) lên khoảng 9,2 tỷ USD (1998).</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Bài học cho sinh viên:</strong> Khi thương hiệu muốn mở rộng thị phần (Market Penetration / Market Development), đừng vội thay đổi bản chất cốt lõi — hãy tìm một <strong>Chân lý cảm xúc phổ quát (Universal Emotional Truth)</strong> đủ rộng để kết nối thêm nhiều phân khúc khách hàng mới.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Cuộc chiến Nike vs. Reebok cuối thập niên 1980',
        'Slide 2: Sai lầm định vị quá hẹp & Cách "Just Do It" mở khóa tệp khách hàng đại chúng',
        'Slide 3: Phân tích quảng cáo đầu tiên (Walt Stack 80 tuổi) & Hình mẫu The Hero',
        'Slide 4: Kết quả tăng trưởng 10 năm (18% → 43% thị phần Bắc Mỹ)',
        'Slide 5: Ứng dụng lý thuyết Emotional Branding vào thương hiệu Việt',
      ],
      discussionQuestions: [
        'Vì sao một câu slogan chỉ có 3 từ "Just Do It" lại tồn tại bền vững gần 40 năm?',
        'Theo bạn, Nike cân bằng thế nào giữa hình ảnh siêu sao (Michael Jordan) và người bình thường?',
      ],
      apaReference:
        'Center for Brand and Product Management / Fortune. (1988–1998). Nike’s "Just Do It" Campaign & Market Share Growth.',
    },
    sources: [
      {
        title: 'How Nike’s "Just Do It" Campaign Changed Advertising History',
        publisher: 'Harvard Business Review / Campaign US',
        year: '2018',
        url: 'https://hbr.org/',
      },
      {
        title: 'Nike Annual Reports & Market Share History (1988–1998)',
        publisher: 'University of Oregon / Fortune',
        year: '1999',
        url: 'https://fortune.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
  {
    id: 9,
    slug: 'spotify-wrapped-data-driven-viral-retention',
    title: 'Spotify — "Spotify Wrapped": Biến dữ liệu hành vi người dùng thành chiến dịch Viral tự nhiên hàng năm',
    titleEn: 'Spotify — "Spotify Wrapped": Turning Behavioral Data into an Annual Viral Ritual',
    brand: 'Spotify',
    countryOrRegion: 'Toàn cầu',
    industry: 'Công nghệ & App',
    scope: 'global',
    outcome: 'iconic_success',
    eraOrYear: '2016 – nay',
    academicCategorySlug: 'digital-growth-data',
    frameworksUsed: [
      'Data-Driven Storytelling',
      'Product-Led Growth (PLG)',
      'Organic UGC & Social Proof',
      'Retention & Churn Reduction',
    ],
    headlineMetric: 'Hàng trăm triệu lượt chia sẻ Story tự nhiên mỗi tháng 12',
    headlineMetricEn: 'Hundreds of millions of organic social story shares every December',
    keyMetrics: [
      { label: 'Tăng trưởng lượt tải', value: 'Tăng đột biến Q4', note: 'Thường xuyên đưa Spotify lên Top 1 App Store đầu tháng 12' },
      { label: 'Chi phí media UGC', value: '0 đồng phân phối', note: 'Người dùng tự nguyện đăng tải kết quả cá nhân lên Instagram/TikTok' },
      { label: 'Cơ chế lõi', value: '1-to-1 Personalization', note: 'Mỗi người dùng có một bộ dữ liệu thống kê độc nhất' },
    ],
    executiveSummary:
      'Thay vì giữ dữ liệu nghe nhạc trong báo cáo nội bộ, Spotify biến lịch sử nghe nhạc cả năm của từng cá nhân thành bộ thẻ "Spotify Wrapped" thiết kế bắt mắt chuẩn Instagram Stories, khiến hàng trăm triệu người dùng tự nguyện quảng bá miễn phí cho ứng dụng mỗi tháng 12.',
    executiveSummaryEn:
      'Instead of keeping listening data locked in internal dashboards, Spotify turned each user’s annual streaming history into shareable Instagram-ready "Wrapped" cards, driving massive organic growth every December.',
    contextHtml: `
      <p>Trong cuộc chiến nền tảng nhạc số (Streaming) với Apple Music và YouTube Music, thư viện bài hát của các bên ngày càng giống nhau. Thách thức lớn nhất của Spotify là tạo ra <strong>Chi phí chuyển đổi tâm lý (Switching Cost)</strong> và thu hút người dùng mới mà không phải đốt tiền quảng cáo quá lớn.</p>
    `,
    insightAnatomy: {
      observation:
        'Cuối năm, mọi người có thói quen tổng kết bản thân và rất thích thể hiện gu thẩm mỹ, cá tính âm nhạc của mình trên mạng xã hội.',
      tension:
        'Tự khoe "tôi có gu nhạc chất" rất dễ bị đánh giá là phô trương, nhưng nếu có một bên thứ ba uy tín thống kê thay thì người dùng lại tự hào chia sẻ.',
      consumerTruth:
        'Dữ liệu cá nhân của chính người dùng là nội dung hấp dẫn nhất thế giới đối với họ — miễn là được kể lại bằng ngôn ngữ thị giác vui nhộn và không gây cảm giác bị theo dõi.',
    },
    cmoDilemma: {
      situationPrompt:
        'Bạn có kho dữ liệu khổng lồ về thói quen nghe nhạc của 500 triệu người dùng. Làm sao biến kho dữ liệu này thành đòn bẩy Marketing cuối năm?',
      options: [
        {
          id: 'A',
          label: 'Xuất bản một bài blog PDF tổng hợp "Top 10 bài hát được nghe nhiều nhất năm"',
          rationale:
            'Quá chung chung, người dùng đọc lướt qua trong 5 giây và không có động lực chia sẻ lên trang cá nhân.',
          isActualChoice: false,
        },
        {
          id: 'B',
          label: 'Tạo trải nghiệm "Wrapped" cá nhân hóa cho từng tài khoản với định dạng dọc chuẩn Story và nút Share 1-chạm',
          rationale:
            'Chính xác! Sự kết hợp giữa dữ liệu cá nhân (Hyper-personalization) + thiết kế đồ họa ấn tượng + tính năng chia sẻ tức thì tạo ra hiệu ứng FOMO: ai không dùng Spotify sẽ tò mò tải app để năm sau cũng có Wrapped.',
          isActualChoice: true,
        },
        {
          id: 'C',
          label: 'Gửi email thống kê dạng bảng số liệu khô khan cho người dùng VIP',
          rationale:
            'Đánh mất hoàn toàn tính lan truyền trên mạng xã hội và bỏ lỡ tệp người dùng miễn phí (Freemium) vốn đông đảo nhất.',
          isActualChoice: false,
        },
      ],
    },
    strategyAndExecutionHtml: `
      <h3>Cơ chế Product-Led Growth của Spotify Wrapped</h3>
      <ul>
        <li><strong>Thiết kế cho Mạng xã hội (Social-first UX):</strong> Định dạng dọc 9:16 vừa khít Instagram/TikTok Stories, màu sắc tương phản cao, chữ lớn dễ đọc lướt trên điện thoại.</li>
        <li><strong>Gamification & Danh tính (Identity):</strong> Gắn nhãn vui như "Top 0,5% fan của nghệ sĩ X" hoặc "Audio Aura", đánh trúng tâm lý thích được công nhận bản sắc cá nhân.</li>
        <li><strong>Tạo Switching Cost:</strong> Nếu người dùng chuyển sang Apple Music giữa năm, họ sẽ mất chuỗi dữ liệu Wrapped cuối năm — giữ chân người dùng (Retention) cực kỳ hiệu quả.</li>
      </ul>
    `,
    resultsAndImpactHtml: `
      <ul>
        <li>Trở thành một "nghi thức văn hóa số" thường niên toàn cầu mỗi đầu tháng 12, giúp ứng dụng Spotify thường xuyên leo lên top đầu bảng xếp hạng tải về trên App Store trong tuần ra mắt Wrapped.</li>
        <li>Tạo nguồn Earned Media khổng lồ và thúc đẩy tỷ lệ nâng cấp từ gói miễn phí lên gói Premium.</li>
      </ul>
    `,
    criticalReviewHtml: `
      <p><strong>Lưu ý về Quyền riêng tư (Data Privacy):</strong> Ranh giới giữa "cá nhân hóa thú vị" và "xâm phạm riêng tư" rất mong manh. Spotify thành công nhờ trình bày dữ liệu theo hướng tôn vinh sở thích người dùng thay vì phơi bày thông tin nhạy cảm.</p>
    `,
    studentToolkit: {
      slideOutline: [
        'Slide 1: Cuộc đua Streaming & Bài toán Switching Cost khi thư viện nhạc giống nhau',
        'Slide 2: Giải phẫu Spotify Wrapped — Khi Product cũng là Marketing (PLG)',
        'Slide 3: Tâm lý học chia sẻ trên MXH (Identity Signaling & FOMO)',
        'Slide 4: Cơ chế giữ chân người dùng (Retention) nhờ lịch sử dữ liệu cá nhân',
        'Slide 5: Ý tưởng ứng dụng "Year-in-Review" cho các app Việt Nam (TMĐT, Giao đồ ăn, Ngân hàng)',
      ],
      discussionQuestions: [
        'Tại sao các ứng dụng tại Việt Nam (như MoMo, Shopee, Grab) cũng bắt đầu làm tính năng tổng kết cuối năm tương tự Spotify Wrapped?',
        'Điều gì quyết định một bảng thống kê cuối năm được người dùng tự nguyện chia sẻ thay vì bỏ qua?',
      ],
      apaReference:
        'Spotify Newsroom & Harvard Business School Digital Initiative. (2019–2023). How Spotify Wrapped Became a Cultural Phenomenon.',
    },
    relatedToolSlugs: ['google-analytics-4'],
    sources: [
      {
        title: 'How Spotify Wrapped Drives Massive App Downloads and Social Buzz Every December',
        publisher: 'Bloomberg / Forbes',
        year: '2022',
        url: 'https://www.forbes.com/',
      },
      {
        title: 'Spotify Newsroom: Inside Spotify Wrapped',
        publisher: 'Spotify Official Newsroom',
        year: '2023',
        url: 'https://newsroom.spotify.com/',
      },
    ],
    verifiedAt: '2026-12-01',
  },
];
