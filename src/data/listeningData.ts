export interface ListeningClusterTopic {
  title: string
  part: 'Q14 (4 người)' | 'Q15 (Nam/Nữ/Both)' | 'Q16–17 (Độc thoại)'
  hotDate?: string
  memoryHook: string
  paraphrases: { spoken: string; option: string }[]
  trapWarning: string
}

export interface ListeningCluster {
  id: string
  name: string
  tagline: string
  color: string
  topics: ListeningClusterTopic[]
}

export const BRAIN_BATTERY_PROTOCOL = [
  {
    phase: 'Chặng 1 (Phút 0–8)',
    range: 'Câu 1 – Câu 7 (Part 1)',
    energy: 'Pin não 100% → 85%',
    strategy:
      'Đọc câu hỏi + 3 đáp án TRƯỚC khi bấm Play (5 giây). Nghe lượt 1 chốt luôn nếu nghe rõ từ chốt sau "but/actually". BỎ QUA LƯỢT 2 ở các câu chắc 100% để giữ pin não!',
  },
  {
    phase: 'Chặng 2 (Phút 8–16)',
    range: 'Câu 8 – Câu 13 (Part 1)',
    energy: 'Pin não 85% → 70%',
    strategy:
      'Dừng 5 giây hít sâu trước câu 8! Đây là lúc não bắt đầu dễ trượt. Cực cảnh giác 6 bẫy số/giờ/giá tiền/phủ định. Câu nào lỡ hụt nhịp thì nghe lượt 2 ngay, tuyệt đối không hoang mang.',
  },
  {
    phase: 'Chặng 3 (Phút 16–28)',
    range: 'Câu 14 (4 người) + Câu 15 (Nam/Nữ/Both)',
    energy: 'Pin não 70% → 45% (VÙNG ĂN ĐIỂM B2)',
    strategy:
      'Nghỉ 10 giây thả lỏng vai, chớp mắt! Q14: đọc 6 ý và GẠCH 2 ý lệch hẳn trước khi bấm Play. Q15: giây đầu tiên ghi ngay M hoặc W cho người mở lời; chỉ chọn BOTH khi nghe tín hiệu đồng ý rõ ràng (Exactly / Same here).',
  },
  {
    phase: 'Chặng 4 (Phút 28–40)',
    range: 'Câu 16 & Câu 17 (2 Bài Độc Thoại)',
    energy: 'Pin não 45% → 15% (NƯỚC RÚT)',
    strategy:
      'Nghỉ 10 giây Reset não lần cuối! Áp dụng Quy tắc Cắt Đôi: Câu hỏi 1 nằm ở NỬA ĐẦU bài nói (chi tiết/lý do); Câu hỏi 2 nằm ở NỬA SAU sau "Overall / Personally / However" (thái độ/kết luận). Bấm nghe đủ cả 2 lượt!',
  },
]

export const LISTENING_CLUSTERS: ListeningCluster[] = [
  {
    id: 'health-life',
    name: 'Cụm 1: Sức khỏe, Thể thao & Đời sống',
    tagline: 'Chủ đề đời thường — cực hay ra Q14 & Q16–17 trong tháng 12/2026',
    color: 'emerald',
    topics: [
      {
        title: 'The Place to Run (Nơi chạy bộ)',
        part: 'Q14 (4 người)',
        hotDate: 'Ra 19–20/12',
        memoryHook: '4 người chọn 4 địa điểm chạy khác nhau: Street / Seaside / Running track / Fitness centre (gym)',
        paraphrases: [
          { spoken: 'by the ocean / coastal breeze / near the water', option: 'The seaside' },
          { spoken: 'treadmill / air-conditioned / indoor gym', option: 'The fitness centre' },
          { spoken: 'pavement / traffic / right outside my house', option: 'The street' },
          { spoken: 'oval lane / measure exact lap times / stadium', option: 'The running track' },
        ],
        trapWarning: 'Người nói thường khen chỗ cũ ("I used to run in the park, BUT...") rồi mới nói chỗ hiện tại.',
      },
      {
        title: 'Do Exercise / Outdoor Activities',
        part: 'Q14 (4 người)',
        hotDate: 'Ra 07–16/12',
        memoryHook: 'Lý do tập thể thao: Cải thiện hiệu suất công việc · Vui bên bạn bè · Thấy rất mệt · Không thích/ghét tập',
        paraphrases: [
          { spoken: 'clear my head for the office / focus better at work', option: 'Improves work performance' },
          { spoken: 'catch up with mates / laugh together after work', option: 'Fun moments with friends' },
          { spoken: 'completely exhausted / aches all over', option: 'Finds it very tiring' },
          { spoken: 'can’t stand gyms / only do it because my doctor insists', option: 'Dislikes exercising' },
        ],
        trapWarning: 'Coi chừng bẫy "Everyone says it gives you energy, but I just feel exhausted."',
      },
      {
        title: 'Online Shopping / Shopping Habits',
        part: 'Q14 (4 người)',
        hotDate: 'Ra 12/12',
        memoryHook: 'Lý do mua online: Tiết kiệm thời gian · So sánh giá rẻ hơn · Đa dạng mẫu mã · Tránh đông đúc',
        paraphrases: [
          { spoken: 'no queues / packed malls drive me crazy', option: 'Avoiding crowded places' },
          { spoken: 'compare prices across websites / grab a bargain', option: 'Saving money' },
          { spoken: 'hard-to-find sizes / wider selection than local shops', option: 'More variety / choices' },
          { spoken: 'delivered straight to my door after long shifts', option: 'Convenience / saving time' },
        ],
        trapWarning: 'Hay bẫy chuyện hàng giao chậm hoặc từng bị mua nhầm size trong quá khứ.',
      },
      {
        title: 'Managing Financial Spending / Saving Money',
        part: 'Q16–17 (Độc thoại)',
        hotDate: 'Ra 19/12',
        memoryHook: 'Cách tiết kiệm khi mua sắm: lập ngân sách, tránh mua theo cảm hứng (impulse buying), xem đánh giá trước.',
        paraphrases: [
          { spoken: 'buying things on a whim without thinking', option: 'Impulse spending' },
          { spoken: 'cheapest item breaks quickly and costs more later', option: 'Price is not the only factor' },
          { spoken: 'write down every small expense each week', option: 'Tracking daily habits' },
        ],
        trapWarning: 'Câu 2 thường hỏi lời khuyên tổng quát của diễn giả ở 15 giây cuối.',
      },
    ],
  },
  {
    id: 'tech-study',
    name: 'Cụm 2: Công nghệ, Học tập & Công việc',
    tagline: 'Tần suất cao nhất ở Q15 (Man/Woman/Both) & Q16–17 tháng 12/2026',
    color: 'indigo',
    topics: [
      {
        title: 'University & Technology / Information Technology',
        part: 'Q15 (Nam/Nữ/Both)',
        hotDate: 'Ra 05/12 & 10/12 & 19/12',
        memoryHook: 'Tranh luận: Công nghệ giúp tra cứu nhanh hơn, học tiếp đại học, tương tác xã hội giảm, sự cạnh tranh tăng.',
        paraphrases: [
          { spoken: 'instant access to academic papers / online lectures', option: 'Technology makes studying easier' },
          { spoken: 'students stare at screens instead of talking face-to-face', option: 'Reduces social interaction' },
          { spoken: 'tuition is high but a degree still opens doors', option: 'Value of continuing education' },
        ],
        trapWarning: 'Nam thường nói trước, giọng nhanh và hay paraphrase! Bám sát câu phản hồi: "I see your point, BUT..." → KHÔNG phải Both!',
      },
      {
        title: 'Homeschooling (Học tại nhà)',
        part: 'Q15 (Nam/Nữ/Both)',
        hotDate: 'Ra 12–13/12',
        memoryHook: 'Tranh luận 2 chiều: Tốc độ học linh hoạt cá nhân hóa vs Thiếu kỹ năng giao tiếp bạn bè & áp lực lên cha mẹ.',
        paraphrases: [
          { spoken: 'learn at their own pace / tailor lessons to strengths', option: 'Personalized learning' },
          { spoken: 'miss out on making friends / team activities', option: 'Lack of social interaction' },
          { spoken: 'parents aren’t trained teachers / takes huge time', option: 'Demanding for parents' },
        ],
        trapWarning: 'Một người khen linh hoạt, người kia đồng ý 1 nửa rồi phản biện chuyện giao tiếp.',
      },
      {
        title: 'A Break from Studying (Tạm nghỉ học / Gap Year)',
        part: 'Q16–17 (Độc thoại)',
        hotDate: 'Ra 07/12 & 20/12',
        memoryHook: 'Nhân vật tạm nghỉ trước đại học vì chưa sẵn sàng học cao hơn (wasn’t ready for higher education) & muốn tích lũy trải nghiệm thực tế.',
        paraphrases: [
          { spoken: 'burnt out after high school / unsure what major to pick', option: 'Not ready for higher education' },
          { spoken: 'part-time work and travel taught me independence', option: 'Gaining practical experience' },
          { spoken: 'returned to campus far more motivated', option: 'Positive long-term outcome' },
        ],
        trapWarning: 'Bẫy ý của bố mẹ ("My parents worried I’d never go back") ≠ ý của người nói!',
      },
      {
        title: 'Remote Work / Work from Home',
        part: 'Q16–17 (Độc thoại)',
        hotDate: 'Ra 10/12',
        memoryHook: 'Làm việc từ xa: KHÔNG như cô ấy kỳ vọng ban đầu + thành công phụ thuộc rất nhiều vào tính tự giác bản thân.',
        paraphrases: [
          { spoken: 'imagined relaxing in pajamas, turned out totally different', option: 'Not as expected' },
          { spoken: 'nobody checks on you, so self-discipline is everything', option: 'Depends heavily on oneself' },
          { spoken: 'blurred line between office hours and home life', option: 'Hard to switch off' },
        ],
        trapWarning: 'Đừng chọn đáp án "She saves lots of money" nếu bài chỉ nhắc thoáng qua rồi nhấn mạnh sự tự kỷ luật.',
      },
    ],
  },
  {
    id: 'art-books',
    name: 'Cụm 3: Nghệ thuật, Sách & Văn hóa',
    tagline: 'Các bài độc thoại Q16–17 kinh điển xoay vòng xuyên suốt 2026',
    color: 'amber',
    topics: [
      {
        title: 'Greek Art Exhibition / James Panos’s Painting',
        part: 'Q16–17 (Độc thoại)',
        hotDate: 'Ra 13/12 & 20/12',
        memoryHook: 'Triển lãm tranh của James Panos: cách trưng bày / góc nhìn mới mẻ về nghệ thuật Hy Lạp, không gian hoặc đối tượng khách tham quan.',
        paraphrases: [
          { spoken: 'written for art historians rather than casual visitors', option: 'Hard for beginners / newcomers' },
          { spoken: 'mixes ancient motifs with bold modern colors', option: 'Fresh / original interpretation' },
          { spoken: 'well worth visiting despite the steep ticket price', option: 'Overall positive recommendation' },
        ],
        trapWarning: 'Cẩn thận câu hỏi về thái độ tổng thể: người nói có thể chê 1 chi tiết nhỏ (phòng hơi tối/vé đắt) nhưng tổng thể vẫn khen (hoặc ngược lại).',
      },
      {
        title: 'Criticism of a New Novel / Book Critic / Writer’s Block',
        part: 'Q16–17 (Độc thoại)',
        hotDate: 'Ra 05/12, 10/12, 13/12, 19/12',
        memoryHook: 'Sách mới khác hẳn các tác phẩm trước của tác giả; tác giả nên lắng nghe góp ý từ độc giả cho tác phẩm sau; vượt qua Writer’s block bằng cách đổi thói quen.',
        paraphrases: [
          { spoken: 'a complete departure from his earlier thrillers', option: 'Different from previous works' },
          { spoken: 'should pay attention to reader feedback next time', option: 'Listen to readers’ reviews' },
          { spoken: 'forcing yourself to sit at a desk makes it worse', option: 'Taking a step back helps creativity' },
        ],
        trapWarning: 'Phân biệt rõ "what critics said" (nhà phê bình nói) với "what the speaker thinks" (người nói nghĩ).',
      },
      {
        title: 'A Musician’s Life / Music & Singer / Art',
        part: 'Q15 (Nam/Nữ/Both)',
        hotDate: 'Ra 07/12 & 16/12',
        memoryHook: 'Nghề nghệ sĩ trông hào nhoáng nhưng áp lực lịch diễn; nghệ thuật cần được nhà nước hỗ trợ hay tự do sáng tạo.',
        paraphrases: [
          { spoken: 'glamorous on stage, lonely on tour', option: 'Hidden pressures of fame' },
          { spoken: 'live shows create energy recordings can’t match', option: 'Value of live performance' },
        ],
        trapWarning: 'Chú ý xem người kia có đồng tình hoàn toàn không trước khi chọn Both.',
      },
    ],
  },
  {
    id: 'env-society',
    name: 'Cụm 4: Môi trường, Đô thị & Xã hội',
    tagline: 'Chủ đề mới nổi cuối năm 2026 ở B1–C1',
    color: 'rose',
    topics: [
      {
        title: 'Urban Farming (Nông nghiệp đô thị / Vườn sân thượng)',
        part: 'Q15 (Nam/Nữ/Both)',
        hotDate: 'Ra 14/12',
        memoryHook: 'Tranh luận trồng rau trên sân thượng thành phố: tốt cho gắn kết cộng đồng & thực phẩm tươi, nhưng sản lượng không đủ nuôi cả thành phố & chi phí đầu tư cao.',
        paraphrases: [
          { spoken: 'brings neighbors together / green spaces in concrete jungles', option: 'Benefits local community' },
          { spoken: 'won’t replace large-scale rural farms anytime soon', option: 'Limited food supply' },
          { spoken: 'soil, water systems and roof repairs cost a fortune', option: 'Expensive to maintain' },
        ],
        trapWarning: 'Hay cài bẫy nửa đồng ý: "Sure, it looks lovely on rooftops, though I doubt it can feed millions." → KHÔNG chọn Both!',
      },
      {
        title: 'Politics / Cultural Differences at Work',
        part: 'Q15 (Nam/Nữ/Both)',
        hotDate: 'Ra 07/12 & 19/12',
        memoryHook: 'Chính trị (nữ thường mở lời trước) & khác biệt văn hóa công sở: người trẻ ít quan tâm tin tức truyền thống, cần tôn trọng phong cách giao tiếp khác nhau.',
        paraphrases: [
          { spoken: 'young voters get news from short clips rather than newspapers', option: 'Changing media habits' },
          { spoken: 'direct feedback works in one culture, feels rude in another', option: 'Different communication styles' },
        ],
        trapWarning: 'Nhớ ghi ngay W hoặc M ở giây đầu tiên để không bị lộn vai!',
      },
      {
        title: 'A Regional Development Plan / Research into Happiness',
        part: 'Q16–17 (Độc thoại)',
        hotDate: 'Ra 19/12',
        memoryHook: 'Kế hoạch phát triển vùng (cân bằng hạ tầng mới vs bảo tồn cảnh quan địa phương); Nghiên cứu hạnh phúc (tiền bạc chỉ giúp đến một ngưỡng, mối quan hệ mới bền vững).',
        paraphrases: [
          { spoken: 'locals weren’t consulted before construction began', option: 'Residents were not informed' },
          { spoken: 'short-term profit at the expense of green parks', option: 'Short-sighted planning' },
          { spoken: 'strong friendships matter more than luxury goods', option: 'Social bonds drive happiness' },
        ],
        trapWarning: 'Cực kỳ chú ý các tính từ chỉ thái độ: skeptical (hoài nghi), concerned (lo ngại), optimistic (lạc quan), frustrated (thất vọng).',
      },
    ],
  },
]

export const PART1_SIX_TRAPS = [
  {
    trap: '1. Bẫy Sửa Giờ / Đổi Lịch',
    example: '"The meeting was set for 5:30, actually let’s push it back an hour to 6:30 because the room is booked."',
    rule: 'KHÔNG chọn con số đầu tiên! Luôn nghe hết câu xem có "actually / instead / pushed back / moved to" không.',
  },
  {
    trap: '2. Bẫy Giá Gốc vs Giá Sau Giảm',
    example: '"The jacket is normally £80, or £60 for members, and today we’re offering an extra £10 off."',
    rule: 'Nghe kỹ hỏi giá gốc, giá thành viên hay giá cuối cùng phải trả (£50).',
  },
  {
    trap: '3. Bẫy Ý Định vs Thực Tế (Phủ Định)',
    example: '"I really wanted to take the train, but the tickets sold out so I ended up taking the coach."',
    rule: 'Bỏ qua "wanted to / planned to / used to" — đáp án thật nằm sau "so / ended up / instead".',
  },
  {
    trap: '4. Bẫy Số Lượng / Cổng / Phòng',
    example: '"Flight BA402 will depart from Gate 14... sorry, Gate 15 — Gate 14 is for Madrid."',
    rule: 'Phân biệt âm -teen (15: fif-TEEN) vs -ty (50: FIF-ty) và nghe câu đính chính "sorry / correction".',
  },
  {
    trap: '5. Bẫy Người Khác vs Người Nói',
    example: '"My sister loves jazz and my dad listens to classical, whereas I’m purely a rock fan."',
    rule: 'Đọc kỹ câu hỏi hỏi AI (the man, the woman, his sister, or the boss?).',
  },
  {
    trap: '6. Bẫy Từ Trùng Nhưng Ngược Nghĩa',
    example: '"We thought the theatre would be packed, yet half the seats were empty."',
    rule: 'Đáp án chứa đúng chữ "theatre / packed" thường là bẫy nếu không khớp thái độ phủ định.',
  },
]

export const Q15_SIGNALS = [
  {
    verdict: 'CHỌN BOTH (Cả hai đồng ý)',
    badgeColor: 'emerald',
    phrases: [
      'You’re absolutely right.',
      'I couldn’t agree more.',
      'Exactly! / Spot on!',
      'Same here. / Me too.',
      'That’s true, on that we agree.',
      'Good point, I feel the same way.',
    ],
  },
  {
    verdict: 'CHỈ NGƯỜI NÊU Ý (Phản đối rõ)',
    badgeColor: 'rose',
    phrases: [
      'I don’t think so.',
      'I’m not convinced / I’m not sure about that.',
      'I see it completely differently.',
      'Really? It seems fine to me.',
      'I wouldn’t go that far.',
    ],
  },
  {
    verdict: 'BẪY NỬA VỜI → VẪN LÀ 1 NGƯỜI!',
    badgeColor: 'amber',
    phrases: [
      'Maybe, BUT...',
      'That’s true, ALTHOUGH...',
      'I see your point, HOWEVER...',
      'Fair enough, YET I still think...',
      '(Người kia im lặng / đổi chủ đề → KHÔNG phải Both!)',
    ],
  },
]

// Interactive TTS Micro-Sprint Drills!
export interface P1DrillItem {
  id: string
  question: string
  script: string
  options: [string, string, string]
  correctIndex: number
  trapNote: string
  cluePhrase: string
}

export const P1_DRILLS: P1DrillItem[] = [
  {
    id: 'p1-1',
    question: '1. What time will the team meeting actually start?',
    script:
      'Hi everyone, just a quick update on today’s meeting. We originally booked the conference room for five thirty, and some people asked for seven thirty. However, the client finishes early, so we’ve moved it to six thirty instead. See you then!',
    options: ['5:30 PM', '6:30 PM', '7:30 PM'],
    correctIndex: 1,
    trapNote: 'Bẫy sửa giờ: 5:30 là lịch cũ (originally), 7:30 chỉ là đề xuất (asked for), chốt sau "so we’ve moved it to 6:30 instead".',
    cluePhrase: 'moved it to six thirty instead',
  },
  {
    id: 'p1-2',
    question: '2. How will Sarah travel to the conference tomorrow?',
    script:
      'I was planning to drive my car to the conference, and my colleague offered to share a taxi. But honestly, parking near the city centre is a nightmare, so I’ve just bought a return train ticket online.',
    options: ['By car', 'By taxi', 'By train'],
    correctIndex: 2,
    trapNote: 'Bẫy ý định vs thực tế: "planning to drive" bị loại sau "But", chốt là "bought a return train ticket".',
    cluePhrase: 'bought a return train ticket online',
  },
  {
    id: 'p1-3',
    question: '3. How much does the customer pay for the museum ticket today?',
    script:
      'Normally, adult admission is twenty pounds, and students pay fifteen. Because you’re visiting after four o’clock on a weekday, we have an evening discount, so it’s just twelve pounds today.',
    options: ['£12', '£15', '£20'],
    correctIndex: 0,
    trapNote: 'Bẫy giá tiền: £20 (normally), £15 (students), chốt giá thực trả hôm nay là £12 (evening discount).',
    cluePhrase: 'it’s just twelve pounds today',
  },
  {
    id: 'p1-4',
    question: '4. Where did the man leave his glasses?',
    script:
      'I checked my desk at the office and even looked inside my jacket pocket twice. Then the café waiter called to say they found them sitting right next to my coffee cup on the table!',
    options: ['At the office', 'In his jacket pocket', 'At a café'],
    correctIndex: 2,
    trapNote: 'Bẫy địa điểm đã tìm nhưng không thấy: office & jacket pocket chỉ là nơi đã kiểm tra, đáp án nằm sau "Then the café waiter called".',
    cluePhrase: 'the café waiter called to say they found them',
  },
  {
    id: 'p1-5',
    question: '5. What does the woman decide to buy for her friend’s birthday?',
    script:
      'I thought about getting her a silver necklace, or maybe a bouquet of flowers. Actually, she just moved into a new flat and loves cooking, so I picked up an Italian cookbook instead.',
    options: ['A silver necklace', 'Flowers', 'A cookbook'],
    correctIndex: 2,
    trapNote: 'Bẫy phủ định / đổi ý: "thought about" bị loại sau "Actually... so I picked up an Italian cookbook instead".',
    cluePhrase: 'picked up an Italian cookbook instead',
  },
]

export interface P2DrillSet {
  id: string
  topic: string
  instruction: string
  options: string[]
  speakers: {
    label: string
    voiceHint: 'female' | 'male'
    script: string
    correctOption: string
    cluePhrase: string
    explanation: string
  }[]
}

export const P2_DRILL_SETS: P2DrillSet[] = [
  {
    id: 'q14-run',
    topic: 'Q14 HOT T12/2026: The Place to Run (4 người – 6 ý)',
    instruction: 'Đọc 6 địa điểm trước (20 giây), loại 2 ý thừa, rồi bấm nghe từng người tối đa 2 lần!',
    options: [
      'Running along the seaside',
      'Running on the city street',
      'Running at a fitness centre',
      'Running on a stadium track',
      'Running in a forest trail',
      'Running around a shopping mall',
    ],
    speakers: [
      {
        label: 'Speaker A',
        voiceHint: 'male',
        script:
          'I used to jog around the park near my office, but it gets too dark in winter. Now I just step straight out my front door and run along the pavement past the local shops. I don’t even mind waiting at traffic lights.',
        correctOption: 'Running on the city street',
        cluePhrase: 'step straight out my front door and run along the pavement past the local shops',
        explanation: 'Paraphrase: pavement + local shops + traffic lights = the city street (bẫy: "used to jog around the park").',
      },
      {
        label: 'Speaker B',
        voiceHint: 'female',
        script:
          'My friends love treadmills, yet running indoors feels like being a hamster to me. Instead, I drive ten minutes to the coast every morning. Hearing the waves and breathing salty ocean air clears my mind completely.',
        correctOption: 'Running along the seaside',
        cluePhrase: 'drive ten minutes to the coast... waves and breathing salty ocean air',
        explanation: 'Bẫy "treadmills" là sở thích của bạn; chốt sau "Instead": coast / waves / ocean air = seaside.',
      },
      {
        label: 'Speaker C',
        voiceHint: 'male',
        script:
          'Honestly, I hate unpredictable weather and rain ruins my mood. Paying a monthly membership is worth it because I get air conditioning, a smooth treadmill, and showers right after my workout.',
        correctOption: 'Running at a fitness centre',
        cluePhrase: 'monthly membership... air conditioning, a smooth treadmill, and showers',
        explanation: 'Paraphrase: monthly membership + treadmill + showers = fitness centre (gym).',
      },
      {
        label: 'Speaker D',
        voiceHint: 'female',
        script:
          'Since I’m training for a half marathon, I need to measure my exact speed per lap. The flat oval lanes at the local sports ground are perfect because there are no cars or uneven pavements.',
        correctOption: 'Running on a stadium track',
        cluePhrase: 'measure my exact speed per lap... flat oval lanes at the local sports ground',
        explanation: 'Paraphrase: lap + flat oval lanes = stadium running track.',
      },
    ],
  },
]

export interface P3DrillSet {
  id: string
  topic: string
  context: string
  dialogue: { speaker: 'Man' | 'Woman'; text: string }[]
  statements: {
    id: string
    text: string
    answer: 'Man' | 'Woman' | 'Both'
    explanation: string
  }[]
}

export const P3_DRILL_SETS: P3DrillSet[] = [
  {
    id: 'q15-urban-farming',
    topic: 'Q15 HOT T12/2026: Urban Farming (Nông nghiệp đô thị)',
    context: 'Nghe hội thoại giữa Man (giọng trầm) & Woman (giọng cao). Ghi ngay người nói đầu tiên!',
    dialogue: [
      {
        speaker: 'Woman',
        text: 'Have you seen the new vegetable garden on top of our apartment building? I think rooftop farming is wonderful because it brings neighbors together and creates a real sense of community.',
      },
      {
        speaker: 'Man',
        text: 'You’re absolutely right about that. People who never spoke in the lift are suddenly chatting while watering tomatoes.',
      },
      {
        speaker: 'Woman',
        text: 'Exactly! Plus, I believe city farms can soon produce enough fresh food to replace traditional countryside farms.',
      },
      {
        speaker: 'Man',
        text: 'Hmm, I’m not convinced. Rooftops are tiny, so they’ll never feed millions of city residents. Honestly, the real problem is the setup cost—waterproofing roofs and buying soil is way too expensive.',
      },
      {
        speaker: 'Woman',
        text: 'Fair enough, though volunteers and local grants can easily cover those costs. What really excites me is how educational it is for city kids to see where food actually comes from.',
      },
      {
        speaker: 'Man',
        text: 'I couldn’t agree more. My son thought carrots grew in plastic bags until last weekend!',
      },
    ],
    statements: [
      {
        id: 's1',
        text: '1. Urban farming helps strengthen relationships among neighbors.',
        answer: 'Both',
        explanation: 'Woman nêu ý + Man chốt "You’re absolutely right about that" → BOTH.',
      },
      {
        id: 's2',
        text: '2. City farms can eventually replace traditional rural farms.',
        answer: 'Woman',
        explanation: 'Woman tin vậy, nhưng Man phản đối "Hmm, I’m not convinced" → chỉ WOMAN.',
      },
      {
        id: 's3',
        text: '3. High installation and maintenance costs are a major obstacle.',
        answer: 'Man',
        explanation: 'Man nêu chi phí quá đắt; Woman gạt nhẹ "Fair enough, though grants can easily cover it" → chỉ MAN.',
      },
      {
        id: 's4',
        text: '4. Growing food in the city teaches children valuable lessons.',
        answer: 'Both',
        explanation: 'Woman khen educational for city kids + Man chốt "I couldn’t agree more" → BOTH.',
      },
    ],
  },
]

export interface P4DrillItem {
  id: string
  topic: string
  scriptFirstHalf: string
  scriptSecondHalf: string
  q1: {
    question: string
    options: [string, string, string]
    correctIndex: number
    explanation: string
  }
  q2: {
    question: string
    options: [string, string, string]
    correctIndex: number
    explanation: string
  }
}

export const P4_DRILL_SETS: P4DrillItem[] = [
  {
    id: 'q16-break',
    topic: 'Q16 HOT T12/2026: A Break from Studying (Tạm nghỉ học / Gap Year)',
    scriptFirstHalf:
      'When I finished high school at eighteen, almost everyone in my class rushed straight into university. My parents worried that taking a year off would make me lazy. To be honest, I simply didn’t feel mentally ready for higher education yet, and I had no clear idea which degree suited me.',
    scriptSecondHalf:
      'So I spent twelve months working part-time in a bookshop and volunteering abroad. Overall, stepping away from textbooks was the smartest decision I’ve made. It gave me real-world independence and clarity, and when I finally started my degree the next autumn, I was far more focused than my classmates.',
    q1: {
      question: 'Q1 (Nửa đầu): Why did the speaker decide to take a break before university?',
      options: [
        'His parents encouraged him to travel first',
        'He did not feel prepared to begin university yet',
        'He could not afford the university tuition fees',
      ],
      correctIndex: 1,
      explanation: 'Nửa đầu nói rõ: "didn’t feel mentally ready for higher education yet" = not prepared to begin university. Bẫy: parents WORRIED (không phải encouraged).',
    },
    q2: {
      question: 'Q2 (Nửa sau): How does the speaker feel about his decision overall?',
      options: [
        'He regrets falling a year behind his classmates',
        'He wishes he had worked in a different industry',
        'He believes the practical experience improved his focus later',
      ],
      correctIndex: 2,
      explanation: 'Sau từ chốt "Overall": "smartest decision... real-world independence... far more focused".',
    },
  },
  {
    id: 'q17-remote',
    topic: 'Q17 HOT T12/2026: Working Remotely (Làm việc từ xa)',
    scriptFirstHalf:
      'Before my company switched to remote work, I imagined sleeping in late and finishing tasks effortlessly from my sofa. In reality, it turned out completely different from what I had expected. Without colleagues around, small technical problems took twice as long to solve, and the house felt unusually quiet.',
    scriptSecondHalf:
      'Personally, I’ve realized that succeeding at remote work has very little to do with fancy software—it depends almost entirely on your own self-discipline. If you can set strict working hours and resist home distractions, it works wonders; otherwise, you’ll quickly burn out.',
    q1: {
      question: 'Q1 (Nửa đầu): What surprised the speaker about working from home?',
      options: [
        'The experience did not match her initial expectations',
        'She saved much less money on commuting than planned',
        'Her manager checked on her constantly throughout the day',
      ],
      correctIndex: 0,
      explanation: 'Nửa đầu chốt: "turned out completely different from what I had expected" = did not match initial expectations.',
    },
    q2: {
      question: 'Q2 (Nửa sau): According to the speaker, what is the key to effective remote work?',
      options: [
        'Investing in expensive office technology',
        'Relying on strong personal self-management',
        'Holding longer online meetings with colleagues',
      ],
      correctIndex: 1,
      explanation: 'Sau "Personally": "depends almost entirely on your own self-discipline" = personal self-management.',
    },
  },
]
