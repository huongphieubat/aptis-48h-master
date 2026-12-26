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
    subtitle: 'Trục nền cho Speaking Part 1, Writing Part 1–2–3',
    color: 'emerald',
    badge: 'Dùng cho 100% câu hỏi cá nhân',
    corePlotVi:
      'Mình tên {{name}}, sống ở {{city}} cùng {{family}}, làm {{job}}. Sáng dậy sớm chạy bộ/tập thể dục ở công viên gần nhà để giảm căng thẳng. Đi làm bằng xe máy/xe buýt. Buổi tối ăn cơm nhà, chơi với gia đình, đọc sách hoặc nghe nhạc pop/acoustic trước khi ngủ. Mùa yêu thích là mùa thu mát mẻ.',
    coreScriptEn:
      'My name is {{name}}, and I live in {{city}} with {{family}}. I work as {{job}}, so my weekdays are quite busy. Every morning, I wake up early and go jogging in the neighborhood park to stay healthy and clear my mind. In the evening, we have dinner together, and I unwind by reading a short chapter of a book or listening to gentle music. My favorite season is autumn because the weather is cool and pleasant.',
    emotionArc: ['busy (bận rộn)', 'peaceful (bình yên)', 'refreshed (sảng khoái)', 'grateful (biết ơn)'],
    reusableVocab: [
      { en: 'hectic schedule', vi: 'lịch trình bận rộn' },
      { en: 'relieve stress / unwind', vi: 'giảm căng thẳng / thư giãn' },
      { en: 'recharge my batteries', vi: 'nạp lại năng lượng' },
      { en: 'work-life balance', vi: 'cân bằng công việc – cuộc sống' },
      { en: 'spend quality time with', vi: 'dành thời gian chất lượng bên' },
      { en: 'neighborhood park', vi: 'công viên gần nhà' },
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
      'Vài tháng trước, mình vừa phải chạy một dự án gấp ở công ty cùng nhóm đồng nghiệp (gồm cả anh chị lớn tuổi giàu kinh nghiệm và bạn trẻ năng động), vừa phải luyện thi chứng chỉ tiếng Anh sau giờ làm. Mình phải đưa ra lựa chọn khó khăn là cắt giảm giờ lướt mạng, thay đổi thói quen học mỗi tối, dùng công nghệ/ứng dụng học online, mạnh dạn đặt câu hỏi khó cho giảng viên, và giúp bạn thân {{friendName}} chuẩn bị bài thuyết trình. Có hôm bị vội vã suýt trễ họp nhưng vẫn kịp. Cuối cùng nhóm hoàn thành xuất sắc và nhận lời khen (positive feedback) từ sếp.',
    coreScriptEn:
      'A few months ago, I faced a major challenge when I had to complete an urgent project at work while preparing for an important English exam in the evenings. At first, I felt completely overwhelmed and stressed out because I was pressed for time. I had to make a difficult choice to change my daily habits, cut down on social media, and use online learning apps effectively. During the project, I collaborated with both older and younger colleagues, asked my manager a difficult question to clarify our goals, and also helped my close friend {{friendName}} prepare his presentation. Although I was sometimes exhausted, I stayed determined. In the end, we achieved our goal and received very positive feedback, which made me feel immensely relieved and proud.',
    emotionArc: [
      'Before: anxious & overwhelmed (lo lắng, choáng ngợp)',
      'During: stressed but determined (căng thẳng nhưng quyết tâm)',
      'After: relieved, confident & proud (nhẹ nhõm, tự tin, tự hào)',
    ],
    reusableVocab: [
      { en: 'overcome a difficulty', vi: 'vượt qua khó khăn' },
      { en: 'put a lot of effort into', vi: 'đổ nhiều công sức vào' },
      { en: 'be torn between two options', vi: 'phân vân giữa 2 lựa chọn' },
      { en: 'pressed for time / in a hurry', vi: 'gấp rút về thời gian' },
      { en: 'complement each other’s strengths', vi: 'bổ trợ thế mạnh cho nhau' },
      { en: 'sense of achievement', vi: 'cảm giác thành tựu' },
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
      'Sau khi xong dự án, mình dành dụm tiền vài tháng (phải tạm hoãn mua một chiếc đồng hồ đắt tiền vì ưu tiên gia đình) để đưa {{family}} cùng bạn thân {{friendName}} đi {{favoritePlace}} cuối tuần bằng tàu hỏa/ô tô. Chúng mình tổ chức ăn picnic ngoài trời, tham quan một ngôi nhà cổ/triển lãm tranh địa phương (ấn tượng tác phẩm nghệ thuật), thử chèo thuyền kayak/leo dốc hơi mạo hiểm (lúc đầu sợ nhưng cực phấn khích). Trên đường đi mình giúp chỉ đường cho một du khách nước ngoài thân thiện, gặp một người chen hàng hơi bất lịch sự nhưng mình chọn giữ bình tĩnh. Tối đó cả nhóm kể chuyện cũ cười nghiêng ngả, và {{friendName}} bất ngờ tặng mình một cuốn sách rất hay kèm lời chúc. Chuyến đi giúp mình nạp lại 100% năng lượng.',
    coreScriptEn:
      'After finishing that stressful project, I saved up money for a few months to take a short weekend trip to {{favoritePlace}} with {{family}} and my close friend {{friendName}}. I actually had to put buying an expensive watch on hold because this trip was my priority. We traveled comfortably, enjoyed fresh air close to nature, and visited a local art exhibition in a historic building, which really stimulated my imagination. I even tried kayaking for the first time — I was scared at first, but it turned out to be thrilling! Along the way, we chatted with a friendly foreigner, stayed calm when someone rudely jumped the queue, and laughed out loud sharing old memories over dinner. To my surprise, {{friendName}} gave me a meaningful book as a gift. Overall, escaping from daily life made me feel truly refreshed and grateful.',
    emotionArc: [
      'Before: exhausted / impatient (mệt mỏi / háo hức chờ đợi)',
      'During: surprised / thrilled / amused (bất ngờ / phấn khích / vui vẻ)',
      'After: relaxed, refreshed & fulfilled (thư thái, tràn năng lượng, mãn nguyện)',
    ],
    reusableVocab: [
      { en: 'save up / put money aside', vi: 'tiết kiệm / để dành tiền' },
      { en: 'put a purchase on hold', vi: 'tạm hoãn việc mua món đồ' },
      { en: 'get close to nature', vi: 'hòa mình vào thiên nhiên' },
      { en: 'escape from daily life', vi: 'tạm rời xa nhịp sống thường nhật' },
      { en: 'stimulate my imagination', vi: 'kích thích trí tưởng tượng' },
      { en: 'laugh out loud / hilarious', vi: 'cười lớn / hài hước' },
      { en: 'thoughtful and meaningful gift', vi: 'món quà chu đáo và ý nghĩa' },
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
    title: 'Bộ 3 Giải Pháp Đa Năng Cho Mọi Câu Lạc Bộ',
    subtitle: 'Xương sống cho 100% Writing Part 4 (chống đề đổi tình huống tháng 12/2026)',
    color: 'rose',
    badge: 'Cân 29 CLB Writing Part 4',
    corePlotVi:
      'Mình là thành viên CLB được 5 tháng cùng bạn thân {{friendName}}. Dù đề ra CLB nào (Book, Music, Film, Fitness, Social, Travel, Community, Home Living...) và có đổi tình huống bất ngờ, mọi bài Writing Part 4 đều rơi vào đúng 3 kịch bản: (1) Sự cố / Khiếu nại / Hủy-Dời lịch, (2) Thay đổi phí / Đóng cửa / Quy định mới, (3) Mời khách / Tổ chức sự kiện / Thu hút thành viên. Mình luôn xoay vòng đúng 3 giải pháp thực tế: Truyền thông mạng xã hội + Linh hoạt giờ/hình thức Online-Offline + Khảo sát ý kiến/Ưu đãi thành viên.',
    coreScriptEn:
      'Solution 1 (Promotion & Engagement): Leverage social media platforms and organize interactive Q&A or weekend workshops to attract both young and elderly members.\nSolution 2 (Schedule & Format): Offer flexible time slots, move activities online/hybrid, or relocate to a quieter community center to avoid disturbing neighbors.\nSolution 3 (Cost & Feedback): Conduct a quick member survey, provide student/member discounts, or raise funds through small community events instead of closing down or raising fees.',
    emotionArc: [
      'Tin vui (sự kiện/mời khách): over the moon (Informal) / absolutely delighted (Formal)',
      'Tin buồn (khiếu nại/đóng cửa/hủy): down in the dumps (Informal) / deeply concerned (Formal)',
    ],
    reusableVocab: [
      { en: 'leverage social media platforms', vi: 'tận dụng mạng xã hội để quảng bá' },
      { en: 'interactive Q&A sessions', vi: 'phiên hỏi đáp tương tác' },
      { en: 'flexible schedule / hybrid format', vi: 'lịch linh hoạt / kết hợp trực tuyến – trực tiếp' },
      { en: 'attract both young and elderly members', vi: 'thu hút cả thành viên trẻ và lớn tuổi' },
      { en: 'conduct a member survey', vi: 'làm khảo sát ý kiến thành viên' },
      { en: 'install soundproof equipment', vi: 'lắp thiết bị cách âm (Music Club)' },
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
    angle: 'Chạy dự án gấp + ôn thi tiếng Anh sau giờ làm',
    keyHookEn: 'I had to complete an urgent project while studying for an important English exam...',
  },
  {
    topic: 'Học một kỹ năng mới (Learn a new skill)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'work',
    angle: 'Học kỹ năng thuyết trình / giao tiếp tiếng Anh nhờ app online mỗi tối',
    keyHookEn: 'I decided to learn public speaking in English to prepare for my exam and work presentations...',
  },
  {
    topic: 'Đưa ra lựa chọn khó (Making choices)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'work',
    angle: 'Phân vân giữa nghỉ ngơi giải trí hay tập trung ôn thi & dự án',
    keyHookEn: 'I was torn between relaxing after work and dedicating my evenings to studying and my project...',
  },
  {
    topic: 'Giúp đỡ một người bạn (Help a friend)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'work',
    angle: 'Giúp {{friendName}} sửa slide & luyện thuyết trình trước buổi họp quan trọng',
    keyHookEn: 'My close friend {{friendName}} was stressed about an important presentation, so I offered to help him...',
  },
  {
    topic: 'Làm việc nhóm / Làm với người già & người trẻ (Teamwork)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'work',
    angle: 'Nhóm dự án có cả anh chị lớn tuổi nhiều kinh nghiệm và đồng nghiệp trẻ rành công nghệ',
    keyHookEn: 'In my last project, I collaborated with both senior and young colleagues; we complemented each other’s strengths...',
  },
  {
    topic: 'Đặt một câu hỏi khó / Nhận feedback tích cực',
    category: 'Speaking Part 4',
    chapterId: 'work',
    angle: 'Hỏi sếp/giảng viên làm rõ yêu cầu dự án -> cuối cùng được khen ngợi',
    keyHookEn: 'I was slightly hesitant to ask my manager a difficult question, but his answer helped us earn positive feedback...',
  },
  {
    topic: 'Thay đổi thói quen / Một lần vội vã / Dùng công nghệ',
    category: 'Speaking Part 4',
    chapterId: 'work',
    angle: 'Dậy sớm bỏ lướt mạng, dùng app học tiếng Anh, có sáng vội suýt trễ họp',
    keyHookEn: 'I changed my habit of scrolling on my phone at night and used online apps to stay organized...',
  },
  {
    topic: 'Một lần thư giãn / Hòa mình vào thiên nhiên / Đi du lịch',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'trip',
    angle: 'Chuyến đi {{favoritePlace}} cuối tuần cùng {{family}} & {{friendName}} sau dự án',
    keyHookEn: 'After weeks of hard work, I took a weekend trip to {{favoritePlace}} with {{family}} to recharge my batteries...',
  },
  {
    topic: 'Trò chơi / Thể thao mạo hiểm (Extreme sport / Skydiving)',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'trip',
    angle: 'Lần đầu chèo kayak / leo núi mạo hiểm trong chuyến đi {{favoritePlace}}',
    keyHookEn: 'During my trip to {{favoritePlace}}, I tried kayaking for the first time. I was scared at first, then thrilled...',
  },
  {
    topic: 'Tiết kiệm tiền / Muốn mua gì đó nhưng chưa mua được',
    category: 'Speaking Part 4',
    chapterId: 'trip',
    angle: 'Tạm hoãn mua đồng hồ đắt tiền để để dành tiền cho chuyến đi gia đình',
    keyHookEn: 'I put buying an expensive watch on hold and put money aside every month for our family trip...',
  },
  {
    topic: 'Nhận món quà ý nghĩa / Đọc cuốn sách hay / Cười với bạn',
    category: 'Speaking Part 4',
    chapterId: 'trip',
    angle: '{{friendName}} tặng cuốn sách hay trong bữa tối cười nghiêng ngả ở {{favoritePlace}}',
    keyHookEn: 'During our dinner, we laughed out loud at old memories, and {{friendName}} surprised me with a thoughtful book...',
  },
  {
    topic: 'Tác phẩm nghệ thuật / Tòa nhà lịch sử / Địa điểm văn hóa',
    category: 'Speaking Part 4',
    chapterId: 'trip',
    angle: 'Ghé thăm triển lãm tranh trong một tòa nhà cổ gần {{favoritePlace}}',
    keyHookEn: 'We visited a fascinating art exhibition inside a historic building, which really stimulated my imagination...',
  },
  {
    topic: 'Gặp người nước ngoài / Gặp người bất lịch sự / Phép lịch sự',
    category: 'Speaking Part 4',
    hotDec2026: true,
    chapterId: 'trip',
    angle: 'Giúp du khách nước ngoài tìm đường & giữ lịch sự khi bị chen hàng mua vé',
    keyHookEn: 'While waiting for tickets, someone rudely jumped the queue, yet staying calm reminded me why politeness matters...',
  },
  {
    topic: 'Book Club (Mời tác giả / Đóng cửa thư viện)',
    category: 'Writing Part 4',
    hotDec2026: true,
    chapterId: 'club',
    angle: 'Kịch bản 3 (Mời tác giả + thu hút già trẻ) hoặc Kịch bản 2 (Cứu thư viện bằng hybrid/sự kiện)',
    keyHookEn: 'Suggest inviting a popular local author + promoting on social media + creating an online/offline reading corner...',
  },
  {
    topic: 'Music Club (Hàng xóm phàn nàn / Tổ chức concert)',
    category: 'Writing Part 4',
    hotDec2026: true,
    chapterId: 'club',
    angle: 'Kịch bản 1 (Lắp cách âm, đổi khung giờ sớm hơn, tặng vé hàng xóm) hoặc Kịch bản 3 (Gợi ý thể loại Acoustic/Pop)',
    keyHookEn: 'Install soundproof glass, finish concerts before 9 PM, and invite neighbors with complimentary tickets...',
  },
  {
    topic: 'Film / Social / Travel / Fitness / Living Home Club',
    category: 'Writing Part 4',
    hotDec2026: true,
    chapterId: 'club',
    angle: 'Áp 3 Giải pháp Đa năng: Mạng xã hội + Hoạt động tương tác trong nhà/ngoài trời + Khảo sát thành viên',
    keyHookEn: 'Leverage social media, combine indoor and outdoor activities suitable for all ages, and run a quick survey...',
  },
]
