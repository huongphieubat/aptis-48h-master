export interface StoryChapter {
  id: 'daily' | 'work' | 'trip' | 'club'
  code: string
  title: string
  subtitle: string
  color: string
  badge: string
  corePlotVi: string
  coreScriptEn: string
  emotionArc: string[]
  reusableVocab: { en: string; vi: string }[]
  coversParts: string[]
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'daily',
    code: 'MẢNH 1',
    title: 'Nhịp sống Hằng ngày & Gia đình',
    subtitle: 'Trục nền cho Speaking Part 1, Writing Part 1–2–3 (100% từ ngắn 1–2 âm tiết!)',
    color: 'emerald',
    badge: 'Dùng cho 100% câu hỏi cá nhân',
    corePlotVi:
      'Mình tên {{name}}, sống ở {{city}} cùng {{family}}, làm {{job}}. Buổi tối ăn cơm nhà ấm cúng, đi bộ nhanh 30 phút ở công viên gần nhà để giảm stress, rồi đọc 10 trang sách hoặc nghe nhạc pop/guitar nhẹ trước khi ngủ. Mùa yêu thích là mùa hè (con trai 6 tuổi được nghỉ học đi biển).',
    coreScriptEn:
      'My name is {{name}}, and I live in {{city}} with {{family}}. I work as {{job}}, so my weekdays are quite busy. Each night, we share a warm meal at home, and I take a brisk walk in our local park for half an hour to stay fit and clear my head. Before sleep, I wind down by reading ten pages of a good book or listening to soft music. My favorite season is summer because the sunny weather is ideal for family beach trips.',
    emotionArc: ['busy (bận rộn)', 'calm (bình yên)', 'fresh (sảng khoái)', 'thankful (biết ơn)'],
    reusableVocab: [
      { en: 'busy schedule', vi: 'lịch trình bận rộn' },
      { en: 'wind down / clear my head', vi: 'thư giãn / thông thoáng đầu óc (cực ngắn!)' },
      { en: 'keep fit / stay healthy', vi: 'giữ dáng / giữ sức khỏe' },
      { en: 'work-life balance', vi: 'cân bằng công việc – cuộc sống' },
      { en: 'spend quality time with', vi: 'dành thời gian chất lượng bên' },
      { en: 'local park', vi: 'công viên gần nhà (thay cho neighborhood!)' },
    ],
    coversParts: [
      'Writing Part 1 (toàn bộ 5 câu 1–5 từ)',
      'Speaking Part 1 (family, hometown, typical day, evening, weather, music, food, friends, sport)',
      'Writing Part 2–3 (Book, Music, Fitness, Home Living, Food, Social Club)',
    ],
  },
  {
    id: 'work',
    code: 'MẢNH 2',
    title: 'Dự án Gấp & Chiến dịch Thi Tiếng Anh',
    subtitle: 'Trục thử thách – kỹ năng – công sở cho 13+ đề Speaking Part 4 & Part 2–3',
    color: 'indigo',
    badge: 'Cân 50% đề Speaking Part 4',
    corePlotVi:
      'Vài tháng trước, mình vừa phải chạy một dự án gấp ở công ty cùng nhóm đồng nghiệp (gồm cả anh chị lớn tuổi nhiều kinh nghiệm và bạn trẻ rành công nghệ), vừa ôn thi APTIS B2 buổi tối. Mình phải đưa ra lựa chọn khó là bỏ lướt mạng, lập kế hoạch rõ mỗi tối, mạnh dạn hỏi sếp câu hỏi khó, và giúp bạn thân {{friendName}} khi laptop bạn bị hỏng. Cuối cùng nhóm đạt kết quả lớn và nhận lời khen từ sếp.',
    coreScriptEn:
      'A few months ago, I faced a tough goal when I had to finish an urgent task at work while studying for my APTIS B2 exam at night. At first, I felt tense and worried because I was short on time. I had to make a tough choice to change my daily habits, cut back on social media, and follow a clear plan. Along the way, I teamed up with both older and younger staff, asked my boss a tough question to get clear answers, and lent my spare laptop to my close friend {{friendName}}. Even though I felt worn out at times, I stayed calm and focused. In the end, we got great praise, which gave me a deep sense of relief and true pride.',
    emotionArc: [
      'Before: tense & worried (căng thẳng, lo lắng)',
      'During: worn out yet focused (mệt nhưng tập trung)',
      'After: relief & true pride (nhẹ nhõm, tự hào thật sự)',
    ],
    reusableVocab: [
      { en: 'face a tough goal', vi: 'đối mặt mục tiêu khó' },
      { en: 'set a clear daily plan', vi: 'lập kế hoạch rõ mỗi ngày' },
      { en: 'weigh the pros and cons', vi: 'cân nhắc lợi – hại (B2!)' },
      { en: 'in a rush / short on time', vi: 'vội vã / gấp thời gian' },
      { en: 'team up with', vi: 'hợp tác cùng (thay cho collaborate!)' },
      { en: 'deep sense of relief and pride', vi: 'cảm giác nhẹ nhõm và tự hào sâu sắc' },
      { en: 'step out of my comfort zone', vi: 'bước ra khỏi vùng an toàn' },
    ],
    coversParts: [
      'Speaking Part 4: Challenge / Achievement / Effort / Learn a new skill',
      'Speaking Part 4: Making choices / Change habit / Change job / In a hurry',
      'Speaking Part 4: Teamwork (old & young) / Help someone / Positive feedback / Ask difficult question / Technology',
      'Speaking Part 2–3: Office work, studying, working in a team vs alone',
    ],
  },
  {
    id: 'trip',
    code: 'MẢNH 3',
    title: 'Chuyến đi {{favoritePlace}} cùng Gia đình & Bạn {{friendName}}',
    subtitle: 'Trục du lịch – thiên nhiên – quà tặng – cảm xúc cho 12+ đề Speaking Part 4 & Part 2–3',
    color: 'amber',
    badge: 'Cân 50% đề Speaking Part 4 còn lại',
    corePlotVi:
      'Sau khi xong dự án, mình để dành tiền vài tháng (tạm hoãn mua chiếc đồng hồ đắt tiền vì ưu tiên gia đình) để đưa {{family}} và bạn thân {{friendName}} lái xe 2 tiếng đi {{favoritePlace}}. Cả nhà tắm biển sáng sớm, ăn hải sản tươi, ghé phòng tranh địa phương, thử chèo thuyền kayak hơi mạo hiểm (lúc đầu run nhưng cực vui). Trên đường đi mình giúp chỉ đường cho du khách nước ngoài, giữ bình tĩnh khi gặp người chen hàng. Tối đó cả nhóm cười lớn ôn chuyện cũ và {{friendName}} bất ngờ tặng mình một cuốn sách hay.',
    coreScriptEn:
      'After finishing that busy task, I saved up money for a few months to take a weekend trip to {{favoritePlace}} with {{family}} and my close friend {{friendName}}. I actually put a pricey watch on hold because this trip was my top goal. We drove smoothly for two hours, breathed fresh sea air, and visited a local art hall, which sparked fresh ideas. I even tried sea kayaking for the first time — I felt nervous at first, yet it turned out to be thrilling! Along the way, we helped a friendly foreign guest, stayed calm when someone cut in line, and laughed out loud over dinner. To my joy, {{friendName}} gave me a great book as a gift. All in all, getting away from daily stress left me with peace and deep thanks.',
    emotionArc: [
      'Before: worn out / nervous (mệt mỏi / hồi hộp)',
      'During: amazed / thrilled / glad (bất ngờ / phấn khích / vui vẻ)',
      'After: peace & deep thanks (bình yên, biết ơn sâu sắc)',
    ],
    reusableVocab: [
      { en: 'save up / put cash aside', vi: 'tiết kiệm / để dành tiền' },
      { en: 'put a pricey watch on hold', vi: 'tạm hoãn mua món đồ đắt tiền' },
      { en: 'get close to nature', vi: 'hòa mình vào thiên nhiên' },
      { en: 'get away from daily stress', vi: 'tạm rời xa áp lực thường ngày' },
      { en: 'spark fresh ideas', vi: 'khơi nguồn ý tưởng mới' },
      { en: 'laugh out loud', vi: 'cười lớn sảng khoái' },
      { en: 'lasting memories', vi: 'kỷ niệm khó quên (thay cho unforgettable!)' },
    ],
    coversParts: [
      'Speaking Part 4: Travel / Relax / Nature / Visit someone',
      'Speaking Part 4: Save money / Wanted to buy but couldn’t / Share belongings',
      'Speaking Part 4: Receive a gift / Laugh with friends / Read a good book',
      'Speaking Part 4: Extreme sport / Art exhibition / Historic building / Foreigner / Impolite person',
      'Speaking Part 2–3: Beach vs Mountain, Train vs Car, Picnic vs Kitchen, Sightseeing',
    ],
  },
  {
    id: 'club',
    code: 'MẢNH 4',
    title: 'Bộ 3 Giải Pháp Ngắn Gọn Cho Mọi Câu Lạc Bộ',
    subtitle: 'Xương sống cho 100% Writing Part 4 (0% lỗi chính tả, chống đề đổi tình huống T12/2026)',
    color: 'rose',
    badge: 'Cân 29 CLB Writing Part 4',
    corePlotVi:
      'Mình là thành viên CLB được 5 tháng cùng bạn thân {{friendName}}. Dù đề ra CLB nào (Book, Music, Film, Fitness, Social, Travel, Community, Home Living...) và có đổi tình huống bất ngờ, mọi bài Writing Part 4 đều rơi vào 2 nhóm lớn: Nhóm A (Tin vui / Mời khách / Sự kiện) và Nhóm B (Sự cố / Khiếu nại / Đóng cửa / Đổi phí). Chỉ xoay đúng 3 cụm ngắn dễ viết: Dùng mạng xã hội + Giờ linh hoạt / Online-Offline + Làm khảo sát nhanh (poll) / Vé miễn phí.',
    coreScriptEn:
      'Solution 1 (Promotion & Growth): Share posts on social media with printed flyers, and host a live Q&A talk or easy weekend sessions to draw both young and older members.\nSolution 2 (Time & Space): Offer early time slots, mix online and offline meetups, or add soundproof walls to cut down on noise right away.\nSolution 3 (Feedback & Support): Run a quick member poll, give nearby locals free passes, or host small weekend events instead of closing down or raising fees.',
    emotionArc: [
      'Tin vui (Nhóm A): over the moon (Informal) / truly pleased (Formal)',
      'Sự cố (Nhóm B): really worried (Informal) / deeply worried (Formal)',
    ],
    reusableVocab: [
      { en: 'share posts on social media', vi: 'đăng bài lên mạng xã hội (0% lỗi chính tả!)' },
      { en: 'live Q&A talk', vi: 'buổi hỏi đáp trực tiếp' },
      { en: 'online and offline hub', vi: 'mô hình kết hợp trực tuyến – trực tiếp' },
      { en: 'draw wider support', vi: 'thu hút thêm nhiều ủng hộ (B2!)' },
      { en: 'run a quick member poll', vi: 'làm khảo sát nhanh thành viên (thay cho survey/conduct!)' },
      { en: 'add soundproof walls', vi: 'lắp tường cách âm (Music Club)' },
    ],
    coversParts: [
      'Writing Part 4 Email 1 (Informal 40–50 từ gửi {{friendName}})',
      'Writing Part 4 Email 2 (Formal 120–150 từ gửi Club Manager)',
      'Bao phủ toàn bộ CLB HOT T12/2026: Book, Music, Film, Fitness, Social, Living Home, Travel, Community',
    ],
  },
]

export interface StoryMapItem {
  topic: string
  category: 'Speaking Part 4' | 'Writing Part 4'
  hotDec2026?: boolean
  chapterId: 'daily' | 'work' | 'trip' | 'club'
  angle: string
  keyHookEn: string
}

export const STORY_EXAM_MAP: StoryMapItem[] = [
  {
    topic: 'Vượt qua thử thách / Đạt thành tựu / Dành nhiều nỗ lực',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'work',
    angle: 'Chạy dự án gấp + ôn thi APTIS B2 buổi tối',
    keyHookEn: 'I had to finish an urgent office task while studying for my APTIS B2 exam...',
  },
  {
    topic: 'Học một kỹ năng mới (Learn a new skill)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'work',
    angle: 'Học nói tiếng Anh trôi chảy mỗi tối cùng bạn {{friendName}}',
    keyHookEn: 'I set a clear daily plan and spoke English aloud each night with {{friendName}}...',
  },
  {
    topic: 'Đưa ra lựa chọn khó (Making choices)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'work',
    angle: 'Phân vân giữa nghỉ ngơi hay ôn thi tối -> cân nhắc lợi hại',
    keyHookEn: 'I weighed the pros and cons, studied on weekdays, and kept weekends fully for {{family}}...',
  },
  {
    topic: 'Giúp đỡ một người bạn (Help a friend)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'work',
    angle: 'Cho {{friendName}} mượn laptop & sửa slide trước buổi nói quan trọng',
    keyHookEn: 'My close friend {{friendName}} broke his laptop right before a key talk, so I lent him mine...',
  },
  {
    topic: 'Làm việc nhóm / Làm với người già & người trẻ (Teamwork)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'work',
    angle: 'Nhóm dự án có cả người lớn tuổi nhiều kinh nghiệm và đồng nghiệp trẻ rành tech',
    keyHookEn: 'I teamed up with wise older staff and smart young teammates; our skills worked smoothly side by side...',
  },
  {
    topic: 'Đặt một câu hỏi khó / Nhận feedback tích cực',
    category: 'Speaking Part 4',
    chapterId: 'work',
    angle: 'Mạnh dạn hỏi sếp làm rõ yêu cầu -> cuối cùng được khen ngợi',
    keyHookEn: 'I felt a bit shy asking my boss a tough question, yet his clear answer helped us win great praise...',
  },
  {
    topic: 'Thay đổi thói quen / Một lần vội vã / Dùng công nghệ',
    category: 'Speaking Part 4',
    chapterId: 'work',
    angle: 'Dậy sớm hơn 30 phút, bỏ lướt mạng, hết cảnh vội vã trễ họp',
    keyHookEn: 'Heavy traffic almost made me late, so I built a new habit of waking up half an hour early...',
  },
  {
    topic: 'Một lần thư giãn / Hòa mình vào thiên nhiên / Đi du lịch',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'trip',
    angle: 'Chuyến đi {{favoritePlace}} cuối tuần cùng {{family}} & {{friendName}} sau dự án',
    keyHookEn: 'After busy workweeks, we drove two hours to {{favoritePlace}} to wind down and clear our heads...',
  },
  {
    topic: 'Trò chơi / Thể thao mạo hiểm (Extreme sport / Skydiving)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'trip',
    angle: 'Lần đầu chèo thuyền kayak biển trong chuyến đi {{favoritePlace}}',
    keyHookEn: 'During our trip to {{favoritePlace}}, I tried sea kayaking — nervous at first, then truly thrilled...',
  },
  {
    topic: 'Tiết kiệm tiền / Muốn mua gì đó nhưng chưa mua được',
    category: 'Speaking Part 4',
    chapterId: 'trip',
    angle: 'Tạm hoãn mua đồng hồ đắt tiền để để dành tiền cho chuyến đi gia đình',
    keyHookEn: 'I put a pricey watch on hold and put cash aside each payday for our summer family trip...',
  },
  {
    topic: 'Nhận món quà ý nghĩa / Đọc cuốn sách hay / Cười với bạn',
    category: 'Speaking Part 4',
    chapterId: 'trip',
    angle: '{{friendName}} tặng cuốn sách hay trong bữa tối cười lớn ở {{favoritePlace}}',
    keyHookEn: 'Over dinner, we laughed out loud at old tales, and {{friendName}} gave me a great book...',
  },
  {
    topic: 'Tác phẩm nghệ thuật / Tòa nhà lịch sử / Địa điểm văn hóa',
    category: 'Speaking Part 4',
    chapterId: 'trip',
    angle: 'Ghé thăm phòng tranh địa phương trong tòa nhà cổ gần {{favoritePlace}}',
    keyHookEn: 'We visited a local art hall inside an old building, which sparked fresh ideas...',
  },
  {
    topic: 'Gặp người nước ngoài / Gặp người bất lịch sự / Phép lịch sự',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'trip',
    angle: 'Giúp du khách nước ngoài tìm đường & giữ bình tĩnh khi bị chen hàng',
    keyHookEn: 'Someone cut in line rudely, yet staying calm and helping a foreign guest reminded me why manners matter...',
  },
  {
    topic: 'Book Club (Mời tác giả / Đóng cửa thư viện)',
    category: 'Writing Part 4',
    hotDec2026: true,
    chapterId: 'club',
    angle: 'Nhóm A (Mời tác giả + đăng mạng xã hội + live Q&A) hoặc Nhóm B (Làm poll + mở online/offline hub)',
    keyHookEn: 'Invite a loved local writer + share posts on social media + host a live Q&A talk...',
  },
  {
    topic: 'Music Club (Hàng xóm phàn nàn / Tổ chức concert)',
    category: 'Writing Part 4',
    hotDec2026: true,
    chapterId: 'club',
    angle: 'Nhóm B (Lắp tường cách âm, kết thúc trước 9h tối, tặng vé miễn phí hàng xóm)',
    keyHookEn: 'Add soundproof walls, finish shows before 9 PM, and give nearby locals free passes...',
  },
  {
    topic: 'Film / Social / Travel / Fitness / Living Home Club',
    category: 'Writing Part 4',
    hotDec2026: true,
    chapterId: 'club',
    angle: 'Áp 3 Giải pháp Ngắn: Share posts on social media + Mix indoor/outdoor games + Run a quick poll',
    keyHookEn: 'Share posts on social media, mix fun indoor and outdoor sessions, and run a quick member poll...',
  },
]
