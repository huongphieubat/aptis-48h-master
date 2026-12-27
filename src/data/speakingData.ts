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
    part: 'Part 1: 22 đề → 5 Siêu Cụm · Mã hóa thống nhất [T] → [C] → [V] → [B]',
    time: '3 câu × 30 giây (~68 từ/câu)',
    b2Badge: 'B2+ Chuẩn ngữ pháp nội tại: [C] luôn = [Adj B2 + Chủ ngữ chứa T] + is/was + [Bổ ngữ]',
    perExamNote:
      'Gặp bất kỳ đề nào (kể cả đề lạ): rút [T] từ câu hỏi → biến [T] thành chủ ngữ của [C] kèm tính từ B2 + is/was → thả [V] (V1 hành động của cụm) → chốt [B] (V-s/es lợi ích của cụm)!',
    fixedSkeleton:
      'When it comes to [[T:Từ khóa chủ đề (N / V-ing)]], / I would say that [[C:Adj B2 + Chủ ngữ chứa T + is/was + Bổ ngữ B2]], / which is something I genuinely value in my daily life. // Even though I have a pretty hectic schedule as {{job}} in {{city}}, / I always make time to [[V:V1 hành động lõi của cụm]]. // What I appreciate most about it is that / it not only helps me unwind and recharge my batteries, / but also [[B:V-s/es lợi ích lõi của cụm]].',
    b2Features: [
      '[T] rút thẳng từ câu hỏi → KHÔNG bao giờ lạc đề!',
      '[C] thống nhất 100% logic: Chủ ngữ chứa [T] + Tính từ B2 + to be (is/was/are) + Bổ ngữ định nghĩa.',
      '[V] luôn là động từ nguyên mẫu V1 · [B] luôn là động từ chia ngôi thứ 3 (V-s/es) hoặc V-ed nếu quá khứ.',
    ],
  },
  {
    part: 'Part 2: Tả 1 tranh + 2 câu phụ · Mã hóa [V] [W] [E] → [T] [B]',
    time: '3 câu × 45 giây (~90 từ/câu)',
    b2Badge: 'B2+ Cố định (Judging from + Relative clause + First and foremost + On top of that)',
    perExamNote: '1 ca thi CHỈ CÓ 1 ĐỀ Part 2 → Học đúng 1 khung Q1–Q2–Q3; Q3 dùng Y HỆT cho cả Part 2 và Part 3!',
    fixedSkeleton:
      'Q1: Looking closely at this picture, / the first thing that catches my eye is [[V:Ai + đang V-ing gì]] in [[W:Địa điểm]]. // Judging from their casual outfits and warm expressions, / they appear to be [[E:Tính từ trạng thái]] while [[V:Hành động phụ V-ing]]. // In the background, / I can also notice [[W:Bối cảnh / Thời tiết]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.\nQ2: Speaking from my own experience, / the most memorable time I [[V:Động từ quá khứ từ đề Q2]] was [[W:Khi nào + Với ai]]. // Even though I had been quite exhausted from my hectic office work in {{city}}, / [[C:Câu chi tiết chuyện thật]]. // What made it truly unforgettable was that / it not only helped me unwind and recharge my batteries, / but also left me feeling completely [[E:Tính từ cảm xúc B2]].\nQ3: From my perspective, / [[T:Chủ đề Q3]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[B:Lợi ích 1 (V1)]], which is essential for maintaining well-being. // On top of that, / it encourages individuals to [[B:Lợi ích 2 (V1)]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
    b2Features: [
      'Cùng ký hiệu [T] [V] [W] [E] [B] y hệt Part 1 & Part 4 — không phải học thêm luật mới!',
      'Q3 là 1 công thức bất biến dùng chung cho cả Part 2 Q3 lẫn Part 3 Q3.',
    ],
  },
  {
    part: 'Part 3: So sánh 2 tranh + 2 câu phụ · Mã hóa [T] [V] [D] → [C] [B]',
    time: '3 câu × 45 giây (~90 từ/câu)',
    b2Badge: 'B2+ Cố định (Whereas + While feels [D1], appears [D2] + If I had to choose...)',
    perExamNote: 'Chỉ thêm duy nhất ký hiệu [D] (Difference — cặp tính từ đối lập giữa 2 tranh). Q3 dùng Y HỆT Part 2 Q3!',
    fixedSkeleton:
      'Q1: Both pictures clearly illustrate two contrasting aspects of [[T:Chủ đề chung 2 tranh]]. // In the first image, / we can observe [[V:Tranh 1: Ai + V-ing]], whereas the second image portrays [[V:Tranh 2: Ai + V-ing]]. // The most striking difference between them is that / while the first setting feels [[D:Tính từ Tranh 1]], the second appears far more [[D:Tính từ Tranh 2]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.\nQ2: If I had to choose between the two, / I would definitely lean towards [[T:Lựa chọn của bạn]] rather than the other option. // The main reason is that [[C:Chủ ngữ + động từ nêu lý do chính]]. // For instance, [[V:Ví dụ đời thật Vũng Tàu / Công viên / Gia đình]]. // Therefore, it helps me strike a healthy work-life balance.\nQ3: (Dùng Y HỆT Khung [T] → [B] → [B] của Part 2 Q3!)',
    b2Features: [
      'Cấu trúc đối chiếu B2+: "whereas", "The most striking difference is that while..., ..."',
      'Điều kiện loại 2 ở Q2: "If I had to choose..., I would definitely lean towards..."',
    ],
  },
  {
    part: 'Part 4: 10 nhóm đề → 2 Siêu Gói · Mã hóa [T] [W] [C] [V] → [E1-E2-E3] → [T] [B]',
    time: '60s chuẩn bị + 120s nói (~210 từ)',
    b2Badge: 'B2–C1 Cố định 85% (Roller coaster of feelings + Turning point + Profound sense of)',
    perExamNote: '100% thống nhất 6 ký hiệu: Q1 ([T] [W] [C] [V]) → Q2 (3 cảm xúc [E]) → Q3 ([T] [B1] [B2]). Chỉ thuộc đúng 2 Siêu Gói (Dự án–APTIS & Vũng Tàu)!',
    fixedSkeleton:
      'I would like to share a truly memorable experience when [[T:Đề Q1]]. // It took place [[W:Khi nào]], at a time when [[C:Bối cảnh Siêu Gói 1 hoặc 2]]. // Because it was far from easy, I had to [[V:Hành động giải quyết (V1)]], which turned out to be a real turning point for me. // When it comes to my emotions throughout that period, / I actually went through a roller coaster of feelings. // Beforehand, I felt quite [[E:Cảm xúc trước (Adj)]] because I was unsure how things would unfold. // During the process, even though there were moments when I felt [[E:Cảm xúc trong (Adj)]], I forced myself to stay focused and determined. // Eventually, once everything was over, / I was overwhelmed by a profound sense of [[E:Cảm xúc sau (Noun)]]. // Moving on to the final question, / from my perspective, [[T:Ý chính Q3]] plays a crucial role in personal growth for two key reasons. // First and foremost, it pushes people to [[B:Lợi ích 1 (V1)]]. // On top of that, it [[B:Lợi ích 2 (V-s/es)]]. // All things considered, / this experience taught me a lasting lesson that I still carry with me today.',
    b2Features: [
      'Chuẩn xác từ loại từng ô: [E1, E2] = Tính từ · [E3] (sau sense of) = Danh từ · [B1] = V1 · [B2] = V-s/es!',
    ],
  },
]

export const SPEAKING_RESCUE_PHRASES = [
  { label: 'Đổi 3 đầu câu Part 1 (trong 1 ca thi 3 câu)', phrase: 'Câu 1: When it comes to [T]...  |  Câu 2: Speaking of [T]...  |  Câu 3: Honestly, regarding [T]...' },
  { label: 'Công thức giải Đề Lạ Part 1 trong 3 giây', phrase: '[T] = rút từ đề → [C] = "my/a + [Adj B2] + [T] + is + a meaningful/practical part of my life" → cắm [V] & [B] của Cụm gần nhất!' },
  { label: 'Cặp [B] VẠN NĂNG cho mọi Q3 (P2, P3, P4)', phrase: 'First and foremost, it enables people to [B: relieve stress and maintain well-being]. On top of that, it encourages individuals to [B: build stronger bonds and lasting memories].' },
  { label: 'Câu giờ 3 giây chuẩn B2 khi cần ghép biến số', phrase: 'Well, that’s quite a thought-provoking question. Let me think for a second...' },
]

// 5 SUPER-CLUSTERS FOR ALL 22 SPEAKING PART 1 TOPICS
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
      '[C] lõi: [Adj B2 + T] + is/was + ... my warm five-member family / cozy house in {{city}}',
      '[V] chung: share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
      '[B] chung: strengthens our family bond and helps me strike a healthy work-life balance',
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
      '[C] lõi: [Adj B2 + T] + is + ... demanding office role as {{job}} & APTIS B2 goal',
      '[V] chung: manage tight deadlines efficiently and practice English aloud for thirty minutes every night',
      '[B] chung: boosts my self-confidence and unlocks broader career opportunities',
    ],
    sharedAction: 'manage tight deadlines efficiently and practice English aloud for thirty minutes every night',
    sharedBenefit: 'boosts my self-confidence and unlocks broader career opportunities',
  },
  {
    id: 'C3',
    badge: 'SIÊU CỤM 3 (4 đề)',
    title: 'Thời tiết, Mùa hè, Chuyến đi Vũng Tàu & Ẩm thực',
    subtitle: 'Weather today · Favorite season · Favorite place/Holiday/Weekend · Food',
    sharedVocabPack: [
      '[C] lõi: [Adj B2 + T] + is + ... sunny coastal getaway {{favoritePlace}} / refreshing breeze',
      '[V] chung: drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and savor fresh seafood',
      '[B] chung: helps our family beat the city heat and build unforgettable memories',
    ],
    sharedAction: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and savor fresh seafood',
    sharedBenefit: 'helps our family beat the city heat and build unforgettable memories',
  },
  {
    id: 'C4',
    badge: 'SIÊU CỤM 4 (4 đề)',
    title: 'Bạn thân Phong, Âm nhạc, Thể thao & Phim/Sách',
    subtitle: 'Friends · Music · Sport/Hobbies · Films/Books/TV',
    sharedVocabPack: [
      '[C] lõi: [Adj B2 + T] + is/are + ... humorous best friend {{friendName}} / soothing pop / thrilling films',
      '[V] chung: enjoy it for thirty minutes after dinner or catch up with {{friendName}} on weekends',
      '[B] chung: instantly lifts my spirits and broadens my everyday perspective',
    ],
    sharedAction: 'enjoy it for thirty minutes after dinner or catch up with {{friendName}} on weekends',
    sharedBenefit: 'instantly lifts my spirits and broadens my everyday perspective',
  },
  {
    id: 'C5',
    badge: 'SIÊU CỤM 5 (5 đề)',
    title: 'Không gian Gọn gàng, Trang phục, Đường đi & Mở rộng',
    subtitle: 'Room at home · Exam room · Clothes · Route/Buses · Birthday/Animal/Email/Ads/Dance',
    sharedVocabPack: [
      '[C] lõi: [clean, tidy, and comfortable + T] + is/was + ... calm, practical space/style/ride',
      '[V] chung: keep my space and routine neat, punctual, and well-organized in {{city}}',
      '[B] chung: keeps me calm, distraction-free, and well-prepared throughout the day',
    ],
    sharedAction: 'keep my space and routine neat, punctual, and well-organized in {{city}}',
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
  // UNIFIED MNEMONIC SLOTS: [T] Topic · [C] Core Clause ([Adj+T] + is/was + Complement) · [V] Action (V1) · [B] Benefit (V-s/es)
  slotT: string
  slotC: string
  slotV: string
  slotB: string
}

export const SPEAKING_P1_ALL_22: SpeakingP1SlotItem[] = [
  // ============ SIÊU CỤM 1 (6 ĐỀ — 100% [C] = [Adj+T] + is/was + Bổ ngữ!) ============
  {
    id: 1,
    clusterId: 'C1',
    topicVi: '1. Gia đình / Thành viên gia đình',
    examQuestions: 'Tell me about your family / Describe a member in your family',
    hotDec2026: true,
    slotT: 'my family',
    slotC: 'my warm five-member family (including {{family}}) is the greatest anchor of my life in {{city}}',
    slotV: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotB: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 2,
    clusterId: 'C1',
    topicVi: '2. Thời gian cho gia đình',
    examQuestions: 'How much time do you spend with your family? / Time for family',
    slotT: 'spending time with my family',
    slotC: 'spending quality time with my warm five-member family is always my top priority in {{city}}',
    slotV: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotB: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 7,
    clusterId: 'C1',
    topicVi: '3. Nơi bạn sống / Quê hương',
    examQuestions: 'Tell me about the place you live in / Your hometown',
    hotDec2026: true,
    slotT: 'the place where I live',
    slotC: '{{city}}, my vibrant hometown, is a lively yet convenient home for my five-member family',
    slotV: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotB: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 8,
    clusterId: 'C1',
    topicVi: '4. Ngôi nhà của bạn / Nhà mới mong muốn',
    examQuestions: 'Describe your home / House or flat? / What do you want in a new house?',
    slotT: 'my home',
    slotC: 'my cozy, well-lit house near a green park is a peaceful sanctuary for my five-member family',
    slotV: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotB: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 11,
    clusterId: 'C1',
    topicVi: '5. Ngày điển hình / Buổi tối thư giãn',
    examQuestions: 'Describe your typical day / How do you relax in the evening?',
    hotDec2026: true,
    slotT: 'my typical evening routine',
    slotC: 'a peaceful evening routine in our cozy house is the sweetest highlight of my busy weekdays',
    slotV: 'share a warm dinner with {{family}} and walk in our neighborhood park for thirty minutes',
    slotB: 'strengthens our family bond and helps me strike a healthy work-life balance',
  },
  {
    id: 12,
    clusterId: 'C1',
    topicVi: '6. Hôm qua / Tối qua bạn làm gì (Quá khứ)',
    examQuestions: 'What did you do yesterday / last night?',
    hotDec2026: true,
    isPast: true,
    slotT: 'what I did last night',
    slotC: 'yesterday evening in our cozy house with {{family}} was a calm and productive end to my workday',
    slotV: 'share a warm dinner with {{family}}, walk in our neighborhood park for thirty minutes, and review English',
    slotB: 'strengthened our family bond and helped me strike a healthy work-life balance',
  },

  // ============ SIÊU CỤM 2 (3 ĐỀ — CÔNG VIỆC & APTIS B2) ============
  {
    id: 3,
    clusterId: 'C2',
    topicVi: '7. Giới thiệu bản thân & Công việc',
    examQuestions: 'Tell me about yourself / Tell me about your job',
    slotT: 'my career',
    slotC: 'my demanding office role as {{job}} is a rewarding career path alongside my APTIS B2 goal',
    slotV: 'manage tight deadlines efficiently and practice English aloud for thirty minutes every night',
    slotB: 'boosts my self-confidence and unlocks broader career opportunities',
  },
  {
    id: 4,
    clusterId: 'C2',
    topicVi: '8. Học Tiếng Anh (Lý do / Khó khăn / Lời khuyên)',
    examQuestions: 'Why are you learning English? / How long? / Difficulties & advice',
    slotT: 'learning English',
    slotC: 'mastering English for the APTIS B2 certificate is an essential step for my demanding office role',
    slotV: 'manage tight deadlines efficiently and practice English aloud for thirty minutes every night',
    slotB: 'boosts my self-confidence and unlocks broader career opportunities',
  },
  {
    id: 5,
    clusterId: 'C2',
    topicVi: '9. Khi nào bạn thấy căng thẳng (Stressed)',
    examQuestions: 'When do you feel stressed? / How do you cope with stress?',
    slotT: 'dealing with stress',
    slotC: 'heavy pressure from tight office deadlines alongside APTIS study is my main source of stress',
    slotV: 'walk in our neighborhood park for thirty minutes to clear my head before practicing English calmly',
    slotB: 'boosts my self-confidence and helps me stay productive under pressure',
  },

  // ============ SIÊU CỤM 3 (4 ĐỀ — THỜI TIẾT, MÙA HÈ, VŨNG TÀU & ẨM THỰC) ============
  {
    id: 13,
    clusterId: 'C3',
    topicVi: '10. Thời tiết hôm nay',
    examQuestions: 'What is the weather like today?',
    hotDec2026: true,
    slotT: 'today’s weather',
    slotC: 'today’s warm sunny weather with a refreshing breeze is ideal for outdoor family life in {{city}}',
    slotV: 'enjoy outdoor walks with {{family}} or drive two hours to {{favoritePlace}} on sunny weekends',
    slotB: 'helps our family beat the city heat and build unforgettable memories',
  },
  {
    id: 14,
    clusterId: 'C3',
    topicVi: '11. Mùa yêu thích trong năm',
    examQuestions: 'What is your favorite season? Why?',
    slotT: 'my favorite season of the year',
    slotC: 'sunny summer during my six-year-old son’s school break is unquestionably my favorite season',
    slotV: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and savor fresh seafood',
    slotB: 'helps our family beat the city heat and build unforgettable memories',
  },
  {
    id: 17,
    clusterId: 'C3',
    topicVi: '12. Nơi yêu thích / Kỳ nghỉ tuyệt nhất / Du lịch / Cuối tuần',
    examQuestions: 'Favorite place / Best holiday / Why like traveling / Weekend activities',
    hotDec2026: true,
    slotT: 'my favorite holiday destination',
    slotC: '{{favoritePlace}}, a sunny coastal city two hours from {{city}}, is our family’s favorite getaway',
    slotV: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and savor fresh seafood',
    slotB: 'helps our family beat the city heat and build unforgettable memories',
  },
  {
    id: 18,
    clusterId: 'C3',
    topicVi: '13. Ẩm thực đất nước bạn (Food)',
    examQuestions: 'What is the food like in your country?',
    slotT: 'traditional food in my country',
    slotC: 'Vietnamese cuisine, especially flavorful beef Pho and coastal seafood, is a true source of cultural pride',
    slotV: 'savor a steaming bowl of Pho with {{family}} on weekends or fresh seafood in {{favoritePlace}}',
    slotB: 'gives me cultural pride and helps our family build unforgettable memories',
  },

  // ============ SIÊU CỤM 4 (4 ĐỀ — BẠN PHONG & SỞ THÍCH) ============
  {
    id: 6,
    clusterId: 'C4',
    topicVi: '14. Bạn bè / Bạn thân',
    examQuestions: 'Tell me about your friends / What do you do with your friends?',
    hotDec2026: true,
    slotT: 'my close friends',
    slotC: 'my humorous and trustworthy best friend {{friendName}} is a priceless companion in my life',
    slotV: 'catch up with {{friendName}} on weekends for coffee, thrilling films, or watching football',
    slotB: 'instantly lifts my spirits and broadens my everyday perspective',
  },
  {
    id: 19,
    clusterId: 'C4',
    topicVi: '15. Âm nhạc (Music)',
    examQuestions: 'What is your favorite music? / When & where do you listen?',
    slotT: 'my taste in music',
    slotC: 'soothing pop and acoustic music on my phone is my favorite daily soundtrack',
    slotV: 'listen to soothing playlists for thirty minutes after dinner or share favorite songs with {{friendName}}',
    slotB: 'instantly lifts my spirits and broadens my everyday perspective',
  },
  {
    id: 20,
    clusterId: 'C4',
    topicVi: '16. Thể thao & Sở thích (Sport / Hobbies)',
    examQuestions: 'What sport do you like? / Popular sport / Hobbies',
    hotDec2026: true,
    slotT: 'sports and hobbies',
    slotC: 'brisk walking in the park—alongside Vietnam’s favorite sport, football—is my ideal way to stay active',
    slotV: 'walk briskly for thirty minutes after dinner and watch exciting football matches with {{friendName}}',
    slotB: 'instantly lifts my spirits and boosts my physical endurance',
  },
  {
    id: 21,
    clusterId: 'C4',
    topicVi: '17. Phim ảnh / Diễn viên / Sách / TV Show',
    examQuestions: 'Favorite film / Film star / Last time at cinema / Favorite book / TV show',
    hotDec2026: true,
    slotT: 'films and books',
    slotC: 'thrilling action films and practical personal-growth books are my favorite forms of entertainment',
    slotV: 'read ten pages of a good book after dinner or catch a thrilling movie with {{friendName}} on weekends',
    slotB: 'instantly lifts my spirits and broadens my everyday perspective',
  },

  // ============ SIÊU CỤM 5 (5 ĐỀ — GỌN GÀNG, THOẢI MÁI, ĐÚNG GIỜ) ============
  {
    id: 9,
    clusterId: 'C5',
    topicVi: '18. Căn phòng ở nhà của bạn',
    examQuestions: 'Describe your room at home / What would you like to change?',
    slotT: 'my bedroom at home',
    slotC: 'my clean, tidy, and airy bedroom with a neat study desk is my favorite personal corner',
    slotV: 'keep my space neat and well-organized so I can read and review English calmly every night',
    slotB: 'keeps me calm, distraction-free, and well-prepared throughout the day',
  },
  {
    id: 10,
    clusterId: 'C5',
    topicVi: '19. Căn phòng bạn ĐANG NGỒI (Phòng thi!)',
    examQuestions: 'Describe the room you are in right now',
    hotDec2026: true,
    slotT: 'the room I am currently in',
    slotC: 'this clean, tidy, and well-lit computer testing room is a calm space for taking my exam',
    slotV: 'sit neatly at my desk with headphones and focus fully on each exam question',
    slotB: 'keeps me calm, distraction-free, and well-prepared throughout the test',
  },
  {
    id: 15,
    clusterId: 'C5',
    topicVi: '20. Quần áo đang mặc / Phong cách ăn mặc',
    examQuestions: 'Describe the clothes you are wearing / Favorite clothes / Uniform',
    slotT: 'the outfit I am wearing',
    slotC: 'this clean, tidy, and breathable cotton outfit is my go-to style for work and exam days',
    slotV: 'choose neat, practical shirts and trousers that fit the warm climate in {{city}}',
    slotB: 'keeps me calm, confident, and comfortable throughout the day',
  },
  {
    id: 16,
    clusterId: 'C5',
    topicVi: '21. Đường đến phòng thi / Xe buýt / Đi lại',
    examQuestions: 'Route you took to get here / Best way to travel / Buses',
    isPast: true,
    slotT: 'the route I took to get here',
    slotC: 'my smooth thirty-minute ride along the main avenue was a stress-free journey ahead of rush hour',
    slotV: 'leave early to stay punctual, and on normal days I also support clean public buses in {{city}}',
    slotB: 'kept me calm, stress-free, and well-prepared for the exam',
  },
  {
    id: 22,
    clusterId: 'C5',
    topicVi: '22. Sinh nhật / Động vật / Email / Quảng cáo / Khiêu vũ',
    examQuestions: 'Birthday · Animal · Email · Advertisements · Dancing (chỉ đổi cụm trong ngoặc)',
    slotT: 'everyday topics like [my birthday / animals / email / ads / dancing]',
    slotC: 'a simple, practical choice—like [a cozy family dinner / loyal dogs / fast work emails / short useful ads / lively traditional dance]—is what I enjoy most',
    slotV: 'keep it simple, neat, and meaningful with {{family}} and {{friendName}} in {{city}}',
    slotB: 'keeps me calm, happy, and well-connected throughout the day',
  },
]

export function buildP1Template(item: SpeakingP1SlotItem, opener = 'When it comes to'): string {
  const actionLead = item.isPast
    ? 'Even though I had a pretty hectic schedule as {{job}} in {{city}}, / I still managed to '
    : 'Even though I have a pretty hectic schedule as {{job}} in {{city}}, / I always make time to '
  const closingLead = item.isPast
    ? 'What I appreciated most about it was that / it not only helped me unwind and recharge my batteries, / but also '
    : 'What I appreciate most about it is that / it not only helps me unwind and recharge my batteries, / but also '

  return `${opener} [[T:${item.slotT}]], / I would say that [[C:${item.slotC}]], / which is something I genuinely value in my daily life. // ${actionLead}[[V:${item.slotV}]]. // ${closingLead}[[B:${item.slotB}]].`
}

// PART 2 & 3 PICTURES — TAGGED WITH UNIVERSAL [T] [C] [V] [B] [E] [W] [D]!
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
  {
    id: 'pic-couple-frame',
    part: 'Part 2',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'Cặp đôi treo tranh lên tường / Dọn nhà mới',
    hotDate: 'HOT 19/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing that catches my eye is [[V:a young couple hanging a framed picture]] in [[W:a cozy, bright living room]]. // Judging from their casual outfits and warm expressions, / they appear to be [[E:cheerful and cooperative]] while [[V:checking if the frame is straight]]. // In the background, / I can also notice [[W:tidy furniture and soft natural light]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.',
    q2Prompt: 'Tell me about the last time you decorated or cleaned your home.',
    q2Template:
      'Speaking from my own experience, / the most memorable time I [[V:decorated our cozy house]] was [[W:last month together with {{family}}]]. // Even though I had been quite exhausted from my hectic office work in {{city}}, / [[C:tidying our living room and hanging photos from {{favoritePlace}} was truly joyful]]. // What made it truly unforgettable was that / it not only helped me unwind and recharge my batteries, / but also left me feeling completely [[E:refreshed and grateful]].',
    q3Prompt: 'Why do people enjoy decorating their living space?',
    q3Template:
      'From my perspective, / [[T:decorating a cozy home]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[B:unwind after hectic workdays and maintain mental well-being]], which is essential for a healthy lifestyle. // On top of that, / it encourages families to [[B:spend quality time together and build lasting memories]], thereby strengthening family bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-mom-bike',
    part: 'Part 2',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'Mẹ dạy con tập đi xe đạp',
    hotDate: 'HOT 16/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing that catches my eye is [[V:a mother teaching her young child to ride a bike]] in [[W:a green neighborhood park]]. // Judging from their casual outfits and warm expressions, / they appear to be [[E:cheerful and cooperative]] while [[V:the mother gently holds the seat for balance]]. // In the background, / I can also notice [[W:shady trees and warm sunny weather]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.',
    q2Prompt: 'Tell me about a skill you learned or practiced recently.',
    q2Template:
      'Speaking from my own experience, / the most memorable time I [[V:practiced a demanding new skill]] was [[W:over the past few months with my friend {{friendName}}]]. // Even though I had been quite exhausted from my hectic office work in {{city}}, / [[C:practicing English speaking aloud every night for APTIS B2 was deeply rewarding]]. // What made it truly unforgettable was that / it not only boosted my self-confidence, / but also left me feeling completely [[E:proud and grateful]].',
    q3Prompt: 'Why is it important for parents to spend outdoor time with children?',
    q3Template:
      'From my perspective, / [[T:outdoor family time]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables children to [[B:stay physically active away from digital screens and maintain well-being]], which is essential for a healthy lifestyle. // On top of that, / it encourages families to [[B:spend quality time together and build lasting memories]], thereby strengthening family bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-cook-alone-together',
    part: 'Part 3',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'So sánh: Nấu ăn một mình vs Gia đình nấu ăn / Picnic',
    hotDate: 'HOT 12/12 & 16/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[T:preparing daily meals]]. // In the first image, / we can observe [[V:a woman cooking quietly alone in a tidy kitchen]], whereas the second image portrays [[V:a cheerful family cooking and laughing together]]. // The most striking difference between them is that / while the first setting feels [[D:calm and independent]], the second appears far more [[D:warm and collaborative]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Do you prefer cooking alone or with others?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[T:cooking together with {{family}}]] rather than the other option. // The main reason is that [[C:collaborative cooking is a joyful way to turn daily chores into quality time]]. // For instance, [[V:every evening in {{city}}, we share a warm dinner and talk about our day]]. // Therefore, it helps me strike a healthy work-life balance.',
    q3Prompt: 'Is learning to cook important for young people?',
    q3Template:
      'From my perspective, / [[T:learning to cook]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[B:eat healthier food, save money, and maintain well-being]], which is essential for a healthy lifestyle. // On top of that, / it encourages families to [[B:spend quality time together and build lasting memories]], thereby strengthening family bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-train-bus',
    part: 'Part 2',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'Hai người phụ nữ trên tàu lửa / Cô gái trên xe du lịch',
    hotDate: 'HOT 14/12 & 20/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing that catches my eye is [[V:two smiling women sitting side by side]] in [[W:a comfortable passenger train]]. // Judging from their warm outfits and bright expressions, / they appear to be [[E:relaxed and excited]] while [[V:chatting happily on their trip]]. // In the background, / I can also notice [[W:scenic green views outside the window]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.',
    q2Prompt: 'Tell me about the last time you traveled somewhere.',
    q2Template:
      'Speaking from my own experience, / the most memorable time I [[V:took a holiday trip]] was [[W:last summer together with {{family}}]]. // Even though I had been quite exhausted from my hectic office work in {{city}}, / [[C:our two-hour coastal trip to {{favoritePlace}} to swim and eat fresh seafood was wonderful]]. // What made it truly unforgettable was that / it not only helped me unwind and recharge my batteries, / but also left me feeling completely [[E:refreshed and grateful]].',
    q3Prompt: 'Why do people enjoy traveling together rather than alone?',
    q3Template:
      'From my perspective, / [[T:traveling together]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[B:escape noisy urban life, share expenses, and recharge their batteries]], which is essential for maintaining well-being. // On top of that, / it encourages loved ones to [[B:share scenic views and joyful moments]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-mountain-beach',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Leo núi vs Bãi biển',
    hotDate: 'HOT 20/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[T:enjoying outdoor holidays in nature]]. // In the first image, / we can observe [[V:hikers climbing a rocky mountain trail with backpacks]], whereas the second image portrays [[V:people unwinding on a sunny sandy beach by blue water]]. // The most striking difference between them is that / while the first setting feels [[D:adventurous and demanding]], the second appears far more [[D:peaceful and refreshing]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Which place would you prefer to visit and why?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[T:visiting the sunny beach]] rather than the other option. // The main reason is that [[C:a sunny coastal getaway is the safest and most relaxing choice for my five-member family]]. // For instance, [[V:every summer we drive two hours to {{favoritePlace}} so my six-year-old son can swim and enjoy seafood]]. // Therefore, it helps me strike a healthy work-life balance.',
    q3Prompt: 'Why are people so attracted to natural beauty?',
    q3Template:
      'From my perspective, / [[T:natural beauty]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[B:escape noisy urban pollution and recharge their batteries]], which is essential for maintaining well-being. // On top of that, / it encourages loved ones to [[B:slow down and share joyful outdoor moments]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-trash-trees',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Nhặt rác vs Trồng cây bảo vệ môi trường',
    hotDate: 'HOT 19/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[T:protecting the environment]]. // In the first image, / we can observe [[V:volunteers picking up plastic trash into bags]], whereas the second image portrays [[V:people planting young green trees in the soil]]. // The most striking difference between them is that / while the first setting feels [[D:immediate and restorative]], the second appears far more [[D:sustainable and forward-looking]]. // Despite these contrasts, / both scenes highlight how people contribute positively to their communities.',
    q2Prompt: 'Which activity do you think is more useful?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[T:planting young green trees]] rather than the other option. // The main reason is that [[C:urban greenery is a long-term shield that cools the city and purifies our air]]. // For instance, [[V:every evening I walk under shady trees in our neighborhood park in {{city}}]]. // Therefore, it creates a much deeper lasting impact.',
    q3Prompt: 'What are the benefits of planting trees in cities?',
    q3Template:
      'From my perspective, / [[T:planting urban trees]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables cities to [[B:cut urban pollution, cool the climate, and protect public well-being]], which is essential for a healthy lifestyle. // On top of that, / it encourages residents to [[B:walk outdoors and connect in green parks]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-car-train',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Đi Ô tô vs Đi Tàu hỏa',
    hotDate: 'HOT 07/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[T:traveling between cities]]. // In the first image, / we can observe [[V:a family traveling inside a private car]], whereas the second image portrays [[V:passengers relaxing comfortably on a modern train]]. // The most striking difference between them is that / while the first setting feels [[D:private and flexible]], the second appears far more [[D:spacious and stress-free]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Which means of transport do you prefer for long trips?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[T:driving a private car for short coastal trips]] rather than the other option. // The main reason is that [[C:a private car is far more flexible when traveling with my parents and six-year-old son]]. // For instance, [[V:we smoothly drive two hours from {{city}} to {{favoritePlace}} every summer]]. // Therefore, it suits my family’s lifestyle much better.',
    q3Prompt: 'How can cities encourage more people to use public transport?',
    q3Template:
      'From my perspective, / [[T:promoting public transport]] plays a vital role in modern life for two compelling reasons. // First and foremost, / making trains and buses [[B:punctual and affordable helps cut urban pollution and ease traffic]], which is essential for public well-being. // On top of that, / it encourages commuters to [[B:relax without driving stress]], thereby improving daily quality of life. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-farm-office',
    part: 'Part 3',
    clusterTag: 'Cụm Công việc & Cân bằng',
    title: 'So sánh: Làm việc ở Nông trại vs Văn phòng',
    hotDate: 'HOT 14/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[T:working environments]]. // In the first image, / we can observe [[V:a smiling woman tending plants outdoors on a sunny farm]], whereas the second image portrays [[V:a man in formal clothes focusing on a computer at an office desk]]. // The most striking difference between them is that / while the first setting feels [[D:active and close to nature]], the second appears far more [[D:structured and indoor-focused]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Where would you prefer to work, indoors or outdoors?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[T:a balanced office role with daily outdoor breaks]] rather than working purely outdoors. // The main reason is that [[C:working as {{job}} is comfortable and stable, while daily outdoor walks keep my mind fresh]]. // For instance, [[V:I walk around our neighborhood park for thirty minutes every evening after dinner]]. // Therefore, it helps me strike a healthy work-life balance.',
    q3Prompt: 'Why do many people prefer working outdoors nowadays?',
    q3Template:
      'From my perspective, / [[T:working outdoors]] appeals to modern workers for two compelling reasons. // First and foremost, / it enables people to [[B:avoid staring at screens all day and breathe fresh air]], which is essential for maintaining well-being. // On top of that, / it encourages individuals to [[B:stay physically active and escape repetitive routines]], thereby boosting motivation. // All things considered, / its long-term benefits are undeniable.',
  },
]

// PART 4: 2 SUPER-PACKS WITH UNIVERSAL [T] [W] [C] [V] [E] [B] TAGS!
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
      '[C]: urgent office project as {{job}} alongside my APTIS B2 exam',
      '[V]: create a disciplined daily plan and collaborate with {{friendName}}',
      '[E]: anxious & overwhelmed → mentally exhausted → relief & genuine pride',
      '[B]: step out of their comfort zone · builds lasting resilience & mutual trust',
    ],
  },
  {
    chapter: 'trip',
    title: 'SIÊU GÓI 2: Chuyến đi Vũng Tàu cùng Gia đình & Phong (4 nhóm đề → 1 bộ từ vựng!)',
    coversCount: 'Thư giãn · Du lịch · Thể thao mạo hiểm · Tiết kiệm / Hoãn mua · Quà tặng · Cười lớn · Nghệ thuật · Lịch sự',
    sharedVocab: [
      '[C]: two-hour drive from {{city}} to {{favoritePlace}} with {{family}} and {{friendName}}',
      '[V]: switch off work / paddle steadily / stick to a monthly budget / stay polite',
      '[E]: mentally drained → thrilled / deeply amused → renewal & heartfelt gratitude',
      '[B]: prevent burnout & restore energy · deepens family connections & lasting memories',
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
    slotSituation: 'my urgent office project as {{job}} coincided with preparing for my APTIS B2 exam',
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
    slotSituation: 'my urgent office project as {{job}} coincided with preparing for my APTIS B2 exam',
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
    slotSituation: 'resting after my urgent office project as {{job}} competed with studying evenings for APTIS B2',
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
    slotSituation: 'his laptop crashed right before an urgent presentation while I was also busy as {{job}}',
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
    slotSituation: 'my urgent office project as {{job}} grouped experienced senior staff with creative young colleagues',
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
    slotSituation: 'heavy traffic almost made me late for an urgent project briefing where I had to ask my boss a tough question',
    slotAction: 'stay calm, ask clearly for clarification, and create a disciplined habit of waking up thirty minutes earlier',
    slotFeelBefore: 'anxious and panicked',
    slotFeelDuring: 'hesitant for a brief moment',
    slotFeelAfter: 'relief and genuine pride',
    slotQ3Idea: 'proactive time management and honest communication',
    slotReason1: 'eliminate unnecessary stress and keep work running smoothly',
    slotReason2: 'builds lasting professional trust and self-discipline',
  },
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
    slotSituation: 'our two-hour coastal drive from {{city}} to {{favoritePlace}} with {{family}} came right after a hectic work period',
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
    slotSituation: 'our coastal trip to {{favoritePlace}} with {{family}} and {{friendName}} offered a thrilling water-sport challenge',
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
    slotSituation: 'funding our summer trip to {{favoritePlace}} for {{family}} was far more meaningful than buying a luxury gadget',
    slotAction: 'stick to a disciplined monthly budget, eat home-cooked dinners, and put money aside every payday',
    slotFeelBefore: 'impatient and slightly disappointed',
    slotFeelDuring: 'disciplined yet excited for the trip',
    slotFeelAfter: 'pride and heartfelt gratitude',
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
    slotSituation: 'our visit to a local art hall with {{family}} and {{friendName}} included helping a tourist politely and receiving a surprise book over dinner',
    slotAction: 'keep my composure politely in public, assist the foreign visitor warmly, and laugh out loud sharing old stories',
    slotFeelBefore: 'mentally tired from traveling',
    slotFeelDuring: 'initially surprised, then fascinated and deeply amused',
    slotFeelAfter: 'warmth and heartfelt gratitude',
    slotQ3Idea: 'everyday politeness, cultural curiosity, and thoughtful gestures',
    slotReason1: 'prevent needless conflict and create a warm atmosphere for locals and visitors',
    slotReason2: 'deepens friendships and creates lasting memories that outlast material items',
  },
]

export function buildP4Template(t: SpeakingP4Topic): string {
  return `I would like to share a truly memorable experience when [[T:${t.slotTopic}]]. // It took place [[W:${t.slotWhen}]], at a time when [[C:${t.slotSituation}]]. // Because it was far from easy, I had to [[V:${t.slotAction}]], which turned out to be a real turning point for me.\n\nWhen it comes to my emotions throughout that period, / I actually went through a roller coaster of feelings. // Beforehand, I felt quite [[E:${t.slotFeelBefore}]] because I was unsure how things would unfold. // During the process, even though there were moments when I felt [[E:${t.slotFeelDuring}]], I forced myself to stay focused and determined. // Eventually, once everything was over, / I was overwhelmed by a profound sense of [[E:${t.slotFeelAfter}]].\n\nMoving on to the final question, / from my perspective, [[T:${t.slotQ3Idea}]] plays a crucial role in personal growth for two key reasons. // First and foremost, it pushes people to [[B:${t.slotReason1}]]. // On top of that, it [[B:${t.slotReason2}]]. // All things considered, / this experience taught me a lasting lesson that I still carry with me today.`
}
