import { MarketingTool } from '../../types';

export const aiVideoAvatarTools: MarketingTool[] = [
  {
    id: 95,
    slug: 'heygen',
    name: 'HeyGen',
    tagline: 'Tạo video MC ảo (AI Avatar) thuyết trình & Lồng tiếng đa ngôn ngữ khớp khẩu hình',
    excerpt: 'Biến kịch bản văn bản thành video có người dẫn chương trình AI nói tiếng Việt tự nhiên, hoặc dịch video quảng cáo sang 40+ ngôn ngữ khớp môi.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free cho phép tạo tối đa 3 video/tháng (độ dài tối đa 3 phút/video); gói Creator từ ~$24–$29/tháng.',
    level: 'Cơ bản',
    officialUrl: 'https://www.heygen.com/',
    tags: ['AI Avatar', 'Video Spokesperson', 'Dubbing', 'Video Marketing'],
    whatIsIt: 'HeyGen là nền tảng tạo video nhân vật ảo (AI Spokesperson) và dịch video đa ngôn ngữ (Video Translate) hàng đầu, cho phép gõ văn bản để tạo video người thật nói chuyện tự nhiên với khẩu hình miệng khớp chuẩn xác.',
    bestFor: 'Video Marketer, giảng viên tạo bài giảng ngắn, doanh nghiệp xuất khẩu cần dịch video giới thiệu sản phẩm sang tiếng Anh/Nhật/Hàn.',
    platforms: 'Web Browser (Cloud)',
    vietnameseSupport: 'Hỗ trợ giọng đọc tiếng Việt (cả giọng Bắc & Nam) và dịch video tiếng Việt sang tiếng nước ngoài khớp khẩu hình.',
    studentPerk: 'Tài khoản miễn phí tặng 3 lượt tạo video/tháng để sinh viên làm video MC giới thiệu dự án hoặc bản tin Marketing ngắn.',
    useCases: [
      'Tạo video MC ảo giới thiệu tính năng sản phẩm mới trên Landing Page mà không cần thuê studio quay phim.',
      'Dùng tính năng Video Translate chuyển video thuyết trình tiếng Việt của nhóm sang tiếng Anh chuẩn giọng bản xứ.'
    ],
    pros: [
      'Khẩu hình miệng (Lip-sync) và biểu cảm khuôn mặt tự nhiên nhất thị trường.',
      'Kho Avatar đa dạng bối cảnh văn phòng, studio, đời thường.'
    ],
    limitations: 'Bản miễn phí có gắn logo HeyGen ở góc dưới video và giới hạn 3 video/tháng.',
    studentTip: 'Hãy chọn khung hình dọc 9:16 và chèn slide sản phẩm làm phông nền phía sau MC ảo để video trông như bản tin chuyên nghiệp.',
    verifiedAt: '2026-11-24'
  },
  {
    id: 97,
    slug: 'runway-ml',
    name: 'Runway (Gen-3 / Gen-4)',
    tagline: 'Tạo video từ văn bản/hình ảnh (Text/Image-to-Video) & Xóa vật thể trong video',
    excerpt: 'Công cụ AI sản xuất video điện ảnh hàng đầu dùng để biến ảnh tĩnh sản phẩm thành clip chuyển động quảng cáo mượt mà.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Gói Basic miễn phí tặng 125 credits một lần khi đăng ký (~25 giây video AI); gói Standard từ ~$12–$15/tháng.',
    level: 'Trung bình',
    officialUrl: 'https://runwayml.com/',
    tags: ['AI Video', 'Image-to-Video', 'VFX', 'Creative'],
    whatIsIt: 'Runway là nền tảng sáng tạo video AI thế hệ mới, nổi tiếng với dòng mô hình Gen-3/Gen-4 giúp biến ảnh sản phẩm tĩnh thành cảnh quay chuyển động camera chuyên nghiệp (Zoom, Pan, Orbit) và bộ công cụ xóa vật thể khỏi video.',
    bestFor: 'Video Marketer, Creative Director làm TVC ý tưởng và sinh viên muốn tạo B-roll quảng cáo ấn tượng.',
    platforms: 'Web Browser, iOS App',
    vietnameseSupport: 'Dùng Prompt tiếng Anh để điều khiển góc máy chính xác.',
    studentPerk: '125 credits miễn phí ban đầu đủ để tạo 4–5 đoạn clip B-roll 5 giây chất lượng cao ghép vào TVC đồ án.',
    useCases: [
      'Biến 1 bức ảnh chụp chai nước hoa/mỹ phẩm tĩnh thành video quay chậm có hiệu ứng ánh sáng và giọt nước chuyển động.',
      'Xóa người thừa hoặc vật thể không mong muốn trong cảnh quay ngoại cảnh.'
    ],
    pros: [
      'Kiểm soát chuyển động camera (Camera Control) rất mượt mà và chân thực.',
      'Tích hợp hơn 30 công cụ AI Magic Tools chỉnh sửa video ngay trên trình duyệt.'
    ],
    limitations: '125 credits miễn phí chỉ cấp một lần lúc mới tạo tài khoản (không làm mới hàng tháng).',
    studentTip: 'Thay vì gõ văn bản từ đầu (Text-to-Video), hãy tạo ảnh đẹp trước rồi dùng chế độ **Image-to-Video** trên Runway để kiểm soát chuẩn 100% hình dáng sản phẩm.',
    verifiedAt: '2026-11-24'
  },
  {
    id: 98,
    slug: 'kling-ai',
    name: 'Kling AI',
    tagline: 'Tạo video AI chuyển động vật lý chân thực & Thử đồ ảo (AI Virtual Try-On)',
    excerpt: 'Công cụ tạo video AI miễn phí credits hàng ngày/hàng tháng rất hào phóng, hỗ trợ biến ảnh thành video mượt và tính năng thử trang phục cho shop thời trang.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Tặng Credits miễn phí định kỳ cho tài khoản Free để tạo video 5 giây; có các gói trả phí nâng cao tốc độ.',
    level: 'Cơ bản',
    officialUrl: 'https://klingai.com/',
    tags: ['AI Video', 'Virtual Try-On', 'Fashion E-commerce', 'Image-to-Video'],
    whatIsIt: 'Kling AI là nền tảng tạo video và hình ảnh AI nổi bật với khả năng mô phỏng chuyển động vật lý tự nhiên, tạo video dài 5–10 giây từ ảnh tĩnh và tính năng Virtual Try-On (mặc thử quần áo lên người mẫu ảo).',
    bestFor: 'Sinh viên làm dự án Thời trang / Mỹ phẩm / F&B cần quay video lookbook hoặc video quảng cáo sản phẩm chi phí 0 đồng.',
    platforms: 'Web Browser (klingai.com)',
    vietnameseSupport: 'Dùng Prompt tiếng Anh.',
    studentPerk: 'Có hạn mức credits miễn phí định kỳ giúp sinh viên thực hành tạo video quảng cáo không tốn tiền.',
    useCases: [
      'Dùng tính năng AI Try-On đưa mẫu áo thiết kế của nhóm lên người mẫu ảo mà không cần thuê mẫu chụp lookbook.',
      'Tạo video chuyển động 5 giây từ ảnh sản phẩm tĩnh.'
    ],
    pros: [
      'Chuyển động nhân vật và trang phục rất tự nhiên, ít bị biến dạng tay chân.',
      'Tính năng Virtual Try-On cực kỳ thực tế cho ngành thời trang.'
    ],
    limitations: 'Hàng đợi xử lý video ở bản miễn phí đôi khi hơi lâu vào giờ cao điểm.',
    studentTip: 'Nếu nhóm bạn làm đồ án thương hiệu thời trang hoặc phụ kiện, tính năng Virtual Try-On + Image-to-Video của Kling AI sẽ giúp tiết kiệm toàn bộ chi phí thuê studio.',
    verifiedAt: '2026-11-24'
  },
  {
    id: 99,
    slug: 'opus-clip',
    name: 'OpusClip',
    tagline: 'Cắt tự động 1 video dài (Podcast/Webinar) thành 10+ clip ngắn TikTok/Reels có điểm Viral',
    excerpt: 'AI tự tìm các đoạn cao trào trong video dài, tự động đóng khung mặt người nói (Auto-reframe 9:16), chèn phụ đề và chấm điểm tiềm năng Viral.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free miễn phí xử lý 60 phút video/tháng (kèm watermark); gói Starter từ ~$15/tháng.',
    level: 'Cơ bản',
    officialUrl: 'https://www.opus.pro/',
    tags: ['Video Repurposing', 'Short Video', 'Podcast Clips', 'TikTok'],
    whatIsIt: 'OpusClip là công cụ tái chế nội dung video (Video Repurposing) bằng AI, tự động cắt gọt các video talkshow, webinar hoặc phỏng vấn dài thành hàng loạt video ngắn dọc 9:16 kèm phụ đề động và điểm đánh giá độ hấp dẫn (Virality Score).',
    bestFor: 'Podcast Creator, Personal Branding Marketer và nhóm sinh viên làm chiến dịch Content Repurposing đa kênh.',
    platforms: 'Web Browser (Cloud)',
    vietnameseSupport: 'Hỗ trợ nhận diện và tạo phụ đề tiếng Việt.',
    studentPerk: '60 phút xử lý miễn phí mỗi tháng đủ để cắt toàn bộ video phỏng vấn chuyên gia hoặc buổi talkshow của CLB thành 15–20 clip ngắn.',
    useCases: [
      'Biến 1 video tọa đàm dài 40 phút trên YouTube thành 10 video Reels/Shorts đăng rải đều cả tháng.',
      'Tham khảo lý do AI chấm điểm Hook để cải thiện cách mở đầu câu chuyện.'
    ],
    pros: [
      'Tiết kiệm hàng chục giờ xem lại và cắt thủ công video dài.',
      'Tự động giữ khuôn mặt người nói luôn nằm chính giữa khung hình dọc.'
    ],
    limitations: 'Bản miễn phí có watermark và giới hạn thời gian lưu trữ video.',
    studentTip: 'Áp dụng chiến lược "1 nội dung trụ cột -> 10 nội dung vệ tinh": quay 1 buổi chia sẻ 30 phút rồi đưa qua OpusClip để phủ sóng TikTok/Reels.',
    verifiedAt: '2026-11-24'
  },
  {
    id: 351,
    slug: 'sora-openai',
    name: 'Sora (OpenAI)',
    tagline: 'Mô hình tạo Video Điện ảnh & Chuyển động Vật lý từ Văn bản/Hình ảnh của OpenAI',
    excerpt: 'Biến kịch bản chữ hoặc bảng phân cảnh (Storyboard) thành các đoạn video độ phân giải cao với góc quay phức tạp và tính liên kết khung hình ấn tượng.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Tích hợp trong gói ChatGPT Plus ($20/tháng) và Pro, hỗ trợ tạo và nối cảnh Storyboard trên sora.com.',
    level: 'Trung bình',
    officialUrl: 'https://sora.com/',
    tags: ['Sora', 'Text to Video', 'Storyboard AI', 'TVC'],
    whatIsIt: 'Sora là mô hình tạo sinh video của OpenAI có khả năng mô phỏng thế giới vật lý 3D, ánh sáng điện ảnh và cho phép đạo diễn sắp xếp từng mốc thời gian trên thanh Storyboard.',
    bestFor: 'Creative Director dựng phim quảng cáo ý tưởng (Animatic / Concept TVC) trước khi bấm máy quay thật.',
    platforms: 'Web Browser (sora.com)',
    vietnameseSupport: 'Viết Prompt tiếng Anh chi tiết góc máy để đạt chất lượng cao nhất.',
    studentPerk: 'Nếu thành viên trong nhóm đã có sẵn tài khoản ChatGPT Plus phục vụ học tập thì được dùng kèm hạn mức Sora không phải mua riêng.',
    useCases: [
      'Dựng đoạn mở đầu (Intro TVC) đại cảnh bay flycam hoặc cảnh giả tưởng không thể tự đi quay bằng điện thoại.',
      'Thử nghiệm nối 2 cảnh khác nhau bằng tính năng Blend/Remix.'
    ],
    pros: [
      'Thanh công cụ Storyboard theo trục thời gian rất hợp tư duy làm phim quảng cáo.',
      'Màu sắc và chất liệu ánh sáng đậm chất điện ảnh.'
    ],
    limitations: 'Không có gói tạo video dài miễn phí hoàn toàn.',
    studentTip: 'Khi trình bày ý tưởng TVC trong môn Quản trị Quảng cáo, dựng 3 cảnh đầu bằng AI Video sẽ thuyết phục hội đồng mạnh hơn gấp nhiều lần bảng vẽ chữ thuần túy.',
    featured: true,
    verifiedAt: '2026-11-24'
  },
  {
    id: 352,
    slug: 'google-veo',
    name: 'Google Veo (Flow & AI Studio)',
    tagline: 'Mô hình tạo Video AI 1080p/4K kèm Âm thanh đồng bộ nguyên bản của Google',
    excerpt: 'Thế hệ tạo video đột phá của Google DeepMind: không chỉ tạo hình ảnh chuyển động cực mượt mà còn tự sinh tiếng bước chân, tiếng sóng biển và lời thoại khớp hình.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Trải nghiệm qua Google Gemini, Google Flow/Vids hoặc hạn mức ưu đãi sinh viên Google One AI Premium.',
    level: 'Trung bình',
    officialUrl: 'https://deepmind.google/technologies/veo/',
    tags: ['Google Veo', 'Video + Audio AI', 'Cinematic', 'TVC Concept'],
    whatIsIt: 'Google Veo là mô hình tạo video độ phân giải cao hàng đầu của Google DeepMind, hiểu sâu ngôn ngữ điện ảnh (Timelapse, Aerial shot, Bokeh) và sinh đồng thời cả âm thanh môi trường lẫn hội thoại khớp khẩu hình.',
    bestFor: 'Video Creator và nhóm sinh viên làm TVC quảng cáo ngắn cần cả hình ảnh lẫn âm thanh sống động.',
    platforms: 'Google Flow, Gemini Web/App, Vertex AI',
    vietnameseSupport: 'Hiểu câu lệnh mô tả bối cảnh tiếng Việt tốt.',
    studentPerk: 'Google thường xuyên mở chương trình miễn phí gói Google AI Pro cho sinh viên đại học có email `.edu` tại nhiều quốc gia.',
    useCases: [
      'Tạo cảnh quay sản phẩm đặt giữa thiên nhiên có sẵn tiếng suối chảy và chim hót tự nhiên.',
      'Giữ đồng nhất nhân vật xuyên suốt nhiều cảnh quay ngắn trong công cụ Google Flow.'
    ],
    pros: [
      'Tự tạo âm thanh (SFX + Ambient + Voice) khớp từng chuyển động trong video.',
      'Bám sát chuyển động vật lý chất lỏng và ánh sáng.'
    ],
    limitations: 'Tiêu tốn nhiều credits khi tạo ở chế độ chất lượng cao nhất.',
    studentTip: 'Khi viết Prompt cho Veo, hãy mô tả rõ 4 thành tố: `[Chủ thể] + [Hành động] + [Cỡ cảnh/Chuyển động máy quay] + [Âm thanh mong muốn]`.',
    featured: true,
    verifiedAt: '2026-11-24'
  },
  {
    id: 353,
    slug: 'hailuo-minimax-video',
    name: 'Hailuo AI (MiniMax Video)',
    tagline: 'Tạo Video AI biểu cảm khuôn mặt cực kỳ chân thật & Tặng Credits miễn phí',
    excerpt: 'Được cộng đồng làm phim AI đánh giá rất cao về độ mượt mà của biểu cảm diễn viên và điều khiển góc quay camera theo cú pháp ngoặc vuông.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Tặng Credits miễn phí khi đăng ký và điểm danh hàng ngày để tạo video 6 giây không tốn phí.',
    level: 'Cơ bản',
    officialUrl: 'https://hailuoai.video/',
    tags: ['Hailuo AI', 'Image to Video', 'Camera Control', 'Free Video AI'],
    whatIsIt: 'Hailuo AI (phát triển bởi MiniMax) là nền tảng tạo video từ ảnh và văn bản nổi bật với khả năng giữ nét mặt nhân vật tự nhiên, cảm xúc tinh tế và điều khiển chính xác chuyển động máy quay (`[Pan left]`, `[Zoom in]`).',
    bestFor: 'Sinh viên cần biến ảnh chụp/ảnh AI tĩnh thành các cảnh quay video cảm xúc miễn phí cho đồ án.',
    platforms: 'Web Browser (hailuoai.video), Mobile App',
    vietnameseSupport: 'Dùng ảnh đầu vào kèm câu lệnh tiếng Anh ngắn gọn.',
    studentPerk: 'Tặng điểm miễn phí cho người dùng mới đủ tạo hàng loạt cảnh B-roll cho 1 clip TVC 30 giây.',
    useCases: [
      'Biến ảnh khách hàng đang mỉm cười cầm sản phẩm thành cảnh quay chuyển động chậm (Slow-motion) đầy cảm xúc.',
      'Sử dụng tính năng Subject Reference để giữ mặt nhân vật chính giống nhau qua 5 cảnh quay khác nhau.'
    ],
    pros: [
      'Ít bị biến dạng khuôn mặt khi nhân vật quay đầu hoặc cười nói.',
      'Cú pháp điều khiển camera đơn giản, nghe lời.'
    ],
    limitations: 'Bản miễn phí có gắn watermark nhỏ ở góc dưới.',
    studentTip: 'Đặt lệnh điều khiển máy quay trong ngoặc vuông như `[Push in, Tilt up]` để video có chiều sâu điện ảnh như quay bằng Gimbal thật.',
    verifiedAt: '2026-11-24'
  },
  {
    id: 354,
    slug: 'luma-dream-machine',
    name: 'Luma Dream Machine',
    tagline: 'Tạo Video chuyển cảnh mượt mà giữa Khung hình Đầu & Khung hình Cuối (Keyframes)',
    excerpt: 'Tính năng Start Frame + End Frame cực kỳ lợi hại: tải lên ảnh trước và ảnh sau, Luma tự động vẽ đoạn video biến hình chuyển cảnh siêu thực ở giữa.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Có gói dùng thử miễn phí giới hạn số lượt tạo hàng tháng cho mục đích phi thương mại; gói Lite từ ~$9.99/tháng.',
    level: 'Trung bình',
    officialUrl: 'https://lumalabs.ai/dream-machine',
    tags: ['Keyframes Video', 'Transition AI', 'Ray2', 'Visual Effects'],
    whatIsIt: 'Dream Machine (của Luma Labs — mô hình Ray2) là công cụ sáng tạo hình ảnh và video AI mạnh mẽ, đặc biệt xuất sắc khi nội suy chuyển động mượt mà từ ảnh bắt đầu (Start Keyframe) đến ảnh kết thúc (End Keyframe).',
    bestFor: 'Video Editor tạo hiệu ứng chuyển cảnh biến hình (Morphing Transition) độc đáo cho quảng cáo sản phẩm.',
    platforms: 'Web Browser, iOS App',
    vietnameseSupport: 'Dùng Prompt tiếng Anh ngắn.',
    studentPerk: 'Cho phép thử nghiệm tính năng Keyframe nội suy tạo hiệu ứng kỹ xảo không cần biết After Effects.',
    useCases: [
      'Tạo cảnh chuyển mượt từ hạt cà phê rang (Ảnh 1) biến thành ly cà phê sữa đá mát lạnh trên bàn (Ảnh 2).',
      'Kéo dài thời lượng cảnh quay (Extend) thêm 5 giây liên tiếp.'
    ],
    pros: [
      'Kiểm soát chính xác điểm đầu và điểm kết thúc của cảnh quay.',
      'Ánh sáng và tốc độ chuyển động rất năng động.'
    ],
    limitations: 'Bản miễn phí giới hạn số lượt tạo và không cấp quyền thương mại.',
    studentTip: 'Kỹ thuật **Start Frame + End Frame** là bí quyết số 1 để làm video quảng cáo F&B và Mỹ phẩm trông như kỹ xảo tiền tỷ!',
    verifiedAt: '2026-11-24'
  },
  {
    id: 355,
    slug: 'pika-art',
    name: 'Pika (Pika.art)',
    tagline: 'Tạo Hiệu ứng Video AI Viral (Pikaffects: Bóp dẹp, Cắt bánh, Nổ tung, Hóa gấu bông)',
    excerpt: 'Công cụ tạo trend mạng xã hội TikTok/Reels cực nhanh: biến mọi sản phẩm trong ảnh thành chiếc bánh kem cắt ra được hoặc bóp mềm như đất sét.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Gói Basic tặng **80–150 credits miễn phí mỗi tháng** để trải nghiệm Pikaffects và Image-to-Video.',
    level: 'Cơ bản',
    officialUrl: 'https://pika.art/',
    tags: ['Pikaffects', 'Viral Video', 'TikTok Trends', 'VFX'],
    whatIsIt: 'Pika là nền tảng tạo video ngắn sáng tạo nổi tiếng toàn cầu với bộ hiệu ứng **Pikaffects** (Cake-ify, Squish, Inflate, Melt) và **Pikaswaps** (thay đổi một món đồ ngay trong video đang chạy).',
    bestFor: 'Social Media Creator cần làm các đoạn Hook 3 giây đầu cực kỳ lạ mắt thu hút dừng lướt (Thumb-stopping) trên TikTok/Instagram.',
    platforms: 'Web Browser, iOS App',
    vietnameseSupport: 'Chọn thẳng hiệu ứng có sẵn trên giao diện cực dễ.',
    studentPerk: 'Credits miễn phí làm mới hàng tháng đủ tạo 5–10 clip hiệu ứng bắt trend cho Fanpage đồ án.',
    useCases: [
      'Làm video Hook 3 giây mở đầu: hộp sản phẩm của nhóm phồng to bay lên như bóng bay (Inflate) hoặc cắt ra như bánh kem (Cake-ify).',
      'Ghép thêm đạo cụ vui nhộn vào cảnh quay thật.'
    ],
    pros: [
      'Chỉ cần tải 1 tấm ảnh và chọn hiệu ứng có sẵn là ra ngay video viral không cần nghĩ câu lệnh.',
      'Cực kỳ hợp thị hiếu giải trí Gen Z.'
    ],
    limitations: 'Chuyên làm clip ngắn 3–5 giây tạo hiệu ứng thị giác hơn là phim dài nghiêm túc.',
    studentTip: 'Dùng 1 hiệu ứng bất ngờ của Pika đặt ở đúng **3 giây đầu tiên** của video quảng cáo để kéo chỉ số Hook Rate vọt lên trên 40%!',
    verifiedAt: '2026-11-24'
  },
  {
    id: 356,
    slug: 'synthesia',
    name: 'Synthesia',
    tagline: 'Nền tảng tạo Video Đào tạo & Thuyết trình bằng Nhân vật Ảo (AI Avatar) chuẩn Doanh nghiệp',
    excerpt: ' Biến tài liệu hướng dẫn sản phẩm, bài thuyết trình thành video chuyên nghiệp với hơn 230 MC ảo đa sắc tộc và dịch thuật hơn 140 ngôn ngữ.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Gói Basic miễn phí cho phép tạo **3 phút video mỗi tháng** (chọn từ 9 AI Avatars chuẩn); gói Starter từ ~$18/tháng.',
    level: 'Cơ bản',
    officialUrl: 'https://www.synthesia.io/',
    tags: ['AI Avatar', 'Corporate Video', 'Product Demo', 'Multilingual'],
    whatIsIt: 'Synthesia là nền tảng sản xuất video doanh nghiệp bằng AI hàng đầu thế giới (được hơn 50% công ty Fortune 100 sử dụng), cho phép soạn slide kèm lời thoại văn bản để MC ảo thuyết trình rõ ràng.',
    bestFor: 'Product Marketer làm video hướng dẫn sử dụng (Onboarding Video) và truyền thông nội bộ B2B.',
    platforms: 'Web Browser (Cloud)',
    vietnameseSupport: 'Hỗ trợ giọng đọc tiếng Việt chuẩn xác.',
    studentPerk: 'Gói Free tặng 3 phút video mỗi tháng làm mới định kỳ không tốn phí.',
    useCases: [
      'Tạo video giới thiệu tính năng phần mềm/dịch vụ B2B lịch sự, chuyên nghiệp nhúng ngay đầu trang chủ.',
      'Chuyển bản PDF hướng dẫn thành video có người dẫn chuyện.'
    ],
    pros: [
      'Trình soạn thảo video bố cục từng cảnh giống hệt như làm slide PowerPoint nên rất dễ căn chỉnh chữ và ảnh minh họa.',
      'Phong thái Avatar đĩnh đạc chuẩn doanh nghiệp.'
    ],
    limitations: 'Bản miễn phí giới hạn 3 phút/tháng và ít Avatar trẻ trung kiểu TikTok hơn HeyGen.',
    studentTip: 'Nếu đồ án của bạn làm về mảng B2B, Ngân hàng, Giáo dục hay Y tế cần sự trang trọng thì chọn Synthesia; nếu cần năng động kiểu UGC mạng xã hội thì chọn HeyGen/Creatify.',
    verifiedAt: '2026-11-24'
  },
  {
    id: 357,
    slug: 'creatify-ai',
    name: 'Creatify AI',
    tagline: 'Dán đường link Sản phẩm (Shopee/Shopify) để AI tự tạo Video Quảng cáo UGC trong 2 phút',
    excerpt: 'Công cụ chuyên biệt cho Performance Marketer: tự quét ảnh và mô tả từ URL sản phẩm, viết 5 kịch bản Hook khác nhau và ghép KOC ảo cầm nói chuyện.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Tặng **10 credits miễn phí** khi đăng ký (tạo được khoảng 2 video quảng cáo hoàn chỉnh để test quy trình); gói Starter từ ~$19/tháng.',
    level: 'Cơ bản',
    officialUrl: 'https://creatify.ai/',
    tags: ['URL to Video', 'AI UGC Ads', 'Performance Creative', 'TikTok Ads'],
    whatIsIt: 'Creatify AI là nền tảng tạo mẫu quảng cáo video ngắn (AI Video Ads) tự động từ đường dẫn trang sản phẩm (URL-to-Video), tích hợp kho nhân vật ảo phong cách người dùng đánh giá thật (UGC Creators).',
    bestFor: 'E-commerce & Performance Marketer cần sản xuất nhanh nhiều biến thể kịch bản video để chạy thử nghiệm A/B Test.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Hỗ trợ viết kịch bản và giọng nói tiếng Việt.',
    studentPerk: '10 credits miễn phí giúp sinh viên trải nghiệm công nghệ tự động hóa sản xuất Creative quảng cáo hiện đại nhất.',
    useCases: [
      'Dán link trang Landing Page đồ án vào Creatify để xem AI tự bóc tách USP sản phẩm và đề xuất 5 kịch bản quảng cáo 30 giây như thế nào.',
      'So sánh chi phí và hiệu quả giữa UGC người thật quay vs AI UGC trong báo cáo.'
    ],
    pros: [
      'Quy trình URL -> Kịch bản -> Dựng cảnh -> Phụ đề diễn ra tự động cực nhanh.',
      'Tối ưu riêng cho tỷ lệ chuyển đổi quảng cáo trả phí.'
    ],
    limitations: 'Bản miễn phí gắn watermark và số lượt test ít.',
    studentTip: 'Kể cả khi bạn tự quay video người thật cho tự nhiên, bạn vẫn có thể dùng bước tạo kịch bản miễn phí của Creatify để lấy 5 ý tưởng Hook bán hàng sắc bén!',
    verifiedAt: '2026-11-24'
  },
  {
    id: 358,
    slug: 'invideo-ai',
    name: 'InVideo AI',
    tagline: 'Chỉ cần gõ 1 chủ đề, AI tự viết Kịch bản, Tìm cảnh B-Roll, Lồng tiếng & Ghép Phụ đề',
    excerpt: 'Biến 1 đoạn mô tả ý tưởng thành video giải thích kiến thức (Explainer Video) hoặc YouTube Shorts hoàn chỉnh có đầy đủ cảnh quay minh họa trong 3 phút.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free cho phép tạo tối đa **10 phút video AI mỗi tuần** và xuất 4 video/tuần (có watermark).',
    level: 'Cơ bản',
    officialUrl: 'https://invideo.io/ai/',
    tags: ['Prompt to Video', 'Faceless YouTube', 'Explainer Video', 'B-Roll'],
    whatIsIt: 'InVideo AI là công cụ sản xuất video tự động từ câu lệnh văn bản (Text-to-Full-Video), tự động kết hợp viết lời bình, ghép kho video stock bản quyền, lồng tiếng Voiceover và chèn phụ đề.',
    bestFor: 'Người xây kênh chia sẻ kiến thức không lộ mặt (Faceless Channel) và làm nhanh video tóm tắt tin tức/bài blog.',
    platforms: 'Web Browser, iOS & Android App',
    vietnameseSupport: 'Hỗ trợ tạo video và giọng đọc tiếng Việt bằng cách yêu cầu rõ trong câu lệnh.',
    studentPerk: 'Hạn mức 10 phút video AI miễn phí làm mới hàng tuần rất thoải mái để thực hành.',
    useCases: [
      'Chuyển hóa một bài viết nghiên cứu trên blog thành video giải thích ngắn 60 giây.',
      'Sửa video bằng câu lệnh chat (ví dụ: `"Đổi cảnh số 2 thành cảnh sinh viên đang họp nhóm và giảm nhỏ nhạc nền"`).'
    ],
    pros: [
      'Chỉnh sửa từng phân cảnh bằng cách gõ lệnh văn bản cực kỳ dễ.',
      'Tự khớp cảnh quay stock sát với từng câu thoại.'
    ],
    limitations: 'Bản miễn phí có watermark kho ảnh/logo nhỏ.',
    studentTip: 'Dùng InVideo AI để dựng bản nháp hình dung nhịp độ video (Video Animatic) cực nhanh trước khi quyết định đi quay các cảnh sản phẩm thật.',
    verifiedAt: '2026-11-24'
  },
  {
    id: 359,
    slug: 'vizard-ai',
    name: 'Vizard.ai',
    tagline: 'Cắt Video Webinar/Talkshow dài thành hàng chục Clip ngắn chuẩn bố cục mạng xã hội',
    excerpt: 'Đối thủ đáng gờm của OpusClip với khả năng nhận diện tiếng Việt rất chuẩn, cho phép chỉnh sửa giao diện khung viền thương hiệu đẹp mắt như Canva.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free miễn phí tải lên **60 phút video mỗi tháng** để AI tự động cắt clip ngắn và tạo phụ đề.',
    level: 'Cơ bản',
    officialUrl: 'https://vizard.ai/',
    tags: ['AI Clipping', 'Webinar Repurpose', 'Vietnamese Subtitles', 'TikTok'],
    whatIsIt: 'Vizard.ai là nền tảng cắt gọt và tái sử dụng video dài bằng AI, tự động chọn lọc các khoảnh khắc đắt giá nhất trong buổi hội thảo/podcast, đóng khung 2 người nói trên màn hình dọc và thêm phụ đề tiếng Việt.',
    bestFor: 'Ban truyền thông CLB/Khoa sau khi tổ chức Talkshow Zoom/StreamYard muốn cắt ra 15 clip ngắn đăng suốt tuần.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Nhận diện giọng nói và chèn phụ đề **Tiếng Việt** chính xác cao.',
    studentPerk: 'Khi dùng hết 60 phút miễn phí của OpusClip trong tháng, bạn có thêm 60 phút miễn phí nữa trên Vizard.ai!',
    useCases: [
      'Dán thẳng link YouTube buổi hội thảo dài 1 tiếng vào để Vizard tự trích xuất 10 đoạn trả lời hay nhất của diễn giả.',
      'Chế độ chia đôi màn hình trên - dưới tự động khi có cả MC và Khách mời cùng đối đáp.'
    ],
    pros: [
      'Trình chỉnh sửa khung viền tiêu đề trên/dưới rất linh hoạt, dễ gắn logo sự kiện.',
      'Bắt phụ đề tiếng Việt ít lỗi chính tả.'
    ],
    limitations: 'Xuất video ở gói Free độ phân giải 720p kèm watermark nhỏ.',
    studentTip: 'Kết hợp **StreamYard** (ghi hình Talkshow) + **Vizard.ai / OpusClip** (cắt tự động 15 Reels) là quy trình truyền thông hậu sự kiện nhàn và hiệu quả nhất cho sinh viên.',
    verifiedAt: '2026-11-24'
  },
  {
    id: 360,
    slug: 'captions-ai',
    name: 'Captions (Mirage)',
    tagline: 'Ứng dụng Chỉnh ánh mắt nhìn thẳng Camera (AI Eye Contact) & Phụ đề bắt mắt cho Creator',
    excerpt: 'Bạn vừa nhìn giấy đọc kịch bản vừa quay điện thoại, tính năng AI Eye Contact tự chỉnh đồng tử mắt của bạn nhìn thẳng vào ống kính cực kỳ tự nhiên!',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Có tính năng dùng thử trên Web/App và công cụ nén/chuyển đổi miễn phí; xuất không giới hạn thuộc gói Pro (~$9.99/tháng).',
    level: 'Cơ bản',
    officialUrl: 'https://www.captions.ai/',
    tags: ['Eye Contact AI', 'Talking Head', 'Teleprompter', 'Reels Creator'],
    whatIsIt: 'Captions là studio sáng tạo video cá nhân bằng AI nổi tiếng nhất với tính năng máy nhắc chữ tích hợp, chỉnh ánh mắt nhìn thẳng ống kính (AI Eye Contact), tự động zoom vào ra theo nhịp nói và chèn hình minh họa B-roll tự động.',
    bestFor: 'Sinh viên xây dựng thương hiệu cá nhân (Talking-head Videos) hay bị quên lời phải nhìn kịch bản khi quay.',
    platforms: 'iOS, Android, macOS, Web Browser',
    vietnameseSupport: 'Hỗ trợ nhận diện phụ đề tiếng Việt chuẩn xác.',
    studentPerk: 'Tính năng máy nhắc chữ (Teleprompter) chạy trên màn hình điện thoại giúp quay 1 đúp ăn ngay không cần học thuộc lòng kịch bản dài.',
    useCases: [
      'Quay video thuyết trình cá nhân hoặc review chuyên môn nhìn kịch bản mà ánh mắt trên hình vẫn giao tiếp tự tin với người xem.',
      'Tự động chèn hiệu ứng phóng to nhẹ ở những câu nhấn mạnh quan trọng.'
    ],
    pros: [
      'Phong cách phụ đề chữ nhảy hiện đại đúng chuẩn các Top Creator quốc tế.',
      'Công nghệ chỉnh ánh mắt AI Eye Contact cực kỳ mượt.'
    ],
    limitations: 'Nhiều tính năng xuất video hoàn chỉnh yêu cầu đăng ký gói Pro trên ứng dụng.',
    studentTip: 'Nếu chưa quen nói trước ống kính mà dùng máy nhắc chữ miễn phí trên điện thoại, hãy đặt cửa sổ chữ sát ngay dưới cụm camera trước để mắt nhìn tự nhiên nhất!',
    verifiedAt: '2026-11-24'
  },
  {
    id: 361,
    slug: 'd-id-studio',
    name: 'D-ID Creative Reality Studio',
    tagline: 'Làm sống dậy Ảnh Chân dung Tĩnh nói chuyện & Nhúng Trợ lý Mặt người thật lên Web',
    excerpt: 'Tải lên bất kỳ bức ảnh chân dung hoặc linh vật thương hiệu nào kèm file ghi âm, D-ID làm nhân vật cử động đầu và mấp máy môi nói chuyện tức thì.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Tài khoản dùng thử miễn phí tặng 14 ngày / 3–5 phút video để tạo nhân vật nói chuyện từ ảnh.',
    level: 'Cơ bản',
    officialUrl: 'https://www.d-id.com/',
    tags: ['Talking Photo', 'AI Agent Avatar', 'Mascot Video', 'Interactive'],
    whatIsIt: 'D-ID là nền tảng chuyên biến hình ảnh tĩnh thành video nhân vật nói chuyện sống động (Live Portrait) và tạo AI Agent có khuôn mặt trò chuyện trực tiếp với khách truy cập trên website.',
    bestFor: 'Sinh viên muốn cho **Linh vật thương hiệu (Mascot)** hoặc nhân vật lịch sử cất tiếng nói giới thiệu mở màn bài thuyết trình.',
    platforms: 'Web Browser, Canva App Integration, PowerPoint Add-in',
    vietnameseSupport: 'Hỗ trợ tải file ghi âm tiếng Việt lên hoặc chọn giọng đọc tiếng Việt có sẵn.',
    studentPerk: 'Tích hợp sẵn dưới dạng ứng dụng ngay bên trong giao diện thiết kế của **Canva**.',
    useCases: [
      'Làm cho bức tranh nhân vật đại diện thương hiệu tự cất lời chào hội đồng ở slide mở đầu.',
      'Thiết kế ý tưởng Trợ lý tư vấn ảo có khuôn mặt tương tác trực tiếp trên Kiosk điểm bán.'
    ],
    pros: [
      'Hoạt động được với cả ảnh vẽ hoạt hình/3D có khuôn mặt rõ ràng lẫn ảnh người thật.',
      'Kết nối thẳng trong Canva và PowerPoint.'
    ],
    limitations: 'Chỉ cử động phần đầu và khuôn mặt (phần thân và tay ít chuyển động hơn HeyGen).',
    studentTip: 'Thu âm giọng thật truyền cảm của một bạn trong nhóm rồi tải file MP3 đó vào D-ID ghép với ảnh Mascot — tự nhiên và cuốn hút hơn hẳn dùng giọng máy!',
    verifiedAt: '2026-11-24'
  },
  {
    id: 362,
    slug: 'fliki-ai',
    name: 'Fliki',
    tagline: 'Chuyển Bài viết Blog hoặc Slide thành Video có Giọng đọc Tiếng Việt truyền cảm',
    excerpt: 'Chỉ cần dán đường link bài viết blog hoặc dàn ý gạch đầu dòng, Fliki tự chia từng cảnh, ghép video minh họa và đọc lồng tiếng Việt mượt mà.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free tặng **5 phút xuất video/âm thanh miễn phí mỗi tháng** (độ phân giải 720p).',
    level: 'Cơ bản',
    officialUrl: 'https://fliki.ai/',
    tags: ['Blog to Video', 'Text to Video', 'Vietnamese TTS', 'Reels'],
    whatIsIt: 'Fliki là công cụ chuyển văn bản và bài viết blog thành video (Blog-to-Video) tích hợp hơn 2.000 giọng đọc AI đa ngôn ngữ cực kỳ tự nhiên.',
    bestFor: 'Content Marketer muốn chuyển đổi nhanh các bài viết chữ trên website thành định dạng video ngắn đăng TikTok, Reels và YouTube Shorts.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Sở hữu nhiều giọng đọc Tiếng Việt (cả Bắc, Trung, Nam) rất rõ ràng.',
    studentPerk: '5 phút miễn phí làm mới hàng tháng đủ tạo 5–8 video ngắn 45 giây.',
    useCases: [
      'Dán URL bài viết trên blog của nhóm vào tính năng Blog-to-Video để tóm tắt thành 1 clip Reels.',
      'Tạo nhanh bản tin âm thanh hoặc video infographic chữ chạy.'
    ],
    pros: [
      'Giao diện chia theo từng dòng câu thoại giống như gõ văn bản nên cực kỳ dễ chỉnh sửa.',
      'Kho giọng đọc tiếng Việt đa dạng.'
    ],
    limitations: 'Bản miễn phí có watermark Fliki góc dưới.',
    studentTip: 'Giữ mỗi cảnh (Scene) chỉ dài khoảng 1 câu ngắn 10–15 chữ để nhịp chuyển hình nhanh, giữ chân người xem không bị chán.',
    verifiedAt: '2026-11-24'
  },
  {
    id: 363,
    slug: 'topview-ai',
    name: 'TopView.ai',
    tagline: 'Trợ lý sản xuất Video Bán hàng E-commerce dựa trên Kho dữ liệu Quảng cáo triệu đô',
    excerpt: 'Học từ hàng triệu mẫu TikTok Shop Ads chuyển đổi cao nhất để tự động cắt ghép ảnh/clip sản phẩm thô của bạn thành video bán hàng đúng công thức nổ đơn.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Tặng **10 credits miễn phí** khi tạo tài khoản mới để dựng thử video bán hàng sản phẩm.',
    level: 'Cơ bản',
    officialUrl: 'https://www.topview.ai/',
    tags: ['TikTok Shop Video', 'E-commerce Ads', 'Product Avatar', 'UGC'],
    whatIsIt: 'TopView.ai là công cụ biên tập video tiếp thị chuyên cho thương mại điện tử, hỗ trợ tạo Avatar cầm trực tiếp sản phẩm của bạn trên tay (Product Avatar) và dựng clip bán hàng theo công thức TikTok Top Ads.',
    bestFor: 'TikTok Shop / Shopee Video Seller muốn tạo video người mẫu cầm sản phẩm giới thiệu mà không cần thuê KOC.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Hỗ trợ kịch bản và lồng tiếng Việt.',
    studentPerk: '10 credits miễn phí đủ để tạo thử video người mẫu ảo cầm hộp sản phẩm thiết kế của nhóm.',
    useCases: [
      'Tải ảnh hộp sản phẩm của nhóm lên tính năng **Product Avatar** để nhân vật ảo cầm sản phẩm lên giới thiệu như thật.',
      'Tự động ghép các đoạn quay sản phẩm rời rạc thành cấu trúc Hook - Pain - Demo - Offer.'
    ],
    pros: [
      'Tính năng ghép sản phẩm vào bàn tay người nói (Product Holding Avatar) rất thực tế cho E-commerce.',
      'Kho kịch bản được huấn luyện riêng từ quảng cáo chuyển đổi cao.'
    ],
    limitations: 'Số lượt miễn phí chỉ đủ dùng cho 1–2 sản phẩm trọng tâm.',
    studentTip: 'Khi bảo vệ đồ án E-commerce, chiếu 1 clip ngắn do Product Avatar cầm chính sản phẩm của nhóm review sẽ làm hội đồng vô cùng ấn tượng!',
    verifiedAt: '2026-11-24'
  },
  {
    id: 584,
    slug: 'higgsfield-ai',
    name: 'Higgsfield AI',
    tagline: 'Studio video AI đa mô hình với các chuyển động máy quay điện ảnh làm sẵn cho quảng cáo và mạng xã hội',
    excerpt: 'Higgsfield gom các mô hình video hàng đầu (Kling, Veo, Seedance...) vào một tài khoản credits, kèm thư viện hiệu ứng máy quay điện ảnh và công cụ tạo ảnh Soul để làm clip quảng cáo ấn tượng.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Gói Free không có credits tháng, chỉ dùng một số mô hình, có thủy vân và không dùng thương mại. Starter $19/tháng (270 credits), Plus $59/tháng (1.200 credits; $47 trả năm). Credits không cộng dồn; clip 5 giây Kling 720p tốn khoảng 7,5 credits.',
    level: 'Trung bình',
    officialUrl: 'https://higgsfield.ai/',
    tags: ['AI Video', 'Cinematic Camera', 'Multi-model', 'Ad Creative'],
    whatIsIt: 'Higgsfield AI là nền tảng tạo video và ảnh bằng AI cho người làm nội dung, cho phép dùng nhiều mô hình video của bên thứ ba và mô hình riêng trên một số dư credits chung. Điểm khác biệt là thư viện chuyển động máy quay điện ảnh (dolly, crash zoom, orbit...) và các mẫu hiệu ứng làm sẵn giúp clip quảng cáo trông chuyên nghiệp mà không cần kỹ năng quay dựng.',
    bestFor: 'Content Creator và Marketer làm clip quảng cáo, video viral ngắn cần hiệu ứng điện ảnh; sinh viên muốn so sánh chất lượng nhiều mô hình video trong một nơi.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Câu lệnh nên viết bằng tiếng Anh để điều khiển chuyển động và phong cách chính xác hơn.',
    studentPerk: 'Gói Free cho phép làm quen giao diện và hiệu ứng; nếu cần làm clip cho đồ án, gói Starter theo tháng có thể hủy sau khi xong việc.',
    useCases: [
      'Biến ảnh sản phẩm nước hoa thành clip 5 giây với hiệu ứng máy quay xoay vòng sang trọng.',
      'Tạo nhiều phiên bản hook mở đầu cho video TikTok để thử nghiệm.',
      'So sánh cùng một câu lệnh trên Kling, Veo và Seedance để chọn mô hình phù hợp ngân sách.'
    ],
    quickSteps: [
      'Đăng ký tại higgsfield.ai và chọn công cụ tạo video.',
      'Tải ảnh khởi đầu hoặc viết mô tả cảnh, chọn mô hình và hiệu ứng máy quay.',
      'Chọn độ phân giải và thời lượng (chú ý mức credits hiển thị).',
      'Tải clip về và dựng tiếp trong CapCut hoặc Premiere.'
    ],
    pros: [
      'Hiệu ứng máy quay điện ảnh làm sẵn, rất hợp video quảng cáo ngắn.',
      'Một tài khoản dùng được nhiều mô hình video mạnh.'
    ],
    limitations: 'Không có credits miễn phí hằng tháng; clip độ phân giải cao tốn credits nhanh (4K gấp khoảng 4 lần 720p). Bản miễn phí có thủy vân và không được dùng thương mại.',
    studentTip: 'Thử ý tưởng ở 720p trước, chỉ xuất 1080p hoặc 4K cho bản cuối. Cách này có thể giúp bạn làm được gấp 3–4 lần số clip với cùng số credits.',
    alternatives: [
      { name: 'Kling AI', slug: 'kling-ai', comparison: 'Kling có credits miễn phí hằng ngày khi dùng trực tiếp; Higgsfield thêm hiệu ứng máy quay và nhiều mô hình khác trong một nơi.' },
      { name: 'Runway', slug: 'runway-ml', comparison: 'Runway có bộ công cụ dựng và chỉnh sửa video chuyên sâu hơn; Higgsfield thiên về hiệu ứng làm sẵn cho clip mạng xã hội.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 585,
    slug: 'arcads-ai',
    name: 'Arcads',
    tagline: 'Tạo video quảng cáo kiểu UGC với diễn viên AI chỉ từ kịch bản, đa ngôn ngữ',
    excerpt: 'Viết kịch bản quảng cáo, chọn diễn viên AI từ thư viện hàng trăm gương mặt, Arcads xuất video người thật nói chuyện tự nhiên như review của khách hàng để chạy quảng cáo TikTok, Meta.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Không có gói miễn phí hay dùng thử công khai; bảng giá chỉ hiện sau khi đăng ký. Theo các trang đánh giá cuối 2026: Starter ~$110/tháng (10 video), Creator ~$220/tháng (20 video), Pro báo giá riêng. Mỗi lần sửa phải tạo lại cả video.',
    level: 'Trung bình',
    officialUrl: 'https://www.arcads.ai/',
    tags: ['AI UGC', 'AI Actors', 'Performance Ads', 'Video Ads'],
    whatIsIt: 'Arcads là nền tảng tạo video quảng cáo theo phong cách UGC (nội dung do người dùng tạo) bằng diễn viên AI. Người dùng nhập kịch bản, chọn diễn viên, bối cảnh và cảm xúc; hệ thống tạo video người nói khớp môi tự nhiên, hỗ trợ hơn 30 ngôn ngữ, giúp đội quảng cáo thử nghiệm nhiều kịch bản mà không cần thuê KOC quay thật.',
    bestFor: 'Đội Performance Marketing và thương hiệu D2C cần thử hàng chục kịch bản quảng cáo video; sinh viên nghiên cứu xu hướng "AI UGC" và tác động đến niềm tin người tiêu dùng.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Hỗ trợ hơn 30 ngôn ngữ cho lồng tiếng; danh sách chính thức chưa được xác minh có tiếng Việt, nên thử trước khi dùng cho chiến dịch tại Việt Nam.',
    studentPerk: 'Không có ưu đãi sinh viên; phù hợp để nghiên cứu như một tình huống (case) về xu hướng quảng cáo AI hơn là công cụ dùng hằng ngày.',
    useCases: [
      'Thử 10 cách mở đầu (hook) khác nhau cho cùng một sản phẩm để tìm kịch bản có tỷ lệ xem cao nhất.',
      'Bản địa hóa một video quảng cáo sang nhiều ngôn ngữ cho các thị trường khác nhau.',
      'Làm đề tài nghiên cứu: người xem có nhận ra và còn tin quảng cáo dùng diễn viên AI không?'
    ],
    quickSteps: [
      'Đăng ký tài khoản và chọn gói phù hợp.',
      'Viết kịch bản ngắn 15–30 giây theo cấu trúc Hook – Vấn đề – Giải pháp – Kêu gọi.',
      'Chọn diễn viên AI, bối cảnh và ngôn ngữ.',
      'Xuất video và đưa vào trình quản lý quảng cáo để thử nghiệm.'
    ],
    pros: [
      'Thử nghiệm nhiều kịch bản UGC rất nhanh mà không cần quay thật.',
      'Thư viện diễn viên đa dạng, hỗ trợ nhiều ngôn ngữ.'
    ],
    limitations: 'Chi phí cao, không có bản dùng thử; sửa một chữ cũng phải tạo lại video. Quảng cáo dùng diễn viên AI có rủi ro về minh bạch: nhiều nền tảng yêu cầu gắn nhãn nội dung AI, và giả làm khách hàng thật có thể vi phạm quy định quảng cáo.',
    studentTip: 'Khi phân tích xu hướng AI UGC, hãy bàn cả mặt đạo đức: quảng cáo dùng diễn viên AI cần gắn nhãn rõ ràng và không được giả làm lời chứng thực của khách hàng thật.',
    alternatives: [
      { name: 'Creatify AI', slug: 'creatify-ai', comparison: 'Creatify có gói miễn phí và tạo video quảng cáo từ link sản phẩm; Arcads tập trung vào diễn viên AI chân thực kiểu UGC.' },
      { name: 'HeyGen', slug: 'heygen', comparison: 'HeyGen đa năng hơn cho video đào tạo, thuyết trình; Arcads chuyên cho quảng cáo hiệu suất.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 586,
    slug: 'hedra-ai',
    name: 'Hedra (Character-3)',
    tagline: 'Biến một tấm ảnh và một đoạn âm thanh thành nhân vật biết nói, biểu cảm tự nhiên',
    excerpt: 'Tải ảnh chân dung (người thật, nhân vật hoạt hình hay linh vật thương hiệu) cùng file giọng nói, mô hình Character-3 của Hedra tạo video nhân vật khớp môi, cử chỉ và cảm xúc sống động.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Theo trang gói chính thức: Free 300 credits/tháng (chậm hơn, không dùng thương mại); Lite $10/tháng ($8 trả năm, 1.000 credits, có cộng dồn); Creator $30/tháng (4.000 credits). Character-3 tốn khoảng 3 credits/giây ở 540p. Một số trang đánh giá ghi số liệu khác, nên kiểm tra lại trước khi mua.',
    level: 'Cơ bản',
    officialUrl: 'https://www.hedra.com/',
    tags: ['Talking Avatar', 'Lip Sync', 'Brand Mascot', 'Character Video'],
    whatIsIt: 'Hedra là studio video AI nổi tiếng với mô hình Character-3, tạo video nhân vật biết nói từ một ảnh tĩnh và một đoạn âm thanh hoặc kịch bản. Mô hình xử lý đồng thời khẩu hình, nét mặt, cử chỉ đầu và cảm xúc, dùng được cho người thật, nhân vật hoạt hình, linh vật thương hiệu hay tranh vẽ.',
    bestFor: 'Sinh viên làm video thuyết trình có nhân vật dẫn dắt, thương hiệu muốn linh vật (mascot) "biết nói" trên mạng xã hội, Content Creator làm video kể chuyện.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Khớp môi theo file âm thanh nên dùng được giọng tiếng Việt (ghi âm thật hoặc tạo bằng Vbee, ElevenLabs).',
    studentPerk: 'Gói Free có credits làm mới hằng tháng, đủ tạo vài clip ngắn cho bài thuyết trình hoặc bài tập sáng tạo nội dung.',
    useCases: [
      'Cho linh vật của dự án khởi nghiệp "lên tiếng" giới thiệu sản phẩm trong video 15 giây.',
      'Tạo nhân vật lịch sử kể chuyện thương hiệu cho bài tập Storytelling.',
      'Làm video hướng dẫn có nhân vật dẫn dắt thân thiện thay vì chỉ có chữ.'
    ],
    quickSteps: [
      'Đăng ký tại hedra.com và chọn Character-3.',
      'Tải ảnh chân dung rõ mặt, nhìn thẳng.',
      'Tải file giọng nói hoặc nhập kịch bản để tạo giọng.',
      'Mô tả cảm xúc, cử chỉ mong muốn rồi tạo video và tải về.'
    ],
    pros: [
      'Biểu cảm tự nhiên, dùng được cho cả nhân vật hoạt hình và linh vật.',
      'Có gói miễn phí hằng tháng và gói trả phí khởi điểm thấp.'
    ],
    limitations: 'Bản miễn phí xử lý chậm và không được dùng thương mại. Một số người dùng phản ánh về hỗ trợ khách hàng và thanh toán. Không dùng ảnh người khác khi chưa được đồng ý.',
    studentTip: 'Ghi âm giọng thật của bạn bằng tiếng Việt rồi đưa vào Hedra sẽ tự nhiên hơn giọng AI. Chỉ dùng ảnh của chính bạn, nhân vật tự vẽ hoặc linh vật có quyền sử dụng.',
    alternatives: [
      { name: 'HeyGen', slug: 'heygen', comparison: 'HeyGen mạnh về avatar người thật chuyên nghiệp và dịch video; Hedra linh hoạt hơn với nhân vật hoạt hình, linh vật.' },
      { name: 'D-ID', slug: 'd-id-studio', comparison: 'D-ID là công cụ ảnh nói lâu đời; Hedra Character-3 biểu cảm và cử chỉ sống động hơn.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 587,
    slug: 'submagic',
    name: 'Submagic',
    tagline: 'Tự động thêm phụ đề động, emoji, B-roll và hiệu ứng cho video ngắn TikTok, Reels, Shorts',
    excerpt: 'Tải video nói chuyện lên, Submagic tạo phụ đề kiểu viral có chữ nổi bật, emoji, hiệu ứng zoom, chèn B-roll và cắt khoảng lặng chỉ trong vài phút, giúp tăng tỷ lệ xem hết video.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Dùng thử 3 video có thủy vân, không cần thẻ; không có gói miễn phí lâu dài. Starter $19/tháng ($12 trả năm, 15 video tối đa 2 phút), Pro $39/tháng (40 video), Business $69/tháng.',
    level: 'Cơ bản',
    officialUrl: 'https://www.submagic.co/',
    tags: ['AI Captions', 'Short-form Video', 'B-roll', 'TikTok Reels'],
    whatIsIt: 'Submagic là công cụ chỉnh sửa video ngắn bằng AI, tự nhận diện giọng nói để tạo phụ đề động theo phong cách các creator nổi tiếng, tự chèn emoji, B-roll, hiệu ứng âm thanh, zoom và xóa khoảng lặng; có thêm tính năng cắt video dài thành nhiều clip ngắn (Magic Clips).',
    bestFor: 'Sinh viên làm kênh TikTok cá nhân hoặc cho CLB, Content Creator đăng video nói chuyện hằng ngày cần phụ đề đẹp nhanh.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Nhận diện phụ đề nhiều ngôn ngữ (khoảng 50 ngôn ngữ theo các trang đánh giá); với tiếng Việt nên rà lại dấu và từ chuyên ngành trước khi xuất.',
    studentPerk: 'Ba video dùng thử miễn phí đủ để thử phong cách phụ đề cho một chiến dịch nội dung mẫu.',
    useCases: [
      'Thêm phụ đề động và emoji cho video review sản phẩm 60 giây để tăng tỷ lệ xem hết.',
      'Cắt buổi livestream dài thành 5 clip ngắn có phụ đề để đăng lại trên TikTok.',
      'Tạo video giới thiệu CLB có phụ đề song ngữ cho kênh tuyển thành viên.'
    ],
    quickSteps: [
      'Đăng ký tại submagic.co và tải video lên.',
      'Chọn ngôn ngữ và mẫu phụ đề (template).',
      'Bật các tùy chọn tự động: emoji, B-roll, zoom, xóa khoảng lặng.',
      'Sửa lại từng dòng phụ đề nếu cần rồi xuất video.'
    ],
    pros: [
      'Phụ đề đẹp kiểu viral chỉ với vài cú nhấp.',
      'Tự động hóa nhiều bước dựng lặp lại cho video ngắn.'
    ],
    limitations: 'Không có gói miễn phí lâu dài; giới hạn số video và thời lượng theo gói; xuất 4K chỉ có ở gói Business. Chính sách hoàn tiền khá chặt.',
    studentTip: 'Nếu ngân sách eo hẹp, dùng phụ đề tự động miễn phí của CapCut cho video thường và chỉ dùng Submagic cho các video quan trọng cần hiệu ứng nổi bật.',
    alternatives: [
      { name: 'Captions', slug: 'captions-ai', comparison: 'Captions mạnh trên di động với nhiều công cụ AI chỉnh mắt, lồng tiếng; Submagic tập trung tốc độ tạo phụ đề và B-roll trên web.' },
      { name: 'OpusClip', slug: 'opus-clip', comparison: 'OpusClip chuyên cắt video dài thành clip viral; Submagic chuyên làm đẹp phụ đề và hiệu ứng.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 636,
    slug: 'pictory-ai',
    name: 'Pictory',
    tagline: 'Biến bài blog, kịch bản hoặc link bài viết thành video có cảnh minh họa, phụ đề và giọng đọc AI',
    excerpt: 'Dán một bài viết hoặc kịch bản, Pictory tự chia cảnh, chọn video minh họa từ kho, thêm phụ đề và giọng đọc AI để ra video giới thiệu, video tóm tắt bài blog hay clip mạng xã hội.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Dùng thử / Trả phí',
    pricingDetail: 'Không có gói miễn phí lâu dài; dùng thử 14 ngày với 300 credits (khoảng 10 phút video, tối đa 3 video, có logo Pictory). Starter $25/tháng trả năm ($29 trả tháng, ~30 phút video/tháng), Professional $35/tháng trả năm ($59 trả tháng).',
    level: 'Cơ bản',
    officialUrl: 'https://pictory.ai/',
    tags: ['Text-to-Video', 'Blog to Video', 'Stock Footage', 'AI Voiceover'],
    whatIsIt: 'Pictory là công cụ tạo video từ văn bản: phân tích kịch bản, bài blog hoặc link bài viết để tự chia thành các cảnh, ghép video và hình ảnh từ kho có bản quyền, thêm phụ đề, nhạc nền và giọng đọc AI. Công cụ cũng cắt highlight từ video dài và có API, máy chủ MCP cho tự động hóa.',
    bestFor: 'Sinh viên cần làm video thuyết minh cho bài tập mà không có cảnh quay riêng; Content Marketer muốn tái sử dụng bài blog thành video cho YouTube, LinkedIn.',
    platforms: 'Web Browser, API',
    vietnameseSupport: 'Có công cụ dịch video sang tiếng Việt; giọng đọc AI tiếng Việt và phụ đề nên được nghe, đọc soát trước khi xuất.',
    studentPerk: 'Bản dùng thử 14 ngày đủ làm 2–3 video ngắn cho đồ án mà không cần cảnh quay.',
    useCases: [
      'Biến bài phân tích thị trường 1.500 chữ thành video tóm tắt 2 phút có phụ đề.',
      'Làm video giới thiệu sản phẩm cho dự án khởi nghiệp từ kịch bản viết sẵn.',
      'Cắt các đoạn hay từ buổi webinar dài thành clip ngắn.'
    ],
    quickSteps: [
      'Đăng ký dùng thử tại pictory.ai.',
      'Chọn "Script to Video" hoặc "Article to Video", dán nội dung.',
      'Duyệt từng cảnh, đổi cảnh minh họa chưa phù hợp, chọn giọng đọc và nhạc.',
      'Xuất video và tải về.'
    ],
    pros: [
      'Không cần cảnh quay riêng vẫn có video hoàn chỉnh.',
      'Kho video minh họa có bản quyền tích hợp sẵn.'
    ],
    limitations: 'Không có gói miễn phí lâu dài; cảnh minh họa từ kho đôi khi chung chung, thiếu bối cảnh Việt Nam. Số phút video mỗi tháng khác nhau giữa trang chính thức và một số trang đánh giá.',
    studentTip: 'Viết kịch bản mỗi câu một ý cụ thể, có danh từ hình ảnh rõ ("sinh viên đang mua cà phê") để AI chọn cảnh minh họa sát nghĩa hơn.',
    alternatives: [
      { name: 'InVideo AI', slug: 'invideo-ai', comparison: 'InVideo AI tạo video từ một câu lệnh với nhiều tùy chọn chỉnh bằng lời; Pictory mạnh ở chuyển bài viết dài thành video.' },
      { name: 'Fliki', slug: 'fliki-ai', comparison: 'Fliki mạnh về giọng đọc đa ngôn ngữ; Pictory mạnh về ghép cảnh minh họa từ kho.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 637,
    slug: 'vidu-ai',
    name: 'Vidu (Shengshu)',
    tagline: 'Mô hình tạo video AI từ ảnh và chữ, giữ nhân vật và sản phẩm nhất quán qua nhiều ảnh tham chiếu',
    excerpt: 'Vidu cho tạo clip ngắn từ câu lệnh hoặc ảnh, nổi bật với tính năng ghép nhiều ảnh tham chiếu (nhân vật, sản phẩm, bối cảnh) vào cùng một cảnh, hợp làm video quảng cáo sản phẩm.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Bản miễn phí có credits dùng thử và credits đăng nhập hằng ngày, chỉ xuất 540p, không dùng thương mại. Standard $10/tháng ($99/năm, 800 credits, có quyền thương mại), Premium $43/tháng. Credits gói tháng hết hạn sau 30 ngày (số liệu tổng hợp từ trang giá Vidu tháng 11/2026).',
    level: 'Cơ bản',
    officialUrl: 'https://www.vidu.com/',
    tags: ['AI Video', 'Reference to Video', 'Product Video', 'Image to Video'],
    whatIsIt: 'Vidu là nền tảng tạo video AI do Shengshu Technology phát triển, tạo clip từ chữ, từ ảnh hoặc từ nhiều ảnh tham chiếu. Tính năng tham chiếu cho phép đưa nhân vật, sản phẩm và bối cảnh từ các ảnh khác nhau vào một cảnh mà vẫn giữ đặc điểm nhận dạng, phù hợp video quảng cáo và kể chuyện thương hiệu.',
    bestFor: 'Sinh viên và Marketer cần clip sản phẩm, clip giới thiệu nhân vật thương hiệu với chi phí thấp; người muốn thử mô hình video thay thế Kling, Hailuo.',
    platforms: 'Web Browser (vidu.com), API',
    vietnameseSupport: 'Nên viết câu lệnh bằng tiếng Anh để điều khiển chuyển động chính xác.',
    studentPerk: 'Credits đăng nhập hằng ngày đủ thử ý tưởng ở 540p; gói Standard $10/tháng là mức vào cửa thấp nếu cần quyền thương mại.',
    useCases: [
      'Ghép ảnh sản phẩm son môi với ảnh người mẫu và bối cảnh studio thành clip quảng cáo 5 giây.',
      'Tạo chuỗi clip có cùng linh vật thương hiệu ở nhiều bối cảnh khác nhau.',
      'Biến ảnh minh họa tĩnh trong slide thành đoạn chuyển động ngắn.'
    ],
    quickSteps: [
      'Đăng ký vidu.com và chọn chế độ (Text, Image hoặc Reference to Video).',
      'Tải các ảnh tham chiếu và viết mô tả hành động, góc máy.',
      'Tạo ở 540p để thử, chỉnh câu lệnh đến khi ưng.',
      'Tạo bản độ phân giải cao (gói trả phí) và tải về.'
    ],
    pros: [
      'Tham chiếu nhiều ảnh giữ nhân vật và sản phẩm nhất quán.',
      'Gói trả phí khởi điểm thấp, có quyền thương mại.'
    ],
    limitations: 'Bản miễn phí chỉ 540p, không dùng thương mại; credits gói tháng hết hạn sau 30 ngày, không hoàn tiền. Số liệu giá lấy qua trang tổng hợp, nên kiểm tra lại trên vidu.com.',
    studentTip: 'Ảnh tham chiếu nên nền sạch, chủ thể rõ. Ảnh càng "sạch", Vidu càng giữ đúng chi tiết sản phẩm như logo, màu bao bì.',
    alternatives: [
      { name: 'Kling AI', slug: 'kling-ai', comparison: 'Kling có chất lượng chuyển động hàng đầu và credits miễn phí hằng ngày; Vidu mạnh ở ghép nhiều ảnh tham chiếu.' },
      { name: 'Hailuo AI', slug: 'hailuo-minimax-video', comparison: 'Hailuo mạnh về hiệu ứng điện ảnh; Vidu phù hợp clip sản phẩm cần giữ đúng chi tiết.' }
    ],
    verifiedAt: '2026-12-09'
  },
  {
    id: 638,
    slug: 'pippit-ai',
    name: 'Pippit (CapCut)',
    tagline: 'AI Agent làm video và ảnh bán hàng: dán link sản phẩm, nhận video quảng cáo, avatar và lịch đăng',
    excerpt: 'Pippit (tên mới của CapCut Commerce Pro) tạo video quảng cáo từ link sản phẩm, ảnh sản phẩm trên nền mới, video avatar giới thiệu, và lên lịch đăng TikTok, Facebook, Instagram.',
    category: 'AI Tạo Video, Avatar & Cắt Clip',
    categorySlug: 'ai-video-avatar',
    pricing: 'Freemium',
    pricingDetail: 'Dùng miễn phí với credits hằng ngày, không cần thẻ; gói trả phí bỏ thủy vân. Trang giá hiển thị các gói Starter, Plus, Pro nhưng không ghi rõ mức nào là theo tháng hay theo năm, nên xem kỹ trước khi thanh toán.',
    level: 'Cơ bản',
    officialUrl: 'https://www.pippit.ai/',
    tags: ['CapCut', 'Product Video', 'E-commerce', 'AI Avatar'],
    whatIsIt: 'Pippit là AI Agent sáng tạo của CapCut (ByteDance) dành cho người bán hàng và Marketer, đổi tên từ CapCut Commerce Pro. Công cụ tạo video quảng cáo từ link hoặc ảnh sản phẩm, chụp ảnh sản phẩm bằng AI, tạo avatar nói giới thiệu sản phẩm, dùng mẫu video xu hướng và lên lịch đăng lên các mạng xã hội.',
    bestFor: 'Sinh viên kinh doanh online trên TikTok Shop, Shopee; nhân viên content thương mại điện tử cần nhiều video sản phẩm mỗi ngày.',
    platforms: 'Web Browser',
    vietnameseSupport: 'Hệ sinh thái CapCut hỗ trợ giao diện tiếng Việt; giọng đọc và phụ đề tiếng Việt nên được nghe kiểm tra trước khi đăng.',
    studentPerk: 'Credits miễn phí hằng ngày, không cần thẻ, đủ làm vài video sản phẩm mỗi ngày (có thủy vân).',
    useCases: [
      'Dán link sản phẩm Shopee để tạo 5 video quảng cáo ngắn theo các mẫu đang thịnh hành.',
      'Đổi nền ảnh sản phẩm chụp ở nhà thành ảnh studio cho gian hàng.',
      'Tạo video avatar giới thiệu sản phẩm khi chưa có người mẫu quay.'
    ],
    quickSteps: [
      'Đăng nhập pippit.ai bằng tài khoản CapCut hoặc TikTok.',
      'Dán link sản phẩm hoặc tải ảnh sản phẩm lên.',
      'Chọn mẫu video, avatar và kịch bản AI đề xuất, chỉnh nội dung.',
      'Xuất video hoặc lên lịch đăng thẳng lên mạng xã hội.'
    ],
    pros: [
      'Làm video sản phẩm cực nhanh từ một link.',
      'Liên thông CapCut và TikTok, nắm bắt mẫu video xu hướng.'
    ],
    limitations: 'Bản miễn phí có thủy vân; bảng giá dễ gây nhầm giữa trả tháng và trả năm. Video theo mẫu dễ giống đối thủ nếu không tùy biến.',
    studentTip: 'Dùng mẫu xu hướng để có bản nháp nhanh, nhưng luôn thay câu hook 3 giây đầu bằng insight riêng của khách hàng mục tiêu, phần quyết định người xem có lướt qua hay không.',
    alternatives: [
      { name: 'Creatify AI', slug: 'creatify-ai', comparison: 'Creatify cũng tạo video quảng cáo từ link sản phẩm, mạnh về avatar UGC; Pippit gắn với hệ sinh thái CapCut, TikTok.' },
      { name: 'CapCut', slug: 'capcut', comparison: 'CapCut là trình dựng video tự làm; Pippit để AI tự tạo video bán hàng từ link.' }
    ],
    verifiedAt: '2026-12-09'
  }
];
