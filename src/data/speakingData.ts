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
    part: 'Part 1: 22 đề → 5 Siêu Cụm · [C] [V] Siêu Đơn Giản (Vừa Khít 27–30s · Chắc B2+)',
    time: '3 câu × 30 giây (~66–72 từ/câu)',
    b2Badge: 'B2+ Gánh Bằng Khung Xương · [C] & [V] Ngắn 6–10 Từ Thông Dụng Nhất',
    perExamNote:
      'Khung câu cố định đã gánh trọn 100% ngữ pháp B2–C1 (When it comes to + which + Even though + not only... but also). Phần [C] và [V] chỉ cần câu đơn ngắn, từ siêu quen — đọc trôi hết bài đúng giây thứ 28–30!',
    fixedSkeleton:
      'When it comes to [[T:Từ khóa chủ đề (N / V-ing)]], / I would say that [[C:Chủ ngữ ngắn chứa T + is/was + cụm 4–5 từ]], / which is something I truly value in daily life. // Even though I have a busy schedule as {{job}} in {{city}}, / I always make time to [[V:1–2 hành động ngắn quen thuộc]]. // Best of all, / it not only helps me wind down, / but also [[B:lợi ích ngắn của cụm]].',
    b2Features: [
      'Khung cố định gánh đủ 4 cấu trúc B2+: "When it comes to", "which is something I truly value", "Even though...", "Best of all, it not only..., but also..."!',
      '[C] rút gọn tối đa 7–10 từ cực thông dụng (VD: "my close family is the best part of my life").',
      '[V] rút gọn còn 1 hành động quen thuộc 7–10 từ (VD: "have dinner with my family and walk in the park") → Nói trọn cả 3 câu vừa khít 30 giây!',
    ],
  },
  {
    part: 'Part 2: Tả 1 tranh + 2 câu phụ · [C] [V] Ngắn Gọn Dễ Bật Miệng (B2+)',
    time: '3 câu × 45 giây (~75 từ/câu)',
    b2Badge: 'B2+ Cố định (Looking closely + Judging from + Had felt worn out + Best of all + First of all)',
    perExamNote: '1 ca thi CHỈ CÓ 1 ĐỀ Part 2 → Khung Q1–Q2–Q3 giữ nguyên chuẩn B2+; phần [V] và [C] chỉ dùng động từ & mệnh đề thông dụng nhất.',
    fixedSkeleton:
      'Q1: Looking closely at this picture, / the first thing I notice is [[V:Ai + đang làm gì ngắn gọn]] in [[W:Địa điểm]]. // Judging from their outfits and warm smiles, / they seem to be [[E:Tính từ trạng thái]] while [[V:Hành động phụ ngắn]]. // In the background, / I can also see [[W:Bối cảnh / Thời tiết]], which creates a very warm and cozy mood. // Overall, it is a lovely scene that shows a special everyday moment.\nQ2: In my own life, / the best time I [[V:Động từ quá khứ ngắn]] was [[W:Khi nào + Với ai]]. // Even though I had felt quite worn out from my busy office work in {{city}}, / [[C:Câu đơn ngắn về chuyện thật]]. // Best of all, / it not only helped me wind down, / but also left me feeling [[E:calm and thankful]].\nQ3: In my view, / [[T:Chủ đề Q3]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:Lợi ích 1 (V1)]], which is vital for daily health. // On top of that, / it lets us [[B:Lợi ích 2 (V1)]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
    b2Features: [
      'Khung cố định gánh ngữ pháp B2–C1: Quá khứ hoàn thành (had felt worn out), song song (not only..., but also...), mệnh đề quan hệ (which creates / which builds).',
      'Ô [C] và [V] dùng từ vựng thông dụng bậc nhất (have dinner, ride a bike, clean our house, drive to Vung Tau) nên không bao giờ khựng giữa chừng.',
    ],
  },
  {
    part: 'Part 3: So sánh 2 tranh + 2 câu phụ · [C] [V] Đơn Giản Chuẩn B2+',
    time: '3 câu × 45 giây (~75 từ/câu)',
    b2Badge: 'B2+ Cố định (Whereas + Sets them apart + While feels [D1], looks far more [D2] + If I had to pick...)',
    perExamNote: 'Chỉ cần tả hành động thật đơn giản ở [V] và nêu 1 lý do ngắn ở [C]. Q3 dùng Y HỆT Part 2 Q3!',
    fixedSkeleton:
      'Q1: Both pictures clearly show two sides of [[T:Chủ đề chung 2 tranh]]. // In the first photo, / we can see [[V:Tranh 1: Ai + V-ing ngắn]], whereas the second photo shows [[V:Tranh 2: Ai + V-ing ngắn]]. // The main thing that sets them apart is that / while the first place feels [[D:Tính từ Tranh 1]], the second looks far more [[D:Tính từ Tranh 2]]. // Despite this, / both scenes show how people find joy in their own way.\nQ2: If I had to pick between the two, / I would surely go for [[T:Lựa chọn của bạn]] rather than the other one. // The main reason is that [[C:1 câu đơn ngắn nêu lý do]]. // For example, [[V:1 ví dụ đời thật ngắn]]. // That is why it helps me keep a healthy work-life balance.\nQ3: (Dùng Y HỆT Khung [T] → [B] → [B] của Part 2 Q3!)',
    b2Features: [
      'Cụm B2–C1 cực ngắn 1 âm tiết: "sets them apart", "go for", "whereas", "Despite this".',
      'Điều kiện loại 2 ở Q2: "If I had to pick..., I would surely go for..." — kết hợp [C] & [V] ngắn 7–10 từ cực dễ nói.',
    ],
  },
  {
    part: 'Part 4: 10 nhóm đề → 2 Siêu Gói · [C] [V] Đơn Giản Hóa (180s = 60s + 120s)',
    time: '60s chuẩn bị + 120s nói (~170 từ)',
    b2Badge: 'B2–C1 Cố định (Turning point + Up and down + Deep sense of + Lasting lesson)',
    perExamNote: 'Chỉ nhớ đúng 2 bối cảnh cực ngắn (Siêu Gói 1: Dự án + thi APTIS · Siêu Gói 2: Chuyến đi Vũng Tàu). Phần [C] và [V] dùng câu đơn giản nhất!',
    fixedSkeleton:
      'I would like to share a truly special time when [[T:Đề Q1]]. // It took place [[W:Khi nào]], at a time when [[C:Bối cảnh ngắn Siêu Gói 1 hoặc 2]]. // Because it was far from easy, I had to [[V:Hành động ngắn gọn (V1)]], which turned out to be a big turning point for me. // As for how I felt during that time, / my mood went up and down a lot. // At first, I felt quite [[E:Cảm xúc trước (Adj)]] because I was not sure how things would go. // Along the way, even though there were times when I felt [[E:Cảm xúc trong (Adj)]], I pushed myself to stay calm and focused. // In the end, once it was all over, / I felt a deep sense of [[E:Cảm xúc sau (Noun)]]. // Moving on to the last point, / in my view, [[T:Ý chính Q3]] plays a key role in our growth for two clear reasons. // First of all, it helps people [[B:Lợi ích 1 (V1)]]. // On top of that, it [[B:Lợi ích 2 (V-s/es)]]. // All in all, / that time taught me a lasting lesson that I still keep today.',
    b2Features: [
      'Khung cố định đã đảm bảo B2–C1 (which turned out to be, even though there were times when, a deep sense of, plays a key role).',
      'Ô [C] và [V] chỉ còn 1 câu ngắn 8–11 từ thông dụng, giảm một nửa gánh nặng ghi nhớ!',
    ],
  },
]

export const SPEAKING_RESCUE_PHRASES = [
  { label: 'Đổi 3 đầu câu Part 1 (siêu ngắn 1–2 âm tiết)', phrase: 'Câu 1: When it comes to [T]...  |  Câu 2: Speaking of [T]...  |  Câu 3: As for [T]...' },
  { label: 'Công thức giải Đề Lạ Part 1 trong 3 giây', phrase: '[T] = rút từ đề → [C] = "my/this + [T] + is + a nice/useful part of my life" → cắm [V] & [B] của Cụm gần nhất!' },
  { label: 'Cặp [B] VẠN NĂNG cho mọi Q3 (P2, P3, P4)', phrase: 'First of all, it helps people [B: ease stress and stay healthy]. On top of that, it lets us [B: build strong bonds and happy memories].' },
  { label: 'Câu giờ 3 giây chuẩn B2 khi cần ghép biến số', phrase: 'Well, that is a really good question. Let me think for a second...' },
]

// 5 SUPER-CLUSTERS FOR ALL 22 SPEAKING PART 1 TOPICS — ULTRA-SIMPLE [C] & [V] (~66-74 WORDS = 27-30s PERFECT!)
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
      '[C] ngắn: [Adj + T] + is/was + ... the best part of my life / a cozy place to live',
      '[V] chung (10 từ): have dinner with my family and walk in the park',
      '[B] chung (9 từ): builds our family bond and keeps my life balanced',
    ],
    sharedAction: 'have dinner with my family and walk in the park',
    sharedBenefit: 'builds our family bond and keeps my life balanced',
  },
  {
    id: 'C2',
    badge: 'SIÊU CỤM 2 (3 đề)',
    title: 'Công việc Văn phòng, Học Tiếng Anh & Áp lực',
    subtitle: 'Yourself/Job · Learning English · When you feel stressed',
    sharedVocabPack: [
      '[C] ngắn: [Adj + T] + is + ... busy but useful / a key goal for my job',
      '[V] chung (10 từ): finish my work on time and study English each night',
      '[B] chung (9 từ): boosts my daily skills and helps my career grow',
    ],
    sharedAction: 'finish my work on time and study English each night',
    sharedBenefit: 'boosts my daily skills and helps my career grow',
  },
  {
    id: 'C3',
    badge: 'SIÊU CỤM 3 (4 đề)',
    title: 'Thời tiết, Mùa hè, Chuyến đi Vũng Tàu & Ẩm thực',
    subtitle: 'Weather today · Favorite season · Favorite place/Holiday/Weekend · Food',
    sharedVocabPack: [
      '[C] ngắn: [Adj + T] + is + ... great for going out / my favorite trip',
      '[V] chung (11 từ): drive to {{favoritePlace}} with my family to swim and eat seafood',
      '[B] chung (9 từ): helps us beat the heat and make great memories',
    ],
    sharedAction: 'drive to {{favoritePlace}} with my family to swim and eat seafood',
    sharedBenefit: 'helps us beat the heat and make great memories',
  },
  {
    id: 'C4',
    badge: 'SIÊU CỤM 4 (4 đề)',
    title: 'Bạn thân Phong, Âm nhạc, Thể thao & Phim/Sách',
    subtitle: 'Friends · Music · Sport/Hobbies · Films/Books/TV',
    sharedVocabPack: [
      '[C] ngắn: [Adj + T] + is/are + ... loyal and funny / my favorite way to relax',
      '[V] chung (9 từ): enjoy it at night or meet {{friendName}} on weekends',
      '[B] chung (8 từ): lifts my mood fast and opens my mind',
    ],
    sharedAction: 'enjoy it at night or meet {{friendName}} on weekends',
    sharedBenefit: 'lifts my mood fast and opens my mind',
  },
  {
    id: 'C5',
    badge: 'SIÊU CỤM 5 (5 đề)',
    title: 'Không gian Gọn gàng, Trang phục, Đường đi & Mở rộng',
    subtitle: 'Room at home · Exam room · Clothes · Route/Buses · Birthday/Animal/Email/Ads/Dance',
    sharedVocabPack: [
      '[C] ngắn: [clean, tidy + T] + is/was + ... a quiet place / an easy style',
      '[V] chung (10 từ): keep my space neat and stay on time every day',
      '[B] chung (8 từ): keeps me calm, focused, and ready all day',
    ],
    sharedAction: 'keep my space neat and stay on time every day',
    sharedBenefit: 'keeps me calm, focused, and ready all day',
  },
]

export interface SpeakingP1SlotItem {
  id: number
  clusterId: P1ClusterId
  topicVi: string
  examQuestions: string
  hotDec2026?: boolean
  isPast?: boolean
  // UNIFIED ULTRA-SIMPLE SLOTS: [T] Topic · [C] Short Clause (7-10w) · [V] Simple Action (8-11w) · [B] Short Benefit (8-9w)
  slotT: string
  slotC: string
  slotV: string
  slotB: string
}

export const SPEAKING_P1_ALL_22: SpeakingP1SlotItem[] = [
  // ============ SIÊU CỤM 1 (6 ĐỀ — CỰC NGẮN & THÔNG DỤNG, CHỈ 66–72 TỪ/BÀI!) ============
  {
    id: 1,
    clusterId: 'C1',
    topicVi: '1. Gia đình / Thành viên gia đình',
    examQuestions: 'Tell me about your family / Describe a member in your family',
    hotDec2026: true,
    slotT: 'my family',
    slotC: 'my close family of five is the best part of my life',
    slotV: 'have dinner with my family and walk in the park',
    slotB: 'builds our family bond and keeps my life balanced',
  },
  {
    id: 2,
    clusterId: 'C1',
    topicVi: '2. Thời gian cho gia đình',
    examQuestions: 'How much time do you spend with your family? / Time for family',
    slotT: 'spending time with my family',
    slotC: 'spending free time with my family is always my top goal',
    slotV: 'have dinner with my family and walk in the park',
    slotB: 'builds our family bond and keeps my life balanced',
  },
  {
    id: 7,
    clusterId: 'C1',
    topicVi: '3. Nơi bạn sống / Quê hương',
    examQuestions: 'Tell me about the place you live in / Your hometown',
    hotDec2026: true,
    slotT: 'the place where I live',
    slotC: '{{city}} is a lively and handy city for my family',
    slotV: 'have dinner with my family and walk in the park',
    slotB: 'builds our family bond and keeps my life balanced',
  },
  {
    id: 8,
    clusterId: 'C1',
    topicVi: '4. Ngôi nhà của bạn / Nhà mới mong muốn',
    examQuestions: 'Describe your home / House or flat? / What do you want in a new house?',
    slotT: 'my home',
    slotC: 'my cozy house near a park is a quiet place to rest',
    slotV: 'have dinner with my family and walk in the park',
    slotB: 'builds our family bond and keeps my life balanced',
  },
  {
    id: 11,
    clusterId: 'C1',
    topicVi: '5. Ngày điển hình / Buổi tối thư giãn',
    examQuestions: 'Describe your typical day / How do you relax in the evening?',
    hotDec2026: true,
    slotT: 'my evening routine',
    slotC: 'my quiet evening at home is the best part of my day',
    slotV: 'have dinner with my family and walk in the park',
    slotB: 'builds our family bond and keeps my life balanced',
  },
  {
    id: 12,
    clusterId: 'C1',
    topicVi: '6. Hôm qua / Tối qua bạn làm gì (Quá khứ)',
    examQuestions: 'What did you do yesterday / last night?',
    hotDec2026: true,
    isPast: true,
    slotT: 'what I did last night',
    slotC: 'last night at home was a calm and happy evening',
    slotV: 'have dinner with my family, walk in the park, and study English',
    slotB: 'built our family bond and kept my life balanced',
  },

  // ============ SIÊU CỤM 2 (3 ĐỀ — CÔNG VIỆC & APTIS B2) ============
  {
    id: 3,
    clusterId: 'C2',
    topicVi: '7. Giới thiệu bản thân & Công việc',
    examQuestions: 'Tell me about yourself / Tell me about your job',
    slotT: 'my job',
    slotC: 'my office job is busy, yet it is a useful career',
    slotV: 'finish my work on time and study English each night',
    slotB: 'boosts my daily skills and helps my career grow',
  },
  {
    id: 4,
    clusterId: 'C2',
    topicVi: '8. Học Tiếng Anh (Lý do / Khó khăn / Lời khuyên)',
    examQuestions: 'Why are you learning English? / How long? / Difficulties & advice',
    slotT: 'learning English',
    slotC: 'learning English for my B2 exam is a key goal for my job',
    slotV: 'finish my work on time and study English each night',
    slotB: 'boosts my daily skills and helps my career grow',
  },
  {
    id: 5,
    clusterId: 'C2',
    topicVi: '9. Khi nào bạn thấy căng thẳng (Stressed)',
    examQuestions: 'When do you feel stressed? / How do you cope with stress?',
    slotT: 'dealing with stress',
    slotC: 'heavy work at the office is my main cause of stress',
    slotV: 'walk in the park for half an hour and clear my head',
    slotB: 'boosts my focus and keeps me calm under pressure',
  },

  // ============ SIÊU CỤM 3 (4 ĐỀ — THỜI TIẾT, MÙA HÈ, VŨNG TÀU & ẨM THỰC) ============
  {
    id: 13,
    clusterId: 'C3',
    topicVi: '10. Thời tiết hôm nay',
    examQuestions: 'What is the weather like today?',
    hotDec2026: true,
    slotT: 'today’s weather',
    slotC: 'today’s warm sunny weather is great for going out',
    slotV: 'walk outside with my family or drive to {{favoritePlace}} on weekends',
    slotB: 'helps us beat the heat and make great memories',
  },
  {
    id: 14,
    clusterId: 'C3',
    topicVi: '11. Mùa yêu thích trong năm',
    examQuestions: 'What is your favorite season? Why?',
    slotT: 'my favorite season',
    slotC: 'sunny summer during my son’s break is my favorite time of year',
    slotV: 'drive to {{favoritePlace}} with my family to swim and eat seafood',
    slotB: 'helps us beat the heat and make great memories',
  },
  {
    id: 17,
    clusterId: 'C3',
    topicVi: '12. Nơi yêu thích / Kỳ nghỉ tuyệt nhất / Du lịch / Cuối tuần',
    examQuestions: 'Favorite place / Best holiday / Why like traveling / Weekend activities',
    hotDec2026: true,
    slotT: 'my favorite holiday spot',
    slotC: '{{favoritePlace}} is a sunny beach city two hours from home',
    slotV: 'drive to {{favoritePlace}} with my family to swim and eat seafood',
    slotB: 'helps us beat the heat and make great memories',
  },
  {
    id: 18,
    clusterId: 'C3',
    topicVi: '13. Ẩm thực đất nước bạn (Food)',
    examQuestions: 'What is the food like in your country?',
    slotT: 'local food in my country',
    slotC: 'local food like beef Pho and seafood is tasty and fresh',
    slotV: 'eat a hot bowl of Pho with my family or fresh seafood by the sea',
    slotB: 'gives me deep pride and makes great family memories',
  },

  // ============ SIÊU CỤM 4 (4 ĐỀ — BẠN PHONG & SỞ THÍCH) ============
  {
    id: 6,
    clusterId: 'C4',
    topicVi: '14. Bạn bè / Bạn thân',
    examQuestions: 'Tell me about your friends / What do you do with your friends?',
    hotDec2026: true,
    slotT: 'my close friends',
    slotC: 'my best friend {{friendName}} is a loyal and funny guy',
    slotV: 'meet {{friendName}} on weekends for coffee, films, or football',
    slotB: 'lifts my mood fast and opens my mind',
  },
  {
    id: 19,
    clusterId: 'C4',
    topicVi: '15. Âm nhạc (Music)',
    examQuestions: 'What is your favorite music? / When & where do you listen?',
    slotT: 'my favorite music',
    slotC: 'soft pop music is my favorite way to relax each day',
    slotV: 'listen to calm songs at night or share tracks with {{friendName}}',
    slotB: 'lifts my mood fast and opens my mind',
  },
  {
    id: 20,
    clusterId: 'C4',
    topicVi: '16. Thể thao & Sở thích (Sport / Hobbies)',
    examQuestions: 'What sport do you like? / Popular sport / Hobbies',
    hotDec2026: true,
    slotT: 'sports and hobbies',
    slotC: 'walking in the park and watching football are my favorite hobbies',
    slotV: 'walk each night after dinner and watch football with {{friendName}}',
    slotB: 'lifts my mood fast and keeps my body strong',
  },
  {
    id: 21,
    clusterId: 'C4',
    topicVi: '17. Phim ảnh / Diễn viên / Sách / TV Show',
    examQuestions: 'Favorite film / Film star / Last time at cinema / Favorite book / TV show',
    hotDec2026: true,
    slotT: 'films and books',
    slotC: 'action films and short useful books are my favorite ways to rest',
    slotV: 'read ten pages at night or watch a film with {{friendName}}',
    slotB: 'lifts my mood fast and opens my mind',
  },

  // ============ SIÊU CỤM 5 (5 ĐỀ — GỌN GÀNG, THOẢI MÁI, ĐÚNG GIỜ) ============
  {
    id: 9,
    clusterId: 'C5',
    topicVi: '18. Căn phòng ở nhà của bạn',
    examQuestions: 'Describe your room at home / What would you like to change?',
    slotT: 'my bedroom at home',
    slotC: 'my clean, bright bedroom is my favorite quiet space at home',
    slotV: 'keep my room neat so I can read and study each night',
    slotB: 'keeps me calm, focused, and ready all day',
  },
  {
    id: 10,
    clusterId: 'C5',
    topicVi: '19. Căn phòng bạn ĐANG NGỒI (Phòng thi!)',
    examQuestions: 'Describe the room you are in right now',
    hotDec2026: true,
    slotT: 'the room I am in right now',
    slotC: 'this clean, bright test room is a quiet place for my exam',
    slotV: 'sit neatly at my desk and focus well on each task',
    slotB: 'keeps me calm, focused, and ready for the test',
  },
  {
    id: 15,
    clusterId: 'C5',
    topicVi: '20. Quần áo đang mặc / Phong cách ăn mặc',
    examQuestions: 'Describe the clothes you are wearing / Favorite clothes / Uniform',
    slotT: 'the clothes I am wearing',
    slotC: 'these neat, light clothes are my favorite style for daily wear',
    slotV: 'pick simple shirts and pants that fit the warm weather here',
    slotB: 'keeps me calm, neat, and at ease all day',
  },
  {
    id: 16,
    clusterId: 'C5',
    topicVi: '21. Đường đến phòng thi / Xe buýt / Đi lại',
    examQuestions: 'Route you took to get here / Best way to travel / Buses',
    isPast: true,
    slotT: 'the route I took to get here',
    slotC: 'my smooth ride here today was easy and right on time',
    slotV: 'leave early to beat traffic, and I also like clean city buses',
    slotB: 'kept me calm, fresh, and ready for the exam',
  },
  {
    id: 22,
    clusterId: 'C5',
    topicVi: '22. Sinh nhật / Động vật / Email / Quảng cáo / Khiêu vũ',
    examQuestions: 'Birthday · Animal · Email · Advertisements · Dancing (chỉ đổi cụm trong ngoặc)',
    slotT: 'daily topics like [my birthday / pets / email / ads / dancing]',
    slotC: 'a simple choice—like [a warm family meal / loyal dogs / quick emails / short ads / local dance]—is what I like best',
    slotV: 'keep it simple and fun with my family and {{friendName}}',
    slotB: 'keeps me calm, happy, and close to others',
  },
]

export function buildP1Template(item: SpeakingP1SlotItem, opener = 'When it comes to'): string {
  const actionLead = item.isPast
    ? 'Even though I had a busy schedule as {{job}} in {{city}}, / I still found time to '
    : 'Even though I have a busy schedule as {{job}} in {{city}}, / I always make time to '
  const closingLead = item.isPast
    ? 'Best of all, / it not only helped me wind down, / but also '
    : 'Best of all, / it not only helps me wind down, / but also '

  return `${opener} [[T:${item.slotT}]], / I would say that [[C:${item.slotC}]], / which is something I truly value in daily life. // ${actionLead}[[V:${item.slotV}]]. // ${closingLead}[[B:${item.slotB}]].`
}

// PART 2 & 3 PICTURES — SIMPLE [C] & [V] ON B2+ SKELETONS!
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
      'Looking closely at this picture, / the first thing I notice is [[V:a young couple hanging a photo on the wall]] in [[W:a bright living room]]. // Judging from their outfits and warm smiles, / they seem to be [[E:glad and helpful]] while [[V:making sure the frame is straight]]. // In the background, / I can also see [[W:neat chairs and soft daylight]], which creates a very warm and cozy mood. // Overall, it is a lovely scene that shows a special everyday moment.',
    q2Prompt: 'Tell me about the last time you decorated or cleaned your home.',
    q2Template:
      'In my own life, / the best time I [[V:cleaned our house]] was [[W:last month with my family]]. // Even though I had felt quite worn out from my busy office work in {{city}}, / [[C:tidying our living room together was really fun]]. // Best of all, / it not only helped me wind down, / but also left me feeling [[E:calm and thankful]].',
    q3Prompt: 'Why do people enjoy decorating their living space?',
    q3Template:
      'In my view, / [[T:fixing up a home]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:wind down after busy days and stay calm]], which is vital for daily health. // On top of that, / it lets us [[B:spend good time together and make happy memories]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-mom-bike',
    part: 'Part 2',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'Mẹ dạy con tập đi xe đạp',
    hotDate: 'HOT 16/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing I notice is [[V:a mother teaching her child to ride a bike]] in [[W:a green local park]]. // Judging from their outfits and warm smiles, / they seem to be [[E:glad and focused]] while [[V:the mother holds the seat safely]]. // In the background, / I can also see [[W:shady trees and sunny skies]], which creates a very warm and cozy mood. // Overall, it is a lovely scene that shows a special everyday moment.',
    q2Prompt: 'Tell me about a skill you learned or practiced recently.',
    q2Template:
      'In my own life, / the best time I [[V:learned a new skill]] was [[W:a few months ago with {{friendName}}]]. // Even though I had felt quite worn out from my busy office work in {{city}}, / [[C:studying English each night for my exam was worth it]]. // Best of all, / it not only boosted my daily skills, / but also left me feeling [[E:proud and thankful]].',
    q3Prompt: 'Why is it important for parents to spend outdoor time with children?',
    q3Template:
      'In my view, / [[T:outdoor family time]] plays a key role in modern life for two clear reasons. // First of all, / it helps kids [[B:stay active away from screens and keep fit]], which is vital for daily health. // On top of that, / it lets us [[B:spend good time together and make happy memories]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-cook-alone-together',
    part: 'Part 3',
    clusterTag: 'Cụm Gia đình & Sinh hoạt',
    title: 'So sánh: Nấu ăn một mình vs Gia đình nấu ăn / Picnic',
    hotDate: 'HOT 12/12 & 16/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly show two sides of [[T:cooking daily meals]]. // In the first photo, / we can see [[V:a woman cooking alone in a tidy kitchen]], whereas the second photo shows [[V:a happy family cooking together]]. // The main thing that sets them apart is that / while the first place feels [[D:calm and quiet]], the second looks far more [[D:warm and lively]]. // Despite this, / both scenes show how people find joy in their own way.',
    q2Prompt: 'Do you prefer cooking alone or with others?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:cooking with my family]] rather than the other one. // The main reason is that [[C:cooking together is a fun way to talk and share]]. // For example, [[V:each night we cook dinner and talk about our day]]. // That is why it helps me keep a healthy work-life balance.',
    q3Prompt: 'Is learning to cook important for young people?',
    q3Template:
      'In my view, / [[T:learning to cook]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:eat clean food, save cash, and stay healthy]], which is vital for daily health. // On top of that, / it lets us [[B:spend good time together and make happy memories]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-train-bus',
    part: 'Part 2',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'Hai người phụ nữ trên tàu lửa / Cô gái trên xe du lịch',
    hotDate: 'HOT 14/12 & 20/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing I notice is [[V:two women sitting together]] in [[W:a cozy train]]. // Judging from their outfits and warm smiles, / they seem to be [[E:calm and glad]] while [[V:talking happily on their trip]]. // In the background, / I can also see [[W:green views outside the window]], which creates a very warm and cozy mood. // Overall, it is a lovely scene that shows a special everyday moment.',
    q2Prompt: 'Tell me about the last time you traveled somewhere.',
    q2Template:
      'In my own life, / the best time I [[V:took a short trip]] was [[W:last summer with my family]]. // Even though I had felt quite worn out from my busy office work in {{city}}, / [[C:our trip to {{favoritePlace}} to swim and eat seafood was great]]. // Best of all, / it not only helped me wind down, / but also left me feeling [[E:calm and thankful]].',
    q3Prompt: 'Why do people enjoy traveling together rather than alone?',
    q3Template:
      'In my view, / [[T:traveling together]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:escape city noise, share costs, and wind down]], which is vital for daily health. // On top of that, / it lets us [[B:share nice views and happy moments]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
  {
    id: 'pic-mountain-beach',
    part: 'Part 3',
    clusterTag: 'Cụm Thiên nhiên & Di chuyển',
    title: 'So sánh: Leo núi vs Bãi biển',
    hotDate: 'HOT 20/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly show two sides of [[T:outdoor trips in nature]]. // In the first photo, / we can see [[V:hikers walking up a rocky hill]], whereas the second photo shows [[V:people resting on a sunny beach]]. // The main thing that sets them apart is that / while the first place feels [[D:bold and active]], the second looks far more [[D:calm and cool]]. // Despite this, / both scenes show how people find joy in their own way.',
    q2Prompt: 'Which place would you prefer to visit and why?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:going to the beach]] rather than the other one. // The main reason is that [[C:a beach trip is safe and easy for my whole family]]. // For example, [[V:each summer we drive to {{favoritePlace}} to swim and eat seafood]]. // That is why it helps me keep a healthy work-life balance.',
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
      'Both pictures clearly show two sides of [[T:caring for nature]]. // In the first photo, / we can see [[V:people picking up trash into bags]], whereas the second photo shows [[V:people planting young trees in the ground]]. // The main thing that sets them apart is that / while the first place feels [[D:quick and hands-on]], the second looks far more [[D:green and lasting]]. // Despite this, / both scenes show how people do good for their town.',
    q2Prompt: 'Which activity do you think is more useful?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:planting young trees]] rather than the other one. // The main reason is that [[C:city trees keep the air cool and clean for years]]. // For example, [[V:each night I walk under shady trees in our local park]]. // That is why it creates a deep lasting impact.',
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
      'Both pictures clearly show two sides of [[T:traveling between cities]]. // In the first photo, / we can see [[V:a family riding inside a car]], whereas the second photo shows [[V:people resting on a modern train]]. // The main thing that sets them apart is that / while the first place feels [[D:private and easy]], the second looks far more [[D:open and calm]]. // Despite this, / both scenes show how people find joy in their own way.',
    q2Prompt: 'Which means of transport do you prefer for long trips?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:driving a car for short trips]] rather than the other one. // The main reason is that [[C:a private car is much easier for my parents and son]]. // For example, [[V:we drive two hours to {{favoritePlace}} each summer]]. // That is why it fits my family’s life much better.',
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
      'Both pictures clearly show two sides of [[T:places where people work]]. // In the first photo, / we can see [[V:a woman caring for plants on a farm]], whereas the second photo shows [[V:a man working on a laptop at a desk]]. // The main thing that sets them apart is that / while the first place feels [[D:active and open]], the second looks far more [[D:neat and indoor]]. // Despite this, / both scenes show how people find joy in their own way.',
    q2Prompt: 'Where would you prefer to work, indoors or outdoors?',
    q2Template:
      'If I had to pick between the two, / I would surely go for [[T:an office job with daily walks]] rather than the other one. // The main reason is that [[C:an office job is steady, while evening walks keep me fresh]]. // For example, [[V:I walk in our local park for half an hour each night]]. // That is why it helps me keep a healthy work-life balance.',
    q3Prompt: 'Why do many people prefer working outdoors nowadays?',
    q3Template:
      'In my view, / [[T:working outdoors]] plays a key role in modern life for two clear reasons. // First of all, / it helps people [[B:stay off screens all day and breathe fresh air]], which is vital for daily health. // On top of that, / it lets us [[B:keep active and break dull routines]], which builds strong social ties. // All in all, / its long-term value is truly clear.',
  },
]

// PART 4: 2 SUPER-PACKS WITH ULTRA-SIMPLE [C] & [V] (8–11 WORDS EACH!)
export interface P4SuperPackInfo {
  chapter: 'work' | 'trip'
  title: string
  coversCount: string
  sharedVocab: string[]
}

export const P4_SUPER_PACKS: P4SuperPackInfo[] = [
  {
    chapter: 'work',
    title: 'SIÊU GÓI 1: Dự án Công sở & Thi APTIS B2 (6 nhóm đề → [C] [V] siêu ngắn!)',
    coversCount: 'Thử thách · Thành tựu · Học kỹ năng mới · Chọn lựa · Giúp bạn · Làm việc nhóm · Vội vã · Đặt câu hỏi',
    sharedVocab: [
      '[C] lõi: I had a busy work task and my APTIS exam at the same time',
      '[V] lõi: make a clear daily plan and study English each night',
      '[E] lõi: tense and worried → worn out → relief and true pride',
      '[B] lõi: step out of their comfort zone · builds strong skills and trust',
    ],
  },
  {
    chapter: 'trip',
    title: 'SIÊU GÓI 2: Chuyến đi Vũng Tàu cùng Gia đình & Phong (4 nhóm đề → [C] [V] siêu ngắn!)',
    coversCount: 'Thư giãn · Du lịch · Thể thao mạo hiểm · Tiết kiệm / Hoãn mua · Quà tặng · Cười lớn · Nghệ thuật · Lịch sự',
    sharedVocab: [
      '[C] lõi: my family took a trip to {{favoritePlace}} after a busy month',
      '[V] lõi: turn off my work phone, swim at dawn, and eat fresh seafood',
      '[E] lõi: worn out → thrilled / truly glad → peace and deep thanks',
      '[B] lõi: stop burnout and gain fresh energy · builds strong family ties',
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
    slotTopic: 'I faced a tough goal and did well',
    slotWhen: 'a few months ago',
    slotSituation: 'I had a busy work task and my APTIS exam at the same time',
    slotAction: 'make a clear daily plan and study English each night',
    slotFeelBefore: 'tense and worried',
    slotFeelDuring: 'quite worn out',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'facing tough goals',
    slotReason1: 'step out of their comfort zone and learn faster',
    slotReason2: 'builds strong skills and trust in ourselves',
  },
  {
    id: 'p4-new-skill',
    title: '2. Học một kỹ năng mới (Learn a new skill)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you learned a new skill.',
    q2: 'How did you feel during the learning process?',
    q3: 'Why is lifelong learning important for adults?',
    slotTopic: 'I learned to speak English smoothly',
    slotWhen: 'a few months ago',
    slotSituation: 'I had a busy work task and my APTIS exam at the same time',
    slotAction: 'make a clear daily plan and practice aloud with {{friendName}}',
    slotFeelBefore: 'tense and worried',
    slotFeelDuring: 'worn out when I forgot words',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'learning new skills at any age',
    slotReason1: 'step out of their comfort zone and open new job doors',
    slotReason2: 'builds strong skills and keeps our minds sharp',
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
    slotSituation: 'I had to pick between resting at night or studying for my exam',
    slotAction: 'make a clear weekday study plan and keep weekends for my family',
    slotFeelBefore: 'tense and worried',
    slotFeelDuring: 'worn out and unsure',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'making smart choices',
    slotReason1: 'see their top goals clearly instead of wasting time',
    slotReason2: 'builds strong trust in ourselves and avoids regret',
  },
  {
    id: 'p4-help-friend',
    title: '4. Giúp đỡ một người bạn / Chia sẻ tài sản',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you helped a friend or shared something valuable.',
    q2: 'How did you feel afterwards?',
    q3: 'Why is helping each other important in society?',
    slotTopic: 'I helped my close friend {{friendName}}',
    slotWhen: 'last month',
    slotSituation: 'his laptop broke right before a big work talk',
    slotAction: 'lend him my spare laptop and help fix his slides that night',
    slotFeelBefore: 'worried about the tight time',
    slotFeelDuring: 'tired yet glad to help',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'helping one another',
    slotReason1: 'ease heavy stress when friends face sudden trouble',
    slotReason2: 'builds deep trust and spreads kindness every day',
  },
  {
    id: 'p4-teamwork',
    title: '5. Làm việc nhóm / Khác thế hệ / Nhận feedback tốt',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you worked in a team (or received positive feedback).',
    q2: 'How did you feel about working together?',
    q3: 'What are the benefits of teamwork across generations?',
    slotTopic: 'I worked with a mixed-age team and got great praise',
    slotWhen: 'last month',
    slotSituation: 'my busy office task paired older staff with young teammates',
    slotAction: 'make a clear plan so everyone could use their best skills',
    slotFeelBefore: 'unsure about our mixed styles',
    slotFeelDuring: 'tested yet truly eager',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'teamwork across age groups',
    slotReason1: 'mix old wisdom with fresh ideas for better work',
    slotReason2: 'builds mutual respect and strong team trust',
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
    slotSituation: 'heavy traffic almost made me late for a key meeting with my boss',
    slotAction: 'stay calm, ask clear questions, and wake up half an hour early',
    slotFeelBefore: 'tense and rushed',
    slotFeelDuring: 'a bit shy at first',
    slotFeelAfter: 'relief and true pride',
    slotQ3Idea: 'good time planning and honest talk',
    slotReason1: 'cut needless stress and keep daily work smooth',
    slotReason2: 'builds strong work trust and good daily habits',
  },
  {
    id: 'p4-relax',
    title: '7. Một lần thư giãn / Du lịch / Hòa mình vào thiên nhiên',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you felt truly relaxed or took a memorable trip.',
    q2: 'How did you feel before and after?',
    q3: 'Why is taking regular breaks in nature important?',
    slotTopic: 'I got away from stress and felt truly fresh',
    slotWhen: 'last summer',
    slotSituation: 'my family took a short trip to {{favoritePlace}} after a busy month',
    slotAction: 'turn off my work phone, swim at dawn, and eat fresh seafood',
    slotFeelBefore: 'worn out from busy work',
    slotFeelDuring: 'truly calm by the cool sea',
    slotFeelAfter: 'peace and deep thanks',
    slotQ3Idea: 'taking breaks close to nature',
    slotReason1: 'stop burnout and gain fresh body and mind energy',
    slotReason2: 'builds strong family ties and happy memories',
  },
  {
    id: 'p4-extreme',
    title: '8. Trò chơi / Thể thao mạo hiểm (Extreme sport / Skydiving)',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you tried an exciting or adventurous activity.',
    q2: 'How did you feel before and after trying it?',
    q3: 'Why do some people enjoy extreme sports?',
    slotTopic: 'I tried sea kayaking for the first time',
    slotWhen: 'last summer',
    slotSituation: 'my family and {{friendName}} took a sunny trip to {{favoritePlace}}',
    slotAction: 'wear my life vest, listen to the guide, and paddle safely',
    slotFeelBefore: 'nervous about the waves',
    slotFeelDuring: 'thrilled and full of joy',
    slotFeelAfter: 'pride and deep thanks',
    slotQ3Idea: 'trying safe bold sports',
    slotReason1: 'beat boredom and gain fresh energy away from city life',
    slotReason2: 'builds courage and makes happy memories with friends',
  },
  {
    id: 'p4-save-money',
    title: '9. Tiết kiệm tiền / Muốn mua món đắt nhưng tạm hoãn',
    chapter: 'trip',
    q1: 'Tell me about a time you saved money (or postponed buying something expensive).',
    q2: 'How did you feel during the process and afterwards?',
    q3: 'Why is smart financial planning important?',
    slotTopic: 'I waited on a pricey watch to save for our family trip',
    slotWhen: 'earlier this year',
    slotSituation: 'paying for our trip to {{favoritePlace}} meant more than a new watch',
    slotAction: 'cook meals at home and save a set amount each month',
    slotFeelBefore: 'eager yet a bit let down',
    slotFeelDuring: 'steady and keen for the trip',
    slotFeelAfter: 'pride and deep thanks',
    slotQ3Idea: 'smart money planning',
    slotReason1: 'avoid money stress and stay ready for sudden needs',
    slotReason2: 'puts savings into shared trips that build family ties',
  },
  {
    id: 'p4-gift-art-politeness',
    title: '10. Nhận quà / Cười lớn / Triển lãm tranh / Phép lịch sự / Người nước ngoài',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you received a gift / visited an exhibition / met an impolite person or foreigner.',
    q2: 'How did you feel at that moment?',
    q3: 'Why do kindness, culture, and politeness matter in daily life?',
    slotTopic: 'I had a special day of art, polite talk, and big laughs',
    slotWhen: 'during our trip to {{favoritePlace}}',
    slotSituation: 'we visited an art hall, helped a tourist, and got a gift book',
    slotAction: 'stay calm and polite in line and laugh over dinner with friends',
    slotFeelBefore: 'a bit tired from the drive',
    slotFeelDuring: 'amazed at first, then truly glad',
    slotFeelAfter: 'warmth and deep thanks',
    slotQ3Idea: 'being polite, open to art, and kind',
    slotReason1: 'stop needless fights and keep public places warm',
    slotReason2: 'builds true friendships and makes lasting memories',
  },
]

export function buildP4Template(t: SpeakingP4Topic): string {
  return `I would like to share a truly special time when [[T:${t.slotTopic}]]. // It took place [[W:${t.slotWhen}]], at a time when [[C:${t.slotSituation}]]. // Because it was far from easy, I had to [[V:${t.slotAction}]], which turned out to be a big turning point for me.\n\nAs for how I felt during that time, / my mood went up and down a lot. // At first, I felt quite [[E:${t.slotFeelBefore}]] because I was not sure how things would go. // Along the way, even though there were times when I felt [[E:${t.slotFeelDuring}]], I pushed myself to stay calm and focused. // In the end, once it was all over, / I felt a deep sense of [[E:${t.slotFeelAfter}]].\n\nMoving on to the last point, / in my view, [[T:${t.slotQ3Idea}]] plays a key role in our growth for two clear reasons. // First of all, it helps people [[B:${t.slotReason1}]]. // On top of that, it [[B:${t.slotReason2}]]. // All in all, / that time taught me a lasting lesson that I still keep today.`
}
