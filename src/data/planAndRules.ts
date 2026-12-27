export interface StudyTask {
  id: string
  text: string
  tabHint?: 'story' | 'listening' | 'speaking' | 'writing' | 'reading' | 'grammar'
  duration: string
}

export interface StudySession {
  id: string
  day: 'Chặng 1–2 · Khóa Hệ Mã Hóa & Speaking B2+ (Nhịp 25–5)' | 'Chặng 3–5 · Listening Pin Não, Writing, Reading & Khóa Trí Nhớ'
  timeSlot: string
  title: string
  focusBadge: string
  goal: string
  tasks: StudyTask[]
}

export const STUDY_PLAN_48H: StudySession[] = [
  {
    id: 'c1-os',
    day: 'Chặng 1–2 · Khóa Hệ Mã Hóa & Speaking B2+ (Nhịp 25–5)',
    timeSlot: 'Block 1–2 (50p + nghỉ 5p)',
    title: 'Cài Hệ Điều Hành 7 Ký Hiệu [T][C][V][B][E][W][D] & 4 Khung Xương',
    focusBadge: 'Tối ưu não 40+ · Học khung trước chữ sau',
    goal: 'Thuộc 7 ký hiệu màu sắc & phần chữ trắng cố định (75–85% bài nói) để không phải học vẹt rời rạc.',
    tasks: [
      { id: 't1', text: 'Kiểm tra 8 thông tin thật (TP.HCM, gia đình 5 người, con trai 6 tuổi, Phong, Vũng Tàu) trong tab Vũ trụ Câu chuyện', tabHint: 'story', duration: '5 phút' },
      { id: 't2', text: 'Chép tay DUY NHẤT phần chữ trắng cố định của 4 Khung Xương B2+ ra 1 mặt giấy A4 (ghi mã [T][C][V][B][E] vào ô trống)', tabHint: 'speaking', duration: '20 phút' },
      { id: 't3', text: 'Nghỉ 5p đứng dậy uống nước → Gấp màn hình, đọc TO tờ A4 thành tiếng 5 lần theo nhịp dấu / và //', tabHint: 'speaking', duration: '25 phút' },
    ],
  },
  {
    id: 'c2-sp14',
    day: 'Chặng 1–2 · Khóa Hệ Mã Hóa & Speaking B2+ (Nhịp 25–5)',
    timeSlot: 'Block 3–4 (55p + nghỉ 5p)',
    title: 'Quét 22 Đề Part 1 (5 Siêu Cụm) & 10 Nhóm Part 4 (2 Siêu Gói)',
    focusBadge: 'Nén 80% dung lượng cần nhớ',
    goal: 'Chỉ nạp 5 Hộp Lõi xanh lá (P1) và 2 Hộp Siêu Gói (P4), sau đó bật Ẩn mẫu kiểm tra bằng đồng hồ.',
    tasks: [
      { id: 't4', text: 'Vào Speaking → Part 1 (22 đề → 5 Siêu Cụm): đọc 5 Hộp Từ Vựng Lõi xanh lá + bấm loa nghe 5 bài đại diện (1 bài/cụm)', tabHint: 'speaking', duration: '25 phút' },
      { id: 't5', text: 'Bật lọc 🔥 9 Đề HOT T12 + Bảng Ma Trận [T][C][V][B] → bật Ẩn mẫu & Timer 30s tự nói hết 9 đề HOT', tabHint: 'speaking', duration: '15 phút' },
      { id: 't6', text: 'Vào Part 4 → nạp 2 Hộp Siêu Gói (Gói 1 Dự án–APTIS · Gói 2 Vũng Tàu) → bấm Timer 60s nháp + 120s nói cho Đề #1 & Đề #7', tabHint: 'speaking', duration: '15 phút' },
    ],
  },
  {
    id: 'c2-sp23',
    day: 'Chặng 1–2 · Khóa Hệ Mã Hóa & Speaking B2+ (Nhịp 25–5)',
    timeSlot: 'Block 5 (25p → Nghỉ lớn 25p)',
    title: 'Khóa 8 Tranh HOT Part 2–3 Qua 3 Cụm Từ Vựng Chung',
    focusBadge: 'Q3 dùng chung 1 khung [T]→[B]→[B]',
    goal: 'Tập phản xạ tả tranh 45s theo mã [V][W][E][D] rồi xả não 25 phút trước khi sang Listening.',
    tasks: [
      { id: 't7', text: 'Vào Part 2 & 3 (8 Tranh → 3 Cụm): luyện 3 tranh đại diện 3 Cụm (Treo tranh · Leo núi vs Biển · Nông trại vs Văn phòng) với Timer 45s', tabHint: 'speaking', duration: '20 phút' },
      { id: 't8', text: 'Tự nhẩm lại 1 lượt công thức giải Đề Lạ trong 3 giây: [T] → [C: Adj+T+is] → [V] → [B] rồi nghỉ giải lao 25 phút!', tabHint: 'speaking', duration: '5 phút' },
    ],
  },
  {
    id: 'c3-lis',
    day: 'Chặng 3–5 · Listening Pin Não, Writing, Reading & Khóa Trí Nhớ',
    timeSlot: 'Block 6–8 (3 hiệp × 20–25p)',
    title: 'Cứu Cánh Listening (Chống Đuối Sau 5–10 Phút)',
    focusBadge: 'Ưu tiên đặc biệt · Nghỉ 5p mỗi hiệp',
    goal: 'Làm chủ nhịp bấm Play tiết kiệm pin não, thuộc Paraphrase 4 cụm T12 và giãn tai ở tốc độ 1.15x.',
    tasks: [
      { id: 't9', text: 'Hiệp 1 (20p): Đọc Chiến thuật Pin Não 4 chặng + Đối phó Đề lạ (6 bẫy Q1–13, Bảng tín hiệu Both/Man/Woman Q15)', tabHint: 'listening', duration: '20 phút' },
      { id: 't10', text: 'Hiệp 2 (25p): Lật toàn bộ Flashcard Paraphrase 4 Cụm Đề Tủ T12 (tự đoán trước khi bấm lật!) → nghỉ 5p uống nước', tabHint: 'listening', duration: '25 phút' },
      { id: 't11', text: 'Hiệp 3 (25p): Chạy Audio Micro-Sprint 1–4 ở tốc độ 1.0x (bấm Reset não 5s giữa Sprint 2 & 3), sau đó bật 1.15x nghe lại Sprint 3–4', tabHint: 'listening', duration: '25 phút' },
    ],
  },
  {
    id: 'c4-wrg',
    day: 'Chặng 3–5 · Listening Pin Não, Writing, Reading & Khóa Trí Nhớ',
    timeSlot: 'Block 9–11 (70p + nghỉ 5p)',
    title: 'Khóa Writing [T][C][E][V][B], Reading Xáo Trộn & Grammar',
    focusBadge: 'Gánh điểm B2–C1 cực chắc',
    goal: 'Tự gõ chuẩn đếm từ 2 Siêu Nhóm CLB + chống bẫy đảo đoạn Reading T12 + quét 15 câu ngữ pháp.',
    tasks: [
      { id: 't12', text: 'Writing (25p): Học 2 khung Email đen [T][C][E][V][B] → tự gõ tay Book Club v1 (Nhóm A) & Music Club (Nhóm B) đến khi bật xanh Chuẩn B2+!', tabHint: 'writing', duration: '25 phút' },
      { id: 't13', text: 'Reading (25p): Làm 3 bài Part 2–3 Sắp xếp câu + 3 bài Part 5 Nối tiêu đề, bấm nút Xáo trộn đoạn làm lại vòng 2 chống học vẹt', tabHint: 'reading', duration: '25 phút' },
      { id: 't14', text: 'Grammar & Vocab (20p): Lướt 9 hộp công thức + làm 15 câu trắc nghiệm phản xạ trong 6 phút, đọc kỹ câu sai', tabHint: 'grammar', duration: '20 phút' },
    ],
  },
  {
    id: 'c5-sleep',
    day: 'Chặng 3–5 · Listening Pin Não, Writing, Reading & Khóa Trí Nhớ',
    timeSlot: '21:05 – 21:30 (25 phút nhẹ)',
    title: 'Nghi Thức Khóa Trí Nhớ Trước Khi Ngủ (Bí Quyết Tuổi 40+)',
    focusBadge: 'Không học mới · Ngủ trước 22:15',
    goal: 'Ôn nhẹ hệ khung ngay trước giấc ngủ để não chuyển toàn bộ sang trí nhớ dài hạn qua đêm.',
    tasks: [
      { id: 't15', text: 'Đọc to 1 lượt tờ giấy A4 ghi 4 Khung Xương & 7 Ký Hiệu [T][C][V][B][E][W][D]', tabHint: 'speaking', duration: '5 phút' },
      { id: 't16', text: 'Lướt nhanh 5 Hộp Lõi Part 1 + 2 Hộp Siêu Gói Part 4 + 2 Khung Email Writing + 1 vòng Flashcard Listening', tabHint: 'story', duration: '15 phút' },
      { id: 't17', text: 'Chuẩn bị CCCD bản chính còn hạn, áo khoác ấm (phòng thi rất lạnh), quần dễ kiểm tra an ninh → Ngủ đủ 8 tiếng!', duration: '5 phút' },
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
      'Dùng thống nhất 7 ký hiệu [T][C][V][B][E][W][D] — phần khung chữ trắng đã cài sẵn ngữ pháp B2+.',
      'P1: 22 đề nén thành 5 Siêu Cụm; [C] luôn = [Adj B2 + Chủ ngữ chứa T] + is/was + [Bổ ngữ].',
      'P2 & P3: Q1 bám ảnh theo [V][W][E][D]; Q3 dùng CHUNG 1 khung [T]→[B]→[B] cho cả 2 Part.',
      'P4: 10 nhóm đề nén thành ĐÚNG 2 Siêu Gói (Dự án–APTIS & Vũng Tàu) trên 1 khung 120s duy nhất.',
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
      'ĐƯỢC CHỦ ĐỘNG BẤM PLAY (tối đa 2 lần/câu) → nghỉ thở 5 giây sau Q7, Q13, Q15 để không đuối não!',
      'Q1–13: câu nào lượt 1 đã chắc 100% thì BỎ QUA lượt 2 để giữ pin não cho Q14–17.',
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
      'Điểm cộng ranh giới (kéo B1→B2 hoặc B2→C1) — giữ tốc độ ~30 giây/câu, không bỏ trống.',
      'Grammar bám 9 chuyên đề cốt lõi: Thì, Loại từ, V-ing/to V, Mệnh đề quan hệ, If/Wish, So sánh, Giới từ.',
      'Vocabulary dùng loại trừ từ loại (V đi với V, Adj đi với Adj) và làm câu đồng nghĩa quen trước.',
    ],
    dec2026Alert: 'Hoàn thành trọn 50 câu, không để trống bất kỳ câu nào.',
  },
  {
    skill: '4. Reading (Đọc)',
    tabId: 'reading',
    examOrder: 'Thi THỨ 4',
    duration: '35 phút · 5 Part',
    structure: 'P1: Điền 5 từ · P2–3: Sắp xếp 2 đoạn (5 câu/đoạn) · P4: 4 người A–D (7 câu) · P5: Nối 7 tiêu đề',
    goldenRules: [
      'P2–3 (Sắp xếp câu): săn 3 dấu hiệu nối — Thời gian (First→Then→Finally), Đại từ (This/That/They), Mạo từ (a→the).',
      'P4 (4 người): đọc 7 câu hỏi gạch từ khóa TRƯỚC → đọc trọn từng người A→B→C→D chốt luôn.',
      'P5 (Nối 7 tiêu đề): đọc câu đầu + câu cuối tóm ý chính; TUYỆT ĐỐI không học vẹt thứ tự A-B-C-D.',
    ],
    dec2026Alert: 'CẢNH BÁO T12/2026: Reading đảo thứ tự đoạn văn & thêm bài mới (Diet, Job Interview, Film Critics). Luyện chế độ Xáo trộn cho Mountain Summits, Four-Day Workweek, Women Mathematicians!',
  },
  {
    skill: '5. Writing (Viết)',
    tabId: 'writing',
    examOrder: 'Thi CUỐI CÙNG',
    duration: '50 phút · 4 Part',
    structure: 'P1: 5 câu (1–5 từ) · P2: 1 đoạn (20–30 từ) · P3: 3 chat (30–40 từ/câu) · P4: Email bạn (40–50 từ) + Manager (120–150 từ)',
    goldenRules: [
      'Canh CHUẨN số từ (thiếu bị trừ nặng, thừa không tính).',
      'Part 2 & Part 4 dùng Y HỆT mã [T][C][E][V][B] của Speaking — chỉ phân 2 Siêu Nhóm: Nhóm A (Tin Vui) vs Nhóm B (Sự Cố).',
      'Email 1 thân mật (Hi Phong, viết tắt I’m/How’s it going, Hugs) vs Email 2 trang trọng (Dear Sir/Madam, KHÔNG viết tắt, Sincerely + Họ tên đầy đủ).',
    ],
    dec2026Alert: 'Tháng 12/2026: Top CLB là Book Club (8 ca), Music Club (3 ca), Film, Fitness, Social, Living Home, Travel — giữ tên cũ nhưng hay đổi tình huống Part 4!',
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
