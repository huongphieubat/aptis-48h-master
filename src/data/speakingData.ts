export interface SpeakingPartRule {
  part: string
  time: string
  b2Badge: string
  perExamNote: string
  fixedSkeleton: string
  b2Features: string[]
}

export const SPEAKING_MASTER_SKELETONS: SpeakingPartRule[] = [
  {
    part: 'Part 1: 22 đề → Nén thành 5 Siêu Cụm Chung Bộ Từ Vựng (1 Khung B2+)',
    time: '3 câu × 30 giây (~68 từ/câu)',
    b2Badge: 'B2+ Cố định 85% (Relative clause + Even though + Cleft + Not only... but also)',
    perExamNote:
      'Trong cùng 1 Siêu Cụm, 4–6 đề dùng CHUNG Y HỆT 1 bộ cụm từ B2 (chỉ đổi đúng 1–2 cụm từ khóa theo câu hỏi!). Khi thi 3 câu trong 1 ca, chỉ đổi đầu câu: Q1 When it comes to · Q2 Speaking of · Q3 Honestly, regarding.',
    fixedSkeleton:
      'When it comes to [[A: TỪ KHÓA ĐỀ]], / I would say that [[B: Ý CHỐT TỪ CỤM LÕI]], / which is something I genuinely value in my daily life. // Even though I have a pretty hectic schedule as {{job}} in {{city}}, / I always make time to [[C: HÀNH ĐỘNG LÕI CỦA CỤM]]. // What I appreciate most about it is that / it not only helps me unwind and recharge my batteries, / but also [[D: LỢI ÍCH LÕI CỦA CỤM]].',
    b2Features: [
      'Ngữ pháp B2 cài cứng 100%: ", which is...", "Even though...", "What I appreciate most...", "not only... but also..."',
      '22 chủ đề gom thành ĐÚNG 5 bộ từ vựng lõi — giảm 75% lượng chữ cần nhớ!',
    ],
  },
  {
    part: 'Part 2: Tả 1 tranh + 2 câu phụ — 1 Khung B2+ duy nhất',
    time: '3 câu × 45 giây (~90 từ/câu)',
    b2Badge: 'B2+ Cố định (Judging from + Relative clause + First and foremost + On top of that)',
    perExamNote:
      '1 ca thi CHỈ CÓ 1 ĐỀ Part 2 → Học thuộc ĐÚNG 1 KHUNG DUY NHẤT! Q2 & Q3 cắm thẳng bộ từ vựng lõi của Cụm Gia đình / Vũng Tàu / Công viên.',
    fixedSkeleton:
      'Q1: Looking closely at this picture, / the first thing that catches my eye is [[A: AI + LÀM GÌ]] in [[B: ĐỊA ĐIỂM]]. // Judging from their casual outfits and warm expressions, / they appear to be [[C: TRẠNG THÁI]] while [[D: CHI TIẾT PHỤ]]. // In the background, / I can also notice [[E: BỐI CẢNH / THỜI TIẾT]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.\nQ2: Speaking from my own experience, / the most memorable time I [[A: CHỦ ĐỀ Q2]] was [[B: KHI NÀO]] together with [[C: {{family}} / {{friendName}}]]. // Even though I had been quite exhausted from my hectic office work in {{city}}, / [[D: HÀNH ĐỘNG TỪ VŨ TRỤ CHUYỆN]]. // What made it truly unforgettable was that / it not only helped me unwind and recharge my batteries, / but also left me feeling completely refreshed and grateful.\nQ3: From my perspective, / [[A: CHỦ ĐỀ Q3]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[B: LỢI ÍCH 1 — dùng chung bộ B2]], which is essential for maintaining well-being. // On top of that, / it encourages individuals to [[C: LỢI ÍCH 2 — dùng chung bộ B2]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
    b2Features: [
      'Khung Q3 dùng Y HỆT cho cả Part 2 lẫn Part 3!',
      'Q2 tái sử dụng 100% cụm từ vựng từ Part 1 ("hectic office work", "unwind and recharge my batteries", "refreshed and grateful").',
    ],
  },
  {
    part: 'Part 3: So sánh 2 tranh + 2 câu phụ — 1 Khung B2+ duy nhất',
    time: '3 câu × 45 giây (~90 từ/câu)',
    b2Badge: 'B2+ Cố định (Whereas + While + If I had to choose..., I would definitely lean towards...)',
    perExamNote: '1 ca thi CHỈ CÓ 1 ĐỀ Part 3 → Khung Q3 dùng Y HỆT Part 2 Q3, chỉ thay đúng 5 từ khóa tranh ở Q1!',
    fixedSkeleton:
      'Q1: Both pictures clearly illustrate two contrasting aspects of [[A: CHỦ ĐỀ CHUNG]]. // In the first image, / we can observe [[B: TRANH 1]], whereas the second image portrays [[C: TRANH 2]]. // The most striking difference between them is that / while the first setting feels [[D: TÍNH TỪ 1]], the second appears far more [[E: TÍNH TỪ 2]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.\nQ2: If I had to choose between the two, / I would definitely lean towards [[A: LỰA CHỌN]] rather than the other option. // The main reason is that [[B: LÝ DO TỪ CỤM LÕI]]. // For instance, [[C: VÍ DỤ VŨNG TÀU / CÔNG VIÊN / GIA ĐÌNH]]. // Therefore, it helps me strike a healthy work-life balance.\nQ3: (Dùng Y HỆT Khung Q3 của Part 2!)',
    b2Features: [
      'Cùng 1 bộ lợi ích B2 xoay vòng: "escape noisy urban pollution", "recharge my batteries", "strengthen family bonds", "strike a healthy work-life balance".',
    ],
  },
  {
    part: 'Part 4: 10 nhóm đề (29 đề) → CHỈ 2 SIÊU BÀI GỐC B2–C1 (1 Khung 120s)',
    time: '60s chuẩn bị + 120s nói (~210 từ)',
    b2Badge: 'B2–C1 Cố định 85% (Roller coaster of feelings + Turning point + Profound sense of)',
    perExamNote:
      'Tất cả 6 đề Công việc/Học tập dùng CHUNG 1 bộ từ vựng B2 (Gói 1: Dự án & APTIS B2). Tất cả 4 đề Du lịch/Cảm xúc dùng CHUNG 1 bộ từ vựng B2 (Gói 2: Chuyến đi Vũng Tàu). Thuộc đúng 2 gói là cân sạch Part 4!',
    fixedSkeleton:
      'I would like to share a truly memorable experience when [[1: CHỦ ĐỀ Q1]]. // It took place [[2: KHI NÀO]], at a time when [[3: TÌNH HUỐNG GÓI 1 HOẶC GÓI 2]]. // Because it was far from easy, I had to [[4: HÀNH ĐỘNG GÓI 1 HOẶC GÓI 2]], which turned out to be a real turning point for me. // When it comes to my emotions throughout that period, / I actually went through a roller coaster of feelings. // Beforehand, I felt quite [[5: CẢM XÚC TRƯỚC]] because I was unsure how things would unfold. // During the process, even though there were moments when I felt [[6: CẢM XÚC TRONG]], I forced myself to stay focused and determined. // Eventually, once everything was over, / I was overwhelmed by a profound sense of [[7: CẢM XÚC SAU]]. // Moving on to the final question, / from my perspective, [[8: Ý CHÍNH Q3]] plays a crucial role in personal growth for two key reasons. // First and foremost, it pushes people to [[9: LÝ DO 1]]. // On top of that, it [[10: LÝ DO 2]]. // All things considered, / this experience taught me a lasting lesson that I still carry with me today.',
    b2Features: [
      'Gói 1 (6 đề) lặp lại cùng bộ từ: "urgent project & APTIS B2 exam", "disciplined daily plan", "anxious & overwhelmed → relief & pride", "step out of our comfort zone", "build lasting resilience".',
      'Gói 2 (4 đề) lặp lại cùng bộ từ: "two-hour drive to Vung Tau with my five-member family & Phong", "mentally drained → renewal & heartfelt gratitude", "prevent burnout", "deepen family connections".',
    ],
  },
]

export const SPEAKING_RESCUE_PHRASES = [
  { label: 'Đổi 3 đầu câu Part 1 (trong 1 ca thi 3 câu)', phrase: 'Câu 1: When it comes to...  |  Câu 2: Speaking of...  |  Câu 3: Honestly, regarding...' },
  { label: 'Câu giờ 3 giây chuẩn B2', phrase: 'Well, that’s quite a thought-provoking question. Let me think for a second...' },
  { label: 'Bộ 2 lợi ích VẠN NĂNG cho mọi Q3 (P2, P3, P4)', phrase: 'First and foremost, it enables people to relieve stress and maintain well-being. On top of that, it strengthens social bonds and creates lasting memories.' },
  { label: 'Đoán khi ảnh mờ (P2–P3)', phrase: 'Judging from their casual outfits and warm expressions, they appear to be thoroughly enjoying themselves.' },
]

// 5 SUPER-CLUSTERS FOR ALL 22 SPEAKING PART 1 TOPICS (MINIMAL VARIANCE, IDENTICAL SHARED B2 VOCAB!)
export type P1ClusterId = 'C1' | 'C2' | 'C3' | 'C4' | 'C5'

export interface P1SuperCluster {
  id: P1ClusterId
  badge: string
  title: string
  subtitle: string
  sharedVocabPack: string[]
  sharedAction: string
  sharedBenefit: string
}

export const P1_SUPER_CLUSTERS: P1SuperCluster[] = [
  {
    id: 'C1',
    badge: 'SIÊU CỤM 1 (6 đề)',
    title: 'Gia đình 5 người, Ngôi nhà & Nhịp sống TP.HCM',
    subtitle: 'Family · Time for family · Place I live · Home · Typical day/Evening · Yesterday',
    sharedVocabPack: [
      'warm five-member household with {{family}}',
      'cozy house near a green neighborhood park in {{city}}',
      'share a warm dinner and walk in the neighborhood park for thirty minutes',
      'strengthens our family bond and helps me strike a healthy work-life balance',
    ],
    sharedAction: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    sharedBenefit: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 'C2',
    badge: 'SIÊU CỤM 2 (3 đề)',
    title: 'Công việc Văn phòng, Học Tiếng Anh & Áp lực',
    subtitle: 'Yourself/Job · Learning English · When you feel stressed',
    sharedVocabPack: [
      'demanding office role as {{job}} alongside my APTIS B2 exam',
      'manage tight deadlines and practice English aloud for thirty minutes every night',
      'boosts my self-confidence and unlocks broader career opportunities',
    ],
    sharedAction: 'manage my daily office tasks and practice English aloud for thirty minutes every night',
    sharedBenefit: 'boosts my self-confidence and unlocks broader career opportunities',
  },
  {
    id: 'C3',
    badge: 'SIÊU CỤM 3 (4 đề)',
    title: 'Thời tiết, Mùa hè, Chuyến đi Vũng Tàu & Ẩm thực',
    subtitle: 'Weather today · Favorite season · Favorite place/Holiday/Weekend · Food',
    sharedVocabPack: [
      'warm sunny weather with a refreshing coastal breeze',
      'two-hour drive from {{city}} to {{favoritePlace}} during my six-year-old son’s summer break',
      'swim at dawn, watch the sunrise, and savor fresh local seafood (hoặc a steaming bowl of Pho)',
      'helps our family beat the city heat and build unforgettable memories',
    ],
    sharedAction: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and savor fresh local food',
    sharedBenefit: 'helps our family beat the city heat and build unforgettable memories',
  },
  {
    id: 'C4',
    badge: 'SIÊU CỤM 4 (4 đề)',
    title: 'Bạn thân Phong, Âm nhạc, Thể thao & Phim/Sách',
    subtitle: 'Friends · Music · Sport/Hobbies · Films/Books/TV',
    sharedVocabPack: [
      'humorous and trustworthy best friend {{friendName}}',
      'soothing pop music · brisk walking · thrilling action films & personal-growth books',
      'enjoy it for thirty minutes after dinner or meet {{friendName}} on weekends',
      'instantly lifts my spirits and broadens my everyday perspective',
    ],
    sharedAction: 'enjoy it for thirty minutes after dinner or catch up with my close friend {{friendName}} on weekends',
    sharedBenefit: 'instantly lifts my spirits and broadens my everyday perspective',
  },
  {
    id: 'C5',
    badge: 'SIÊU CỤM 5 (5 đề)',
    title: 'Không gian Gọn gàng, Trang phục, Đường đi & Mở rộng',
    subtitle: 'Room at home · Exam room · Clothes · Route/Buses · Birthday/Animal/Email/Ads/Dance',
    sharedVocabPack: [
      'clean, tidy, and comfortable [bedroom / computer room / casual shirt & trousers / smooth thirty-minute route]',
      'keep things neat, practical, and well-organized in {{city}}',
      'keeps me calm, distraction-free, and well-prepared throughout the day',
    ],
    sharedAction: 'keep my daily routine neat, punctual, and well-organized in {{city}}',
    sharedBenefit: 'keeps me calm, distraction-free, and well-prepared throughout the day',
  },
]

export interface SpeakingP1SlotItem {
  id: number
  clusterId: P1ClusterId
  topicVi: string
  examQuestions: string
  hotDec2026?: boolean
  isPast?: boolean
  // Notice: C & D are NOW IDENTICAL across topics inside the same Super-Cluster, with only tiny [[swap]] words!
  slotA: string
  slotB: string
  slotC: string
  slotD: string
}

export const SPEAKING_P1_ALL_22: SpeakingP1SlotItem[] = [
  // ============ SIÊU CỤM 1 (6 ĐỀ — C & D GIỐNG NHAU 95%!) ============
  {
    id: 1,
    clusterId: 'C1',
    topicVi: '1. Gia đình / Thành viên gia đình',
    examQuestions: 'Tell me about your family / Describe a member in your family',
    hotDec2026: true,
    slotA: 'my family',
    slotB: 'I live in a warm five-member household with {{family}} in a cozy house in {{city}}',
    slotC: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotD: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 2,
    clusterId: 'C1',
    topicVi: '2. Thời gian cho gia đình',
    examQuestions: 'How much time do you spend with your family? / Time for family',
    slotA: 'spending time with my family',
    slotB: 'quality time with my warm five-member household ({{family}}) is my top priority',
    slotC: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotD: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 7,
    clusterId: 'C1',
    topicVi: '3. Nơi bạn sống / Quê hương',
    examQuestions: 'Tell me about the place you live in / Your hometown',
    hotDec2026: true,
    slotA: 'the place where I live',
    slotB: '{{city}} is a vibrant city where my five-member household lives in a cozy house near a green park',
    slotC: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotD: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 8,
    clusterId: 'C1',
    topicVi: '4. Ngôi nhà của bạn / Nhà mới mong muốn',
    examQuestions: 'Describe your home / House or flat? / What do you want in a new house?',
    slotA: 'my home',
    slotB: 'my five-member household lives in a cozy, well-lit house near a green neighborhood park in {{city}}',
    slotC: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotD: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 11,
    clusterId: 'C1',
    topicVi: '5. Ngày điển hình / Buổi tối thư giãn',
    examQuestions: 'Describe your typical day / How do you relax in the evening?',
    hotDec2026: true,
    slotA: 'my typical evening routine',
    slotB: 'my weekdays are busy at work, yet evenings in our cozy house with {{family}} are truly peaceful',
    slotC: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotD: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 12,
    clusterId: 'C1',
    topicVi: '6. Hôm qua / Tối qua bạn làm gì (Quá khứ)',
    examQuestions: 'What did you do yesterday / last night?',
    hotDec2026: true,
    isPast: true,
    slotA: 'what I did last night',
    slotB: 'yesterday was a productive workday followed by a peaceful evening in our cozy house with {{family}}',
    slotC: 'share a warm dinner with {{family}}, walk in our neighborhood park for thirty minutes, and review English',
    slotD: 'strengthened our family bond and helped me strike a healthy work-life balance',
  },

  // ============ SIÊU CỤM 2 (3 ĐỀ — CHUNG BỘ TỪ CÔNG VIỆC & APTIS B2!) ============
  {
    id: 3,
    clusterId: 'C2',
    topicVi: '7. Giới thiệu bản thân & Công việc',
    examQuestions: 'Tell me about yourself / Tell me about your job',
    slotA: 'my career',
    slotB: 'my name is {{name}} and I handle a demanding office role as {{job}} while preparing for APTIS B2',
    slotC: 'manage my tight deadlines efficiently and practice English aloud for thirty minutes every night',
    slotD: 'boosts my self-confidence and unlocks broader career opportunities',
  },
  {
    id: 4,
    clusterId: 'C2',
    topicVi: '8. Học Tiếng Anh (Lý do / Khó khăn / Lời khuyên)',
    examQuestions: 'Why are you learning English? / How long? / Difficulties & advice',
    slotA: 'learning English',
    slotB: 'preparing for the APTIS B2 certificate is vital for my demanding office role as {{job}}',
    slotC: 'manage my tight deadlines efficiently and practice English aloud for thirty minutes every night',
    slotD: 'boosts my self-confidence and unlocks broader career opportunities',
  },
  {
    id: 5,
    clusterId: 'C2',
    topicVi: '9. Khi nào bạn thấy căng thẳng (Stressed)',
    examQuestions: 'When do you feel stressed? / How do you cope with stress?',
    slotA: 'dealing with stress',
    slotB: 'I mainly feel stressed when balancing tight office deadlines as {{job}} alongside my APTIS B2 exam',
    slotC: 'walk in our neighborhood park for thirty minutes to clear my head before practicing English calmly',
    slotD: 'boosts my self-confidence and helps me stay productive under pressure',
  },

  // ============ SIÊU CỤM 3 (4 ĐỀ — CHUNG BỘ TỪ THỜI TIẾT, MÙA HÈ, VŨNG TÀU & ẨM THỰC!) ============
  {
    id: 13,
    clusterId: 'C3',
    topicVi: '10. Thời tiết hôm nay',
    examQuestions: 'What is the weather like today?',
    hotDec2026: true,
    slotA: 'today’s weather',
    slotB: 'it is warm and sunny with a refreshing breeze, reminding me of summer trips to {{favoritePlace}}',
    slotC: 'enjoy outdoor walks with {{family}} or drive two hours to {{favoritePlace}} on sunny weekends',
    slotD: 'helps our family beat the city heat and build unforgettable memories',
  },
  {
    id: 14,
    clusterId: 'C3',
    topicVi: '11. Mùa yêu thích trong năm',
    examQuestions: 'What is your favorite season? Why?',
    slotA: 'my favorite season of the year',
    slotB: 'summer is my top choice thanks to the warm sunny weather and my six-year-old son’s school break',
    slotC: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and savor fresh seafood',
    slotD: 'helps our family beat the city heat and build unforgettable memories',
  },
  {
    id: 17,
    clusterId: 'C3',
    topicVi: '12. Nơi yêu thích / Kỳ nghỉ tuyệt nhất / Du lịch / Cuối tuần',
    examQuestions: 'Favorite place / Best holiday / Why like traveling / Weekend activities',
    hotDec2026: true,
    slotA: 'my favorite holiday destination',
    slotB: '{{favoritePlace}} is a sunny coastal city just a two-hour drive from {{city}} with a refreshing ocean breeze',
    slotC: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn, watch the sunrise, and savor fresh seafood',
    slotD: 'helps our family beat the city heat and build unforgettable memories',
  },
  {
    id: 18,
    clusterId: 'C3',
    topicVi: '13. Ẩm thực đất nước bạn (Food)',
    examQuestions: 'What is the food like in your country?',
    slotA: 'traditional food in my country',
    slotB: 'Vietnamese cuisine is fresh and flavorful, especially beef Pho in {{city}} and coastal seafood in {{favoritePlace}}',
    slotC: 'savor a steaming bowl of Pho with {{family}} on weekends or fresh seafood on our coastal trips',
    slotD: 'gives me cultural pride and helps our family build unforgettable memories',
  },

  // ============ SIÊU CỤM 4 (4 ĐỀ — CHUNG BỘ TỪ BẠN PHONG & SỞ THÍCH!) ============
  {
    id: 6,
    clusterId: 'C4',
    topicVi: '14. Bạn bè / Bạn thân',
    examQuestions: 'Tell me about your friends / What do you do with your friends?',
    hotDec2026: true,
    slotA: 'my close friends',
    slotB: 'my best friend {{friendName}} is an incredibly humorous and trustworthy companion',
    slotC: 'catch up with {{friendName}} on weekends for coffee, thrilling films, or watching football',
    slotD: 'instantly lifts my spirits and broadens my everyday perspective',
  },
  {
    id: 19,
    clusterId: 'C4',
    topicVi: '15. Âm nhạc (Music)',
    examQuestions: 'What is your favorite music? / When & where do you listen?',
    slotA: 'my taste in music',
    slotB: 'I am particularly drawn to soothing pop and acoustic playlists on my phone',
    slotC: 'listen to soothing music for thirty minutes after dinner or share favorite songs with {{friendName}}',
    slotD: 'instantly lifts my spirits and broadens my everyday perspective',
  },
  {
    id: 20,
    clusterId: 'C4',
    topicVi: '16. Thể thao & Sở thích (Sport / Hobbies)',
    examQuestions: 'What sport do you like? / Popular sport / Hobbies',
    hotDec2026: true,
    slotA: 'sports and hobbies',
    slotB: 'brisk walking is my favorite daily exercise, while football is the most popular sport in Vietnam',
    slotC: 'walk briskly for thirty minutes after dinner and watch exciting football matches with {{friendName}} on weekends',
    slotD: 'instantly lifts my spirits and boosts my physical endurance',
  },
  {
    id: 21,
    clusterId: 'C4',
    topicVi: '17. Phim ảnh / Diễn viên / Sách / TV Show',
    examQuestions: 'Favorite film / Film star / Last time at cinema / Favorite book / TV show',
    hotDec2026: true,
    slotA: 'films and books',
    slotB: 'I love thrilling action films with clever plots as well as practical personal-growth books',
    slotC: 'read ten pages of a good book after dinner or catch a thrilling movie with {{friendName}} on weekends',
    slotD: 'instantly lifts my spirits and broadens my everyday perspective',
  },

  // ============ SIÊU CỤM 5 (5 ĐỀ — CHUNG BỘ TỪ GỌN GÀNG, THOẢI MÁI, ĐÚNG GIỜ!) ============
  {
    id: 9,
    clusterId: 'C5',
    topicVi: '18. Căn phòng ở nhà của bạn',
    examQuestions: 'Describe your room at home / What would you like to change?',
    slotA: 'my bedroom at home',
    slotB: 'it is a clean, tidy, and comfortable space with bright natural light and a neat study desk',
    slotC: 'keep my room neat and well-organized so I can read and review English calmly every night',
    slotD: 'keeps me calm, distraction-free, and well-prepared throughout the day',
  },
  {
    id: 10,
    clusterId: 'C5',
    topicVi: '19. Căn phòng bạn ĐANG NGỒI (Phòng thi!)',
    examQuestions: 'Describe the room you are in right now',
    hotDec2026: true,
    slotA: 'the room I am currently in',
    slotB: 'it is a clean, tidy, and comfortable computer testing room with bright lights and cool air conditioning',
    slotC: 'sit neatly at my desk with headphones and stay completely focused on each exam question',
    slotD: 'keeps me calm, distraction-free, and well-prepared throughout the test',
  },
  {
    id: 15,
    clusterId: 'C5',
    topicVi: '20. Quần áo đang mặc / Phong cách ăn mặc',
    examQuestions: 'Describe the clothes you are wearing / Favorite clothes / Uniform',
    slotA: 'the outfit I am wearing',
    slotB: 'I prefer clean, tidy, and comfortable cotton clothes — a simple shirt, neat trousers, and sneakers',
    slotC: 'choose neat, practical outfits that fit both my office job and the warm climate in {{city}}',
    slotD: 'keeps me calm, confident, and comfortable throughout the day',
  },
  {
    id: 16,
    clusterId: 'C5',
    topicVi: '21. Đường đến phòng thi / Xe buýt / Đi lại',
    examQuestions: 'Route you took to get here / Best way to travel / Buses',
    isPast: true,
    slotA: 'the route I took to get here',
    slotB: 'it was a smooth, comfortable thirty-minute ride along the main avenue ahead of rush hour in {{city}}',
    slotC: 'leave early to stay punctual, and on normal days I also support clean public buses to ease traffic',
    slotD: 'kept me calm, stress-free, and well-prepared for the exam',
  },
  {
    id: 22,
    clusterId: 'C5',
    topicVi: '22. Sinh nhật / Động vật / Email / Quảng cáo / Khiêu vũ',
    examQuestions: 'Birthday · Animal · Email · Advertisements · Dancing (chỉ đổi cụm trong ngoặc)',
    slotA: 'everyday topics like [my birthday / animals / email / ads / dancing]',
    slotB: '[a cozy family dinner / loyal dogs / fast daily work emails / short useful ads / lively traditional dance] is practical and enjoyable',
    slotC: 'keep it simple, neat, and meaningful with {{family}} and {{friendName}} in {{city}}',
    slotD: 'keeps me calm, happy, and well-connected throughout the day',
  },
]

export function buildP1Template(item: SpeakingP1SlotItem, opener = 'When it comes to'): string {
  const actionLead = item.isPast
    ? 'Even though I had a pretty hectic schedule as {{job}} in {{city}}, / I still managed to '
    : 'Even though I have a pretty hectic schedule as {{job}} in {{city}}, / I always make time to '
  const closingLead = item.isPast
    ? 'What I appreciated most about it was that / it not only helped me unwind and recharge my batteries, / but also '
    : 'What I appreciate most about it is that / it not only helps me unwind and recharge my batteries, / but also '

  return `${opener} [[${item.slotA}]], / I would say that [[${item.slotB}]], / which is something I genuinely value in my daily life. // ${actionLead}[[${item.slotC}]]. // ${closingLead}[[${item.slotD}]].`
}

// PART 2 & 3 PICTURES — GROUPED INTO 3 SHARED-VOCAB CLUSTERS WITH IDENTICAL Q3 BACKBONE!
export interface SpeakingPictureDrill {
  id: string
  part: 'Part 2' | 'Part 3'
  clusterTag: 'Cụm Thiên nhiên & Di chuyển' | 'Cụm Gia đình & Sinh hoạt' | 'Cụm Công việc & Cân bằng'
  title: string
  hotDate: string
  q1Prompt: string
  q1Template: string
  q2Prompt: string
  q2Template: string
  q3Prompt: string
  q3Template: string
}

export const SPEAKING_PICTURE_DRILLS: SpeakingPictureDrill[] = [
  // CỤM GIA ĐÌNH & SINH HOẠT (3 đề dùng chung 1 bộ từ vựng ấm cúng + gắn kết gia đình!)
  {
    id: 'pic-couple-frame',
    part: 'Part 2',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'Cặp đôi treo tranh lên tường / Dọn nhà mới',
    hotDate: 'HOT 19/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing that catches my eye is [[a young couple hanging a framed picture]] in [[a cozy, bright living room]]. // Judging from their casual outfits and warm expressions, / they appear to be [[cheerful and cooperative]] while [[checking if the frame is straight]]. // In the background, / I can also notice [[tidy furniture and soft natural light]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.',
    q2Prompt: 'Tell me about the last time you decorated or cleaned your home.',
    q2Template:
      'Speaking from my own experience, / the most memorable time I [[decorated our cozy house]] was [[last month]] together with [[{{family}}]]. // Even though I had been quite exhausted from my hectic office work in {{city}}, / [[we tidied the living room and hung photos from our summer trip to {{favoritePlace}}]]. // What made it truly unforgettable was that / it not only helped me unwind and recharge my batteries, / but also left me feeling completely refreshed and grateful.',
    q3Prompt: 'Why do people enjoy decorating their living space?',
    q3Template:
      'From my perspective, / [[decorating a cozy home]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[unwind after hectic workdays and maintain mental well-being]], which is essential for a healthy lifestyle. // On top of that, / it encourages families to [[spend quality time together and build lasting memories]], thereby strengthening family bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-mom-bike',
    part: 'Part 2',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'Mẹ dạy con tập đi xe đạp',
    hotDate: 'HOT 16/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing that catches my eye is [[a mother teaching her young child to ride a bike]] in [[a green neighborhood park]]. // Judging from their casual outfits and warm expressions, / they appear to be [[cheerful and cooperative]] while [[the mother gently holds the seat for balance]]. // In the background, / I can also notice [[shady trees and warm sunny weather]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.',
    q2Prompt: 'Tell me about a skill you learned or practiced recently.',
    q2Template:
      'Speaking from my own experience, / the most memorable time I [[practiced a new skill]] was [[over the past few months]] together with [[my close friend {{friendName}}]]. // Even though I had been quite exhausted from my hectic office work in {{city}}, / [[I practiced speaking English aloud every night to prepare for APTIS B2]]. // What made it truly unforgettable was that / it not only boosted my self-confidence, / but also left me feeling completely proud and grateful.',
    q3Prompt: 'Why is it important for parents to spend outdoor time with children?',
    q3Template:
      'From my perspective, / [[outdoor family time]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables children to [[stay physically active away from digital screens and maintain well-being]], which is essential for a healthy lifestyle. // On top of that, / it encourages families to [[spend quality time together and build lasting memories]], thereby strengthening family bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-cook-alone-together',
    part: 'Part 3',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'So sánh: Nấu ăn một mình vs Gia đình nấu ăn / Picnic',
    hotDate: 'HOT 12/12 & 16/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[preparing daily meals]]. // In the first image, / we can observe [[a woman cooking quietly alone in a tidy kitchen]], whereas the second image portrays [[a cheerful family cooking and laughing together]]. // The most striking difference between them is that / while the first setting feels [[calm and independent]], the second appears far more [[warm and collaborative]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Do you prefer cooking alone or with others?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[cooking together with {{family}}]] rather than the other option. // The main reason is that [[sharing tasks turns daily routines into joyful quality time]]. // For instance, [[every evening in {{city}}, we share a warm dinner and talk about our day]]. // Therefore, it helps me strike a healthy work-life balance.',
    q3Prompt: 'Is learning to cook important for young people?',
    q3Template:
      'From my perspective, / [[learning to cook]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[eat healthier food, save money, and maintain well-being]], which is essential for a healthy lifestyle. // On top of that, / it encourages families to [[spend quality time together and build lasting memories]], thereby strengthening family bonds. // All things considered, / its long-term benefits are undeniable.',
  },

  // CỤM THIÊN NHIÊN & DI CHUYỂN (4 đề dùng chung 1 bộ từ vựng Vũng Tàu / thiên nhiên / không khí trong lành!)
  {
    id: 'pic-train-bus',
    part: 'Part 2',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'Hai người phụ nữ trên tàu lửa / Cô gái trên xe du lịch',
    hotDate: 'HOT 14/12 & 20/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing that catches my eye is [[two smiling women sitting side by side]] in [[a comfortable passenger train]]. // Judging from their warm outfits and bright expressions, / they appear to be [[relaxed and excited]] while [[chatting happily on their trip]]. // In the background, / I can also notice [[scenic green views outside the window]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.',
    q2Prompt: 'Tell me about the last time you traveled somewhere.',
    q2Template:
      'Speaking from my own experience, / the most memorable time I [[took a holiday trip]] was [[last summer]] together with [[{{family}}]]. // Even though I had been quite exhausted from my hectic office work in {{city}}, / [[we drove two hours to {{favoritePlace}}, swam at dawn, and savored fresh local seafood]]. // What made it truly unforgettable was that / it not only helped me unwind and recharge my batteries, / but also left me feeling completely refreshed and grateful.',
    q3Prompt: 'Why do people enjoy traveling together rather than alone?',
    q3Template:
      'From my perspective, / [[traveling together]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[escape noisy urban life, share expenses, and recharge their batteries]], which is essential for maintaining well-being. // On top of that, / it encourages loved ones to [[share scenic views and joyful moments]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-mountain-beach',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Leo núi vs Bãi biển',
    hotDate: 'HOT 20/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[enjoying outdoor holidays in nature]]. // In the first image, / we can observe [[hikers climbing a rocky mountain trail with backpacks]], whereas the second image portrays [[people unwinding on a sunny sandy beach by blue water]]. // The most striking difference between them is that / while the first setting feels [[adventurous and demanding]], the second appears far more [[peaceful and refreshing]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Which place would you prefer to visit and why?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[visiting the sunny beach]] rather than the other option. // The main reason is that [[the refreshing coastal breeze helps us beat the city heat and suits my five-member family]]. // For instance, [[every summer we drive two hours to {{favoritePlace}} so my six-year-old son can swim safely and enjoy fresh seafood]]. // Therefore, it helps me strike a healthy work-life balance.',
    q3Prompt: 'Why are people so attracted to natural beauty?',
    q3Template:
      'From my perspective, / [[natural beauty]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[escape noisy urban pollution and recharge their batteries]], which is essential for maintaining well-being. // On top of that, / it encourages loved ones to [[slow down and share joyful outdoor moments]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-trash-trees',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Nhặt rác vs Trồng cây bảo vệ môi trường',
    hotDate: 'HOT 19/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[protecting the environment]]. // In the first image, / we can observe [[volunteers picking up plastic trash into bags]], whereas the second image portrays [[people planting young green trees in the soil]]. // The most striking difference between them is that / while the first setting feels [[immediate and restorative]], the second appears far more [[sustainable and forward-looking]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in contributing positively.',
    q2Prompt: 'Which activity do you think is more useful?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[planting young green trees]] rather than the other option. // The main reason is that [[trees provide lasting shade and fresh air to beat the city heat]]. // For instance, [[I love walking under the shady trees in our neighborhood park in {{city}} every evening]]. // Therefore, it creates a much deeper long-term impact.',
    q3Prompt: 'What are the benefits of planting trees in cities?',
    q3Template:
      'From my perspective, / [[planting urban trees]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables cities to [[cut urban pollution, cool the climate, and protect public well-being]], which is essential for a healthy lifestyle. // On top of that, / it encourages residents to [[walk outdoors and connect in green parks]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-car-train',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Đi Ô tô vs Đi Tàu hỏa',
    hotDate: 'HOT 07/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[traveling between cities]]. // In the first image, / we can observe [[a family traveling inside a private car]], whereas the second image portrays [[passengers relaxing comfortably on a modern train]]. // The most striking difference between them is that / while the first setting feels [[private and flexible]], the second appears far more [[spacious and stress-free]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Which means of transport do you prefer for long trips?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[driving a private car for short coastal trips]] rather than the other option. // The main reason is that [[it gives total flexibility for my parents and six-year-old son]]. // For instance, [[our two-hour drive from {{city}} to {{favoritePlace}} is always smooth and comfortable]]. // Therefore, it suits my family’s lifestyle much better.',
    q3Prompt: 'How can cities encourage more people to use public transport?',
    q3Template:
      'From my perspective, / [[promoting public transport]] plays a vital role in modern life for two compelling reasons. // First and foremost, / making trains and buses [[punctual and affordable helps cut urban pollution and ease traffic]], which is essential for public well-being. // On top of that, / it encourages commuters to [[relax without driving stress]], thereby improving daily quality of life. // All things considered, / its long-term benefits are undeniable.',
  },

  // CỤM CÔNG VIỆC & CÂN BẰNG
  {
    id: 'pic-farm-office',
    part: 'Part 3',
    clusterTag: 'Cụm Công việc & Cân bằng',
    title: 'So sánh: Làm việc ở Nông trại vs Văn phòng',
    hotDate: 'HOT 14/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[working environments]]. // In the first image, / we can observe [[a smiling woman tending plants outdoors on a sunny farm]], whereas the second image portrays [[a man in formal clothes focusing deeply on a computer at an office desk]]. // The most striking difference between them is that / while the first setting feels [[active and close to nature]], the second appears far more [[structured and indoor-focused]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Where would you prefer to work, indoors or outdoors?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[a balanced office role with daily outdoor breaks]] rather than working purely outdoors. // The main reason is that [[working as {{job}} provides comfortable air conditioning and stable hours, while fresh air clears my mind]]. // For instance, [[I balance my indoor desk job by walking in our neighborhood park for thirty minutes every evening]]. // Therefore, it helps me strike a healthy work-life balance.',
    q3Prompt: 'Why do many people prefer working outdoors nowadays?',
    q3Template:
      'From my perspective, / [[working outdoors]] appeals to modern workers for two compelling reasons. // First and foremost, / it enables people to [[avoid staring at screens all day and breathe fresh air]], which is essential for maintaining well-being. // On top of that, / it encourages individuals to [[stay physically active and escape repetitive routines]], thereby boosting motivation. // All things considered, / its long-term benefits are undeniable.',
  },
]

// PART 4: ONLY 2 SUPER-PACKS (GÓI 1: CÔNG SỞ–APTIS · GÓI 2: CHUYẾN ĐI VŨNG TÀU) — 85–90% SHARED VOCAB WITHIN EACH PACK!
export interface P4SuperPackInfo {
  chapter: 'work' | 'trip'
  title: string
  coversCount: string
  sharedVocab: string[]
}

export const P4_SUPER_PACKS: P4SuperPackInfo[] = [
  {
    chapter: 'work',
    title: 'SIÊU GÓI 1: Dự án Công sở & Thi APTIS B2 (6 nhóm đề → 1 bộ từ vựng!)',
    coversCount: 'Thử thách · Thành tựu · Học kỹ năng mới · Chọn lựa · Giúp bạn · Làm việc nhóm · Vội vã · Đặt câu hỏi',
    sharedVocab: [
      'urgent office project as {{job}} alongside my APTIS B2 exam',
      'create a disciplined daily plan and collaborate with {{friendName}} and colleagues',
      'anxious & overwhelmed → mentally exhausted → relief & genuine pride',
      'step out of their comfort zone · build lasting resilience & mutual trust',
    ],
  },
  {
    chapter: 'trip',
    title: 'SIÊU GÓI 2: Chuyến đi Vũng Tàu cùng Gia đình & Phong (4 nhóm đề → 1 bộ từ vựng!)',
    coversCount: 'Thư giãn · Du lịch · Thể thao mạo hiểm · Tiết kiệm / Hoãn mua · Quà tặng · Cười lớn · Nghệ thuật · Lịch sự',
    sharedVocab: [
      'two-hour drive from {{city}} to {{favoritePlace}} with {{family}} and {{friendName}}',
      'put an expensive watch on hold · try sea kayaking · visit an art hall & enjoy fresh seafood',
      'mentally drained → thrilled / deeply amused → renewal & heartfelt gratitude',
      'prevent burnout & restore energy · deepen family connections & lasting memories',
    ],
  },
]

export interface SpeakingP4Topic {
  id: string
  title: string
  hotDec2026?: boolean
  chapter: 'work' | 'trip'
  q1: string
  q2: string
  q3: string
  slotTopic: string
  slotWhen: string
  slotSituation: string
  slotAction: string
  slotFeelBefore: string
  slotFeelDuring: string
  slotFeelAfter: string
  slotQ3Idea: string
  slotReason1: string
  slotReason2: string
}

export const SPEAKING_P4_TOPICS: SpeakingP4Topic[] = [
  // ============ SIÊU GÓI 1 (6 NHÓM ĐỀ — DÙNG CHUNG 1 LÕI TỪ VỰNG!) ============
  {
    id: 'p4-challenge',
    title: '1. Vượt qua thử thách / Đạt thành tựu / Nỗ lực',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you faced a difficult challenge or achieved something important.',
    q2: 'How did you feel before and after overcoming it?',
    q3: 'How can people benefit from difficult challenges?',
    slotTopic: 'I faced a demanding challenge and achieved an important goal',
    slotWhen: 'a few months ago',
    slotSituation: 'I had to complete an urgent office project as {{job}} alongside preparing for my APTIS B2 exam',
    slotAction: 'create a disciplined daily plan, cut down on social media, and practice English every night',
    slotFeelBefore: 'anxious and overwhelmed',
    slotFeelDuring: 'mentally exhausted',
    slotFeelAfter: 'relief and genuine pride',
    slotQ3Idea: 'overcoming difficult challenges',
    slotReason1: 'step out of their comfort zone and discover hidden strengths',
    slotReason2: 'builds lasting resilience and self-confidence for future goals',
  },
  {
    id: 'p4-new-skill',
    title: '2. Học một kỹ năng mới (Learn a new skill)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you learned a new skill.',
    q2: 'How did you feel during the learning process?',
    q3: 'Why is lifelong learning important for adults?',
    slotTopic: 'I learned a valuable new skill — fluent English speaking',
    slotWhen: 'a few months ago',
    slotSituation: 'I had to complete an urgent office project as {{job}} alongside preparing for my APTIS B2 exam',
    slotAction: 'create a disciplined daily plan and rehearse speaking aloud every night with my close friend {{friendName}}',
    slotFeelBefore: 'anxious and overwhelmed',
    slotFeelDuring: 'mentally exhausted whenever I forgot words',
    slotFeelAfter: 'relief and genuine pride',
    slotQ3Idea: 'learning new skills throughout life',
    slotReason1: 'step out of their comfort zone and unlock broader career opportunities',
    slotReason2: 'builds lasting resilience and self-confidence at every age',
  },
  {
    id: 'p4-choices',
    title: '3. Đưa ra một lựa chọn khó (Making choices)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you had to make a difficult choice.',
    q2: 'How did you feel before and after making it?',
    q3: 'Why do people find making decisions difficult?',
    slotTopic: 'I had to make a tough personal choice',
    slotWhen: 'a few months ago',
    slotSituation: 'I was torn between resting after my urgent office project as {{job}} or studying evenings for my APTIS B2 exam',
    slotAction: 'weigh up the pros and cons, create a disciplined weekday study plan, and keep weekends strictly for {{family}}',
    slotFeelBefore: 'anxious and overwhelmed',
    slotFeelDuring: 'mentally exhausted and uncertain',
    slotFeelAfter: 'relief and genuine pride',
    slotQ3Idea: 'making thoughtful decisions',
    slotReason1: 'clarify their true priorities instead of scattering energy',
    slotReason2: 'builds lasting confidence and prevents future regret',
  },
  {
    id: 'p4-help-friend',
    title: '4. Giúp đỡ một người bạn / Chia sẻ tài sản',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you helped a friend or shared something valuable.',
    q2: 'How did you feel afterwards?',
    q3: 'Why is helping each other important in society?',
    slotTopic: 'I lent a helping hand to my close friend {{friendName}}',
    slotWhen: 'last month',
    slotSituation: 'his laptop crashed right before an urgent office presentation while I was also busy as {{job}}',
    slotAction: 'lend him my spare laptop and spend an evening helping him refine his slides with a clear plan',
    slotFeelBefore: 'anxious about the tight deadline',
    slotFeelDuring: 'mentally tired yet purposeful',
    slotFeelAfter: 'relief and genuine pride',
    slotQ3Idea: 'supporting one another',
    slotReason1: 'relieve overwhelming stress for friends facing sudden obstacles',
    slotReason2: 'builds lasting mutual trust and inspires a culture of kindness',
  },
  {
    id: 'p4-teamwork',
    title: '5. Làm việc nhóm / Khác thế hệ / Nhận feedback tốt',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you worked in a team (or received positive feedback).',
    q2: 'How did you feel about working together?',
    q3: 'What are the benefits of teamwork across generations?',
    slotTopic: 'I collaborated with a multi-generational team and earned great feedback',
    slotWhen: 'last month',
    slotSituation: 'I worked on an urgent office project as {{job}} with both experienced senior staff and creative young colleagues',
    slotAction: 'create a clear plan so senior wisdom and young tech skills complemented each other seamlessly',
    slotFeelBefore: 'anxious about different working styles',
    slotFeelDuring: 'challenged yet strongly motivated',
    slotFeelAfter: 'relief and genuine pride',
    slotQ3Idea: 'teamwork across different age groups',
    slotReason1: 'step out of narrow habits by blending experience with fresh ideas',
    slotReason2: 'builds lasting mutual respect and professional confidence',
  },
  {
    id: 'p4-hurry-question',
    title: '6. Một lần vội vã / Đặt câu hỏi khó / Thay đổi thói quen',
    chapter: 'work',
    q1: 'Tell me about a time you were in a hurry / asked a difficult question / changed a habit.',
    q2: 'How did you feel before and after?',
    q3: 'Why are time management and honest communication important?',
    slotTopic: 'I was pressed for time and changed my daily habit',
    slotWhen: 'last month',
    slotSituation: 'traffic almost made me late for an urgent office project meeting where I also had to ask my boss a tough question',
    slotAction: 'stay calm, ask clearly for clarification, and create a disciplined habit of waking up thirty minutes earlier',
    slotFeelBefore: 'anxious and panicked',
    slotFeelDuring: 'hesitant for a brief moment',
    slotFeelAfter: 'relief and genuine pride',
    slotQ3Idea: 'proactive time management and honest communication',
    slotReason1: 'eliminate unnecessary stress and keep work running smoothly',
    slotReason2: 'builds lasting professional trust and self-discipline',
  },

  // ============ SIÊU GÓI 2 (4 NHÓM ĐỀ — DÙNG CHUNG 1 LÕI CHUYẾN ĐI VŨNG TÀU!) ============
  {
    id: 'p4-relax',
    title: '7. Một lần thư giãn / Du lịch / Hòa mình vào thiên nhiên',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you felt truly relaxed or took a memorable trip.',
    q2: 'How did you feel before and after?',
    q3: 'Why is taking regular breaks in nature important?',
    slotTopic: 'I escaped daily stress and felt thoroughly refreshed',
    slotWhen: 'last summer',
    slotSituation: 'I took a two-hour drive from {{city}} to {{favoritePlace}} with {{family}} and {{friendName}} right after a hectic work period',
    slotAction: 'switch off work notifications, swim at dawn, and savor fresh local seafood by the ocean',
    slotFeelBefore: 'mentally drained from hectic workweeks',
    slotFeelDuring: 'completely peaceful in the refreshing coastal breeze',
    slotFeelAfter: 'renewal and heartfelt gratitude',
    slotQ3Idea: 'taking regular breaks close to nature',
    slotReason1: 'prevent burnout and restore both physical and emotional energy',
    slotReason2: 'deepens family connections and creates lasting memories',
  },
  {
    id: 'p4-extreme',
    title: '8. Trò chơi / Thể thao mạo hiểm (Extreme sport / Skydiving)',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you tried an exciting or adventurous activity.',
    q2: 'How did you feel before and after trying it?',
    q3: 'Why do some people enjoy extreme sports?',
    slotTopic: 'I stepped out of my comfort zone to try sea kayaking',
    slotWhen: 'last summer',
    slotSituation: 'we took a two-hour drive to {{favoritePlace}} with {{family}} and {{friendName}}, who persuaded me to try paddling over open waves',
    slotAction: 'follow the safety instructor carefully, secure my life jacket, and paddle steadily with {{friendName}}',
    slotFeelBefore: 'apprehensive about losing my balance',
    slotFeelDuring: 'thrilled by an unforgettable adrenaline rush',
    slotFeelAfter: 'pride, renewal, and heartfelt gratitude',
    slotQ3Idea: 'safely embracing adventurous activities',
    slotReason1: 'prevent boredom and restore fresh energy away from city routines',
    slotReason2: 'boosts courage and creates lasting memories with friends',
  },
  {
    id: 'p4-save-money',
    title: '9. Tiết kiệm tiền / Muốn mua món đắt nhưng tạm hoãn',
    chapter: 'trip',
    q1: 'Tell me about a time you saved money (or postponed buying something expensive).',
    q2: 'How did you feel during the process and afterwards?',
    q3: 'Why is smart financial planning important?',
    slotTopic: 'I put an expensive watch on hold to save for our family holiday',
    slotWhen: 'earlier this year',
    slotSituation: 'I wanted a luxury gadget yet prioritized funding our two-hour coastal trip to {{favoritePlace}} for {{family}}',
    slotAction: 'stick to a disciplined monthly budget, eat home-cooked dinners, and put money aside every payday',
    slotFeelBefore: 'impatient and slightly disappointed',
    slotFeelDuring: 'disciplined yet excited for the trip',
    slotFeelAfter: 'pride and heartfelt gratitude seeing my family smile',
    slotQ3Idea: 'smart personal financial planning',
    slotReason1: 'prevent financial stress and stay prepared for unexpected emergencies',
    slotReason2: 'directs savings toward shared experiences that deepen family connections',
  },
  {
    id: 'p4-gift-art-politeness',
    title: '10. Nhận quà / Cười lớn / Triển lãm tranh / Phép lịch sự / Người nước ngoài',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you received a gift / visited an exhibition / met an impolite person or foreigner.',
    q2: 'How did you feel at that moment?',
    q3: 'Why do kindness, culture, and politeness matter in daily life?',
    slotTopic: 'I experienced a memorable mix of culture, politeness, and laughter',
    slotWhen: 'during our summer trip to {{favoritePlace}}',
    slotSituation: 'we visited a local art hall with {{family}} and {{friendName}}, politely handled a queue-jumper while helping a foreign tourist, and later {{friendName}} gifted me a thoughtful book over a hilarious seafood dinner',
    slotAction: 'keep my composure politely in public, assist the visitor warmly, and laugh out loud sharing old stories',
    slotFeelBefore: 'mentally tired from traveling',
    slotFeelDuring: 'initially surprised, then fascinated and deeply amused',
    slotFeelAfter: 'warmth and heartfelt gratitude',
    slotQ3Idea: 'everyday politeness, cultural curiosity, and thoughtful gestures',
    slotReason1: 'prevent needless conflict and create a warm atmosphere for locals and visitors',
    slotReason2: 'deepens friendships and creates lasting memories that outlast material items',
  },
]

export function buildP4Template(t: SpeakingP4Topic): string {
  return `I would like to share a truly memorable experience when [[${t.slotTopic}]]. // It took place [[${t.slotWhen}]], at a time when [[${t.slotSituation}]]. // Because it was far from easy, I had to [[${t.slotAction}]], which turned out to be a real turning point for me.\n\nWhen it comes to my emotions throughout that period, / I actually went through a roller coaster of feelings. // Beforehand, I felt quite [[${t.slotFeelBefore}]] because I was unsure how things would unfold. // During the process, even though there were moments when I felt [[${t.slotFeelDuring}]], I forced myself to stay focused and determined. // Eventually, once everything was over, / I was overwhelmed by a profound sense of [[${t.slotFeelAfter}]].\n\nMoving on to the final question, / from my perspective, [[${t.slotQ3Idea}]] plays a crucial role in personal growth for two key reasons. // First and foremost, it pushes people to [[${t.slotReason1}]]. // On top of that, it [[${t.slotReason2}]]. // All things considered, / this experience taught me a lasting lesson that I still carry with me today.`
}
