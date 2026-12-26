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
    part: 'Part 1: Cá nhân — Công thức B2+ duy nhất cho 22 đề',
    time: '3 câu × 30 giây (~68 từ/câu)',
    b2Badge: 'Chuẩn B2+ (Mệnh đề quan hệ + Even though + Cleft + Not only... but also)',
    perExamNote:
      '1 ca thi hỏi 3 câu → chỉ đổi 2 chữ mở đầu (Câu 1: When it comes to · Câu 2: Speaking of · Câu 3: Honestly, regarding). Toàn bộ bộ khung B2+ phía sau Y CHANG 100% cho cả 22 chủ đề!',
    fixedSkeleton:
      'When it comes to [[A: CHỦ ĐỀ]], / I would say that [[B: CHỐT CHÍNH]], / which is something I genuinely value in my daily life. // Even though I have a pretty hectic schedule as {{job}} in {{city}}, / I always make time to [[C: HÀNH ĐỘNG ĐỜI THẬT]]. // What I appreciate most about it is that / it not only helps me unwind and recharge my batteries, / but also [[D: LỢI ÍCH / CẢM XÚC B2]].',
    b2Features: [
      'Mệnh đề quan hệ không xác định: ", which is something I genuinely value..."',
      'Mệnh đề nhượng bộ: "Even though I have a pretty hectic schedule..."',
      'Câu chẻ nhấn mạnh: "What I appreciate most about it is that..."',
      'Cấu trúc song song B2+: "not only helps me unwind and recharge my batteries, but also..."',
    ],
  },
  {
    part: 'Part 2: Tả 1 tranh + 2 câu phụ — 1 Công thức B2+ duy nhất',
    time: '3 câu × 45 giây (~90 từ/câu)',
    b2Badge: 'Chuẩn B2+ (Judging from + Relative clause + First and foremost + On top of that)',
    perExamNote: '1 ca thi CHỈ CÓ 1 ĐỀ Part 2 → Học thuộc ĐÚNG 1 CÔNG THỨC DUY NHẤT, chỉ điền biến số nhìn thấy trong ảnh!',
    fixedSkeleton:
      'Q1: Looking closely at this picture, / the first thing that catches my eye is [[A: AI + LÀM GÌ]] in [[B: ĐỊA ĐIỂM]]. // Judging from their outfits and warm expressions, / they appear to be [[C: TRẠNG THÁI]] while [[D: CHI TIẾT PHỤ]]. // In the background, / I can also notice [[E: BỐI CẢNH / THỜI TIẾT]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.\nQ2: Speaking from my own experience, / the most memorable time I [[A: CHỦ ĐỀ Q2]] was [[B: KHI NÀO]] together with [[C: AI]]. // Even though I had been quite exhausted from work in {{city}}, / [[D: CHI TIẾT VŨ TRỤ CHUYỆN]]. // What made it truly unforgettable was that / it not only helped me unwind, / but also left me feeling completely refreshed and grateful.\nQ3: From my perspective, / [[A: CHỦ ĐỀ Q3]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[B: LỢI ÍCH 1]], which is essential for maintaining well-being. // On top of that, / it encourages individuals to [[C: LỢI ÍCH 2]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
    b2Features: [
      'Suy luận bằng phân từ: "Judging from their outfits and warm expressions..."',
      'Khung Q3 dùng chung cho cả Part 2 Q3 lẫn Part 3 Q3!',
      'Từ nối học thuật B2+: "First and foremost", "On top of that", "thereby + V-ing", "All things considered".',
    ],
  },
  {
    part: 'Part 3: So sánh 2 tranh + 2 câu phụ — 1 Công thức B2+ duy nhất',
    time: '3 câu × 45 giây (~90 từ/câu)',
    b2Badge: 'Chuẩn B2+ (Whereas + While + Conditional Type 2: If I had to choose...)',
    perExamNote: '1 ca thi CHỈ CÓ 1 ĐỀ Part 3 → Khung Q3 dùng Y HỆT Part 2 Q3, chỉ cần học thêm đúng khung Q1 so sánh & Q2 lựa chọn!',
    fixedSkeleton:
      'Q1: Both pictures clearly illustrate two contrasting aspects of [[A: CHỦ ĐỀ CHUNG]]. // In the first image, / we can observe [[B: TRANH 1]], whereas the second image portrays [[C: TRANH 2]]. // The most striking difference between them is that / while the first setting feels [[D: TÍNH TỪ 1]], the second appears far more [[E: TÍNH TỪ 2]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.\nQ2: If I had to choose between the two, / I would definitely lean towards [[A: LỰA CHỌN]] rather than the other option. // The main reason is that [[B: LÝ DO CHÍNH]]. // For instance, [[C: VÍ DỤ VŨ TRỤ CHUYỆN]]. // Therefore, it suits my lifestyle and priorities much better.\nQ3: (Dùng Y HỆT Khung Q3 của Part 2: From my perspective... First and foremost... On top of that... All things considered...)',
    b2Features: [
      'Cấu trúc đối chiếu B2+: "whereas", "The most striking difference is that while..., ..."',
      'Câu điều kiện loại 2 tự nhiên ở Q2: "If I had to choose..., I would definitely lean towards..."',
    ],
  },
  {
    part: 'Part 4: Kể chuyện 120 giây — 1 Công thức B2–C1 cân mọi đề',
    time: '60s chuẩn bị + 120s nói (~210 từ)',
    b2Badge: 'Chuẩn B2–C1 (Roller coaster of feelings + Turning point + 3 thì cảm xúc)',
    perExamNote: '1 ca thi CHỈ CÓ 1 ĐỀ Part 4 → Khung cố định chiếm 75% toàn bài! Trong 60s nháp chỉ cần ghi vài từ khóa điền vào khung là đạt B2–C1 chắc chắn.',
    fixedSkeleton:
      'I would like to share a truly memorable experience when [[1: CHỦ ĐỀ Q1]]. // It took place [[2: KHI NÀO]], at a time when [[3: TÌNH HUỐNG MẢNH 2/3]]. // Because it was far from easy, I had to [[4: HÀNH ĐỘNG]], which turned out to be a real turning point for me. // When it comes to my emotions throughout that period, / I actually went through a roller coaster of feelings. // Beforehand, I felt quite [[5: CẢM XÚC TRƯỚC]] because I was unsure how things would unfold. // During the process, even though there were moments when I felt [[6: CẢM XÚC TRONG]], I forced myself to stay focused and determined. // Eventually, once everything was over, / I was overwhelmed by a profound sense of [[7: CẢM XÚC SAU]]. // Moving on to the final question, / from my perspective, [[8: Ý CHÍNH Q3]] plays a crucial role in personal growth for two key reasons. // First and foremost, it pushes people to [[9: LÝ DO 1]]. // On top of that, it [[10: LÝ DO 2]]. // All things considered, / this experience taught me a lasting lesson that I still carry with me today.',
    b2Features: [
      'Thành ngữ B2–C1 tự nhiên: "a roller coaster of feelings", "a real turning point", "profound sense of"',
      'Kết hợp đủ 3 thì: Quá khứ đơn + Quá khứ hoàn thành/tiếp diễn + Hiện tại đơn nêu quan điểm.',
    ],
  },
]

export const SPEAKING_RESCUE_PHRASES = [
  { label: 'Đổi 3 đầu câu cho Part 1 (trong 1 ca thi 3 câu)', phrase: 'Câu 1: When it comes to...  |  Câu 2: Speaking of...  |  Câu 3: Honestly, regarding...' },
  { label: 'Câu giờ 3 giây tự nhiên kiểu B2', phrase: 'Well, that’s quite a thought-provoking question. Let me think for a second...' },
  { label: 'Cặp lợi ích vạn năng cho mọi Q3 (P2, P3, P4)', phrase: 'First and foremost, it helps people relieve stress and stay healthy. On top of that, it fosters deeper relationships and creates lasting memories.' },
  { label: 'Đoán thông minh khi ảnh mờ (P2–P3)', phrase: 'Judging from their relaxed body language and warm smiles, they appear to be thoroughly enjoying themselves.' },
]

// ALL 22 SPEAKING PART 1 TOPICS — EVERY SINGLE ONE PLUGS INTO THE EXACT SAME B2+ EQUATION!
export interface SpeakingP1SlotItem {
  id: number
  group: 'Bản thân & Gia đình' | 'Nhà cửa & Đời sống' | 'Đi lại & Trang phục' | 'Giải trí & Du lịch' | 'Chủ đề mở rộng'
  topicVi: string
  examQuestions: string
  hotDec2026?: boolean
  isPast?: boolean
  // Exactly 4 variable slots (A, B, C, D) plugged into ONE identical B2+ equation!
  slotA: string // [A: CHỦ ĐỀ] after "When it comes to ..."
  slotB: string // [B: CHỐT CHÍNH] after "I would say that ..."
  slotC: string // [C: HÀNH ĐỘNG] after "I always make time to ..." (or past: "I managed to ...")
  slotD: string // [D: LỢI ÍCH B2] after "but also ..."
}

export const SPEAKING_P1_ALL_22: SpeakingP1SlotItem[] = [
  // GROUP 1: BẢN THÂN & GIA ĐÌNH
  {
    id: 1,
    group: 'Bản thân & Gia đình',
    topicVi: '1. Gia đình / Thành viên gia đình',
    examQuestions: 'Tell me about your family / Describe a member in your family',
    hotDec2026: true,
    slotA: 'my family',
    slotB: 'I am blessed to live in a warm five-member household with {{family}}',
    slotC: 'have dinner together every evening and share stories about our day',
    slotD: 'gives me a deep sense of belonging and emotional support',
  },
  {
    id: 2,
    group: 'Bản thân & Gia đình',
    topicVi: '2. Thời gian cho gia đình',
    examQuestions: 'How much time do you spend with your family? / Time for family',
    slotA: 'spending time with my family',
    slotB: 'quality family moments are always my highest priority',
    slotC: 'stroll in the nearby park with my wife and six-year-old son or take weekend trips to {{favoritePlace}}',
    slotD: 'strengthens our family bond and creates joyful childhood memories for my son',
  },
  {
    id: 3,
    group: 'Bản thân & Gia đình',
    topicVi: '3. Bản thân & Công việc hiện tại',
    examQuestions: 'Tell me about yourself / Tell me about your job',
    slotA: 'my career',
    slotB: 'my name is {{name}} and I work as {{job}} in a dynamic office environment',
    slotC: 'collaborate effectively with my colleagues and sharpen my professional skills every weekday',
    slotD: 'allows me to support {{family}} and gain a strong sense of achievement',
  },
  {
    id: 4,
    group: 'Bản thân & Gia đình',
    topicVi: '4. Học Tiếng Anh (Lý do / Khó khăn / Lời khuyên)',
    examQuestions: 'Why are you learning English? / How long? / Difficulties & advice',
    slotA: 'learning English',
    slotB: 'mastering this international language is essential for my career advancement and the APTIS exam',
    slotC: 'practice speaking aloud and listen to short English podcasts for thirty minutes every night',
    slotD: 'boosts my self-confidence and opens up broader professional opportunities',
  },
  {
    id: 5,
    group: 'Bản thân & Gia đình',
    topicVi: '5. Khi nào bạn cảm thấy căng thẳng (Stressed)',
    examQuestions: 'When do you feel stressed? / How do you cope with stress?',
    slotA: 'dealing with stress',
    slotB: 'I usually feel under pressure when facing tight deadlines alongside my English studies',
    slotC: 'step outside for a thirty-minute evening walk in my neighborhood park to clear my head',
    slotD: 'restores my emotional balance and helps me stay productive the next morning',
  },
  {
    id: 6,
    group: 'Bản thân & Gia đình',
    topicVi: '6. Bạn bè / Bạn thân',
    examQuestions: 'Tell me about your friends / What do you do with your friends?',
    hotDec2026: true,
    slotA: 'my close friends',
    slotB: 'my best friend {{friendName}} is an incredibly humorous, loyal, and trustworthy person',
    slotC: 'meet up with him on weekends for coffee, sports, and honest conversations',
    slotD: 'gives me fresh perspectives whenever I need advice on work or life',
  },

  // GROUP 2: NHÀ CỬA & ĐỜI SỐNG
  {
    id: 7,
    group: 'Nhà cửa & Đời sống',
    topicVi: '7. Nơi bạn sống / Quê hương',
    examQuestions: 'Tell me about the place you live in / Your hometown',
    hotDec2026: true,
    slotA: 'the place where I live',
    slotB: '{{city}} is a vibrant southern metropolis with friendly neighbors and convenient services',
    slotC: 'explore the green park near my house and enjoy authentic local dishes with {{family}}',
    slotD: 'offers a lively yet comfortable environment for raising my six-year-old son',
  },
  {
    id: 8,
    group: 'Nhà cửa & Đời sống',
    topicVi: '8. Ngôi nhà của bạn / Nhà mới mong muốn',
    examQuestions: 'Describe your home / House or flat? / What do you want in a new house?',
    slotA: 'my home',
    slotB: 'we live in a cozy, well-lit house with a spacious living room and kitchen',
    slotC: 'gather with {{family}} in the living room every evening to chat and watch TV',
    slotD: 'provides a warm, peaceful sanctuary where everyone feels completely at ease',
  },
  {
    id: 9,
    group: 'Nhà cửa & Đời sống',
    topicVi: '9. Căn phòng ở nhà của bạn',
    examQuestions: 'Describe your room at home / What would you like to change?',
    slotA: 'my bedroom at home',
    slotB: 'it is a tidy, airy space equipped with a comfortable bed, a study desk, and a wide window',
    slotC: 'read a few pages of a book and review my English notes there before sleep',
    slotD: 'ensures a quiet atmosphere that improves my concentration and sleep quality',
  },
  {
    id: 10,
    group: 'Nhà cửa & Đời sống',
    topicVi: '10. Căn phòng bạn ĐANG NGỒI (Phòng thi!)',
    examQuestions: 'Describe the room you are in right now',
    hotDec2026: true,
    slotA: 'the room I am currently in',
    slotB: 'it is a clean, well-organized computer testing room with bright lights and cool air conditioning',
    slotC: 'sit comfortably at my workstation with my headphones and focus fully on each prompt',
    slotD: 'creates a calm, distraction-free environment that keeps me confident during the exam',
  },
  {
    id: 11,
    group: 'Nhà cửa & Đời sống',
    topicVi: '11. Ngày điển hình / Buổi tối thư giãn',
    examQuestions: 'Describe your typical day / How do you relax in the evening?',
    hotDec2026: true,
    slotA: 'my typical daily routine',
    slotB: 'my weekdays are fast-paced at the office yet very peaceful once I return home',
    slotC: 'eat dinner with {{family}} and walk around our neighborhood park for thirty minutes every night',
    slotD: 'helps me strike a healthy work-life balance and sleep deeply at night',
  },
  {
    id: 12,
    group: 'Nhà cửa & Đời sống',
    topicVi: '12. Hôm qua / Tối qua bạn làm gì (Quá khứ)',
    examQuestions: 'What did you do yesterday / last night?',
    hotDec2026: true,
    isPast: true,
    slotA: 'what I did yesterday',
    slotB: 'it was a highly productive workday followed by a warm evening at home',
    slotC: 'wrap up an important report, share dinner with {{family}}, and practice English for one hour',
    slotD: 'left me feeling thoroughly satisfied and well-prepared for today',
  },

  // GROUP 3: THỜI TIẾT, MÙA, QUẦN ÁO, ĐI LẠI
  {
    id: 13,
    group: 'Đi lại & Trang phục',
    topicVi: '13. Thời tiết hôm nay',
    examQuestions: 'What is the weather like today?',
    hotDec2026: true,
    slotA: 'today’s weather',
    slotB: 'it is remarkably warm and sunny with a gentle, refreshing breeze',
    slotC: 'step outdoors for a relaxing evening walk with {{family}} when the temperature cools down',
    slotD: 'instantly lifts my spirits and fills me with positive energy all day',
  },
  {
    id: 14,
    group: 'Đi lại & Trang phục',
    topicVi: '14. Mùa yêu thích trong năm',
    examQuestions: 'What is your favorite season? Why?',
    slotA: 'my favorite season of the year',
    slotB: 'summer is definitely my top choice because it coincides with my six-year-old son’s school break',
    slotC: 'drive two hours to {{favoritePlace}} with {{family}} to swim at dawn and eat fresh seafood',
    slotD: 'lets us beat the city heat and build unforgettable coastal memories together',
  },
  {
    id: 15,
    group: 'Đi lại & Trang phục',
    topicVi: '15. Quần áo đang mặc / Phong cách ăn mặc',
    examQuestions: 'Describe the clothes you are wearing / Favorite clothes / Uniform',
    slotA: 'the outfit I am wearing',
    slotB: 'I prefer a neat, breathable shirt paired with comfortable trousers and clean sneakers',
    slotC: 'choose simple cotton clothes that suit both my office job and our warm tropical climate',
    slotD: 'keeps me feeling relaxed, presentable, and confident throughout the day',
  },
  {
    id: 16,
    group: 'Đi lại & Trang phục',
    topicVi: '16. Đường đến phòng thi / Xe buýt / Đi lại',
    examQuestions: 'Route you took to get here / Best way to travel / Buses',
    isPast: true,
    slotA: 'the route I took to get here',
    slotB: 'it was a smooth thirty-minute ride along the main avenue because I left well ahead of rush hour',
    slotC: 'arrive early without stress, and on normal days I also value public buses for cutting traffic congestion',
    slotD: 'gave me plenty of time to stay calm and mentally ready for the test',
  },

  // GROUP 4: DU LỊCH, ẨM THỰC, NHẠC, THỂ THAO, PHIM/SÁCH
  {
    id: 17,
    group: 'Giải trí & Du lịch',
    topicVi: '17. Nơi yêu thích / Kỳ nghỉ tuyệt nhất / Cuối tuần',
    examQuestions: 'Favorite place / Best holiday / Why like traveling / Weekend activities',
    hotDec2026: true,
    slotA: 'my favorite holiday destination',
    slotB: '{{favoritePlace}} is a charming coastal getaway only a two-hour drive from {{city}}',
    slotC: 'swim in the early morning, watch the sunrise, and enjoy fresh seafood with {{family}}',
    slotD: 'lets me escape urban noise and return to work with renewed motivation',
  },
  {
    id: 18,
    group: 'Giải trí & Du lịch',
    topicVi: '18. Ẩm thực Việt Nam (Food)',
    examQuestions: 'What is the food like in your country?',
    slotA: 'traditional food in my country',
    slotB: 'Vietnamese cuisine is fresh and flavorful, with Pho standing out as our signature dish',
    slotC: 'enjoy a steaming bowl of beef Pho with {{family}} on weekend mornings',
    slotD: 'gives me a strong sense of cultural pride because visitors worldwide adore it',
  },
  {
    id: 19,
    group: 'Giải trí & Du lịch',
    topicVi: '19. Âm nhạc (Music)',
    examQuestions: 'What is your favorite music? / When & where do you listen?',
    slotA: 'my taste in music',
    slotB: 'I am particularly drawn to soothing pop and acoustic melodies',
    slotC: 'listen to my favorite playlists while walking in the park or resting after dinner',
    slotD: 'lifts my mood effortlessly and keeps me calm during busy weeks',
  },
  {
    id: 20,
    group: 'Giải trí & Du lịch',
    topicVi: '20. Thể thao & Sở thích (Sport / Hobbies)',
    examQuestions: 'What sport do you like? / Popular sport in your country / Hobbies',
    hotDec2026: true,
    slotA: 'sports and hobbies',
    slotB: 'brisk walking is my favorite exercise, while football is undeniably the most popular sport in Vietnam',
    slotC: 'walk around the local park daily and occasionally watch exciting football matches with {{friendName}}',
    slotD: 'improves my physical endurance and brings people together with shared excitement',
  },
  {
    id: 21,
    group: 'Giải trí & Du lịch',
    topicVi: '21. Phim ảnh / Diễn viên / Sách / TV Show',
    examQuestions: 'Favorite film / Film star / Last time at cinema / Favorite book / TV show',
    hotDec2026: true,
    slotA: 'films and books',
    slotB: 'I love thrilling action movies with clever plots as well as practical personal-growth books',
    slotC: 'watch an engaging movie with {{friendName}} or read ten pages of a good book before sleep',
    slotD: 'broadens my imagination and helps me pick up natural English expressions',
  },

  // GROUP 5: CHỦ ĐỀ MỞ RỘNG (Gom 5 câu phụ)
  {
    id: 22,
    group: 'Chủ đề mở rộng',
    topicVi: '22. Sinh nhật / Động vật / Email / Quảng cáo / Khiêu vũ',
    examQuestions: 'Birthday · Animal · Email · Advertisements · Dancing (thay cụm trong ngoặc)',
    slotA: 'everyday topics like birthdays, pets, or digital tools',
    slotB: '[Birthday: a cozy family dinner / Animal: loyal dogs / Email: fast daily work emails / Ads: informative short ads / Dance: lively traditional dance] is my favorite',
    slotC: 'enjoy it simply with {{family}} and {{friendName}} (hoặc: rely on email efficiently for my office tasks)',
    slotD: 'adds warmth, convenience, and cultural richness to my everyday life',
  },
]

export function buildP1Template(item: SpeakingP1SlotItem, opener = 'When it comes to'): string {
  const actionLead = item.isPast
    ? 'Even though I had a pretty hectic schedule as {{job}} in {{city}}, / I still managed to '
    : 'Even though I have a pretty hectic schedule as {{job}} in {{city}}, / I always make time to '
  const closingLead = item.isPast
    ? 'What I appreciated most about it was that / it not only helped me stay balanced, / but also '
    : 'What I appreciate most about it is that / it not only helps me unwind and recharge my batteries, / but also '

  return `${opener} [[${item.slotA}]], / I would say that [[${item.slotB}]], / which is something I genuinely value in my daily life. // ${actionLead}[[${item.slotC}]]. // ${closingLead}[[${item.slotD}]].`
}

export interface SpeakingPictureDrill {
  id: string
  part: 'Part 2' | 'Part 3'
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
    title: 'Cặp đôi treo tranh lên tường / Dọn nhà mới',
    hotDate: 'HOT 19/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing that catches my eye is [[a young couple hanging a framed picture on the wall]] in [[a bright, cozy living room]]. // Judging from their casual outfits and warm expressions, / they appear to be [[cheerful and cooperative]] while [[checking carefully if the frame is straight]]. // In the background, / I can also notice [[neat furniture and soft natural sunlight]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.',
    q2Prompt: 'Tell me about the last time you decorated or cleaned your home.',
    q2Template:
      'Speaking from my own experience, / the most memorable time I [[redecorated our home]] was [[before the holiday last month]] together with [[{{family}}]]. // Even though I had been quite exhausted from work in {{city}}, / [[we cleaned the living room and hung framed photos from our summer trip to {{favoritePlace}}]]. // What made it truly unforgettable was that / it not only helped me unwind, / but also left me feeling completely refreshed and grateful.',
    q3Prompt: 'Why do people enjoy decorating their living space?',
    q3Template:
      'From my perspective, / [[decorating a living space]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[relax in a comfortable sanctuary after hectic workdays]], which is essential for maintaining well-being. // On top of that, / it encourages individuals to [[express personal creativity and bond with family]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-mom-bike',
    part: 'Part 2',
    title: 'Mẹ dạy con tập đi xe đạp',
    hotDate: 'HOT 16/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing that catches my eye is [[a mother gently teaching her young child to ride a bicycle]] in [[a peaceful green park]]. // Judging from their casual outfits and warm expressions, / they appear to be [[focused yet deeply encouraging]] while [[the mother holds the seat to keep the balance]]. // In the background, / I can also notice [[lush green trees under clear sunny skies]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.',
    q2Prompt: 'Tell me about a skill you learned recently or taught your child.',
    q2Template:
      'Speaking from my own experience, / the most memorable time I [[learned a demanding new skill]] was [[over the past few months]] together with [[my close friend {{friendName}}]]. // Even though I had been quite exhausted from work in {{city}}, / [[I practiced English speaking aloud every night just like a child mastering a bicycle]]. // What made it truly unforgettable was that / it not only boosted my confidence, / but also left me feeling completely proud and motivated.',
    q3Prompt: 'Why is it important for parents to spend outdoor time with children?',
    q3Template:
      'From my perspective, / [[outdoor family time]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables children to [[stay physically active and stay away from digital screens]], which is essential for maintaining well-being. // On top of that, / it encourages parents and kids to [[overcome small challenges together]], thereby strengthening family bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-train-bus',
    part: 'Part 2',
    title: 'Hai người phụ nữ trên tàu lửa / Cô gái trên xe du lịch',
    hotDate: 'HOT 14/12 & 20/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Template:
      'Looking closely at this picture, / the first thing that catches my eye is [[two women sitting side by side, chatting and smiling brightly]] in [[a modern passenger train]]. // Judging from their warm sweaters, scarves, and relaxed expressions, / they appear to be [[genuinely excited]] while [[heading off on a weekend getaway]]. // In the background, / I can also notice [[scenic countryside views passing by the window]], which creates a very pleasant and inviting atmosphere. // Overall, it is a heartwarming scene that captures a meaningful everyday moment.',
    q2Prompt: 'Tell me about the last time you traveled somewhere.',
    q2Template:
      'Speaking from my own experience, / the most memorable time I [[traveled away from the city]] was [[last summer]] together with [[{{family}}]]. // Even though I had been quite exhausted from work in {{city}}, / [[we drove two hours to {{favoritePlace}}, swam at dawn, and savored fresh local seafood]]. // What made it truly unforgettable was that / it not only helped me unwind, / but also left me feeling completely refreshed and grateful.',
    q3Prompt: 'Why do people enjoy traveling together rather than alone?',
    q3Template:
      'From my perspective, / [[traveling in a group]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[feel safer and share accommodation or transport expenses]], which is essential for stress-free holidays. // On top of that, / it encourages individuals to [[share laughter and stunning scenery]], thereby strengthening lifelong friendships. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-mountain-beach',
    part: 'Part 3',
    title: 'So sánh: Leo núi vs Bãi biển',
    hotDate: 'HOT 20/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[outdoor holidays in nature]]. // In the first image, / we can observe [[a group of hikers climbing a steep mountain trail with backpacks]], whereas the second image portrays [[people unwinding on a sunny sandy beach beside turquoise water]]. // The most striking difference between them is that / while the first setting feels [[adventurous and physically demanding]], the second appears far more [[peaceful and laid-back]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Which place would you prefer to visit and why?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[visiting the beach]] rather than the other option. // The main reason is that [[the cool ocean breeze instantly melts away office fatigue and suits all five members of my family]]. // For instance, [[every summer we visit {{favoritePlace}} so my six-year-old son can swim safely and we can enjoy fresh seafood]]. // Therefore, it suits my lifestyle and priorities much better.',
    q3Prompt: 'Why are people so attracted to natural beauty?',
    q3Template:
      'From my perspective, / [[experiencing natural beauty]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables people to [[escape noisy urban pollution and recharge their batteries]], which is essential for maintaining well-being. // On top of that, / it encourages individuals to [[slow down and appreciate meaningful moments with loved ones]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-farm-office',
    part: 'Part 3',
    title: 'So sánh: Làm việc ở Nông trại vs Văn phòng',
    hotDate: 'HOT 14/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[working environments]]. // In the first image, / we can observe [[a smiling woman tending fresh plants outdoors on a sunny farm]], whereas the second image portrays [[a man in formal attire concentrating deeply on a computer at his office desk]]. // The most striking difference between them is that / while the first setting feels [[active, open, and close to nature]], the second appears far more [[structured, quiet, and indoor-focused]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Where would you prefer to work, indoors or outdoors?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[a balanced hybrid office environment]] rather than working purely outdoors. // The main reason is that [[working as {{job}} offers stable hours and comfort in hot weather, though spending time outside is still vital]]. // For instance, [[I balance my indoor desk job by walking in the local park for thirty minutes every evening]]. // Therefore, it suits my lifestyle and priorities much better.',
    q3Prompt: 'Why do many people prefer working outdoors nowadays?',
    q3Template:
      'From my perspective, / [[working outdoors]] appeals to many people for two compelling reasons. // First and foremost, / it enables workers to [[avoid staring at screens all day and breathe fresh air]], which is essential for maintaining well-being. // On top of that, / it encourages individuals to [[stay physically active and feel less trapped in routine]], thereby boosting daily motivation. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-cook-alone-together',
    part: 'Part 3',
    title: 'So sánh: Nấu ăn một mình vs Gia đình nấu ăn / Picnic',
    hotDate: 'HOT 12/12 & 16/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[preparing daily meals]]. // In the first image, / we can observe [[a woman cooking quietly on her own in a modern kitchen]], whereas the second image portrays [[a cheerful family preparing food and laughing together]]. // The most striking difference between them is that / while the first setting feels [[calm, independent, and efficient]], the second appears far more [[lively, collaborative, and heartwarming]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different environments.',
    q2Prompt: 'Do you prefer cooking alone or with others?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[cooking together with {{family}}]] rather than the other option. // The main reason is that [[dividing kitchen tasks turns an everyday chore into joyful quality time]]. // For instance, [[every evening in {{city}}, we chat about our day while preparing warm family dinners]]. // Therefore, it suits my lifestyle and priorities much better.',
    q3Prompt: 'Is learning to cook important for young people?',
    q3Template:
      'From my perspective, / [[learning how to cook]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables young people to [[control fresh ingredients and save a significant amount of money]], which is essential for maintaining well-being. // On top of that, / it encourages individuals to [[build independence and care for their loved ones]], thereby strengthening social bonds. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-trash-trees',
    part: 'Part 3',
    title: 'So sánh: Nhặt rác vs Trồng cây bảo vệ môi trường',
    hotDate: 'HOT 19/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[environmental volunteering]]. // In the first image, / we can observe [[volunteers collecting plastic litter into large bags]], whereas the second image portrays [[people planting young green trees into the soil]]. // The most striking difference between them is that / while the first setting feels [[immediate and restorative]], the second appears far more [[forward-looking and sustainable]]. // Despite these contrasts, / both scenes highlight how people contribute positively to their communities.',
    q2Prompt: 'Which activity do you think is more useful?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[planting trees]] rather than only picking up litter. // The main reason is that [[trees provide lasting shade, oxygen, and cooler urban climates for future generations]]. // For instance, [[I truly appreciate the shady trees in my neighborhood park in {{city}} during my evening walks]]. // Therefore, it creates a far deeper long-term impact.',
    q3Prompt: 'What are the benefits of planting trees in cities?',
    q3Template:
      'From my perspective, / [[urban tree planting]] plays a vital role in modern life for two compelling reasons. // First and foremost, / it enables cities to [[absorb air pollution and reduce extreme summer heat]], which is essential for maintaining public well-being. // On top of that, / it encourages residents to [[exercise outdoors in inviting green parks]], thereby strengthening community spirit. // All things considered, / its long-term benefits are undeniable.',
  },
  {
    id: 'pic-car-train',
    part: 'Part 3',
    title: 'So sánh: Đi Ô tô vs Đi Tàu hỏa',
    hotDate: 'HOT 07/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Template:
      'Both pictures clearly illustrate two contrasting aspects of [[long-distance travel]]. // In the first image, / we can observe [[a family traveling together inside a private car]], whereas the second image portrays [[passengers relaxing comfortably aboard a modern train]]. // The most striking difference between them is that / while the first setting feels [[private and highly flexible]], the second appears far more [[spacious and stress-free without driving fatigue]]. // Despite these contrasts, / both scenes highlight how people find enjoyment in different modes of transport.',
    q2Prompt: 'Which means of transport do you prefer for long trips?',
    q2Template:
      'If I had to choose between the two, / I would definitely lean towards [[driving a private car for short coastal trips]] rather than the other option. // The main reason is that [[it gives us total schedule flexibility when traveling with my parents and six-year-old son]]. // For instance, [[our two-hour drive from {{city}} to {{favoritePlace}} is always smooth and comfortable]]. // Therefore, it suits my family’s needs much better.',
    q3Prompt: 'How can cities encourage more people to use public transport?',
    q3Template:
      'From my perspective, / [[promoting public transport]] plays a vital role in modern life for two compelling reasons. // First and foremost, / making trains and buses [[punctual, clean, and affordable]] enables commuters to save time and money. // On top of that, / it encourages residents to [[cut carbon emissions and ease traffic jams]], thereby creating far more livable cities. // All things considered, / its long-term benefits are undeniable.',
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
    slotTopic: 'I faced a demanding challenge and achieved a major goal',
    slotWhen: 'a few months ago',
    slotSituation: 'I had to complete an urgent project as {{job}} while preparing intensively for my APTIS B2 exam in the evenings',
    slotAction: 'create a disciplined study plan, cut back on social media, and practice English every night after my family went to bed',
    slotFeelBefore: 'anxious and overwhelmed',
    slotFeelDuring: 'mentally exhausted',
    slotFeelAfter: 'relief and genuine pride',
    slotQ3Idea: 'overcoming difficult challenges',
    slotReason1: 'step out of their comfort zone and discover hidden strengths',
    slotReason2: 'builds lasting resilience and self-confidence for future ambitions',
  },
  {
    id: 'p4-new-skill',
    title: '2. Học một kỹ năng mới (Learn a new skill)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you learned a new skill.',
    q2: 'How did you feel during the learning process?',
    q3: 'Why is lifelong learning important for adults?',
    slotTopic: 'I mastered a valuable new skill',
    slotWhen: 'a few months ago',
    slotSituation: 'I needed to deliver fluent English presentations for my job and upcoming certification',
    slotAction: 'follow structured online speaking drills every evening and rehearse aloud with my close friend {{friendName}}',
    slotFeelBefore: 'nervous and insecure about making mistakes',
    slotFeelDuring: 'frustrated whenever I blanked out on vocabulary',
    slotFeelAfter: 'confidence and accomplishment',
    slotQ3Idea: 'lifelong learning for adults',
    slotReason1: 'adapt to fast-changing workplaces and unlock stronger career opportunities',
    slotReason2: 'keeps the mind sharp and brings deep personal fulfillment at every age',
  },
  {
    id: 'p4-choices',
    title: '3. Đưa ra một lựa chọn khó (Making choices)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you had to make a difficult choice.',
    q2: 'How did you feel before and after making it?',
    q3: 'Why do people find making decisions difficult?',
    slotTopic: 'I had to make a tough personal decision',
    slotWhen: 'a few months ago',
    slotSituation: 'I was torn between relaxing after exhausting office shifts or dedicating my evenings to English study while still caring for {{family}}',
    slotAction: 'weigh up the pros and cons carefully, commit to weekday study sessions, and keep weekends strictly for family trips to {{favoritePlace}}',
    slotFeelBefore: 'confused and pressured',
    slotFeelDuring: 'uncertain about burning out',
    slotFeelAfter: 'relief and clarity',
    slotQ3Idea: 'making thoughtful, well-balanced decisions',
    slotReason1: 'identify their true priorities instead of scattering energy',
    slotReason2: 'minimizes regret when balancing career growth, finances, and family life',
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
    slotSituation: 'his laptop crashed unexpectedly right before a crucial client presentation',
    slotAction: 'lend him my spare laptop immediately and spend an entire evening helping him refine his slides',
    slotFeelBefore: 'concerned about the tight deadline',
    slotFeelDuring: 'rushed yet purposeful',
    slotFeelAfter: 'happiness and fulfillment',
    slotQ3Idea: 'supporting one another in times of need',
    slotReason1: 'relieve overwhelming stress for friends facing sudden obstacles',
    slotReason2: 'fosters deep mutual trust and inspires a culture of kindness',
  },
  {
    id: 'p4-teamwork',
    title: '5. Làm việc nhóm / Khác thế hệ / Nhận feedback tốt',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you worked in a team (or received positive feedback).',
    q2: 'How did you feel about working together?',
    q3: 'What are the benefits of teamwork across generations?',
    slotTopic: 'I collaborated in a multi-generational team at work',
    slotWhen: 'last month',
    slotSituation: 'my company grouped experienced senior managers and creative young colleagues on an urgent project',
    slotAction: 'divide responsibilities clearly so senior wisdom and young digital skills complemented each other, earning enthusiastic feedback from our director',
    slotFeelBefore: 'slightly hesitant about conflicting work styles',
    slotFeelDuring: 'energized and cooperative',
    slotFeelAfter: 'pride and professional satisfaction',
    slotQ3Idea: 'collaboration across different age groups',
    slotReason1: 'blend seasoned judgment with innovative modern perspectives',
    slotReason2: 'cultivates mutual respect and accelerates everyone’s professional growth',
  },
  {
    id: 'p4-hurry-question',
    title: '6. Một lần vội vã / Đặt câu hỏi khó / Thay đổi thói quen',
    chapter: 'work',
    q1: 'Tell me about a time you were in a hurry / asked a difficult question / changed a habit.',
    q2: 'How did you feel before and after?',
    q3: 'Why are time management and honest communication important?',
    slotTopic: 'I was pressed for time and decided to overhaul my daily routine',
    slotWhen: 'last month',
    slotSituation: 'heavy traffic almost made me late for a client briefing where I also needed to ask a sensitive budget question',
    slotAction: 'stay calm, arrive just in time, ask directly for clarification, and adopt a new habit of waking up thirty minutes earlier every day',
    slotFeelBefore: 'stressed and panicked',
    slotFeelDuring: 'slightly hesitant to speak up',
    slotFeelAfter: 'relief and self-control',
    slotQ3Idea: 'proactive time management and clear communication',
    slotReason1: 'eliminate unnecessary panic and raise everyday efficiency',
    slotReason2: 'prevents costly misunderstandings and strengthens workplace trust',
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
    slotSituation: 'I drove two hours from {{city}} to {{favoritePlace}} with {{family}} right after completing a demanding project',
    slotAction: 'switch off work notifications, swim at sunrise with my six-year-old son, and savor fresh local seafood by the ocean',
    slotFeelBefore: 'mentally drained from hectic workweeks',
    slotFeelDuring: 'completely at peace in the ocean breeze',
    slotFeelAfter: 'renewal and heartfelt gratitude',
    slotQ3Idea: 'taking regular breaks close to nature',
    slotReason1: 'prevent burnout and restore both physical and emotional energy',
    slotReason2: 'deepens family connections and boosts long-term productivity',
  },
  {
    id: 'p4-extreme',
    title: '8. Trò chơi / Thể thao mạo hiểm (Extreme sport / Skydiving)',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you tried an exciting or adventurous activity.',
    q2: 'How did you feel before and after trying it?',
    q3: 'Why do some people enjoy extreme sports?',
    slotTopic: 'I stepped out of my comfort zone to try an adventurous water sport',
    slotWhen: 'last summer',
    slotSituation: 'my close friend {{friendName}} persuaded me to try sea kayaking during our coastal trip to {{favoritePlace}}',
    slotAction: 'follow the safety instructor’s guidance carefully, secure my life jacket, and paddle steadily across the waves',
    slotFeelBefore: 'apprehensive about losing my balance',
    slotFeelDuring: 'thrilled by an unforgettable adrenaline rush',
    slotFeelAfter: 'pride in conquering my fear',
    slotQ3Idea: 'safely embracing adventurous activities',
    slotReason1: 'break free from monotonous routines with pure excitement',
    slotReason2: 'strengthens courage and builds a remarkable sense of achievement',
  },
  {
    id: 'p4-save-money',
    title: '9. Tiết kiệm tiền / Muốn mua món đắt nhưng tạm hoãn',
    chapter: 'trip',
    q1: 'Tell me about a time you saved money (or postponed buying something expensive).',
    q2: 'How did you feel during the process and afterwards?',
    q3: 'Why is smart financial planning important?',
    slotTopic: 'I put a luxury purchase on hold to save for what truly mattered',
    slotWhen: 'earlier this year',
    slotSituation: 'I longed for an expensive smartwatch, yet prioritized funding a memorable summer holiday to {{favoritePlace}} for {{family}}',
    slotAction: 'track my monthly budget closely, cook more meals at home, and set money aside every payday',
    slotFeelBefore: 'impatient and slightly disappointed',
    slotFeelDuring: 'disciplined and motivated',
    slotFeelAfter: 'pride and deep contentment',
    slotQ3Idea: 'thoughtful financial management',
    slotReason1: 'avoid unnecessary debt and stay resilient during unexpected emergencies',
    slotReason2: 'directs resources toward shared experiences that create lasting happiness',
  },
  {
    id: 'p4-gift-art-politeness',
    title: '10. Nhận quà / Cười lớn / Triển lãm tranh / Phép lịch sự / Người nước ngoài',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you received a gift / visited an exhibition / met an impolite person or foreigner.',
    q2: 'How did you feel at that moment?',
    q3: 'Why do kindness, culture, and politeness matter in daily life?',
    slotTopic: 'I experienced an unforgettable mix of culture, kindness, and laughter',
    slotWhen: 'during our summer trip to {{favoritePlace}}',
    slotSituation: 'we explored a local art exhibition in a historic hall, handled a rude queue-jumper politely while helping a foreign tourist, and later {{friendName}} surprised me with a thoughtful book over a hilarious dinner',
    slotAction: 'keep my composure politely in public, assist the visitor warmly, and laugh out loud reminiscing with loved ones',
    slotFeelBefore: 'a bit tired from traveling',
    slotFeelDuring: 'initially annoyed, then fascinated and amused',
    slotFeelAfter: 'warmth and sincere gratitude',
    slotQ3Idea: 'everyday politeness, cultural curiosity, and thoughtful gestures',
    slotReason1: 'prevent pointless conflict and build a welcoming atmosphere for locals and tourists',
    slotReason2: 'enriches friendships and leaves meaningful memories that outlast material items',
  },
]

export function buildP4Template(t: SpeakingP4Topic): string {
  return `I would like to share a truly memorable experience when [[${t.slotTopic}]]. // It took place [[${t.slotWhen}]], at a time when [[${t.slotSituation}]]. // Because it was far from easy, I had to [[${t.slotAction}]], which turned out to be a real turning point for me.\n\nWhen it comes to my emotions throughout that period, / I actually went through a roller coaster of feelings. // Beforehand, I felt quite [[${t.slotFeelBefore}]] because I was unsure how things would unfold. // During the process, even though there were moments when I felt [[${t.slotFeelDuring}]], I forced myself to stay focused and determined. // Eventually, once everything was over, / I was overwhelmed by a profound sense of [[${t.slotFeelAfter}]].\n\nMoving on to the final question, / from my perspective, [[${t.slotQ3Idea}]] plays a crucial role in personal growth for two key reasons. // First and foremost, it pushes people to [[${t.slotReason1}]]. // On top of that, it [[${t.slotReason2}]]. // All things considered, / this experience taught me a lasting lesson that I still carry with me today.`
}
