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
    goldenTip: 'Tuyệt đối không viết quá 5 từ! Kiểm tra viết hoa đầu câu, chính tả, số ít/nhiều. Bám Mảnh 1 (Vũ trụ chuyện).',
  },
  {
    part: 'Part 2: Câu hỏi ngắn (1 câu)',
    wordLimit: '20 – 30 từ (tối đa 45)',
    recommendedTime: '7 phút',
    style: 'Viết câu hoàn chỉnh, rõ ràng',
    goldenTip: 'Trả lời thẳng câu hỏi (1 câu) + Lý do / Cảm xúc từ Mảnh 1 (1–2 câu). Canh chuẩn 25–30 từ!',
  },
  {
    part: 'Part 3: Phòng chat nhóm (3 câu)',
    wordLimit: '30 – 40 từ / câu',
    recommendedTime: '10 phút',
    style: 'Thân thiện, tự nhiên như chat nhóm CLB',
    goldenTip: 'Mở nhẹ bằng cảm ơn/đồng tình ("Hi! Great question...") + Ý chính + Lý do/Ví dụ. Canh chuẩn 32–38 từ mỗi ô!',
  },
  {
    part: 'Part 4: 2 Email (Bạn + Manager)',
    wordLimit: 'Email 1: 40–50 từ · Email 2: 120–150 từ',
    recommendedTime: '30 phút (10p + 20p)',
    style: 'Email 1: Informal (thân mật) · Email 2: Formal (trang trọng)',
    goldenTip:
      'CHÌA KHÓA B2/C1: Phân biệt tuyệt đối 2 văn phong! Email 1 dùng "Hi {{friendName}}, How’s it going? I’m over the moon / down in the dumps... Hugs, {{name}}". Email 2 dùng "Dear Sir/Madam, My name is {{fullName}}... KHÔNG viết tắt... Sincerely, {{fullName}}".',
  },
]

export const STYLE_CONVERSION_TABLE = [
  {
    section: '1. Chào mở đầu',
    informal: 'Hi {{friendName}}, How’s it going? Have you received the email from our club?',
    formal: 'Dear Sir/Madam, My name is {{fullName}}, and I have been a member of the club for 5 months. I am writing in response to your recent announcement.',
  },
  {
    section: '2. Cảm xúc (Tin vui)',
    informal: 'Honestly, I’m over the moon about this plan!',
    formal: 'Frankly, I am absolutely delighted to hear about this exciting initiative.',
  },
  {
    section: '3. Cảm xúc (Tin buồn / Sự cố)',
    informal: 'I’m really down in the dumps / worried about this news.',
    formal: 'I am deeply concerned / disappointed to learn about this situation.',
  },
  {
    section: '4. Đưa đề xuất',
    informal: 'I think we should... / Maybe we could... I’m going to email the manager about this.',
    formal: 'From my perspective, we should consider + V-ing... In addition, it would be advisable to...',
  },
  {
    section: '5. Kết thư',
    informal: 'What do you think? Let’s catch up soon! Hugs, {{name}}',
    formal: 'I hope my suggestions will be helpful. I look forward to hearing from you. Sincerely, {{fullName}}',
  },
]

export const THREE_UNIVERSAL_SCENARIOS = [
  {
    id: 'disruption',
    badge: 'Kịch bản 1',
    title: 'Khiếu nại / Hủy hoặc Dời lịch / Sự cố địa điểm',
    examples: 'Music Club (hàng xóm phàn nàn tiếng ồn), Fitness Club (cắt lớp tối/đổi giờ cuối tuần), Art Club (đổi địa điểm triển lãm)',
    feelingInformal: 'pretty upset / worried',
    feelingFormal: 'deeply concerned',
    solutionsEn: [
      'Move activities to an earlier time slot (e.g. finishing before 9 PM) or offer a flexible weekend/online hybrid option.',
      'Install soundproof equipment or relocate to a community center, and offer free invitation tickets to affected neighbors to build goodwill.',
    ],
  },
  {
    id: 'policy-fee',
    badge: 'Kịch bản 2',
    title: 'Đóng cửa / Thay đổi phí / Quy định mới',
    examples: 'Book Club v2 (chính quyền đóng thư viện), Fitness Club (tăng phí), Walking Club (quy định dùng điện thoại)',
    feelingInformal: 'down in the dumps',
    feelingFormal: 'deeply disappointed',
    solutionsEn: [
      'Conduct a quick member survey before finalizing changes so all members feel respected and heard.',
      'Combine digital/online resources with small community fundraising events or discounted membership packages instead of shutting down.',
    ],
  },
  {
    id: 'event-attract',
    badge: 'Kịch bản 3',
    title: 'Mời khách nổi tiếng / Tổ chức sự kiện / Thu hút thành viên / Chọn dự án',
    examples: 'Book Club v1 (mời tác giả), Film Club (mời nhà phê bình), Music Club (tổ chức concert), Social Club (họp mặt trẻ em & người lớn), Travel/Community Club',
    feelingInformal: 'over the moon',
    feelingFormal: 'absolutely delighted',
    solutionsEn: [
      'Leverage social media platforms and eye-catching posters to promote the event widely and attract both young and elderly members.',
      'Organize interactive activities such as live Q&A sessions, beginner-friendly workshops, or both indoor and outdoor games to keep everyone engaged.',
    ],
  },
]

export interface ClubWritingSet {
  id: string
  name: string
  hotBadge: string
  scenarioId: 'disruption' | 'policy-fee' | 'event-attract'
  part2Question: string
  part2Sample: string
  part3Items: { q: string; sample: string }[]
  part4Notice: string
  email1Sample: string
  email2Sample: string
}

export const CLUB_WRITING_SETS: ClubWritingSet[] = [
  {
    id: 'book-club-v1',
    name: 'Book Club — Bản 1 (Mời tác giả nổi tiếng)',
    hotBadge: '🔥 #1 HOT T12/2026 (8 ca, 19–20/12)',
    scenarioId: 'event-attract',
    part2Question: 'What is your favorite type of book? (20–30 words)',
    part2Sample:
      'My favorite type of book is self-development and travel stories. Reading before bed helps me relieve stress after a busy day working as {{job}} and expands my knowledge.',
    part3Items: [
      {
        q: 'A: When and where do you like reading books?',
        sample:
          'Hi! I usually read in my quiet bedroom right before going to sleep, or on weekends at a cozy café near my home in {{city}}. It helps me unwind completely after a hectic week.',
      },
      {
        q: 'B: I want to buy my friend a book as a gift, what should I choose?',
        sample:
          'That’s a lovely idea! If I were you, I would choose a bestselling book about personal growth or inspiring travel stories, because almost everyone enjoys them. My friend {{friendName}} recently gifted me one and I loved it!',
      },
      {
        q: 'C: Nowadays people read fewer traditional books and more on computers. What do you think?',
        sample:
          'I think reading on digital devices is convenient for busy schedules, especially when commuting. However, traditional paper books are still better for our eyes and help us focus more deeply without online distractions.',
      },
    ],
    part4Notice:
      'Dear members, Our club is going to organize an event and invite a famous book author. What topic should the author share about, who should we invite, and how can we attract both young and elderly members?',
    email1Sample:
      'Hi {{friendName}},\nHow’s it going? Have you seen our Book Club’s email about inviting a famous author? I’m over the moon! I’m going to suggest inviting a well-known local novelist to talk about reading habits and promoting it on social media with a fun Q&A session. What do you think?\nHugs,\n{{name}}',
    email2Sample:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been a member of the Book Club for five months. I am writing in response to your recent announcement about organizing a special event with a famous author.\n\nFrankly, I am absolutely delighted about this wonderful initiative. From my perspective, we should invite a beloved local author whose stories appeal to all generations. It would be advisable to focus the talk on how reading builds creativity and reduces stress in modern life.\n\nIn addition, to attract both young and elderly members, we should consider leveraging social media platforms for young readers while displaying printed posters at local community centers for older members. Organizing an interactive Q&A session and a book-signing corner would also make the event memorable.\n\nI hope my suggestions will be helpful. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}',
  },
  {
    id: 'book-club-v2',
    name: 'Book Club — Bản 2 (Đóng cửa thư viện địa phương)',
    hotBadge: '🔥 Biến thể hay gặp T12/2026',
    scenarioId: 'policy-fee',
    part2Question: 'Why did you join the book club? (20–30 words)',
    part2Sample:
      'I joined the book club to build a regular reading habit, meet friendly people who share the same passion, and unwind after my busy workdays.',
    part3Items: [
      {
        q: 'A: How often do you visit your local library?',
        sample:
          'I try to visit our local library twice a month on weekends with {{family}}. It is a peaceful space where I can borrow interesting books without spending too much money.',
      },
      {
        q: 'B: Should libraries offer more digital books?',
        sample:
          'Yes, definitely! Adding e-books and audiobooks makes reading much easier for busy office workers. Combining both paper books and digital resources is the smartest way to keep libraries relevant.',
      },
      {
        q: 'C: What makes a reading space comfortable?',
        sample:
          'In my view, good natural lighting, comfortable chairs, and a quiet atmosphere are essential. Having a small coffee corner or weekend book-sharing events also makes people want to stay longer.',
      },
    ],
    part4Notice:
      'Dear members, The local authorities plan to close our community library next year because more people prefer reading online. The club wants your feelings and suggestions on this matter.',
    email1Sample:
      'Hi {{friendName}},\nHave you heard the authorities might close our local library next year? I’m really down in the dumps! I’m planning to email the manager suggesting a member petition, adding e-books, and hosting weekend reading events to save it. What do you think?\nHugs,\n{{name}}',
    email2Sample:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the Book Club for five months. I am writing to express my feelings and suggestions regarding the local authorities’ plan to close our community library next year.\n\nFrankly, I am deeply disappointed and concerned to hear this news. Although online reading is popular, our library remains a vital quiet learning space for students and elderly residents who cannot easily access paid digital platforms.\n\nFrom my perspective, we should consider launching a community petition and conducting a survey to show strong public support. In addition, it would be advisable to modernize the library into a hybrid space that offers free e-books, cozy study areas, and weekend family reading workshops to increase visitor numbers.\n\nI hope my recommendations will be useful in keeping our library open. I look forward to your reply.\n\nSincerely,\n{{fullName}}',
  },
  {
    id: 'music-club',
    name: 'Music Club (Hàng xóm phàn nàn / Tổ chức Concert)',
    hotBadge: '🔥 #2 HOT T12/2026 (10/12)',
    scenarioId: 'disruption',
    part2Question: 'Tell me about the last time you listened to a good piece of music. (20–30 words)',
    part2Sample:
      'Last weekend, I listened to a live acoustic song while relaxing with {{family}}. The gentle melody immediately helped me relieve stress and recharge my batteries.',
    part3Items: [
      {
        q: 'A: When and why do you listen to music?',
        sample:
          'I usually listen to pop and acoustic music in the evening after work or while jogging in the park. It helps me clear my mind, reduce stress, and stay in a positive mood.',
      },
      {
        q: 'B: My ten-year-old son doesn’t want to learn an instrument. Any advice?',
        sample:
          'If I were you, I wouldn’t force him right away. Let him listen to fun, energetic songs first and choose an instrument he naturally enjoys, so learning feels like a game rather than homework.',
      },
      {
        q: 'C: Why is music an important part of different cultures?',
        sample:
          'Music connects people across generations and borders without needing the same language. Traditional songs preserve history and identity, while modern music brings communities together during festivals and celebrations.',
      },
    ],
    part4Notice:
      'Dear members, We regularly hold concerts in the evenings, but neighbors have complained about the noise. If we don’t solve this, we may have to stop the concerts. What do you think and what should we do?',
    email1Sample:
      'Hi {{friendName}},\nDid you get the Music Club email about neighbors complaining about our evening concerts? I’m pretty worried we might lose them! I’m suggesting installing soundproof panels, finishing before 9 PM, and giving neighbors free tickets. What do you reckon?\nHugs,\n{{name}}',
    email2Sample:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been a member of the Music Club for five months. I am writing in response to your latest email regarding noise complaints from local residents about our evening concerts.\n\nFrankly, I am deeply concerned to hear this news because our concerts are the highlight of the club and stopping them would be a great loss for members. Therefore, it is essential that we address this issue promptly.\n\nFrom my perspective, we should consider installing soundproof panels inside our hall and lowering the speaker volume slightly. In addition, it would be advisable to reschedule the concerts to earlier hours, finishing before 9 PM, or move larger shows to weekends. Offering complimentary tickets to nearby residents would also show goodwill and strengthen community ties.\n\nI hope my suggestions will help resolve this matter smoothly. I look forward to your response.\n\nSincerely,\n{{fullName}}',
  },
  {
    id: 'film-club',
    name: 'Film Club (Mời nhà phê bình phim nổi tiếng)',
    hotBadge: '🔥 HOT 20/12/2026',
    scenarioId: 'event-attract',
    part2Question: 'Tell me about the last time you watched a good movie. (20–30 words)',
    part2Sample:
      'Two weeks ago, I watched an exciting action film at the cinema with {{friendName}}. The thrilling plot and visual effects helped me unwind completely after a stressful workweek.',
    part3Items: [
      {
        q: 'A: I often fall asleep watching movies at night. Any tips?',
        sample:
          'That used to happen to me too! I suggest picking an engaging action or mystery movie instead of a slow drama, and watching it earlier in the evening right after dinner.',
      },
      {
        q: 'B: Do you prefer foreign movies or movies in your mother tongue?',
        sample:
          'I enjoy both, though I slightly prefer foreign movies with English subtitles. Not only do they offer impressive storytelling, but they also help me improve my English listening skills naturally.',
      },
      {
        q: 'C: Will cinemas disappear because of online streaming?',
        sample:
          'I don’t think cinemas will disappear completely. Streaming at home is convenient and cheap, yet nothing beats watching a blockbuster on a giant screen with booming sound alongside friends and family.',
      },
    ],
    part4Notice:
      'Dear Members, Our club will invite a famous film critic next week. What topic should he talk about and how can we attract as many people as possible to attend?',
    email1Sample:
      'Hi {{friendName}},\nHow’s it going? Have you heard our Film Club is inviting a famous film critic next week? I’m over the moon! I’ll suggest he share behind-the-scenes stories and we promote it on social media with a live Q&A. Want to go together?\nHugs,\n{{name}}',
    email2Sample:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been a member of the Film Club for five months. I am writing to share my thoughts and suggestions regarding the upcoming talk by a famous film critic next week.\n\nFrankly, I am absolutely delighted about this exciting opportunity. From my perspective, we should ask the critic to talk about how to review films thoughtfully and share interesting behind-the-scenes stories from famous movies, as these topics appeal to both casual viewers and cinema lovers.\n\nIn addition, to attract as many attendees as possible, it would be advisable to leverage social media platforms with short teaser clips and allow members to bring one guest for free. Including an interactive Q&A session and a short film screening would also make the event far more engaging.\n\nI hope my recommendations prove helpful. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}',
  },
  {
    id: 'fitness-club',
    name: 'Fitness / Sport Club (Khuyến khích giới trẻ / Đổi lịch lớp tập)',
    hotBadge: '🔥 HOT 14/12/2026',
    scenarioId: 'event-attract',
    part2Question: 'Tell me about the last time you played a sport or ran. (20–30 words)',
    part2Sample:
      'Last Sunday morning, I went jogging in my neighborhood park with {{friendName}}. Although I felt a bit tired, the fresh air boosted my energy and relieved all my work stress.',
    part3Items: [
      {
        q: 'A: Who do you usually exercise with?',
        sample:
          'I usually jog with my friend {{friendName}} on weekends or play light outdoor games with {{family}}. Exercising with someone keeps me motivated and turns workouts into fun social time.',
      },
      {
        q: 'B: Do you prefer team sports or individual sports?',
        sample:
          'I enjoy both, but I prefer team sports on weekends because they build teamwork and communication. On busy weekdays, individual jogging is more flexible and fits my hectic work schedule.',
      },
      {
        q: 'C: Some people say school sports make children too competitive. What do you think?',
        sample:
          'I disagree with that view. When guided well, school sports teach children fairness, patience, and how to support teammates rather than simply focusing on winning at all costs.',
      },
    ],
    part4Notice:
      'Dear Members, Our club is launching a campaign next month to encourage young people to be more active. How can we attract young people and what benefits of sports should we highlight?',
    email1Sample:
      'Hi {{friendName}},\nHow’s it going? Our Fitness Club is launching a campaign next month to get young people more active! I’m thrilled about it. I’ll suggest highlighting stress relief, hosting fun weekend team challenges, and offering free trial passes via social media. What do you think?\nHugs,\n{{name}}',
    email2Sample:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been a member of the Fitness Club for five months. I am writing in response to your announcement about next month’s campaign to encourage young people to adopt a more active lifestyle.\n\nFrankly, I am absolutely delighted to support this meaningful initiative. From my perspective, our campaign should highlight not only physical fitness but also mental health benefits, such as relieving study stress, improving sleep, and making new friends.\n\nIn addition, to attract young participants, we should consider leveraging social media platforms like TikTok and Instagram with short workout challenges. It would also be advisable to organize free weekend trial sessions and beginner-friendly team games so newcomers feel welcomed rather than intimidated.\n\nI hope my suggestions will contribute to a successful campaign. I look forward to your reply.\n\nSincerely,\n{{fullName}}',
  },
  {
    id: 'social-home-club',
    name: 'Social Club / Living Home Club (Họp mặt cả trẻ em & người lớn)',
    hotBadge: '🔥 HOT 16/12 & 19/12/2026',
    scenarioId: 'event-attract',
    part2Question: 'Tell me about the first time you met your best friend. (20–30 words)',
    part2Sample:
      'I first met my best friend {{friendName}} years ago through a shared interest in sports. We immediately clicked because of his friendly personality and great sense of humor.',
    part3Items: [
      {
        q: 'A: Do you believe the more friends you have, the better?',
        sample:
          'Not necessarily. In my opinion, quality matters far more than quantity. Having a few close, reliable friends like {{friendName}} whom you can truly trust is much more meaningful than hundreds of casual acquaintances.',
      },
      {
        q: 'B: What do you usually do when hanging out with friends?',
        sample:
          'Since we all have busy weekdays, we usually grab coffee, share a meal, or plan short outdoor trips to {{favoritePlace}} on weekends. Laughing together is the best way to unwind.',
      },
      {
        q: 'C: Do you prefer living in the city or the countryside?',
        sample:
          'I prefer living in {{city}} because of better job opportunities, education, and convenient services. However, I love visiting peaceful natural places on weekends to escape the noise and recharge.',
      },
    ],
    part4Notice:
      'Dear Member, Next month we will organize face-to-face meetings suitable for both children and adults. Please suggest an appropriate location and indoor/outdoor activities to attract everyone.',
    email1Sample:
      'Hi {{friendName}},\nHave you seen the Social Club email about next month’s family meetup? I’m over the moon! I’m going to suggest booking a lakeside park pavilion with outdoor team games for kids and a cozy indoor board-game corner for adults. Let’s join together!\nHugs,\n{{name}}',
    email2Sample:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been a member of the Social Club for five months. I am writing to share my recommendations for next month’s face-to-face meetings for both children and adults.\n\nFrankly, I am absolutely delighted about this plan, as meeting in person strengthens community spirit. From my perspective, we should consider choosing a spacious community center located next to a public park, which provides easy parking, safety for children, and shelter in case of bad weather.\n\nIn addition, it would be advisable to combine outdoor activities, such as light family relay games and picnics, with indoor activities like board games, painting corners, and coffee chats for adults. Conducting a quick online survey beforehand would also help ensure everyone’s preferences are included.\n\nI hope my suggestions will be helpful for organizing a wonderful event. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}',
  },
]
