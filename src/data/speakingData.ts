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
    part: 'Part 1: 22 đề → 5 Siêu Cụm · Mã hóa [T] → [C] → [V] → [B] (Bản Ngắn – Trôi – Chắc B2+)',
    time: '3 câu × 30 giây (~64 từ/câu)',
    b2Badge: 'B2+ Ngắn 1–2 âm tiết · [C] = [Adj B2 + Chủ ngữ chứa T] + is/was + [Bổ ngữ]',
    perExamNote:
      'Gặp bất kỳ đề nào (kể cả đề lạ): rút [T] từ câu hỏi → biến [T] thành chủ ngữ của [C] kèm tính từ ngắn B2 + is/was → thả [V] (V1) → chốt [B] (V-s/es)! 100% từ ngắn 1–2 âm tiết, đọc trôi không vấp.',
    fixedSkeleton:
      'When it comes to [[T:Từ khóa chủ đề (N / V-ing)]], / I would say that [[C:Adj B2 + Chủ ngữ chứa T + is/was + Bổ ngữ B2]], / which is something I truly value in daily life. // Even though I have a busy schedule as {{job}} in {{city}}, / I always make time to [[V:V1 hành động lõi của cụm]]. // What I love most about it is that / it not only helps me wind down and clear my head, / but also [[B:V-s/es lợi ích lõi của cụm]].',
    b2Features: [
      'Thay hết từ dài dễ vấp (genuinely → truly, appreciate → love/value, recharge my batteries → wind down and clear my head).',
      'Giữ trọn 4 cột ngữ pháp B2–C1: "When it comes to", "which is something I truly value", "Even though...", "What I love most... is that... not only..., but also..."!',
      '[V] luôn là động từ nguyên mẫu V1 · [B] luôn là động từ chia ngôi thứ 3 (V-s/es) hoặc V-ed nếu quá khứ.',
    ],
  },
  {
    part: 'Part 2: Tả 1 tranh + 2 câu phụ · Mã hóa [V] [W] [E] → [T] [B] (Bản Ngắn – Trôi – Chắc B2+)',
    time: '3 câu × 45 giây (~82 từ/câu)',
    b2Badge: 'B2+ Cố định (Looking closely + Judging from + Had felt worn out + First of all + On top of that)',
    perExamNote: '1 ca thi CHỈ CÓ 1 ĐỀ Part 2 → Học đúng 1 khung Q1–Q2–Q3 siêu ngắn gọn; Q3 dùng Y HỆT cho cả Part 2 và Part 3!',
    fixedSkeleton:
      'Q1: Looking closely at this picture, / the first thing I notice is [[V:Ai + đang V-ing gì]] in [[W:Địa điểm]]. // Judging from their outfits and warm smiles, / they seem to be [[E:Tính từ trạng thái]] while [[V:Hành động phụ V-ing]]. // In the background, / I can also see [[W:Bối cảnh / Thời tiết]], which creates a very warm and cozy mood. // Overall, it is a lovely scene that shows a special everyday moment.\nQ2: In my own life, / the best time I [[V:Động từ quá khứ từ đề Q2]] was [[W:Khi nào + Với ai]]. // Even though I had felt quite worn out from my busy office work in {{city}}, / [[C:Câu chi tiết chuyện thật]]. // What made it truly special was that / it not only helped me wind down and clear my head, / but also left me feeling [[E:calm and thankful]].\nQ3: In my view, / [[T:Chủ đề Q3]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:Lợi ích 1 (V1)]], which is vital for daily health. // On top of that, / it lets us [[B:Lợi ích 2 (V1)]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
    b2Features: [
      'Cắt sạch từ 4–5 âm tiết (perspective → In my view, unforgettable → truly special, exhausted → worn out, undeniable → truly clear).',
      'Giữ nguyên ngữ pháp B2–C1: Quá khứ hoàn thành (had felt worn out), câu chẻ (What made it...), mệnh đề quan hệ (which creates / which builds).',
    ],
  },
  {
    part: 'Part 3: So sánh 2 tranh + 2 câu phụ · Mã hóa [T] [V] [D] → [C] [B] (Bản Ngắn – Trôi – Chắc B2+)',
    time: '3 câu × 45 giây (~82 từ/câu)',
    b2Badge: 'B2+ Cố định (Whereas + Sets them apart + While feels [D1], looks far more [D2] + If I had to pick...)',
    perExamNote: 'Chỉ thêm duy nhất ký hiệu [D] (cặp tính từ ngắn đối lập giữa 2 tranh). Q3 dùng Y HỆT Part 2 Q3!',
    fixedSkeleton:
      'Q1: Both pictures clearly show two sides of [[T:Chủ đề chung 2 tranh]]. // In the first photo, / we can see [[V:Tranh 1: Ai + V-ing]], whereas the second photo shows [[V:Tranh 2: Ai + V-ing]]. // The main thing that sets them apart is that / while the first place feels [[D:Tính từ Tranh 1]], the second looks far more [[D:Tính từ Tranh 2]]. // Despite this, / both scenes show how people find joy in their own way.\nQ2: If I had to pick between the two, / I would surely go for [[T:Lựa chọn của bạn]] rather than the other one. // The main reason is that [[C:Chủ ngữ + động từ nêu lý do chính]]. // For example, [[V:Ví dụ đời thật Vũng Tàu / Công viên / Gia đình]]. // That is why it helps me keep a healthy work-life balance.\nQ3: (Dùng Y HỆT Khung [T] → [B] → [B] của Part 2 Q3!)',
    b2Features: [
      'Cụm B2–C1 cực ngắn 1 âm tiết: "sets them apart" (tạo sự khác biệt), "go for" (chọn), "whereas", "Despite this".',
      'Điều kiện loại 2 ở Q2: "If I had to pick..., I would surely go for..." — không còn từ "definitely" dễ đọc vấp!',
    ],
  },
  {
    part: 'Part 4: 10 nhóm đề → 2 Siêu Gói · Mã hóa [T] [W] [C] [V] → [E1-E2-E3] → [T] [B]',
    time: '60s chuẩn bị + 120s nói (~185 từ)',
    b2Badge: 'B2–C1 Ngắn Gọn (Turning point + Up and down + Deep sense of + Lasting lesson)',
    perExamNote: '100% thống nhất 6 ký hiệu: Q1 ([T] [W] [C] [V]) → Q2 (3 cảm xúc [E]) → Q3 ([T] [B1] [B2]). Chỉ thuộc đúng 2 Siêu Gói (Dự án–APTIS & Vũng Tàu)!',
    fixedSkeleton:
      'I would like to share a truly special time when [[T:Đề Q1]]. // It took place [[W:Khi nào]], at a time when [[C:Bối cảnh Siêu Gói 1 hoặc 2]]. // Because it was far from easy, I had to [[V:Hành động giải quyết (V1)]], which turned out to be a big turning point for me. // As for how I felt during that time, / my mood went up and down a lot. // At first, I felt quite [[E:Cảm xúc trước (Adj)]] because I was not sure how things would go. // Along the way, even though there were times when I felt [[E:Cảm xúc trong (Adj)]], I pushed myself to stay calm and focused. // In the end, once it was all over, / I felt a deep sense of [[E:Cảm xúc sau (Noun)]]. // Moving on to the last point, / in my view, [[T:Ý chính Q3]] plays a key role in our growth for two clear reasons. // First of all, it helps people [[B:Lợi ích 1 (V1)]]. // On top of that, it [[B:Lợi ích 2 (V-s/es)]]. // All in all, / that time taught me a lasting lesson that I still keep today.',
    b2Features: [
      'Chuẩn xác từ loại từng ô: [E1, E2] = Tính từ ngắn · [E3] (sau deep sense of) = Danh từ · [B1] = V1 · [B2] = V-s/es!',
      'Loại bỏ hết từ dài khó đọc (overwhelmed by a profound → felt a deep sense of, memorable experience → truly special time).',
    ],
  },
]

export const SPEAKING_RESCUE_PHRASES = [
  { label: 'Đổi 3 đầu câu Part 1 (siêu ngắn 1–2 âm tiết)', phrase: 'Câu 1: When it comes to [T]...  |  Câu 2: Speaking of [T]...  |  Câu 3: As for [T]...' },
  { label: 'Công thức giải Đề Lạ Part 1 trong 3 giây', phrase: '[T] = rút từ đề → [C] = "my/a + [Adj B2] + [T] + is + a real/useful part of my life" → cắm [V] & [B] của Cụm gần nhất!' },
  { label: 'Cặp [B] VẠN NĂNG cho mọi Q3 (P2, P3, P4)', phrase: 'First of all, it helps people [B: ease stress and stay healthy]. On top of that, it lets us [B: build strong bonds and lasting memories].' },
  { label: 'Câu giờ 3 giây chuẩn B2 khi cần ghép biến số', phrase: 'Well, that is a really good question. Let me think for a second...' },
]

// 5 SUPER-CLUSTERS FOR ALL 22 SPEAKING PART 1 TOPICS (SHORT & SMOOTH B2+)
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
      '[V] chung: share a warm meal with {{family}} and walk in our local park for half an hour',
      '[B] chung: builds our family bond and helps me keep a healthy work-life balance',
    ],
    sharedAction: 'share a warm meal with {{family}} and walk in our local park for half an hour',
    sharedBenefit: 'builds our family bond and helps me keep a healthy work-life balance',
  },
  {
    id: 'C2',
    badge: 'SIÊU CỤM 2 (3 đề)',
    title: 'Công việc Văn phòng, Học Tiếng Anh & Áp lực',
    subtitle: 'Yourself/Job · Learning English · When you feel stressed',
    sharedVocabPack: [
      '[C] lõi: [Adj B2 + T] + is + ... busy office role as {{job}} & APTIS B2 goal',
      '[V] chung: meet tight deadlines well and speak English aloud for half an hour each night',
      '[B] chung: boosts my daily skills and opens new doors in my career',
    ],
    sharedAction: 'meet tight deadlines well and speak English aloud for half an hour each night',
    sharedBenefit: 'boosts my daily skills and opens new doors in my career',
  },
  {
    id: 'C3',
    badge: 'SIÊU CỤM 3 (4 đề)',
    title: 'Thời tiết, Mùa hè, Chuyến đi Vũng Tàu & Ẩm thực',
    subtitle: 'Weather today · Favorite season · Favorite place/Holiday/Weekend · Food',
    sharedVocabPack: [
      '[C] lõi: [Adj B2 + T] + is + ... sunny beach city {{favoritePlace}} / cool breeze',
      '[V] chung: drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and eat fresh seafood',
      '[B] chung: helps our family beat the city heat and make lasting memories',
    ],
    sharedAction: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and eat fresh seafood',
    sharedBenefit: 'helps our family beat the city heat and make lasting memories',
  },
  {
    id: 'C4',
    badge: 'SIÊU CỤM 4 (4 đề)',
    title: 'Bạn thân Phong, Âm nhạc, Thể thao & Phim/Sách',
    subtitle: 'Friends · Music · Sport/Hobbies · Films/Books/TV',
    sharedVocabPack: [
      '[C] lõi: [Adj B2 + T] + is/are + ... funny loyal friend {{friendName}} / soft pop / action films',
      '[V] chung: enjoy it for half an hour after dinner or catch up with {{friendName}} on weekends',
      '[B] chung: lifts my mood right away and opens my mind every day',
    ],
    sharedAction: 'enjoy it for half an hour after dinner or catch up with {{friendName}} on weekends',
    sharedBenefit: 'lifts my mood right away and opens my mind every day',
  },
  {
    id: 'C5',
    badge: 'SIÊU CỤM 5 (5 đề)',
    title: 'Không gian Gọn gàng, Trang phục, Đường đi & Mở rộng',
    subtitle: 'Room at home · Exam room · Clothes · Route/Buses · Birthday/Animal/Email/Ads/Dance',
    sharedVocabPack: [
      '[C] lõi: [clean, tidy, and bright + T] + is/was + ... calm, handy space/style/ride',
      '[V] chung: keep my space and habits neat, on time, and clear in {{city}}',
      '[B] chung: keeps me calm, focused, and ready all day long',
    ],
    sharedAction: 'keep my space and habits neat, on time, and clear in {{city}}',
    sharedBenefit: 'keeps me calm, focused, and ready all day long',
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
    slotC: 'my warm five-member family (including {{family}}) is the biggest pillar of my life in {{city}}',
    slotV: 'share a warm meal with {{family}} and walk in our local park for half an hour',
    slotB: 'builds our family bond and helps me keep a healthy work-life balance',
  },
  {
    id: 2,
    clusterId: 'C1',
    topicVi: '2. Thời gian cho gia đình',
    examQuestions: 'How much time do you spend with your family? / Time for family',
    slotT: 'spending time with my family',
    slotC: 'spending quality time with my warm five-member family is always my top goal in {{city}}',
    slotV: 'share a warm meal with {{family}} and walk in our local park for half an hour',
    slotB: 'builds our family bond and helps me keep a healthy work-life balance',
  },
  {
    id: 7,
    clusterId: 'C1',
    topicVi: '3. Nơi bạn sống / Quê hương',
    examQuestions: 'Tell me about the place you live in / Your hometown',
    hotDec2026: true,
    slotT: 'the place where I live',
    slotC: '{{city}}, my lively hometown, is a bright and handy home for my five-member family',
    slotV: 'share a warm meal with {{family}} and walk in our local park for half an hour',
    slotB: 'builds our family bond and helps me keep a healthy work-life balance',
  },
  {
    id: 8,
    clusterId: 'C1',
    topicVi: '4. Ngôi nhà của bạn / Nhà mới mong muốn',
    examQuestions: 'Describe your home / House or flat? / What do you want in a new house?',
    slotT: 'my home',
    slotC: 'my cozy, well-lit house near a green park is a calm safe spot for my five-member family',
    slotV: 'share a warm meal with {{family}} and walk in our local park for half an hour',
    slotB: 'builds our family bond and helps me keep a healthy work-life balance',
  },
  {
    id: 11,
    clusterId: 'C1',
    topicVi: '5. Ngày điển hình / Buổi tối thư giãn',
    examQuestions: 'Describe your typical day / How do you relax in the evening?',
    hotDec2026: true,
    slotT: 'my evening routine',
    slotC: 'a calm evening routine in our cozy house is the best part of my busy weekdays',
    slotV: 'share a warm meal with {{family}} and walk in our local park for half an hour',
    slotB: 'builds our family bond and helps me keep a healthy work-life balance',
  },
  {
    id: 12,
    clusterId: 'C1',
    topicVi: '6. Hôm qua / Tối qua bạn làm gì (Quá khứ)',
    examQuestions: 'What did you do yesterday / last night?',
    hotDec2026: true,
    isPast: true,
    slotT: 'what I did last night',
    slotC: 'last night in our cozy house with {{family}} was a calm and useful end to my workday',
    slotV: 'share a warm meal with {{family}}, walk in our local park for half an hour, and review English',
    slotB: 'built our family bond and helped me keep a healthy work-life balance',
  },

  // ============ SIÊU CỤM 2 (3 ĐỀ — CÔNG VIỆC & APTIS B2) ============
  {
    id: 3,
    clusterId: 'C2',
    topicVi: '7. Giới thiệu bản thân & Công việc',
    examQuestions: 'Tell me about yourself / Tell me about your job',
    slotT: 'my career',
    slotC: 'my busy office role as {{job}} is a strong career path next to my APTIS B2 goal',
    slotV: 'meet tight deadlines well and speak English aloud for half an hour each night',
    slotB: 'boosts my daily skills and opens new doors in my career',
  },
  {
    id: 4,
    clusterId: 'C2',
    topicVi: '8. Học Tiếng Anh (Lý do / Khó khăn / Lời khuyên)',
    examQuestions: 'Why are you learning English? / How long? / Difficulties & advice',
    slotT: 'learning English',
    slotC: 'learning English for the APTIS B2 goal is a vital step for my busy office role',
    slotV: 'meet tight deadlines well and speak English aloud for half an hour each night',
    slotB: 'boosts my daily skills and opens new doors in my career',
  },
  {
    id: 5,
    clusterId: 'C2',
    topicVi: '9. Khi nào bạn thấy căng thẳng (Stressed)',
    examQuestions: 'When do you feel stressed? / How do you cope with stress?',
    slotT: 'dealing with stress',
    slotC: 'heavy pressure from tight office work and APTIS study is my main cause of stress',
    slotV: 'walk in our local park for half an hour to clear my head before studying English calmly',
    slotB: 'boosts my daily focus and helps me stay steady under stress',
  },

  // ============ SIÊU CỤM 3 (4 ĐỀ — THỜI TIẾT, MÙA HÈ, VŨNG TÀU & ẨM THỰC) ============
  {
    id: 13,
    clusterId: 'C3',
    topicVi: '10. Thời tiết hôm nay',
    examQuestions: 'What is the weather like today?',
    hotDec2026: true,
    slotT: 'today’s weather',
    slotC: 'today’s warm sunny weather with a cool breeze is ideal for outdoor family time in {{city}}',
    slotV: 'take outdoor walks with {{family}} or drive two hours to {{favoritePlace}} on sunny weekends',
    slotB: 'helps our family beat the city heat and make lasting memories',
  },
  {
    id: 14,
    clusterId: 'C3',
    topicVi: '11. Mùa yêu thích trong năm',
    examQuestions: 'What is your favorite season? Why?',
    slotT: 'my favorite season',
    slotC: 'sunny summer during my six-year-old son’s school break is truly my favorite time of year',
    slotV: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and eat fresh seafood',
    slotB: 'helps our family beat the city heat and make lasting memories',
  },
  {
    id: 17,
    clusterId: 'C3',
    topicVi: '12. Nơi yêu thích / Kỳ nghỉ tuyệt nhất / Du lịch / Cuối tuần',
    examQuestions: 'Favorite place / Best holiday / Why like traveling / Weekend activities',
    hotDec2026: true,
    slotT: 'my favorite holiday spot',
    slotC: '{{favoritePlace}}, a sunny beach city two hours from {{city}}, is our family’s ideal weekend trip',
    slotV: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and eat fresh seafood',
    slotB: 'helps our family beat the city heat and make lasting memories',
  },
  {
    id: 18,
    clusterId: 'C3',
    topicVi: '13. Ẩm thực đất nước bạn (Food)',
    examQuestions: 'What is the food like in your country?',
    slotT: 'local food in my country',
    slotC: 'Vietnamese food, like tasty beef Pho and fresh sea dishes, is a true source of pride',
    slotV: 'enjoy a hot bowl of Pho with {{family}} on weekends or fresh seafood in {{favoritePlace}}',
    slotB: 'gives me deep pride and helps our family make lasting memories',
  },

  // ============ SIÊU CỤM 4 (4 ĐỀ — BẠN PHONG & SỞ THÍCH) ============
  {
    id: 6,
    clusterId: 'C4',
    topicVi: '14. Bạn bè / Bạn thân',
    examQuestions: 'Tell me about your friends / What do you do with your friends?',
    hotDec2026: true,
    slotT: 'my close friends',
    slotC: 'my funny and loyal best friend {{friendName}} is a true gift in my life',
    slotV: 'catch up with {{friendName}} on weekends for coffee, action films, or live football',
    slotB: 'lifts my mood right away and opens my mind every day',
  },
  {
    id: 19,
    clusterId: 'C4',
    topicVi: '15. Âm nhạc (Music)',
    examQuestions: 'What is your favorite music? / When & where do you listen?',
    slotT: 'my taste in music',
    slotC: 'soft pop and gentle guitar music on my phone is my favorite daily sound',
    slotV: 'listen to calm songs for half an hour after dinner or share good tracks with {{friendName}}',
    slotB: 'lifts my mood right away and opens my mind every day',
  },
  {
    id: 20,
    clusterId: 'C4',
    topicVi: '16. Thể thao & Sở thích (Sport / Hobbies)',
    examQuestions: 'What sport do you like? / Popular sport / Hobbies',
    hotDec2026: true,
    slotT: 'sports and hobbies',
    slotC: 'brisk walking in the park—plus Vietnam’s top sport, football—is my ideal way to stay fit',
    slotV: 'walk briskly for half an hour after dinner and watch great football games with {{friendName}}',
    slotB: 'lifts my mood right away and keeps my body strong',
  },
  {
    id: 21,
    clusterId: 'C4',
    topicVi: '17. Phim ảnh / Diễn viên / Sách / TV Show',
    examQuestions: 'Favorite film / Film star / Last time at cinema / Favorite book / TV show',
    hotDec2026: true,
    slotT: 'films and books',
    slotC: 'fast action films and useful self-help books are my favorite ways to relax',
    slotV: 'read ten pages of a good book after dinner or watch a fun film with {{friendName}} on weekends',
    slotB: 'lifts my mood right away and opens my mind every day',
  },

  // ============ SIÊU CỤM 5 (5 ĐỀ — GỌN GÀNG, THOẢI MÁI, ĐÚNG GIỜ) ============
  {
    id: 9,
    clusterId: 'C5',
    topicVi: '18. Căn phòng ở nhà của bạn',
    examQuestions: 'Describe your room at home / What would you like to change?',
    slotT: 'my bedroom at home',
    slotC: 'my clean, tidy, and bright bedroom with a neat desk is my favorite quiet corner',
    slotV: 'keep my space neat and clear so I can read and review English calmly each night',
    slotB: 'keeps me calm, focused, and ready all day long',
  },
  {
    id: 10,
    clusterId: 'C5',
    topicVi: '19. Căn phòng bạn ĐANG NGỒI (Phòng thi!)',
    examQuestions: 'Describe the room you are in right now',
    hotDec2026: true,
    slotT: 'the room I am in right now',
    slotC: 'this clean, tidy, and well-lit test room is a calm space for taking my exam',
    slotV: 'sit neatly at my desk with headphones and focus well on each test task',
    slotB: 'keeps me calm, focused, and ready all through the test',
  },
  {
    id: 15,
    clusterId: 'C5',
    topicVi: '20. Quần áo đang mặc / Phong cách ăn mặc',
    examQuestions: 'Describe the clothes you are wearing / Favorite clothes / Uniform',
    slotT: 'the clothes I am wearing',
    slotC: 'this clean, tidy, and light cotton outfit is my go-to style for work and test days',
    slotV: 'pick neat, handy shirts and pants that fit the warm weather in {{city}}',
    slotB: 'keeps me calm, neat, and at ease all day long',
  },
  {
    id: 16,
    clusterId: 'C5',
    topicVi: '21. Đường đến phòng thi / Xe buýt / Đi lại',
    examQuestions: 'Route you took to get here / Best way to travel / Buses',
    isPast: true,
    slotT: 'the route I took to get here',
    slotC: 'my smooth thirty-minute ride along the main road was an easy trip before rush hour',
    slotV: 'leave early to be on time, and on busy days I also support clean city buses in {{city}}',
    slotB: 'kept me calm, fresh, and ready for the exam',
  },
  {
    id: 22,
    clusterId: 'C5',
    topicVi: '22. Sinh nhật / Động vật / Email / Quảng cáo / Khiêu vũ',
    examQuestions: 'Birthday · Animal · Email · Advertisements · Dancing (chỉ đổi cụm trong ngoặc)',
    slotT: 'daily topics like [my birthday / pets / email / ads / dancing]',
    slotC: 'a simple, handy choice—like [a cozy family meal / loyal dogs / fast work emails / short useful ads / lively local dance]—is what I enjoy most',
    slotV: 'keep it simple, neat, and warm with {{family}} and {{friendName}} in {{city}}',
    slotB: 'keeps me calm, glad, and well connected all day long',
  },
]

export function buildP1Template(item: SpeakingP1SlotItem, opener = 'When it comes to'): string {
  const actionLead = item.isPast
    ? 'Even though I had a busy schedule as {{job}} in {{city}}, / I still found time to '
    : 'Even though I have a busy schedule as {{job}} in {{city}}, / I always make time to '
  const closingLead = item.isPast
    ? 'What I loved most about it was that / it not only helped me wind down and clear my head, / but also '
    : 'What I love most about it is that / it not only helps me wind down and clear my head, / but also '

  return `${opener} [[T:${item.slotT}]], / I would say that [[C:${item.slotC}]], / which is something I truly value in daily life. // ${actionLead}[[V:${item.slotV}]]. // ${closingLead}[[B:${item.slotB}]].`
}

// PART 2 & 3 PICTURES — SHORT & SMOOTH B2+ WITH UNIVERSAL [T] [C] [V] [B] [E] [W] [D]!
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
      'Looking closely at this picture, / the first thing I notice is [[V:a young couple hanging a framed photo]] in [[W:a cozy, bright living room]]. // Judging from their outfits and warm smiles, / they seem to be [[E:glad and helpful]] while [[V:checking if the frame is straight]]. // In the background, / I can also see [[W:neat chairs and soft daylight]], which creates a very warm and cozy mood. // Overall, it is a lovely scene that shows a special everyday moment.',
    q2Prompt: 'Tell me about the last time you decorated or cleaned your home.',
    q2Template:
      'In my own life, / the best time I [[V:cleaned and set up our cozy house]] was [[W:last month with {{family}}]]. // Even though I had felt quite worn out from my busy office work in {{city}}, / [[C:tidying our living room and hanging photos from {{favoritePlace}} was truly joyful]]. // What made it truly special was that / it not only helped me wind down and clear my head, / but also left me feeling [[E:calm and thankful]].',
    q3Prompt: 'Why do people enjoy decorating their living space?',
    q3Template:
      'In my view, / [[T:fixing up a cozy home]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:wind down after busy workdays and stay calm]], which is vital for daily health. // On top of that, / it lets us [[B:spend quality time together and make lasting memories]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-mom-bike',
    part: 'Part 2',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'Mẹ dạy con tập đi xe đạp',
    hotDate: 'HOT 16/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing I notice is [[V:a mother teaching her young child to ride a bike]] in [[W:a green local park]]. // Judging from their outfits and warm smiles, / they seem to be [[E:glad and focused]] while [[V:the mother gently holds the seat for balance]]. // In the background, / I can also see [[W:shady trees and warm sunny skies]], which creates a very warm and cozy mood. // Overall, it is a lovely scene that shows a special everyday moment.',
    q2Prompt: 'Tell me about a skill you learned or practiced recently.',
    q2Template:
      'In my own life, / the best time I [[V:learned a tough new skill]] was [[W:over the past few months with my friend {{friendName}}]]. // Even though I had felt quite worn out from my busy office work in {{city}}, / [[C:speaking English aloud each night for APTIS B2 was truly worth it]]. // What made it truly special was that / it not only boosted my daily skills, / but also left me feeling [[E:proud and thankful]].',
    q3Prompt: 'Why is it important for parents to spend outdoor time with children?',
    q3Template:
      'In my view, / [[T:outdoor family time]] plays a key role in modern life for two clear reasons. // First of all, / it helps kids [[B:stay active away from phone screens and keep fit]], which is vital for daily health. // On top of that, / it lets us [[B:spend quality time together and make lasting memories]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-cook-alone-together',
    part: 'Part 3',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'So sánh: Nấu ăn một mình vs Gia đình nấu ăn / Picnic',
    hotDate: 'HOT 12/12 & 16/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly show two sides of [[T:cooking daily meals]]. // In the first photo, / we can see [[V:a woman cooking quietly alone in a tidy kitchen]], whereas the second photo shows [[V:a happy family cooking and laughing together]]. // The main thing that sets them apart is that / while the first place feels [[D:calm and quiet]], the second looks far more [[D:warm and lively]]. // Despite this, / both scenes show how people find joy in their own way.',
    q2Prompt: 'Do you prefer cooking alone or with others?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:cooking together with {{family}}]] rather than the other one. // The main reason is that [[C:shared cooking is a fun way to turn daily chores into quality time]]. // For example, [[V:each night in {{city}}, we share a warm meal and talk about our day]]. // That is why it helps me keep a healthy work-life balance.',
    q3Prompt: 'Is learning to cook important for young people?',
    q3Template:
      'In my view, / [[T:learning to cook]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:eat clean food, save money, and stay healthy]], which is vital for daily health. // On top of that, / it lets us [[B:spend quality time together and make lasting memories]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-train-bus',
    part: 'Part 2',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'Hai người phụ nữ trên tàu lửa / Cô gái trên xe du lịch',
    hotDate: 'HOT 14/12 & 20/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing I notice is [[V:two smiling women sitting side by side]] in [[W:a cozy train coach]]. // Judging from their outfits and warm smiles, / they seem to be [[E:calm and eager]] while [[V:chatting happily on their trip]]. // In the background, / I can also see [[W:green views outside the window]], which creates a very warm and cozy mood. // Overall, it is a lovely scene that shows a special everyday moment.',
    q2Prompt: 'Tell me about the last time you traveled somewhere.',
    q2Template:
      'In my own life, / the best time I [[V:took a weekend trip]] was [[W:last summer with {{family}}]]. // Even though I had felt quite worn out from my busy office work in {{city}}, / [[C:our two-hour drive to {{favoritePlace}} to swim and eat fresh seafood was truly great]]. // What made it truly special was that / it not only helped me wind down and clear my head, / but also left me feeling [[E:calm and thankful]].',
    q3Prompt: 'Why do people enjoy traveling together rather than alone?',
    q3Template:
      'In my view, / [[T:traveling together]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:escape city noise, share costs, and wind down]], which is vital for daily health. // On top of that, / it lets us [[B:share nice views and joyful moments]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-mountain-beach',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Leo núi vs Bãi biển',
    hotDate: 'HOT 20/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly show two sides of [[T:outdoor trips in nature]]. // In the first photo, / we can see [[V:hikers climbing a rocky hill path with backpacks]], whereas the second photo shows [[V:people resting on a sunny sandy beach by blue water]]. // The main thing that sets them apart is that / while the first place feels [[D:bold and active]], the second looks far more [[D:calm and cool]]. // Despite this, / both scenes show how people find joy in their own way.',
    q2Prompt: 'Which place would you prefer to visit and why?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:visiting the sunny beach]] rather than the other one. // The main reason is that [[C:a sunny sea trip is the safest and easiest choice for my five-member family]]. // For example, [[V:each summer we drive two hours to {{favoritePlace}} so my six-year-old son can swim and eat seafood]]. // That is why it helps me keep a healthy work-life balance.',
    q3Prompt: 'Why are people so attracted to natural beauty?',
    q3Template:
      'In my view, / [[T:natural beauty]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:escape dirty city air and wind down]], which is vital for daily health. // On top of that, / it lets us [[B:slow down and share outdoor fun]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-trash-trees',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Nhặt rác vs Trồng cây bảo vệ môi trường',
    hotDate: 'HOT 19/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly show two sides of [[T:caring for nature]]. // In the first photo, / we can see [[V:helpers picking up plastic trash into bags]], whereas the second photo shows [[V:people planting young green trees in the soil]]. // The main thing that sets them apart is that / while the first place feels [[D:quick and hands-on]], the second looks far more [[D:green and lasting]]. // Despite this, / both scenes show how people do good for their town.',
    q2Prompt: 'Which activity do you think is more useful?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:planting young green trees]] rather than the other one. // The main reason is that [[C:city trees are a lasting shield that cools the air and keeps it clean]]. // For example, [[V:each night I walk under shady trees in our local park in {{city}}]]. // That is why it creates a deep lasting impact.',
    q3Prompt: 'What are the benefits of planting trees in cities?',
    q3Template:
      'In my view, / [[T:planting city trees]] plays a key role in modern life for two clear reasons. // First of all, / it helps cities [[B:cut dirty air, cool the streets, and protect health]], which is vital for daily health. // On top of that, / it lets us [[B:walk outdoors and meet in green parks]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-car-train',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Đi Ô tô vs Đi Tàu hỏa',
    hotDate: 'HOT 07/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly show two sides of [[T:traveling between cities]]. // In the first photo, / we can see [[V:a family riding inside a private car]], whereas the second photo shows [[V:people resting at ease on a modern train]]. // The main thing that sets them apart is that / while the first place feels [[D:private and flexible]], the second looks far more [[D:open and calm]]. // Despite this, / both scenes show how people find joy in their own way.',
    q2Prompt: 'Which means of transport do you prefer for long trips?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:driving a private car for short beach trips]] rather than the other one. // The main reason is that [[C:a private car is far easier when traveling with my parents and six-year-old son]]. // For example, [[V:we smoothly drive two hours from {{city}} to {{favoritePlace}} each summer]]. // That is why it fits my family’s life much better.',
    q3Prompt: 'How can cities encourage more people to use public transport?',
    q3Template:
      'In my view, / [[T:using public buses and trains]] plays a key role in modern life for two clear reasons. // First of all, / keeping trains [[B:on time and low-cost helps cut traffic and smoke]], which is vital for daily health. // On top of that, / it lets us [[B:rest without driving stress]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-farm-office',
    part: 'Part 3',
    clusterTag: 'Cụm Công việc & Cân bằng',
    title: 'So sánh: Làm việc ở Nông trại vs Văn phòng',
    hotDate: 'HOT 14/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly show two sides of [[T:places where people work]]. // In the first photo, / we can see [[V:a smiling woman tending plants outdoors on a sunny farm]], whereas the second photo shows [[V:a man in smart clothes working on a laptop at a desk]]. // The main thing that sets them apart is that / while the first place feels [[D:active and open]], the second looks far more [[D:neat and indoor]]. // Despite this, / both scenes show how people find joy in their own way.',
    q2Prompt: 'Where would you prefer to work, indoors or outdoors?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:a steady office job with daily outdoor breaks]] rather than the other one. // The main reason is that [[C:working as {{job}} is safe and steady, while outdoor walks keep my mind fresh]]. // For example, [[V:I walk around our local park for half an hour each night after dinner]]. // That is why it helps me keep a healthy work-life balance.',
    q3Prompt: 'Why do many people prefer working outdoors nowadays?',
    q3Template:
      'In my view, / [[T:working outdoors]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:stay off screens all day and breathe fresh air]], which is vital for daily health. // On top of that, / it lets us [[B:keep active and break dull routines]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
]

// PART 4: 2 SUPER-PACKS WITH SHORT & SMOOTH B2+ TAGS [T] [W] [C] [V] [E] [B]!
export interface P4SuperPackInfo {
  chapter: 'work' | 'trip'
  title: string
  coversCount: string
  sharedVocab: string[]
}

export const P4_SUPER_PACKS: P4SuperPackInfo[] = [
  {
    chapter: 'work',
    title: 'SIÊU GÓI 1: Dự án Công sở & Thi APTIS B2 (6 nhóm đề → 1 bộ từ ngắn!)',
    coversCount: 'Thử thách · Thành tựu · Học kỹ năng mới · Chọn lựa · Giúp bạn · Làm việc nhóm · Vội vã · Đặt câu hỏi',
    sharedVocab: [
      '[C]: urgent office task as {{job}} at the same time as my APTIS B2 exam',
      '[V]: set a clear daily plan and team up with {{friendName}}',
      '[E]: tense and worried → worn out → relief and true pride',
      '[B]: step out of their comfort zone · builds lasting strength and trust',
    ],
  },
  {
    chapter: 'trip',
    title: 'SIÊU GÓI 2: Chuyến đi Vũng Tàu cùng Gia đình & Phong (4 nhóm đề → 1 bộ từ ngắn!)',
    coversCount: 'Thư giãn · Du lịch · Thể thao mạo hiểm · Tiết kiệm / Hoãn mua · Quà tặng · Cười lớn · Nghệ thuật · Lịch sự',
    sharedVocab: [
      '[C]: two-hour drive from {{city}} to {{favoritePlace}} with {{family}} and {{friendName}}',
      '[V]: turn off work alerts / paddle safely / stick to a tight budget / stay polite',
      '[E]: worn out → thrilled / truly glad → peace and deep thanks',
      '[B]: stop burnout and gain fresh energy · deepens family ties and lasting memories',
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
    slotTopic: 'I faced a tough goal and got a big result',
    slotWhen: 'a few months ago',
    slotSituation: 'my urgent office task as {{job}} came at the same time as my APTIS B2 exam',
    slotAction: 'set a clear daily plan, cut back on social media, and study English each night',
    slotFeelBefore: 'tense and worried',
    slotFeelDuring: 'quite worn out',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'facing tough goals',
    slotReason1: 'step out of their comfort zone and find hidden strengths',
    slotReason2: 'builds lasting grit and trust in ourselves for future goals',
  },
  {
    id: 'p4-new-skill',
    title: '2. Học một kỹ năng mới (Learn a new skill)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you learned a new skill.',
    q2: 'How did you feel during the learning process?',
    q3: 'Why is lifelong learning important for adults?',
    slotTopic: 'I learned a useful new skill — smooth English speaking',
    slotWhen: 'a few months ago',
    slotSituation: 'my urgent office task as {{job}} came at the same time as my APTIS B2 exam',
    slotAction: 'set a clear daily plan and speak aloud each night with my close friend {{friendName}}',
    slotFeelBefore: 'tense and worried',
    slotFeelDuring: 'worn out whenever I forgot words',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'learning new skills at any age',
    slotReason1: 'step out of their comfort zone and open new career doors',
    slotReason2: 'builds lasting grit and keeps our minds sharp',
  },
  {
    id: 'p4-choices',
    title: '3. Đưa ra một lựa chọn khó (Making choices)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you had to make a difficult choice.',
    q2: 'How did you feel before and after making it?',
    q3: 'Why do people find making decisions difficult?',
    slotTopic: 'I had to make a tough choice',
    slotWhen: 'a few months ago',
    slotSituation: 'resting after my busy work as {{job}} clashed with studying nights for APTIS B2',
    slotAction: 'weigh the pros and cons, set a clear weekday study plan, and keep weekends fully for {{family}}',
    slotFeelBefore: 'tense and worried',
    slotFeelDuring: 'worn out and unsure',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'making smart choices',
    slotReason1: 'see their top goals clearly instead of wasting time',
    slotReason2: 'builds lasting trust in ourselves and stops future regret',
  },
  {
    id: 'p4-help-friend',
    title: '4. Giúp đỡ một người bạn / Chia sẻ tài sản',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you helped a friend or shared something valuable.',
    q2: 'How did you feel afterwards?',
    q3: 'Why is helping each other important in society?',
    slotTopic: 'I gave a big hand to my close friend {{friendName}}',
    slotWhen: 'last month',
    slotSituation: 'his laptop broke right before a key talk while I was also busy as {{job}}',
    slotAction: 'lend him my spare laptop and spend one night fixing his slides with a clear plan',
    slotFeelBefore: 'worried about the tight deadline',
    slotFeelDuring: 'tired yet keen to help',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'helping one another',
    slotReason1: 'ease heavy stress for friends facing sudden trouble',
    slotReason2: 'builds deep trust and spreads kindness in daily life',
  },
  {
    id: 'p4-teamwork',
    title: '5. Làm việc nhóm / Khác thế hệ / Nhận feedback tốt',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you worked in a team (or received positive feedback).',
    q2: 'How did you feel about working together?',
    q3: 'What are the benefits of teamwork across generations?',
    slotTopic: 'I teamed up with both older and younger staff and got great praise',
    slotWhen: 'last month',
    slotSituation: 'my urgent office task as {{job}} paired wise older staff with smart young teammates',
    slotAction: 'set a clear plan so older wisdom and young tech skills worked smoothly side by side',
    slotFeelBefore: 'unsure about our mixed styles',
    slotFeelDuring: 'tested yet truly eager',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'teamwork across age groups',
    slotReason1: 'break old habits by mixing wisdom with fresh ideas',
    slotReason2: 'builds mutual respect and better work results',
  },
  {
    id: 'p4-hurry-question',
    title: '6. Một lần vội vã / Đặt câu hỏi khó / Thay đổi thói quen',
    chapter: 'work',
    q1: 'Tell me about a time you were in a hurry / asked a difficult question / changed a habit.',
    q2: 'How did you feel before and after?',
    q3: 'Why are time management and honest communication important?',
    slotTopic: 'I was in a rush and changed my daily habit',
    slotWhen: 'last month',
    slotSituation: 'heavy traffic almost made me late for a key meeting where I had to ask my boss a tough question',
    slotAction: 'stay calm, ask clearly for direct answers, and build a new habit of waking up half an hour early',
    slotFeelBefore: 'tense and rushed',
    slotFeelDuring: 'a bit shy for a short moment',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'good time planning and honest talk',
    slotReason1: 'cut needless stress and keep daily work smooth',
    slotReason2: 'builds strong work trust and self-control',
  },
  {
    id: 'p4-relax',
    title: '7. Một lần thư giãn / Du lịch / Hòa mình vào thiên nhiên',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you felt truly relaxed or took a memorable trip.',
    q2: 'How did you feel before and after?',
    q3: 'Why is taking regular breaks in nature important?',
    slotTopic: 'I got away from daily stress and felt truly fresh',
    slotWhen: 'last summer',
    slotSituation: 'our two-hour drive from {{city}} to {{favoritePlace}} with {{family}} came right after busy workweeks',
    slotAction: 'turn off work alerts, swim at dawn, and enjoy fresh seafood by the sea',
    slotFeelBefore: 'worn out from busy workweeks',
    slotFeelDuring: 'truly calm in the cool sea breeze',
    slotFeelAfter: 'peace and deep thanks',
    slotQ3Idea: 'taking breaks close to nature',
    slotReason1: 'stop burnout and gain fresh body and mind energy',
    slotReason2: 'deepens family ties and makes lasting memories',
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
    slotSituation: 'our sea trip to {{favoritePlace}} with {{family}} and {{friendName}} gave us a bold water sport to try',
    slotAction: 'listen to the safety guide, check my life vest, and paddle safely with {{friendName}}',
    slotFeelBefore: 'nervous about tipping over',
    slotFeelDuring: 'thrilled by the rush of the waves',
    slotFeelAfter: 'pride, peace, and deep thanks',
    slotQ3Idea: 'trying safe bold sports',
    slotReason1: 'beat boredom and gain fresh energy away from city routines',
    slotReason2: 'builds courage and makes lasting memories with friends',
  },
  {
    id: 'p4-save-money',
    title: '9. Tiết kiệm tiền / Muốn mua món đắt nhưng tạm hoãn',
    chapter: 'trip',
    q1: 'Tell me about a time you saved money (or postponed buying something expensive).',
    q2: 'How did you feel during the process and afterwards?',
    q3: 'Why is smart financial planning important?',
    slotTopic: 'I put a pricey watch on hold to save for our family trip',
    slotWhen: 'earlier this year',
    slotSituation: 'paying for our summer trip to {{favoritePlace}} with {{family}} meant much more than buying a pricey item',
    slotAction: 'stick to a tight monthly budget, eat home meals, and put cash aside each payday',
    slotFeelBefore: 'eager yet a bit let down',
    slotFeelDuring: 'steady and keen for the trip',
    slotFeelAfter: 'pride and deep thanks',
    slotQ3Idea: 'smart money planning',
    slotReason1: 'avoid money stress and stay ready for sudden needs',
    slotReason2: 'puts savings into shared trips that deepen family ties',
  },
  {
    id: 'p4-gift-art-politeness',
    title: '10. Nhận quà / Cười lớn / Triển lãm tranh / Phép lịch sự / Người nước ngoài',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you received a gift / visited an exhibition / met an impolite person or foreigner.',
    q2: 'How did you feel at that moment?',
    q3: 'Why do kindness, culture, and politeness matter in daily life?',
    slotTopic: 'I had a special mix of art, polite talk, and big laughs',
    slotWhen: 'during our summer trip to {{favoritePlace}}',
    slotSituation: 'our visit to a local art hall with {{family}} and {{friendName}} had us guide a tourist and share a surprise gift book at dinner',
    slotAction: 'stay calm and polite in line, help the foreign guest warmly, and laugh out loud over old tales',
    slotFeelBefore: 'a bit tired from the drive',
    slotFeelDuring: 'amazed at first, then truly glad',
    slotFeelAfter: 'warmth and deep thanks',
    slotQ3Idea: 'being polite, open to art, and kind',
    slotReason1: 'stop needless fights and keep public places warm for locals and guests',
    slotReason2: 'deepens true friendships and makes lasting memories beyond pricey gifts',
  },
]

export function buildP4Template(t: SpeakingP4Topic): string {
  return `I would like to share a truly special time when [[T:${t.slotTopic}]]. // It took place [[W:${t.slotWhen}]], at a time when [[C:${t.slotSituation}]]. // Because it was far from easy, I had to [[V:${t.slotAction}]], which turned out to be a big turning point for me.\n\nAs for how I felt during that time, / my mood went up and down a lot. // At first, I felt quite [[E:${t.slotFeelBefore}]] because I was not sure how things would go. // Along the way, even though there were times when I felt [[E:${t.slotFeelDuring}]], I pushed myself to stay calm and focused. // In the end, once it was all over, / I felt a deep sense of [[E:${t.slotFeelAfter}]].\n\nMoving on to the last point, / in my view, [[T:${t.slotQ3Idea}]] plays a key role in our growth for two clear reasons. // First of all, it helps people [[B:${t.slotReason1}]]. // On top of that, it [[B:${t.slotReason2}]]. // All in all, / that time taught me a lasting lesson that I still keep today.`
}
