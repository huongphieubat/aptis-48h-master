export interface StudyTask {
  id: string
  text: string
  tabHint?: 'story' | 'listening' | 'speaking' | 'writing' | 'reading' | 'grammar'
  duration: string
}

export interface StudySession {
  id: string
  day: 'Ngày 1 · Thứ Bảy 26/12/2026' | 'Ngày 2 · Chủ Nhật 27/12/2026'
  timeSlot: string
  title: string
  focusBadge: string
  goal: string
  tasks: StudyTask[]
}

export const STUDY_PLAN_48H: StudySession[] = [
  {
    id: 'd1-morning',
    day: 'Ngày 1 · Thứ Bảy 26/12/2026',
    timeSlot: 'Sáng (09:00 – 11:30)',
    title: 'Nạp Quy Tắc Vàng & Khóa Cứng Vũ Trụ Câu Chuyện',
    focusBadge: 'Nền tảng cốt lõi',
    goal: 'Thuộc luật chơi 5 kỹ năng và nhập tâm 4 Mảnh Chuyện Cá Nhân để không bao giờ bị bí ý.',
    tasks: [
      { id: 't1', text: 'Điền hồ sơ cá nhân thật của bạn (Tên, thành phố, bạn thân, nơi thích đi) trong tab Vũ trụ Câu chuyện', tabHint: 'story', duration: '10 phút' },
      { id: 't2', text: 'Đọc bảng Quy tắc vàng 5 kỹ năng bên dưới để thuộc thời gian, giới hạn từ và thứ tự bài thi', duration: '20 phút' },
      { id: 't3', text: 'Đọc to thành tiếng 4 Mảnh Chuyện Chung (Mảnh 1–4) 3 lần + ghi nhớ 25 cụm từ vàng lặp lại', tabHint: 'story', duration: '60 phút' },
      { id: 't4', text: 'Luyện bấm Story-to-Exam Mapper: tập tự liên kết 10 đề Speaking Part 4 về đúng Mảnh 2 hoặc Mảnh 3', tabHint: 'story', duration: '30 phút' },
    ],
  },
  {
    id: 'd1-afternoon',
    day: 'Ngày 1 · Thứ Bảy 26/12/2026',
    timeSlot: 'Chiều (14:00 – 16:45)',
    title: 'Chiến Dịch Cứu Cánh Listening (Micro-Sprint 5–7 Phút)',
    focusBadge: 'Ưu tiên số 1 — Khắc phục đuối tập trung',
    goal: 'Học cách quản lý pin não 40 phút, thuộc 4 cụm đề tủ T12/2026 và luyện 3 phiên nghe ngắn không mệt.',
    tasks: [
      { id: 't5', text: 'Nắm kỹ Chiến thuật Pin Não 4 chặng + Quy tắc 1 lượt Play cho câu dễ ở Q1–13', tabHint: 'listening', duration: '20 phút' },
      { id: 't6', text: 'Lật Flashcard học thuộc Paraphrase & Bẫy của Cụm 1 (Sức khỏe/Mua sắm) & Cụm 2 (Công nghệ/Học tập)', tabHint: 'listening', duration: '40 phút' },
      { id: 't7', text: 'Chạy Micro-Sprint Audio #1 (Part 1 bẫy số/giờ + Part 2 Q14) -> nghỉ 3 phút uống nước!', tabHint: 'listening', duration: '25 phút' },
      { id: 't8', text: 'Lật Flashcard Cụm 3 (Nghệ thuật/Sách) & Cụm 4 (Môi trường/Đô thị) + học bảng tín hiệu Both/Man/Woman', tabHint: 'listening', duration: '40 phút' },
      { id: 't9', text: 'Chạy Micro-Sprint Audio #2 (Part 3 Q15 + Part 4 Q16–17) và xem Transcript tô màu bẫy', tabHint: 'listening', duration: '25 phút' },
    ],
  },
  {
    id: 'd1-evening',
    day: 'Ngày 1 · Thứ Bảy 26/12/2026',
    timeSlot: 'Tối (19:30 – 21:45)',
    title: 'Khóa Chặt Writing Part 1–4 & Ngữ Pháp Cấp Tốc',
    focusBadge: 'Ăn điểm chắc chắn',
    goal: 'Thuộc khung Email Thân mật (45–50 từ) & Trang trọng (130–145 từ) cho 3 tình huống CLB + quét nhanh Grammar.',
    tasks: [
      { id: 't10', text: 'Học thuộc bảng chuyển đổi Văn phong Informal ↔ Formal và 3 Kịch bản CLB đa năng', tabHint: 'writing', duration: '30 phút' },
      { id: 't11', text: 'Gõ trực tiếp trên Xưởng Tập Viết 3 CLB HOT nhất T12/2026: Book Club, Music Club, Film/Fitness Club (đúng chuẩn đếm từ màu xanh!)', tabHint: 'writing', duration: '60 phút' },
      { id: 't12', text: 'Ôn 9 chuyên đề Ngữ pháp cốt lõi & làm trọn 18 câu trắc nghiệm nhanh Grammar & Vocab', tabHint: 'grammar', duration: '40 phút' },
    ],
  },
  {
    id: 'd2-morning',
    day: 'Ngày 2 · Chủ Nhật 27/12/2026',
    timeSlot: 'Sáng (08:30 – 11:30)',
    title: 'Speaking Thực Chiến Có Đồng Hồ (30s / 45s / 120s)',
    focusBadge: 'Phản xạ bật miệng',
    goal: 'Nói trôi chảy hết giờ không ngập ngừng cho cả 4 Part bằng khung Tả tranh 5 lớp + 4 Mảnh Chuyện.',
    tasks: [
      { id: 't13', text: 'Thuộc Khung Tả Tranh 5 Lớp (Part 2) và Khung So Sánh 2 Tranh (Part 3) + 6 câu câu giờ cứu nguy', tabHint: 'speaking', duration: '25 phút' },
      { id: 't14', text: 'Bật Speaking Timer luyện 8 đề tranh HOT tháng 12/2026 (Treo tranh, Dạy con đạp xe, Leo núi vs Biển, Nông trại vs Văn phòng...)', tabHint: 'speaking', duration: '60 phút' },
      { id: 't15', text: 'Bật Timer 60s chuẩn bị + 120s nói cho 8 đề Speaking Part 4 (thử thách, học kỹ năng mới, giúp bạn, chọn lựa, thư giãn, nhảy dù/mạo hiểm...)', tabHint: 'speaking', duration: '70 phút' },
    ],
  },
  {
    id: 'd2-afternoon',
    day: 'Ngày 2 · Chủ Nhật 27/12/2026',
    timeSlot: 'Chiều (14:00 – 16:45)',
    title: 'Quét Đề Reading HOT T12/2026 & Đối Phó Listening Đề Lạ',
    focusBadge: 'Chống đảo đoạn & đề lạ',
    goal: 'Làm chủ các bài Reading tủ tháng 12 ở chế độ Xáo trộn (chống học vẹt) + luyện Listening tốc độ 1.15x.',
    tasks: [
      { id: 't16', text: 'Làm bài tập Sắp xếp câu (Part 2–3): Films, History of Transportation, New Coffee Shop, Famous Singer', tabHint: 'reading', duration: '35 phút' },
      { id: 't17', text: 'Làm bài tập Nối 4 người (Part 4): Games from Childhood, Music Festival, Sports', tabHint: 'reading', duration: '30 phút' },
      { id: 't18', text: 'Bật Chế độ Xáo Trộn (Shuffle) làm Part 5: Four-Day Workweek, Mountain Summits, Women Mathematicians', tabHint: 'reading', duration: '45 phút' },
      { id: 't19', text: 'Chạy lại Micro-Sprint Listening ở tốc độ 1.15x (chống sốc đề chưa dự đoán / giọng nhanh) + ôn 6 bẫy Q1–13', tabHint: 'listening', duration: '40 phút' },
    ],
  },
  {
    id: 'd2-evening',
    day: 'Ngày 2 · Chủ Nhật 27/12/2026',
    timeSlot: 'Tối (19:30 – 21:00)',
    title: 'Tổng Duyệt Nhẹ & Chuẩn Bị Tâm Lý Phòng Thi',
    focusBadge: 'Giữ não tỉnh táo',
    goal: 'Không nhồi kiến thức mới! Chỉ rà khung chuẩn, kiểm tra giấy tờ và ngủ đủ 8 tiếng.',
    tasks: [
      { id: 't20', text: 'Đọc lướt lại 4 Mảnh Chuyện + Khung Email Writing Part 4 (15 phút)', tabHint: 'story', duration: '15 phút' },
      { id: 't21', text: 'Lướt nhanh 1 lượt Flashcard Listening Paraphrase để giữ phản xạ tai (20 phút)', tabHint: 'listening', duration: '20 phút' },
      { id: 't22', text: 'Chuẩn bị CCCD bản chính còn hạn, áo khoác (phòng thi rất lạnh), quần dễ kiểm tra an ninh, ngủ trước 22:30!', duration: '10 phút' },
    ],
  },
]

export interface SkillRuleCard {
  skill: string
  tabId: 'speaking' | 'listening' | 'grammar' | 'reading' | 'writing'
  examOrder: string
  duration: string
  structure: string
  goldenRules: string[]
  dec2026Alert: string
}

export const FIVE_SKILL_RULES: SkillRuleCard[] = [
  {
    skill: '1. Speaking (Nói)',
    tabId: 'speaking',
    examOrder: 'Thi ĐẦU TIÊN',
    duration: '12 phút · 4 Part',
    structure: 'P1: 3 câu × 30s · P2: 3 câu × 45s · P3: 3 câu × 45s · P4: 60s chuẩn bị + 120s nói 3 câu',
    goldenRules: [
      'Tuyệt đối KHÔNG im lặng quá 3 giây — nói chậm, rõ chữ, đầy đặn cho hết đồng hồ.',
      'P2 Q1 & P3 Q1 bắt buộc bám đúng bức tranh (dùng Khung Tả Tranh 5 Lớp).',
      'P1, P2 Q2–3, P3 Q2–3 và toàn bộ P4 kéo thẳng về 4 Mảnh Chuyện Cá Nhân.',
      'P4 luôn chia đúng 3 nhịp: Quá khứ (chuyện gì) → Cảm xúc 3 thì (Before–During–After) → Quan điểm (Firstly–Secondly).',
    ],
    dec2026Alert: 'Tháng 12/2026: P2/P3 hay ra tranh du lịch (tàu/xe/núi/biển), nấu ăn, treo tranh, dạy con đạp xe, bảo vệ môi trường; P4 hay hỏi học kỹ năng mới, đưa ra lựa chọn, giúp bạn, thư giãn, nhảy dù/mạo hiểm.',
  },
  {
    skill: '2. Listening (Nghe)',
    tabId: 'listening',
    examOrder: 'Thi THỨ 2',
    duration: '40 phút · 17 câu (25 ý)',
    structure: 'P1 (Q1–13): 13 câu chọn A/B/C · P2 (Q14): 4 người – 6 ý · P3 (Q15): Nam/Nữ/Both · P4 (Q16–17): 2 độc thoại × 2 câu',
    goldenRules: [
      'ĐƯỢC CHỦ ĐỘNG BẤM PLAY (tối đa 2 lần/câu) → tận dụng nghỉ thở 5 giây giữa các câu để không đuối não!',
      'Q1–13: câu nào lượt 1 đã chắc 100% thì BỎ QUA lượt 2 để tiết kiệm pin não cho Q14–17.',
      'Đáp án đúng luôn là PARAPHRASE và thường đứng SAU từ chuyển ý (but, however, actually, instead).',
      'Q15 ghi ngay M/W cho người nói trước; chỉ chọn BOTH khi có tín hiệu đồng ý rõ ràng (Exactly, Same here...).',
    ],
    dec2026Alert: 'Tháng 12/2026 (đến 20/12): Q14 nổi bật The Place to Run, Online Shopping, Do Exercise; Q15 nổi bật Urban Farming, Homeschooling, Information/University & Tech, Politics; Q16–17 nổi bật A Break from Studying, Greek Art Exhibition (Panos), Remote Work, Writer’s Block.',
  },
  {
    skill: '3. Grammar & Vocabulary',
    tabId: 'grammar',
    examOrder: 'Thi THỨ 3',
    duration: '25 phút · 50 câu',
    structure: '25 câu Grammar (chọn A/B/C) + 25 câu Vocabulary (đồng nghĩa, điền từ, ghép cặp collocation)',
    goldenRules: [
      'Phần này KHÔNG tính trực tiếp điểm riêng mà làm điểm cộng ranh giới (kéo B1→B2 hoặc B2→C1) — làm nhanh ~30 giây/câu.',
      'Grammar bám 9 chuyên đề cốt lõi: Thì (dấu hiệu), Loại từ, V-ing/to V, Mệnh đề quan hệ, If/Wish, So sánh, Giới từ.',
      'Vocabulary làm câu đồng nghĩa & collocation quen trước, dùng phương pháp loại trừ từ loại (V đi với V, Adj đi với Adj).',
    ],
    dec2026Alert: 'Giữ tốc độ đều tay để hoàn thành cả 50 câu, không bỏ trống bất kỳ câu nào.',
  },
  {
    skill: '4. Reading (Đọc)',
    tabId: 'reading',
    examOrder: 'Thi THỨ 4',
    duration: '35 phút · 5 Part',
    structure: 'P1: Điền 5 từ · P2–3: Sắp xếp 2 đoạn (5 câu/đoạn) · P4: 4 người A–D (7 câu) · P5: Nối 7 tiêu đề',
    goldenRules: [
      'P2–3 (Sắp xếp câu): săn ngay Đại từ thay thế (He/She/They/This/That/These), Trình tự thời gian (First → Then → After that → Finally), và Mạo từ (a → the).',
      'P4 (4 người): đọc 7 câu hỏi gạch từ khóa trước, đọc từng người A→B→C→D và chốt luôn các câu khớp ý paraphrase.',
      'P5 (Nối 7 tiêu đề): đọc câu đầu + câu cuối mỗi đoạn tóm ý trung tâm rồi đối chiếu; TUYỆT ĐỐI không học vẹt thứ tự A-B-C-D.',
    ],
    dec2026Alert: 'CẢNH BÁO T12/2026: Reading đảo thứ tự đoạn văn & thêm nhiều bài mới (Diet, Job Interview, Film Critics, Public Transport). Các bài cũ vẫn lặp mạnh: Mountain Summits, Four-Day Workweek, Films, History of Transportation, Music Festival, Library.',
  },
  {
    skill: '5. Writing (Viết)',
    tabId: 'writing',
    examOrder: 'Thi CUỐI CÙNG',
    duration: '50 phút · 4 Part',
    structure: 'P1: 5 câu (1–5 từ) · P2: 1 đoạn (20–30 từ) · P3: 3 chat (30–40 từ/câu) · P4: Email bạn (40–50 từ) + Manager (120–150 từ)',
    goldenRules: [
      'Canh CHUẨN số từ (vượt giới hạn không tính điểm, thiếu từ bị trừ điểm nặng).',
      'P1 viết siêu ngắn 1–5 từ, viết hoa đầu câu & đúng chính tả.',
      'P4 phân biệt RÕ 2 văn phong: Email 1 thân mật (Hi {{friendName}}, viết tắt I’m/How’s it going, Hugs) vs Email 2 trang trọng (Dear Sir/Madam, KHÔNG viết tắt, Sincerely + Họ tên đầy đủ).',
      'Chia mọi đề CLB vào 3 kịch bản (Hủy/Khiếu nại · Đổi phí/Đóng cửa · Sự kiện/Mời khách) để không lệch tủ.',
    ],
    dec2026Alert: 'Tháng 12/2026: Top CLB xuất hiện nhiều nhất là Book Club (8 ca), Music Club (3 ca), Film Club, Fitness Club, Social Club, Living Home Club, Travel Club — lưu ý nhiều CLB giữ tên cũ nhưng ĐỔI tình huống Part 4!',
  },
]

export const DEC_2026_HOT_BOARD = [
  {
    skill: 'Listening Q14',
    items: ['The Place to Run (20/12)', 'Online Shopping / Shopping Habits (12/12)', 'Do Exercise (10–16/12)', 'Outdoor Activities (07/12)'],
  },
  {
    skill: 'Listening Q15',
    items: ['Urban Farming (14/12)', 'Homeschooling (12–13/12)', 'Information / University & Tech (05–19/12)', 'Politics (19/12)', 'Children & Tech (20/12)'],
  },
  {
    skill: 'Listening Q16–17',
    items: ['A Break from Studying (20/12)', 'Greek Art Exhibition / Panos (13–20/12)', 'Remote Work (10/12)', 'Writer’s Block & Happiness (19/12)', 'Saving Money / Financial Spending (19/12)'],
  },
  {
    skill: 'Reading P2–5',
    items: ['History of Transportation & Library (20/12)', 'Mountain Summits (20/12)', 'Four-Day Workweek (29/11)', 'Film Critics & Films (19/12)', 'Music Festival & Diet (14/12)'],
  },
  {
    skill: 'Writing CLB',
    items: ['Book Club (19–20/12)', 'Film Club (20/12)', 'Social Club (19/12)', 'Living Home Club (16/12)', 'Fitness & Travel & Music Club (10–14/12)'],
  },
  {
    skill: 'Speaking P2–4',
    items: ['P2: Treo tranh, Dạy con đạp xe, Tàu lửa/Xe du lịch', 'P3: Núi vs Biển, Nông trại vs Văn phòng, Nấu ăn 1 mình vs nhóm, Nhặt rác vs Trồng cây', 'P4: Học kỹ năng mới, Đưa ra lựa chọn, Giúp bạn, Thư giãn, Nhảy dù'],
  },
]
