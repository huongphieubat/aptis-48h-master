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
    goldenTip: 'Tuyệt đối không viết quá 5 từ! Kiểm tra viết hoa đầu câu, chính tả, số ít/nhiều. Bám Cụm 1 (TP.HCM, Vũng Tàu, công viên).',
  },
  {
    part: 'Part 2: Câu hỏi ngắn (1 câu)',
    wordLimit: '20 – 30 từ (tối đa 45)',
    recommendedTime: '7 phút',
    style: 'Mã hóa [T] → [B] (Y hệt logic Speaking Part 1!)',
    goldenTip: 'Dùng chung 1 công thức B2 cho mọi CLB: "I really enjoy [T] because it not only helps me unwind after my hectic workdays as {{job}}, but also [B]." (~28 từ!)',
  },
  {
    part: 'Part 3: Phòng chat nhóm (3 câu)',
    wordLimit: '30 – 40 từ / câu',
    recommendedTime: '10 phút',
    style: 'Thân thiện + 1 câu phức B2 (Although / If I were you / Not only...)',
    goldenTip: 'Mở ngắn ("Hi! Great question.") + Ý chính + Lý do/Ví dụ gắn {{family}} hoặc {{friendName}}. Canh đúng 33–38 từ mỗi ô!',
  },
  {
    part: 'Part 4: 2 Email (Bạn + Manager)',
    wordLimit: 'Email 1: 40–50 từ · Email 2: 120–150 từ',
    recommendedTime: '30 phút (10p + 20p)',
    style: 'Mã hóa thống nhất: [T] Tên CLB → [C] Tình huống → [E] Cảm xúc → [V] Giải pháp → [B] Lợi ích',
    goldenTip:
      'Dùng Y HỆT 5 ký hiệu [T][C][E][V][B] của Speaking! Chỉ phân 2 Siêu Nhóm: Nhóm A (Tin Vui) vs Nhóm B (Sự Cố).',
  },
]

export const STYLE_CONVERSION_TABLE = [
  {
    section: '1. Chào + [T] & [C]',
    informal: 'Hi {{friendName}}, How’s it going? Have you seen the email from our [T] about [C]?',
    formal: 'Dear Sir/Madam, My name is {{fullName}}, and I have been an active member of the [T] for five months. I am writing in response to your recent announcement regarding [C].',
  },
  {
    section: '2. [E] Cảm xúc (Nhóm A — Tin Vui)',
    informal: 'Honestly, I’m [E: over the moon]!',
    formal: 'Frankly, I am [E: absolutely delighted] about this exciting initiative.',
  },
  {
    section: '3. [E] Cảm xúc (Nhóm B — Sự Cố)',
    informal: 'Honestly, I’m [E: really worried]!',
    formal: 'Frankly, I am [E: deeply concerned] about this situation.',
  },
  {
    section: '4. [V] Giải pháp + [B] Lợi ích B2–C1',
    informal: 'I’m planning to email the manager suggesting [V: giải pháp 1 (V-ing)] and [V: giải pháp 2 (V-ing)].',
    formal: 'From my perspective, we should consider [V: giải pháp 1 (V-ing)], as [B: lý do 1]. In addition, it would be advisable to [V: giải pháp 2 (V1)]. Not only would this [B: lợi ích 1], but it would also [B: lợi ích 2].',
  },
  {
    section: '5. Kết thư cố định',
    informal: 'What do you think? Hugs, {{name}}',
    formal: 'I trust these recommendations will prove constructive. I look forward to hearing from you. Sincerely, {{fullName}}',
  },
]

export const THREE_UNIVERSAL_SCENARIOS = [
  {
    id: 'event-attract',
    badge: 'SIÊU NHÓM A — Tin Vui / Sự kiện / Mời khách',
    title: 'Book v1 · Film · Fitness · Social/Home · Travel · Art Club',
    examples: 'Mời tác giả, mời nhà phê bình, tổ chức chiến dịch/họp mặt thu hút cả người trẻ & người lớn tuổi',
    feelingInformal: 'over the moon',
    feelingFormal: 'absolutely delighted',
    solutionsEn: [
      '[V1]: leveraging social media platforms alongside printed posters',
      '[V2]: host an interactive Q&A session and beginner-friendly weekend workshops → [B]: attract wider support & strengthen our club’s reputation',
    ],
  },
  {
    id: 'disruption',
    badge: 'SIÊU NHÓM B — Sự cố / Khiếu nại / Đóng cửa / Đổi phí',
    title: 'Music Club (Tiếng ồn) · Book Club v2 (Đóng thư viện) · Đổi lịch/Phí',
    examples: 'Hàng xóm phàn nàn tiếng ồn, chính quyền đóng thư viện, cắt lớp tối hoặc tăng phí hội viên',
    feelingInformal: 'really worried',
    feelingFormal: 'deeply concerned',
    solutionsEn: [
      '[V1]: conducting a quick member survey and offering flexible earlier or hybrid options',
      '[V2]: upgrade facilities (soundproof panels / free e-books) and host community events → [B]: resolve the issue promptly & preserve our welcoming community spirit',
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
  // ================= SIÊU NHÓM A (4 CLB TIN VUI — CÙNG MÃ [T][C][E][V][B]!) =================
  {
    id: 'book-club-v1',
    name: 'Book Club — Bản 1 (Mời tác giả nổi tiếng)',
    hotBadge: '🔥 #1 HOT T12 (Nhóm A · 8 ca)',
    scenarioId: 'event-attract',
    part2Question: 'What is your favorite type of book? (20–30 words)',
    part2Sample:
      'I really enjoy [[T:personal-growth books]] because reading before bed not only helps me unwind after my hectic workdays as {{job}}, but also [[B:broadens my everyday perspective]].',
    part3Items: [
      {
        q: 'A: When and where do you like reading books?',
        sample:
          'Hi! I usually read for thirty minutes in my tidy bedroom right before sleep, or on weekends near my home in {{city}}. It helps me unwind completely after a hectic week.',
      },
      {
        q: 'B: I want to buy my friend a book as a gift, what should I choose?',
        sample:
          'Great question! If I were you, I would pick a bestselling personal-growth book because it suits almost everyone. My close friend {{friendName}} gifted me one recently and I loved it!',
      },
      {
        q: 'C: Nowadays people read more on computers than paper books. What do you think?',
        sample:
          'Although digital reading is convenient for busy schedules, I still prefer paper books. They protect our eyes and help us concentrate deeply without online distractions.',
      },
    ],
    part4Notice:
      'Dear members, Our club is going to organize an event and invite a famous book author. What topic should he share about, who should we invite, and how can we attract both young and elderly members?',
    email1Template:
      'Hi {{friendName}},\nHow’s it going? Have you seen the email from our [[T:Book Club]] about [[C:inviting a famous author]]? Honestly, I’m [[E:over the moon]]! I’m planning to email the manager suggesting [[V:inviting a beloved local novelist to discuss reading habits]] and [[V:promoting it on social media with an interactive Q&A]]. What do you think?\nHugs,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Book Club]] for five months. I am writing in response to your recent announcement regarding [[C:organizing an event with a famous book author]].\n\nFrankly, I am [[E:absolutely delighted]] about this exciting initiative. From my perspective, we should consider [[V:inviting a beloved local novelist to talk about how reading reduces stress and sparks creativity]], as [[B:this topic appeals to readers of all ages]].\n\nIn addition, it would be advisable to [[V:leverage social media platforms alongside printed posters and host an interactive Q&A session]]. Not only would this [[B:attract wider support from both young and elderly members]], but it would also [[B:strengthen our club’s reputation]].\n\nI trust these recommendations will prove constructive. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}',
  },
  {
    id: 'film-club',
    name: 'Film Club (Mời nhà phê bình phim nổi tiếng)',
    hotBadge: '🔥 HOT 20/12 (Nhóm A)',
    scenarioId: 'event-attract',
    part2Question: 'Tell me about the last time you watched a good movie. (20–30 words)',
    part2Sample:
      'I really enjoy [[T:thrilling action movies with {{friendName}}]] because good cinema not only helps me unwind after my hectic workdays as {{job}}, but also [[B:sparks my imagination]].',
    part3Items: [
      {
        q: 'A: I often fall asleep watching movies at night. Any tips?',
        sample:
          'Hi! If I were you, I would choose an engaging action or mystery film instead of a slow drama, and watch it earlier right after dinner with family.',
      },
      {
        q: 'B: Do you prefer foreign movies or movies in your mother tongue?',
        sample:
          'Although I enjoy both, I slightly prefer foreign movies with English subtitles. Not only do they offer clever storytelling, but they also help me improve my English listening.',
      },
      {
        q: 'C: Will cinemas disappear because of online streaming?',
        sample:
          'I do not think cinemas will vanish. While streaming at home is convenient, nothing matches watching a blockbuster on a giant screen with friends like {{friendName}}.',
      },
    ],
    part4Notice:
      'Dear Members, Our club will invite a famous film critic next week. What topic should he talk about and how can we attract as many people as possible to attend?',
    email1Template:
      'Hi {{friendName}},\nHow’s it going? Have you seen the email from our [[T:Film Club]] about [[C:inviting a famous film critic]]? Honestly, I’m [[E:over the moon]]! I’m planning to email the manager suggesting [[V:asking him to share behind-the-scenes stories]] and [[V:promoting it on social media with an interactive Q&A]]. What do you think?\nHugs,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Film Club]] for five months. I am writing in response to your recent announcement regarding [[C:inviting a famous film critic next week]].\n\nFrankly, I am [[E:absolutely delighted]] about this exciting initiative. From my perspective, we should consider [[V:asking him to discuss how to review movies thoughtfully and share behind-the-scenes stories]], as [[B:this topic appeals to movie lovers of all ages]].\n\nIn addition, it would be advisable to [[V:leverage social media platforms with teaser clips and host an interactive Q&A session]]. Not only would this [[B:attract wider support from both young and elderly members]], but it would also [[B:strengthen our club’s reputation]].\n\nI trust these recommendations will prove constructive. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}',
  },
  {
    id: 'fitness-club',
    name: 'Fitness / Sport Club (Chiến dịch khuyến khích giới trẻ năng động)',
    hotBadge: '🔥 HOT 14/12 (Nhóm A)',
    scenarioId: 'event-attract',
    part2Question: 'Tell me about the last time you played a sport or ran. (20–30 words)',
    part2Sample:
      'I really enjoy [[T:a thirty-minute brisk walk in my neighborhood park]] because regular exercise not only helps me unwind after my hectic workdays as {{job}}, but also [[B:boosts my physical endurance]].',
    part3Items: [
      {
        q: 'A: Who do you usually exercise with?',
        sample:
          'Hi! I usually walk in the neighborhood park with {{family}} in the evening or watch and play sports with {{friendName}} on weekends. Exercising together keeps me motivated.',
      },
      {
        q: 'B: Do you prefer team sports or individual sports?',
        sample:
          'Although I enjoy individual walking on busy weekdays for flexibility, I prefer team sports on weekends because they build teamwork and strengthen friendships.',
      },
      {
        q: 'C: Some people say school sports make children too competitive. What do you think?',
        sample:
          'I respectfully disagree. When guided well, school sports teach children fairness, patience, and how to support teammates rather than focusing solely on winning.',
      },
    ],
    part4Notice:
      'Dear Members, Our club is launching a campaign next month to encourage young people to be more active. How can we attract young people and what benefits of sports should we highlight?',
    email1Template:
      'Hi {{friendName}},\nHow’s it going? Have you seen the email from our [[T:Fitness Club]] about [[C:a campaign to get young people more active]]? Honestly, I’m [[E:over the moon]]! I’m planning to email the manager suggesting [[V:highlighting stress relief and health benefits]] and [[V:promoting free weekend trial sessions on social media]]. What do you think?\nHugs,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Fitness Club]] for five months. I am writing in response to your recent announcement regarding [[C:launching a campaign to encourage young people to be more active]].\n\nFrankly, I am [[E:absolutely delighted]] about this exciting initiative. From my perspective, we should consider [[V:highlighting both physical fitness and mental stress relief in our campaign]], as [[B:busy students and young workers deeply value well-being]].\n\nIn addition, it would be advisable to [[V:leverage social media platforms with fun challenges and host free beginner-friendly weekend workshops]]. Not only would this [[B:attract wider support from young newcomers]], but it would also [[B:strengthen our club’s reputation]].\n\nI trust these recommendations will prove constructive. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}',
  },
  {
    id: 'social-home-club',
    name: 'Social Club / Living Home Club (Họp mặt cả trẻ em & người lớn)',
    hotBadge: '🔥 HOT 16–19/12 (Nhóm A)',
    scenarioId: 'event-attract',
    part2Question: 'Tell me about the first time you met your best friend. (20–30 words)',
    part2Sample:
      'I really enjoy [[T:spending weekends with my best friend {{friendName}}]] because shared hobbies not only help me unwind after my hectic workdays as {{job}}, but also [[B:build lifelong friendships]].',
    part3Items: [
      {
        q: 'A: Do you believe the more friends you have, the better?',
        sample:
          'Hi! In my opinion, quality matters far more than quantity. Having a few trustworthy friends like {{friendName}} is much more meaningful than hundreds of casual acquaintances.',
      },
      {
        q: 'B: What do you usually do when hanging out with friends?',
        sample:
          'Because we have hectic weekdays, we usually grab coffee, share a warm meal, or plan short coastal trips to {{favoritePlace}} on weekends to unwind together.',
      },
      {
        q: 'C: Do you prefer living in the city or the countryside?',
        sample:
          'I prefer living in {{city}} for better career and educational opportunities. However, I love taking weekend trips to {{favoritePlace}} to breathe fresh air and recharge.',
      },
    ],
    part4Notice:
      'Dear Member, Next month we will organize face-to-face meetings suitable for both children and adults. Please suggest an appropriate location and indoor/outdoor activities to attract everyone.',
    email1Template:
      'Hi {{friendName}},\nHow’s it going? Have you seen the email from our [[T:Social Club]] about [[C:next month’s meetup for children and adults]]? Honestly, I’m [[E:over the moon]]! I’m planning to email the manager suggesting [[V:booking a lakeside park hall]] and [[V:combining outdoor family games with indoor board games]]. What do you think?\nHugs,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Social Club]] for five months. I am writing in response to your recent announcement regarding [[C:organizing face-to-face meetings for both children and adults]].\n\nFrankly, I am [[E:absolutely delighted]] about this exciting initiative. From my perspective, we should consider [[V:booking a spacious community hall next to a public park]], as [[B:it ensures safety for children and easy access for families]].\n\nIn addition, it would be advisable to [[V:combine outdoor relay games with indoor board-game workshops and promote the event on social media]]. Not only would this [[B:attract wider support from both young and elderly members]], but it would also [[B:strengthen our club’s reputation]].\n\nI trust these recommendations will prove constructive. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}',
  },

  // ================= SIÊU NHÓM B (2 CLB SỰ CỐ / ĐÓNG CỬA) =================
  {
    id: 'music-club',
    name: 'Music Club (Hàng xóm phàn nàn tiếng ồn buổi tối)',
    hotBadge: '🔥 #2 HOT T12 (Nhóm B · 10/12)',
    scenarioId: 'disruption',
    part2Question: 'Tell me about the last time you listened to a good piece of music. (20–30 words)',
    part2Sample:
      'I really enjoy [[T:soothing acoustic playlists with {{family}}]] because good music not only helps me unwind after my hectic workdays as {{job}}, but also [[B:instantly lifts my spirits]].',
    part3Items: [
      {
        q: 'A: When and why do you listen to music?',
        sample:
          'Hi! I usually listen to soothing pop music in the evening while walking in my neighborhood park. It instantly relieves work stress and puts me in a calm mood.',
      },
      {
        q: 'B: My ten-year-old son doesn’t want to learn an instrument. Any advice?',
        sample:
          'Great question! If I were you, I would let him listen to cheerful songs first and pick an instrument he naturally loves, so practice feels fun rather than forced.',
      },
      {
        q: 'C: Why is music an important part of different cultures?',
        sample:
          'Music connects generations without needing the same language. While traditional songs preserve cultural identity, modern concerts bring local communities together with shared joy.',
      },
    ],
    part4Notice:
      'Dear members, We regularly hold concerts in the evenings, but neighbors have complained about the noise. If we don’t solve this, we may have to stop the concerts. What do you think and what should we do?',
    email1Template:
      'Hi {{friendName}},\nHow’s it going? Have you seen the email from our [[T:Music Club]] about [[C:neighbors complaining about concert noise]]? Honestly, I’m [[E:really worried]]! I’m planning to email the manager suggesting [[V:installing soundproof panels and finishing before 9 PM]] and [[V:giving neighbors free tickets]]. What do you think?\nHugs,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Music Club]] for five months. I am writing in response to your recent announcement regarding [[C:noise complaints from local residents about our evening concerts]].\n\nFrankly, I am [[E:deeply concerned]] about this situation, as [[B:stopping our concerts would be a major loss for our community]]. From my perspective, we should consider [[V:conducting a quick survey and rescheduling concerts to finish before 9 PM or on weekends]], as [[B:this would immediately minimize disturbance]].\n\nIn addition, it would be advisable to [[V:install soundproof panels in the hall and invite nearby residents with complimentary tickets]]. Not only would this [[B:resolve the issue promptly]], but it would also [[B:preserve our club’s welcoming community spirit]].\n\nI trust these recommendations will prove constructive. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}',
  },
  {
    id: 'book-club-v2',
    name: 'Book Club — Bản 2 (Chính quyền đóng cửa thư viện)',
    hotBadge: '🔥 Biến thể HOT T12 (Nhóm B)',
    scenarioId: 'disruption',
    part2Question: 'Why did you join the book club? (20–30 words)',
    part2Sample:
      'I really enjoy [[T:joining our local Book Club]] because reading regularly not only helps me unwind after my hectic workdays as {{job}}, but also [[B:lets me connect with friendly people in {{city}}]].',
    part3Items: [
      {
        q: 'A: How often do you visit your local library?',
        sample:
          'Hi! I visit our local library twice a month on weekends with {{family}}. It is a tidy, quiet sanctuary where we can borrow great books without spending too much.',
      },
      {
        q: 'B: Should libraries offer more digital books?',
        sample:
          'Yes, definitely! Combining traditional paper books with free e-books makes reading far more accessible for busy office workers and students alike.',
      },
      {
        q: 'C: What makes a reading space comfortable?',
        sample:
          'In my view, bright natural light, cozy chairs, and a quiet atmosphere are essential. Hosting weekend reading clubs also encourages residents to visit regularly.',
      },
    ],
    part4Notice:
      'Dear members, The local authorities plan to close our community library next year because more people prefer reading online. The club wants your feelings and suggestions on this matter.',
    email1Template:
      'Hi {{friendName}},\nHow’s it going? Have you seen the email from our [[T:Book Club]] about [[C:closing our local library next year]]? Honestly, I’m [[E:really worried]]! I’m planning to email the manager suggesting [[V:launching a member survey and petition]] and [[V:modernizing it with free e-books and weekend events]]. What do you think?\nHugs,\n{{name}}',
    email2Template:
      'Dear Sir/Madam,\n\nMy name is {{fullName}}, and I have been an active member of the [[T:Book Club]] for five months. I am writing in response to your recent announcement regarding [[C:the local authorities’ plan to close our community library next year]].\n\nFrankly, I am [[E:deeply concerned]] about this situation, as [[B:our library remains a vital quiet space for students and elderly residents]]. From my perspective, we should consider [[V:conducting a quick member survey and launching a community petition]], as [[B:this would demonstrate strong public demand]].\n\nIn addition, it would be advisable to [[V:upgrade the library into a hybrid hub offering free e-books alongside weekend family reading workshops]]. Not only would this [[B:attract more visitors promptly]], but it would also [[B:preserve our club’s welcoming community spirit]].\n\nI trust these recommendations will prove constructive. I look forward to hearing from you.\n\nSincerely,\n{{fullName}}',
  },
]
