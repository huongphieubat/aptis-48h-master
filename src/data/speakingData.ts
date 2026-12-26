export interface SpeakingPartRule {
  part: string
  time: string
  format: string
  ruleSummary: string
  formula: string[]
}

export const SPEAKING_RULES: SpeakingPartRule[] = [
  {
    part: 'Part 1: Thông tin cá nhân',
    time: '3 câu × 30 giây',
    format: 'Trả lời 3 câu hỏi ngắn về bản thân (gia đình, quê hương, thói quen, sở thích, hôm qua làm gì).',
    ruleSummary: 'Trả lời trực tiếp → Thêm 1–2 chi tiết từ MẢNH 1 (Nhịp sống & Gia đình) → Cảm xúc kết. Nói đủ 25–30s!',
    formula: [
      'Câu 1 (Trả lời thẳng): Well, I’d love to talk about... / Honestly, ...',
      'Câu 2–3 (Chi tiết Mảnh 1): Usually, I ... with {{family}} / {{friendName}} because ...',
      'Câu 4 (Kết cảm xúc): Overall, it helps me relieve stress and recharge my batteries.',
    ],
  },
  {
    part: 'Part 2: Tả 1 Bức Tranh + 2 Câu Phụ',
    time: '3 câu × 45 giây',
    format: 'Q1: Tả bức tranh (BẮT BUỘC theo hình đề cho!) · Q2: Trải nghiệm cá nhân (kéo về Vũ trụ chuyện!) · Q3: Ý kiến chung.',
    ruleSummary: 'Q1 dùng Khung Tả Tranh 5 Lớp; Q2 kéo thẳng về Mảnh 1/2/3; Q3 dùng Firstly – Secondly!',
    formula: [
      'Q1 (5 lớp): Tổng quan (In this picture, I can see...) → Hành động (They are V-ing...) → Ngoại hình/Trang phục (wearing casual clothes, smiling) → Bối cảnh/Thời tiết (in the background / sunny day) → Cảm nhận (They look happy and relaxed).',
      'Q2 (Kéo về chuyện mình): The last time I ... was ... with {{family}} / {{friendName}}...',
      'Q3 (Ý kiến): I think ... for two main reasons. Firstly, ... Secondly, ...',
    ],
  },
  {
    part: 'Part 3: So Sánh 2 Bức Tranh + 2 Câu Phụ',
    time: '3 câu × 45 giây',
    format: 'Q1: So sánh 2 tranh (BẮT BUỘC theo hình!) · Q2: Bạn thích cái nào hơn? · Q3: Câu hỏi mở rộng/xã hội.',
    ruleSummary: 'Q1: Điểm chung (1 câu) → Tranh 1 (2 câu) → While + Tranh 2 (2 câu) → Cảm nhận. Q2/Q3 dùng Mảnh 1–3!',
    formula: [
      'Mở: Both pictures show two different ways of [chủ đề chung].',
      'Tranh 1: In the first picture, I can see ... They are ...',
      'Đối chiếu Tranh 2: In contrast / On the other hand, the second picture shows ...',
      'So sánh nhanh: While the first scene feels [peaceful/indoor/solo], the second looks [lively/outdoor/crowded].',
      'Q2 (Chọn 1): Personally, I prefer the first/second option because ... (kéo về thói quen của mình).',
    ],
  },
  {
    part: 'Part 4: Kể Chuyện & Quan Điểm (Đỉnh cao ăn điểm B2/C1)',
    time: '60s chuẩn bị + 120s nói liền 3 câu',
    format: 'Hiện 3 câu hỏi cùng lúc (không tách giờ): Q1 Kể kỷ niệm → Q2 Cảm xúc → Q3 Quan điểm chung.',
    ruleSummary: '100% ĐỀ PART 4 ĐỀU RƠI VÀO MẢNH 2 (Dự án & Tiếng Anh) HOẶC MẢNH 3 (Chuyến đi {{favoritePlace}})!',
    formula: [
      'Q1 (~45s — Kể chuyện): I’m going to talk about a time when... It happened a few months ago when I... (Mảnh 2 hoặc Mảnh 3).',
      'Q2 (~35s — Cảm xúc 3 thì Edulife): Before that, I felt quite [anxious/exhausted]. During the process, I was [stressed/excited]. However, afterwards, I felt immensely [relieved/proud/refreshed].',
      'Q3 (~40s — Quan điểm): Moving on to the last question, personally I believe that... Firstly, ... Secondly, ... Overall, it brings huge benefits.',
    ],
  },
]

export const SPEAKING_RESCUE_PHRASES = [
  { label: 'Câu giờ khi cần 3 giây nghĩ ý', phrase: 'Well, that’s a really interesting question. Let me think for a second...' },
  { label: 'Mở rộng ý lợi ích (dùng cho mọi Q3)', phrase: 'It helps people relieve stress, build stronger relationships, and gain valuable experience.' },
  { label: 'Nối giữa Q1 → Q2 → Q3 ở Part 4', phrase: 'Regarding how I felt about that experience... / Moving on to the final question, I believe that...' },
  { label: 'Đoán khi ảnh mờ ở Part 2–3', phrase: 'It looks like they are probably... / Judging from their smiles, they seem to be enjoying themselves.' },
]

export interface SpeakingP1Item {
  q: string
  hot?: boolean
  answer: string
}

export const SPEAKING_P1_BANK: SpeakingP1Item[] = [
  {
    q: 'Tell me about your family / a family member.',
    hot: true,
    answer:
      'I’d love to talk about my family. I live in {{city}} with {{family}}. Even though I work as {{job}} and have a pretty hectic schedule, family time is always my top priority. We usually have dinner together every evening to share stories about our day, and on weekends we go to the park or take short trips. They always support me and make me feel peaceful.',
  },
  {
    q: 'Tell me about the place where you live / your hometown.',
    hot: true,
    answer:
      'I currently live in {{city}}, which is a vibrant and convenient city in Vietnam. What I like most about my neighborhood is that there is a lovely green park nearby where I go jogging every morning. The people around here are very friendly and helpful, and it’s easy to find delicious local food like Pho. Although traffic can be busy, I truly enjoy living here.',
  },
  {
    q: 'Describe your typical day / What do you do in the evening?',
    hot: true,
    answer:
      'On a typical weekday, I wake up early to go for a short jog in my neighborhood park to boost my energy. Then I commute to my office because I work as {{job}}. In the evening, after having dinner with {{family}}, I usually unwind by reading a few pages of a book or listening to soft pop music. It’s a simple routine, but it keeps me balanced.',
  },
  {
    q: 'What did you do yesterday / last night?',
    hot: true,
    answer:
      'Yesterday was quite a busy day for me. During the day, I worked on an important report at my office and had a quick catch-up with my close friend {{friendName}}. Last night, I got home around 6:30, had a warm meal with {{family}}, and spent about an hour practicing English online before going to bed early to recharge my batteries.',
  },
  {
    q: 'Tell me about your best friend.',
    hot: true,
    answer:
      'My best friend is {{friendName}}, and we have known each other for many years. He is warm-hearted, humorous, and very reliable. Because we both have busy schedules during the week, we usually meet up on weekends to drink coffee, play sports, or even plan short trips to {{favoritePlace}}. Whenever I face a problem at work, I can always talk to him freely.',
  },
  {
    q: 'What’s the weather like today? / Favorite season?',
    hot: true,
    answer:
      'Today the weather is quite pleasant and comfortable, which really puts me in a good mood. Speaking of seasons, my favorite season of the year is autumn because it’s neither too hot nor too cold, and the air feels much fresher. It’s the perfect weather for {{hobby}} or taking a weekend outing with {{family}}.',
  },
  {
    q: 'Who is your favorite film star / music / sport?',
    hot: true,
    answer:
      'In my free time, I love listening to relaxing pop music and watching inspiring movies. I don’t follow just one celebrity, though I really admire actors who perform their own action scenes because they look so dedicated. For sports, I enjoy jogging and football — they are great ways to stay fit and connect with friends like {{friendName}}.',
  },
]

export interface SpeakingPictureDrill {
  id: string
  part: 'Part 2' | 'Part 3'
  title: string
  hotDate: string
  q1Prompt: string
  q1Sample: string
  q2Prompt: string
  q2Sample: string
  q3Prompt: string
  q3Sample: string
}

export const SPEAKING_PICTURE_DRILLS: SpeakingPictureDrill[] = [
  {
    id: 'pic-couple-frame',
    part: 'Part 2',
    title: 'Cặp đôi treo tranh lên tường / Dọn nhà mới',
    hotDate: 'HOT 19/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Sample:
      'In this picture, I can see a young couple decorating their living room together. The man is holding a framed picture against a bright wall while the woman stands beside him, smiling and checking if it’s straight. They are wearing casual home clothes like T-shirts and jeans. The room looks tidy and cozy with natural light coming in. Judging from their happy expressions, they really enjoy decorating their home together.',
    q2Prompt: 'Tell me about the last time you decorated or cleaned your home.',
    q2Sample:
      'The last time I redecorated my home was before the holiday last month. I cleaned the living room and hung some family photos from our trip to {{favoritePlace}} with {{family}}. Although it was tiring, seeing our home look fresher gave me a great sense of satisfaction.',
    q3Prompt: 'Why do people enjoy decorating their living space?',
    q3Sample:
      'People love decorating their homes for two main reasons. Firstly, a tidy and cozy room helps them relieve stress and recharge after a hectic workday. Secondly, decorating reflects their personality and creates warm memories when spending quality time with family.',
  },
  {
    id: 'pic-mom-bike',
    part: 'Part 2',
    title: 'Mẹ dạy con tập đi xe đạp',
    hotDate: 'HOT 16/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Sample:
      'In this picture, I can see a mother teaching her young child how to ride a bicycle outdoors. The child is sitting on a small bike wearing a safety helmet and looking very focused, while the mother holds the seat gently from behind to keep the balance. They are on a quiet path in a green park on a bright, sunny day. Overall, it’s a heartwarming scene that shows patience and family love.',
    q2Prompt: 'Tell me about a skill you learned when you were young (or recently).',
    q2Sample:
      'Just like in the picture, learning a new skill always takes patience. Recently, I focused on improving my English speaking skills for an exam while working as {{job}}. At first I felt nervous, just like a kid on a bike, but practicing every evening helped me become much more confident.',
    q3Prompt: 'Why is it important for parents to spend outdoor time with children?',
    q3Sample:
      'Outdoor family time is crucial for two reasons. Firstly, it keeps children physically active and reduces their screen time on phones or tablets. Secondly, sharing challenges like learning to cycle strengthens family bonds and builds children’s confidence.',
  },
  {
    id: 'pic-train-bus',
    part: 'Part 2',
    title: 'Hai người phụ nữ trên tàu lửa / Cô gái trên xe du lịch',
    hotDate: 'HOT 14/12 & 20/12/2026',
    q1Prompt: 'Describe this picture.',
    q1Sample:
      'In this picture, I can see two women sitting next to each other on a train, smiling brightly and chatting. They are wearing warm clothes like sweaters and scarves, so it looks like a cool season. Through the window in the background, we can see scenic views passing by. They look relaxed and excited, probably heading off on a weekend getaway together.',
    q2Prompt: 'Tell me about the last time you traveled somewhere.',
    q2Sample:
      'The last time I traveled was a weekend trip to {{favoritePlace}} with {{family}} and my friend {{friendName}}. After finishing a stressful project at work, going away by train/car helped us escape from daily routines and enjoy fresh air together.',
    q3Prompt: 'Why do people enjoy traveling together rather than alone?',
    q3Sample:
      'Traveling in a group is popular for several reasons. Firstly, sharing beautiful scenery and funny moments makes the trip much more memorable. Secondly, traveling together is safer and helps split costs like transport and accommodation.',
  },
  {
    id: 'pic-mountain-beach',
    part: 'Part 3',
    title: 'So sánh: Leo núi vs Bãi biển',
    hotDate: 'HOT 20/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Sample:
      'Both pictures show people enjoying outdoor holidays in nature. In the first picture, there is a group of hikers climbing a rocky mountain trail wearing backpacks and sports shoes. In contrast, the second picture shows people relaxing on a sunny sandy beach beside blue water. While the mountain scene looks adventurous and challenging, the beach scene feels much more peaceful and laid-back.',
    q2Prompt: 'Which place would you prefer to visit and why?',
    q2Sample:
      'Personally, I prefer visiting the beach, especially {{favoritePlace}}, where I recently went with {{family}} and {{friendName}}. Walking along the seaside and breathing fresh ocean air is the fastest way for me to relieve stress after a busy week working as {{job}}.',
    q3Prompt: 'Why are people so attracted to natural beauty?',
    q3Sample:
      'Natural beauty attracts people for two key reasons. Firstly, modern city life is noisy and fast-paced, so nature helps people slow down and recharge their batteries. Secondly, green landscapes and fresh air improve both physical and mental health.',
  },
  {
    id: 'pic-farm-office',
    part: 'Part 3',
    title: 'So sánh: Làm việc ở Nông trại vs Văn phòng',
    hotDate: 'HOT 14/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Sample:
      'Both pictures depict two completely different working environments. In the first picture, a woman is working outdoors on a sunny farm, smiling warmly while taking care of plants. On the other hand, the second picture shows a man sitting at an office desk, concentrating deeply on his computer screen in formal clothes. While farm work looks active and close to nature, office work appears structured and indoor-focused.',
    q2Prompt: 'Where would you prefer to work, indoors or outdoors?',
    q2Sample:
      'Currently I work as {{job}} in an office, which is comfortable because of air conditioning and stable hours. However, I would love a hybrid balance — spending some time outdoors in nature helps clear my head and boosts creativity.',
    q3Prompt: 'Why do many people prefer working outdoors nowadays?',
    q3Sample:
      'Many people appreciate outdoor jobs because they avoid sitting in front of screens all day, which is healthier for their eyes and posture. Moreover, being in fresh air reduces stress and makes work feel less repetitive.',
  },
  {
    id: 'pic-cook-alone-together',
    part: 'Part 3',
    title: 'So sánh: Nấu ăn một mình vs Gia đình nấu ăn / Picnic',
    hotDate: 'HOT 12/12 & 16/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Sample:
      'Both pictures show people preparing meals. In the first picture, a woman is cooking alone in a modern kitchen, focusing quietly on chopping ingredients. In contrast, the second picture shows a family cooking together cheerfully — talking, laughing, and sharing the tasks. While cooking alone seems calm and efficient, cooking together looks much livelier and warmer.',
    q2Prompt: 'Do you prefer cooking alone or with others?',
    q2Sample:
      'I definitely prefer cooking together with {{family}}. On weekends, preparing dinner together lets us chat about our week and laugh out loud, turning a daily chore into quality family time.',
    q3Prompt: 'Is learning to cook important for young people?',
    q3Sample:
      'Yes, cooking is an essential life skill. Firstly, home-cooked meals are much healthier and help young people save money compared to eating out every day. Secondly, cooking teaches independence and lets them care for loved ones.',
  },
  {
    id: 'pic-trash-trees',
    part: 'Part 3',
    title: 'So sánh: Nhặt rác vs Trồng cây bảo vệ môi trường',
    hotDate: 'HOT 19/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Sample:
      'Both pictures show volunteers taking positive action to protect the environment. In the first picture, several people are picking up plastic trash in a public area and putting it into large bags. Meanwhile, the second picture shows volunteers planting young trees in the soil. While picking up litter immediately cleans the surroundings, planting trees creates long-term environmental benefits.',
    q2Prompt: 'Which activity do you think is more useful?',
    q2Sample:
      'In my opinion, both are vital, though planting trees has a deeper long-term impact. Trees provide clean air, shade in hot summers, and beautiful parks where families like mine can jog and relax.',
    q3Prompt: 'What are the benefits of planting trees in cities?',
    q3Sample:
      'Planting trees brings huge benefits to cities. Firstly, trees absorb pollution and cool down the hot urban climate. Secondly, green spaces encourage outdoor exercise and improve residents’ mental well-being.',
  },
  {
    id: 'pic-car-train',
    part: 'Part 3',
    title: 'So sánh: Đi Ô tô vs Đi Tàu hỏa',
    hotDate: 'HOT 07/12/2026',
    q1Prompt: 'Tell me what you see in the two pictures.',
    q1Sample:
      'Both pictures show popular ways of traveling. In the first picture, a family is traveling together inside a private car, chatting comfortably on the road. In contrast, the second picture shows passengers traveling on a modern train, looking out the window or reading. While traveling by car offers privacy and flexible stops, traveling by train avoids traffic jams and lets everyone relax.',
    q2Prompt: 'Which means of transport do you prefer for long trips?',
    q2Sample:
      'For family trips like going to {{favoritePlace}} with {{family}}, I often prefer the train when available because nobody gets tired from driving, and we can enjoy the scenery and chat freely together.',
    q3Prompt: 'How can cities encourage more people to use public transport?',
    q3Sample:
      'Cities can promote public transport in two ways. Firstly, making buses and trains cleaner, punctual, and more affordable attracts daily commuters. Secondly, running awareness campaigns highlights how public transport cuts pollution and traffic congestion.',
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
  emotionFlow: string
  fullSample120s: string
}

export const SPEAKING_P4_TOPICS: SpeakingP4Topic[] = [
  {
    id: 'p4-challenge',
    title: '1. Vượt qua thử thách / Đạt thành tựu (Challenge / Achievement)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you faced a difficult challenge or achieved something important.',
    q2: 'How did you feel before and after overcoming it?',
    q3: 'How can people benefit from difficult challenges?',
    emotionFlow: 'anxious & overwhelmed → stressed but determined → relieved & proud',
    fullSample120s:
      'I’m going to talk about a major challenge I faced a few months ago, when I had to complete an urgent project at work while preparing for an important English exam in the evenings. Because I work as {{job}}, my schedule was extremely hectic and I had very little free time. To deal with it, I created a strict daily plan, cut down on social media, and practiced English for an hour every night.\n\nRegarding my feelings, before starting, I felt quite anxious and overwhelmed because I was afraid of failing both tasks. During the process, there were moments when I felt mentally exhausted, yet I stayed determined. However, when we finally finished the project and my English improved noticeably, I felt a huge sense of relief and was immensely proud of myself.\n\nMoving on to the last question, I believe difficult challenges are truly beneficial. Firstly, they push us to step out of our comfort zone and discover hidden strengths. Secondly, overcoming obstacles builds resilience and self-confidence for future goals. Overall, challenges help us grow into stronger people.',
  },
  {
    id: 'p4-new-skill',
    title: '2. Học một kỹ năng mới (Learn a new skill)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you learned a new skill.',
    q2: 'How did you feel during the learning process?',
    q3: 'Why is lifelong learning important for adults?',
    emotionFlow: 'nervous & insecure → frustrated at times → confident & fulfilled',
    fullSample120s:
      'I’d like to tell you about the time I learned to give clear presentations in English for my job and upcoming exam. As {{job}}, I knew English communication was essential, so I started practicing every evening using online videos and rehearsing with my close friend {{friendName}}.\n\nAt first, I felt quite nervous and insecure because I lacked vocabulary and worried about making mistakes. During the first few weeks, I sometimes felt frustrated when I couldn’t find the right words. However, by staying consistent and putting a lot of effort into daily practice, I gradually became more fluent. After my first successful presentation, I felt thrilled and much more confident.\n\nPersonally, I think lifelong learning is vital for adults. Firstly, technology and job markets change rapidly, so learning new skills increases career opportunities. Secondly, acquiring new abilities keeps our minds sharp and gives us a strong sense of achievement at any age.',
  },
  {
    id: 'p4-choices',
    title: '3. Đưa ra một lựa chọn khó (Making choices)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you had to make a difficult choice.',
    q2: 'How did you feel before and after making the decision?',
    q3: 'Why do some people find making decisions difficult?',
    emotionFlow: 'confused & torn → stressed → relieved & satisfied',
    fullSample120s:
      'One difficult choice I had to make was a few months ago, when I was torn between taking a short break to relax after a busy period at work or dedicating my evenings to preparing for my English certification. Both options were important to me because I also wanted to spend time with {{family}}.\n\nAt first, I felt quite confused and stressed because I was worried about making the wrong choice and burning out. After carefully weighing up the pros and cons and discussing it with {{family}}, I decided to commit to a focused study schedule on weekdays and save weekends completely for family outings like going to {{favoritePlace}}. Once I made that decision, I felt much more relieved and organized.\n\nIn general, people struggle with decisions for two main reasons. Firstly, we often have too many options and fear regretting our choice later. Secondly, important decisions usually affect our time, finances, or loved ones, which adds extra pressure.',
  },
  {
    id: 'p4-help-friend',
    title: '4. Giúp đỡ một người bạn (Help a friend)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you helped a friend or someone in need.',
    q2: 'How did you feel afterwards?',
    q3: 'Why is helping each other important in society?',
    emotionFlow: 'concerned → useful → happy & fulfilled',
    fullSample120s:
      'I’m going to share a time when I helped my close friend {{friendName}}. Last month, he had to deliver an important presentation at work, but he was completely overwhelmed and pressed for time because his laptop had broken down. I immediately lent him my spare laptop and spent an evening helping him organize his slides and rehearse.\n\nAt first, I was slightly concerned because the deadline was so tight and I wasn’t sure we would finish on time. However, once we divided the work and saw the slides come together smoothly, I felt really useful. The next day, when {{friendName}} told me his presentation went great, I felt incredibly happy and had a strong sense of fulfillment.\n\nPersonally, I believe helping one another is the foundation of a strong society. Firstly, small acts of kindness relieve stress for people going through tough moments. Secondly, mutual support builds trust, deepens friendships, and inspires others to pass that kindness forward.',
  },
  {
    id: 'p4-relax',
    title: '5. Một lần thư giãn / Hòa mình vào thiên nhiên (Relax / Travel)',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you felt truly relaxed (or took a memorable trip).',
    q2: 'How did you feel before and after that experience?',
    q3: 'Why is taking regular breaks important for modern people?',
    emotionFlow: 'exhausted & stressed → peaceful → refreshed & grateful',
    fullSample120s:
      'A time when I felt completely relaxed was during a short weekend trip to {{favoritePlace}} with {{family}} and my friend {{friendName}}. We went right after I finished a demanding work project, so escaping from the noisy city and getting close to nature was wonderful. We walked along the beach, enjoyed fresh local food, and simply watched the sunset without checking work emails.\n\nBefore the trip, I was mentally exhausted and quite stressed because of my hectic weekdays as {{job}}. However, being surrounded by fresh air and peaceful scenery immediately slowed my mind down. I returned home feeling totally refreshed, energetic, and grateful for those precious moments.\n\nI strongly believe regular breaks are essential in today’s fast-paced lifestyle. Firstly, resting prevents burnout and protects both physical and mental health. Secondly, stepping back allows people to recharge their batteries and return to work with much higher productivity.',
  },
  {
    id: 'p4-extreme',
    title: '6. Thể thao / Trò chơi mạo hiểm (Extreme sport / Skydiving)',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time you tried an exciting or adventurous activity.',
    q2: 'How did you feel before and after trying it?',
    q3: 'Why do some people enjoy extreme sports?',
    emotionFlow: 'scared & nervous → thrilled (adrenaline rush) → proud',
    fullSample120s:
      'During my weekend trip to {{favoritePlace}} with {{friendName}}, I tried sea kayaking for the very first time. Although it’s not as extreme as skydiving, paddling out into the open waves was definitely an adventure for me because I had never tried water sports before.\n\nAt first, I felt pretty scared and nervous about losing my balance and falling into the water. However, once I listened to the instructor and started paddling smoothly, my fear turned into pure excitement. The adrenaline rush of gliding over the waves was thrilling! After returning to the shore safely, I felt super proud that I had overcome my fear.\n\nI think people are drawn to extreme sports for two reasons. Firstly, the thrill and adrenaline offer an unforgettable escape from boring daily routines. Secondly, conquering fear gives participants a unique sense of achievement and boosts their confidence.',
  },
  {
    id: 'p4-teamwork',
    title: '7. Làm việc nhóm / Làm với người già & trẻ (Teamwork)',
    hotDec2026: true,
    chapter: 'work',
    q1: 'Tell me about a time you worked in a team (with people of different ages).',
    q2: 'How did you feel about working together?',
    q3: 'What are the benefits of teamwork between different generations?',
    emotionFlow: 'uncertain → comfortable & motivated → satisfied',
    fullSample120s:
      'Last month, I collaborated on an important project at my office with a diverse team that included both experienced senior colleagues and energetic young interns. At the beginning, we had to divide responsibilities clearly so everyone could contribute effectively.\n\nInitially, I felt slightly uncertain because I worried our different working styles might cause misunderstandings. However, we quickly realized we complemented each other’s strengths: the older colleagues shared calm, strategic advice while the younger members brought creative tech solutions. Working together became comfortable and motivating, and I felt genuinely satisfied when our project received praise.\n\nIn my view, multi-generational teamwork is hugely valuable. Firstly, exchanging ideas across age groups leads to smarter, more balanced solutions. Secondly, it fosters mutual respect and helps every team member keep learning from each other.',
  },
  {
    id: 'p4-save-money',
    title: '8. Tiết kiệm tiền / Muốn mua nhưng chưa mua (Save money / Postpone purchase)',
    chapter: 'trip',
    q1: 'Tell me about a time you saved money for something (or wanted to buy something expensive).',
    q2: 'How did you feel during the process and afterwards?',
    q3: 'Why is teaching financial management important?',
    emotionFlow: 'impatient / disappointed → determined → proud & satisfied',
    fullSample120s:
      'Earlier this year, I really wanted to buy an expensive smartwatch, but I realized I couldn’t afford both the watch and a nice family holiday to {{favoritePlace}}. So I decided to put buying the watch on hold and instead put money aside every month for our trip.\n\nAt first, I felt a bit disappointed and impatient because I had wanted that gadget for months. However, I stayed disciplined with my monthly budget and cooked at home more often with {{family}}. When we finally took the trip using the money I had saved, I felt incredibly proud and realized I had made the right priority.\n\nFinancial management is a crucial life skill. Firstly, budgeting prevents unnecessary debt and reduces financial stress during emergencies. Secondly, learning to save teaches patience and helps people focus on what truly brings long-term happiness.',
  },
  {
    id: 'p4-gift-laugh',
    title: '9. Nhận quà ý nghĩa / Cười lớn với bạn / Đọc sách hay',
    chapter: 'trip',
    q1: 'Tell me about a time you received a special gift (or laughed a lot with friends).',
    q2: 'How did you feel at that moment?',
    q3: 'Why are small thoughtful gestures important in relationships?',
    emotionFlow: 'tired → amused & surprised → touched & grateful',
    fullSample120s:
      'During our weekend dinner in {{favoritePlace}}, my close friend {{friendName}} started telling hilarious stories from our old days, and the whole table couldn’t stop laughing out loud. Right after dinner, he unexpectedly handed me a beautifully wrapped book about time management and personal growth that I had mentioned wanting to read.\n\nBefore that evening, I had been quite tired from work, so laughing so hard immediately lifted my mood. When I opened his gift, I felt genuinely surprised and deeply touched because he had remembered such a small detail. I was truly grateful for his kindness.\n\nPersonally, I believe thoughtful gifts and shared laughter are vital for relationships. Firstly, a meaningful gesture shows genuine care far better than expensive items ever could. Secondly, sharing joyful moments relieves stress and creates memories that last a lifetime.',
  },
  {
    id: 'p4-politeness',
    title: '10. Phép lịch sự / Gặp người bất lịch sự / Người nước ngoài',
    hotDec2026: true,
    chapter: 'trip',
    q1: 'Tell me about a time someone was impolite (or when politeness was important).',
    q2: 'How did you feel and react?',
    q3: 'Why is politeness important in daily life?',
    emotionFlow: 'annoyed & surprised → calm → proud of staying polite',
    fullSample120s:
      'On my last trip to {{favoritePlace}} with {{family}}, we were waiting patiently in a long queue to buy ferry tickets. Suddenly, a man walked straight to the front and pushed ahead of an elderly tourist without saying excuse me. Right behind us, a friendly foreign traveler was also surprised, and I helped translate the queue rules for them.\n\nAt first, I felt quite annoyed and frustrated because everyone else had been waiting for twenty minutes. However, instead of arguing angrily in front of my son, I calmly and politely pointed out the back of the line, and the man apologized and stepped back. Afterwards, I felt relieved and glad I kept my cool.\n\nI think politeness plays a crucial role in society. Firstly, basic manners prevent unnecessary conflicts in crowded public spaces. Secondly, treating strangers with respect creates a warm, welcoming environment for both locals and visitors.',
  },
]
