export interface WritingPartRule {
  part: string
  wordLimit: string
  recommendedTime: string
  style: string
  goldenTip: string
}

export const WRITING_RULES: WritingPartRule[] = [
  {
    part: 'Part 1: Điền form (5 câu)',
    wordLimit: '1 – 5 từ / câu',
    recommendedTime: '3 phút',
    style: 'Siêu ngắn gọn (cụm từ hoặc 1 câu ngắn)',
    goldenTip: 'Tuyệt đối không viết quá 5 từ! Kiểm tra viết hoa đầu câu, chính tả, số ít/nhiều. Bám Cụm 1 (TP.HCM, Vũng Tàu, local park).',
  },
  {
    part: 'Part 2: Câu hỏi ngắn (1 câu)',
    wordLimit: '20 – 30 từ (tối đa 45)',
    recommendedTime: '7 phút',
    style: 'Mã hóa [T] → [B] (Y hệt Speaking Part 1 · 100% từ ngắn không sai chính tả!)',
    goldenTip: 'Dùng chung 1 công thức B2 cho mọi CLB: "I truly enjoy [T] because it not only helps me wind down after busy workdays as {{job}}, but also [B]." (~26 từ!)',
  },
  {
    part: 'Part 3: Phòng chat nhóm (3 câu)',
    wordLimit: '30 – 40 từ / câu',
    recommendedTime: '10 phút',
    style: 'Thân thiện + 1 câu phức B2 (Although / If I were you / Not only...)',
    goldenTip: 'Mở ngắn ("Hi! Great question.") + Ý chính + Lý do/Ví dụ gắn {{family}} hoặc {{friendName}}. Canh đúng 33–38 từ mỗi ô, dùng từ ngắn 1–2 âm tiết để không sai chính tả!',
  },
  {
    part: 'Part 4: 2 Email (Bạn + Manager)',
    wordLimit: 'Email 1: 40–50 từ · Email 2: 120–150 từ',
    recommendedTime: '30 phút (10p + 20p)',
    style: 'Mã hóa thống nhất: [T] Tên CLB → [C] Tình huống → [E] Cảm xúc → [V] Giải pháp → [B] Lợi ích',
    goldenTip:
      'Dùng Y HỆT 5 ký hiệu [T][C][E][V][B] của Speaking! Đã thay sạch từ dài dễ sai chính tả (announcement → update, recommendations → ideas, advisable → wise, constructive → helpful).',
  },
]

export const STYLE_CONVERSION_TABLE = [
  {
    section: '1. Chào + [T] & [C]',
    informal: 'Hi {{friendName}}, Have you seen the news from our [T] about [C]?',
    formal: 'Dear Sir/Madam, My name is {{fullName}}, and I have been an active member of the [T] for five months. I am writing in reply to your recent update about [C].',
  },
  {
    section: '2. [E] Cảm xúc (Nhóm A — Tin Vui)',
    informal: 'I’m [E: over the moon]!',
    formal: 'In fact, I am [E: truly pleased] about this great new plan.',
  },
  {
    section: '3. [E] Cảm xúc (Nhóm B — Sự Cố)',
    informal: 'I’m [E: really worried]!',
    formal: 'In fact, I am [E: deeply worried] about this issue.',
  },
  {
    section: '4. [V] Giải pháp + [B] Lợi ích B2–C1',
    informal: 'I’ll email the manager about [V: giải pháp 1 (V-ing)] and [V: giải pháp 2 (V-ing)].',
    formal: 'In my view, we should try [V: giải pháp 1 (V-ing)], as [B: lý do 1]. In addition, it would be wise to [V: giải pháp 2 (V1)]. Not only would this [B: lợi ích 1], but it would also [B: lợi ích 2].',
  },
  {
    section: '5. Kết thư cố định (0% lỗi chính tả)',
    informal: 'What do you think? Best, {{name}}',
    formal: 'I hope these ideas will be helpful. I look forward to hearing from you. Best regards, {{fullName}}',
  },
]

export const THREE_UNIVERSAL_SCENARIOS = [
  {
    id: 'event-attract',
    badge: 'SIÊU NHÓM A — Tin Vui / Sự kiện / Mời khách',
    title: 'Book v1 · Film · Fitness · Social/Home · Travel · Art Club',
    examples: 'Mời tác giả, mời nhà phê bình, tổ chức chiến dịch/họp mặt thu hút cả người trẻ & người lớn tuổi',
    feelingInformal: 'over the moon',
    feelingFormal: 'truly pleased',
    solutionsEn: [
      '[V1]: sharing posts on social media along with printed flyers',
      '[V2]: host a live Q&A talk and easy weekend sessions → [B]: draw wider support & build our club’s good name',
    ],
  },
  {
    id: 'disruption',
    badge: 'SIÊU NHÓM B — Sự cố / Khiếu nại / Đóng cửa / Đổi phí',
    title: 'Music Club (Tiếng ồn) · Book Club v2 (Đóng thư viện) · Đổi lịch/Phí',
    examples: 'Hàng xóm phàn nàn tiếng ồn, chính quyền đóng thư viện, cắt lớp tối hoặc tăng phí hội viên',
    feelingInformal: 'really worried',
    feelingFormal: 'deeply worried',
    solutionsEn: [
      '[V1]: running a quick member poll and offering early or online options',
      '[V2]: add soundproof walls / free e-books and host weekend events → [B]: fix the issue fast & keep our warm club spirit alive',
    ],
  },
]

export interface ClubWritingSet {
  id: string
  name: string
  hotBadge: string
  scenarioId: 'disruption' | 'event-attract'
  part2Question: string
  part2Sample: string
  part3Items: { q: string; sample: string }[]
  part4Notice: string
  email1Template: string
  email2Template: string
}

export const CLUB_WRITING_SETS: ClubWritingSet[] = [
  // ================= SIÊU NHÓM A (4 CLB TIN VUI — TỪ NGẮN KHÔNG SAI CHÍNH TẢ!) =================
  {
    id: 'book-club-v1',
    name: 'Book Club — Bản 1 (Mời tác giả nổi tiếng)',
    hotBadge: '🔥 #1 HOT T12 (Nhóm A · 8 ca)',
    scenarioId: 'event-attract',
    part2Question: 'What is your favorite type of book? (20–30 words)',
    part2Sample:
      'I truly enjoy [[T:self-help books]] because reading before bed not only helps me wind down after busy workdays as {{job}}, but also [[B:opens my mind every day]].',
    part3Items: [
      {
        q: 'A: When and where do you like reading books?',
        sample:
          'Hi! I often read for half an hour in my tidy bedroom right before sleep, or on weekends near my home in {{city}}. It helps me wind down well after a busy week.',
      },
      {
        q: 'B: I want to buy my friend a book as a gift, what should I choose?',
        sample:
          'Great question! If I were you, I would pick a popular self-help book because it fits almost anyone. My close friend {{friendName}} gave me one last month and I truly loved it!',
      },
      {
        q: 'C: Nowadays people read more on computers than paper books. What do you think?',
        sample:
          'Although reading on screens is handy for busy days, I still prefer paper books. They are gentle on our eyes and help us focus deeply without online noise.',
      },
    ],
    part4Notice:
      'Dear members, Our club is going to organize an event and invite a famous book author. What topic should he share about, who should we invite, and how can we attract both young and elderly members?',
    email1Template:
      'Hi {{friendName}},\nHave you seen the news from our [[T:Book Club]] about [[C:inviting a famous writer]]? I’m [[E:over the moon]]! I’ll email the manager about [[V:asking a top local writer to talk on reading habits]] and [[V:sharing posts online with a live Q&A]]. What do you think?\nBest,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Book Club]] for five months. I am writing in reply to your recent update about [[C:hosting an event with a famous book writer]].\n\nIn fact, I am [[E:truly pleased]] about this great new plan. In my view, we should try [[V:inviting a loved local writer to talk about how reading cuts stress and sparks fresh ideas]], as [[B:this topic appeals to readers of all ages]].\n\nIn addition, it would be wise to [[V:share posts on social media along with printed flyers and host a live Q&A talk]]. Not only would this [[B:draw wider support from both young and older members]], but it would also [[B:build our club’s good name]].\n\nI hope these ideas will be helpful. I look forward to hearing from you.\n\nBest regards,\n{{fullName}}',
  },
  {
    id: 'film-club',
    name: 'Film Club (Mời nhà phê bình phim nổi tiếng)',
    hotBadge: '🔥 HOT 20/12 (Nhóm A)',
    scenarioId: 'event-attract',
    part2Question: 'Tell me about the last time you watched a good movie. (20–30 words)',
    part2Sample:
      'I truly enjoy [[T:fast action films with {{friendName}}]] because good cinema not only helps me wind down after busy workdays as {{job}}, but also [[B:sparks fresh ideas]].',
    part3Items: [
      {
        q: 'A: I often fall asleep watching movies at night. Any tips?',
        sample:
          'Hi! If I were you, I would pick a lively action or crime film instead of a slow drama, and watch it earlier right after dinner with family.',
      },
      {
        q: 'B: Do you prefer foreign movies or movies in your mother tongue?',
        sample:
          'Although I enjoy both, I slightly prefer foreign films with English text. Not only do they tell smart stories, but they also help me boost my English skills.',
      },
      {
        q: 'C: Will cinemas disappear because of online streaming?',
        sample:
          'I do not think cinemas will die out. While watching at home is handy, nothing beats seeing a big film on a huge screen with friends like {{friendName}}.',
      },
    ],
    part4Notice:
      'Dear Members, Our club will invite a famous film critic next week. What topic should he talk about and how can we attract as many people as possible to attend?',
    email1Template:
      'Hi {{friendName}},\nHave you seen the news from our [[T:Film Club]] about [[C:inviting a famous film critic]]? I’m [[E:over the moon]]! I’ll email the manager about [[V:asking him to share fun film-set stories]] and [[V:sharing short clips online with a live Q&A]]. What do you think?\nBest,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Film Club]] for five months. I am writing in reply to your recent update about [[C:inviting a famous film critic next week]].\n\nIn fact, I am [[E:truly pleased]] about this great new plan. In my view, we should try [[V:asking him to talk about how to review films well and share fun behind-the-scenes stories]], as [[B:this topic appeals to film fans of all ages]].\n\nIn addition, it would be wise to [[V:share short clips on social media along with printed flyers and host a live Q&A talk]]. Not only would this [[B:draw wider support from both young and older members]], but it would also [[B:build our club’s good name]].\n\nI hope these ideas will be helpful. I look forward to hearing from you.\n\nBest regards,\n{{fullName}}',
  },
  {
    id: 'fitness-club',
    name: 'Fitness / Sport Club (Chiến dịch khuyến khích giới trẻ năng động)',
    hotBadge: '🔥 HOT 14/12 (Nhóm A)',
    scenarioId: 'event-attract',
    part2Question: 'Tell me about the last time you played a sport or ran. (20–30 words)',
    part2Sample:
      'I truly enjoy [[T:a brisk walk in my local park]] because daily sport not only helps me wind down after busy workdays as {{job}}, but also [[B:keeps my body strong]].',
    part3Items: [
      {
        q: 'A: Who do you usually exercise with?',
        sample:
          'Hi! I often walk in our local park with {{family}} at night or watch and play sports with {{friendName}} on weekends. Moving together keeps me eager and steady.',
      },
      {
        q: 'B: Do you prefer team sports or individual sports?',
        sample:
          'Although I enjoy solo walks on busy weekdays since they are easy to plan, I prefer team sports on weekends because they build strong bonds and great teamwork.',
      },
      {
        q: 'C: Some people say school sports make children too competitive. What do you think?',
        sample:
          'I do not fully agree. When guided well, school sports teach kids fair play, teamwork, and how to back up their friends rather than caring only about winning.',
      },
    ],
    part4Notice:
      'Dear Members, Our club is launching a campaign next month to encourage young people to be more active. How can we attract young people and what benefits of sports should we highlight?',
    email1Template:
      'Hi {{friendName}},\nHave you seen the news from our [[T:Fitness Club]] about [[C:a plan to get young people more active]]? I’m [[E:over the moon]]! I’ll email the manager about [[V:showing stress relief and health gains]] and [[V:sharing free weekend trial classes online]]. What do you think?\nBest,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Fitness Club]] for five months. I am writing in reply to your recent update about [[C:a new drive to get young people more active]].\n\nIn fact, I am [[E:truly pleased]] about this great new plan. In my view, we should try [[V:showing both body fitness and mental stress relief in our posts]], as [[B:busy students and young staff truly value daily health]].\n\nIn addition, it would be wise to [[V:share fun goals on social media and host free easy weekend trial classes]]. Not only would this [[B:draw wider support from young newcomers]], but it would also [[B:build our club’s good name]].\n\nI hope these ideas will be helpful. I look forward to hearing from you.\n\nBest regards,\n{{fullName}}',
  },
  {
    id: 'social-home-club',
    name: 'Social Club / Living Home Club (Họp mặt cả trẻ em & người lớn)',
    hotBadge: '🔥 HOT 16–19/12 (Nhóm A)',
    scenarioId: 'event-attract',
    part2Question: 'Tell me about the first time you met your best friend. (20–30 words)',
    part2Sample:
      'I truly enjoy [[T:spending weekends with my best friend {{friendName}}]] because shared hobbies not only help me wind down after busy workdays as {{job}}, but also [[B:build lifelong bonds]].',
    part3Items: [
      {
        q: 'A: Do you believe the more friends you have, the better?',
        sample:
          'Hi! In my view, quality counts far more than numbers. Having a few loyal friends like {{friendName}} is much more useful than knowing hundreds of casual people.',
      },
      {
        q: 'B: What do you usually do when hanging out with friends?',
        sample:
          'Since we have busy weekdays, we often grab coffee, share a warm meal, or plan short sea trips to {{favoritePlace}} on weekends to wind down together.',
      },
      {
        q: 'C: Do you prefer living in the city or the countryside?',
        sample:
          'I prefer living in {{city}} for better jobs and good schools. Still, I love taking weekend trips to {{favoritePlace}} to breathe fresh air and clear my head.',
      },
    ],
    part4Notice:
      'Dear Member, Next month we will organize face-to-face meetings suitable for both children and adults. Please suggest an appropriate location and indoor/outdoor activities to attract everyone.',
    email1Template:
      'Hi {{friendName}},\nHave you seen the news from our [[T:Social Club]] about [[C:next month’s meetup for kids and adults]]? I’m [[E:over the moon]]! I’ll email the manager about [[V:booking a park hall near a lake]] and [[V:mixing outdoor family games with indoor board games]]. What do you think?\nBest,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Social Club]] for five months. I am writing in reply to your recent update about [[C:hosting live meetups for both kids and adults]].\n\nIn fact, I am [[E:truly pleased]] about this great new plan. In my view, we should try [[V:booking a bright local hall next to a green park]], as [[B:it keeps kids safe and makes access easy for families]].\n\nIn addition, it would be wise to [[V:mix outdoor team games with indoor board games and share posts on social media]]. Not only would this [[B:draw wider support from both young and older members]], but it would also [[B:build our club’s good name]].\n\nI hope these ideas will be helpful. I look forward to hearing from you.\n\nBest regards,\n{{fullName}}',
  },

  // ================= SIÊU NHÓM B (2 CLB SỰ CỐ / ĐÓNG CỬA — TỪ NGẮN KHÔNG SAI CHÍNH TẢ!) =================
  {
    id: 'music-club',
    name: 'Music Club (Hàng xóm phàn nàn tiếng ồn buổi tối)',
    hotBadge: '🔥 #2 HOT T12 (Nhóm B · 10/12)',
    scenarioId: 'disruption',
    part2Question: 'Tell me about the last time you listened to a good piece of music. (20–30 words)',
    part2Sample:
      'I truly enjoy [[T:soft guitar music with {{family}}]] because good songs not only help me wind down after busy workdays as {{job}}, but also [[B:lift my mood right away]].',
    part3Items: [
      {
        q: 'A: When and why do you listen to music?',
        sample:
          'Hi! I often listen to soft pop songs at night while walking in my local park. It cuts work stress right away and puts me in a calm mood.',
      },
      {
        q: 'B: My ten-year-old son doesn’t want to learn an instrument. Any advice?',
        sample:
          'Great question! If I were you, I would let him hear fun songs first and pick an instrument he truly likes, so daily study feels joyful rather than forced.',
      },
      {
        q: 'C: Why is music an important part of different cultures?',
        sample:
          'Music links all age groups without needing the same words. While old folk songs keep local roots alive, live shows bring towns together with shared joy.',
      },
    ],
    part4Notice:
      'Dear members, We regularly hold concerts in the evenings, but neighbors have complained about the noise. If we don’t solve this, we may have to stop the concerts. What do you think and what should we do?',
    email1Template:
      'Hi {{friendName}},\nHave you seen the news from our [[T:Music Club]] about [[C:local noise complaints over our evening shows]]? I’m [[E:really worried]]! I’ll email the manager about [[V:adding soundproof walls and ending before 9 PM]] and [[V:giving locals free passes]]. What do you think?\nBest,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Music Club]] for five months. I am writing in reply to your recent update about [[C:noise complaints from locals about our evening shows]].\n\nIn fact, I am [[E:deeply worried]] about this issue, as [[B:ending our live shows would be a sad loss for our town]]. In my view, we should try [[V:running a quick poll and moving shows to finish before 9 PM or on weekends]], as [[B:this would cut down on noise right away]].\n\nIn addition, it would be wise to [[V:add soundproof walls to the hall and invite nearby locals with free passes]]. Not only would this [[B:fix the issue fast]], but it would also [[B:keep our warm club spirit alive]].\n\nI hope these ideas will be helpful. I look forward to hearing from you.\n\nBest regards,\n{{fullName}}',
  },
  {
    id: 'book-club-v2',
    name: 'Book Club — Bản 2 (Chính quyền đóng cửa thư viện)',
    hotBadge: '🔥 Biến thể HOT T12 (Nhóm B)',
    scenarioId: 'disruption',
    part2Question: 'Why did you join the book club? (20–30 words)',
    part2Sample:
      'I truly enjoy [[T:joining our local Book Club]] because reading often not only helps me wind down after busy workdays as {{job}}, but also [[B:helps me meet warm people in {{city}}]].',
    part3Items: [
      {
        q: 'A: How often do you visit your local library?',
        sample:
          'Hi! I visit our local library twice a month on weekends with {{family}}. It is a tidy, quiet spot where we can borrow great books without spending too much.',
      },
      {
        q: 'B: Should libraries offer more digital books?',
        sample:
          'Yes, for sure! Mixing classic paper books with free e-books makes reading far easier for busy office staff and students alike.',
      },
      {
        q: 'C: What makes a reading space comfortable?',
        sample:
          'In my view, bright daylight, cozy seats, and a quiet mood are key. Hosting weekend book talks also brings more locals in every week.',
      },
    ],
    part4Notice:
      'Dear members, The local authorities plan to close our community library next year because more people prefer reading online. The club wants your feelings and suggestions on this matter.',
    email1Template:
      'Hi {{friendName}},\nHave you seen the news from our [[T:Book Club]] about [[C:closing our local library next year]]? I’m [[E:really worried]]! I’ll email the manager about [[V:running a quick member poll and group letter]] and [[V:adding free e-books and weekend book talks]]. What do you think?\nBest,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Book Club]] for five months. I am writing in reply to your recent update about [[C:the city’s plan to close our local library next year]].\n\nIn fact, I am [[E:deeply worried]] about this issue, as [[B:our library stays a vital quiet space for students and older locals]]. In my view, we should try [[V:running a quick member poll and sending a signed group letter]], as [[B:this would show strong local support]].\n\nIn addition, it would be wise to [[V:update the space into an online and offline hub with free e-books and weekend family book talks]]. Not only would this [[B:draw more visitors fast]], but it would also [[B:keep our warm club spirit alive]].\n\nI hope these ideas will be helpful. I look forward to hearing from you.\n\nBest regards,\n{{fullName}}',
  },
]
