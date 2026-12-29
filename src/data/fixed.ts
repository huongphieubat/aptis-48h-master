/** Câu cố định theo loại đề và khung từng câu cho mỗi part. **đậm** = học thuộc, [ngoặc] = thay theo đề. */
export interface ReasonSet { id: string; name: string; topics: string; reason: string; example: string }
export const SETS: ReasonSet[] = [
  { id: 'A', name: 'Học hỏi', topics: 'bảo tàng, sách, phim, internet, du lịch, đồ cổ, động vật', reason: 'you can learn something new', example: 'For example, my six-year-old son asks a lot of questions about [từ của đề], and we find the answers together.' },
  { id: 'B', name: 'Thư giãn', topics: 'nhạc, đi bộ, thể thao, công viên, kỳ nghỉ, biển, buổi tối, sở thích', reason: 'you can relax after a long day', example: 'For example, I work long hours, so I need time to clear my head in the evening.' },
  { id: 'C', name: 'Gắn kết', topics: 'gia đình, bạn bè, bữa ăn, nấu ăn, lễ hội', reason: 'you can spend time with other people', example: 'For example, my family is busy all week, so we really enjoy being together.' },
  { id: 'D', name: 'Tiện lợi', topics: 'đi lại, mua sắm, siêu thị, điện thoại, làm việc tại nhà, máy móc', reason: 'you can save time and money', example: 'For example, I work and study at the same time, so every free hour is important to me.' },
  { id: 'E', name: 'Môi trường', topics: 'bãi biển, cây xanh, thành phố, tiếng ồn, giao thông công cộng', reason: 'everyone can live in a cleaner and quieter place', example: 'For example, I want my six-year-old son to grow up in a better city.' },
  { id: 'F', name: 'Điểm trừ', topics: 'kẹt xe, chờ đợi, đám đông, mạng xã hội, việc khó', reason: 'you can waste a lot of time and feel stressed', example: 'For example, I sometimes lose a whole evening because of this.' },
]
export const STUDY_EXAMPLE = 'For example, when I went back to university, my classmates helped me a lot.'
export const SET_RULES = [
  'Câu 1 đã có “because” thì bỏ câu 2, vào thẳng ví dụ.',
  'Cần lý do 2 thì nói “Another reason is that” cộng câu lý do của bộ khác: A, B, D ghép C; C, E ghép B. Bộ F ghép “it can be quite expensive” nếu đề có chuyện tiền.',
  'Đề hỏi về “some people” hoặc “children” thì đổi “you” thành “they”.',
  `Đề về lớp học, khóa học, làm nhóm, câu lạc bộ, tình nguyện: giữ lý do của bộ A hoặc C, đổi ví dụ thành “${STUDY_EXAMPLE}”`,
  'Câu 1 và câu ví dụ phải có từ của đề. Câu cố định nào nghe lạc đề thì bỏ, nói một câu đơn giản đúng đề.',
]
export const ENDINGS = [
  { n: 1, when: 'Việc mình thích; lần gần nhất', open: 'I really like [X]. / The last time I [V quá khứ] was [khi nào].', en: 'If I had more time, I would do this more often.' },
  { n: 2, when: 'Tả nơi chốn, đồ vật; thói quen; chọn A hay B', open: 'I’d describe [X] as [tính từ] and [tính từ]. / I usually [V]. / I prefer [X] to [Y].', en: 'It is not perfect, but it suits me very well.' },
  { n: 3, when: 'Why, benefits, should, tương lai', open: 'I think [cả câu] mainly because [lý do 1]. / I think [cả câu].', en: 'There may be other opinions, but this is what I believe.' },
  { n: 4, when: 'How can we…? What should we do?', open: 'The best way to [V của đề] is to [việc ai cũng làm được].', en: 'If everyone did this, life would be much better.' },
]
export const TRY: [string, string, string, number][] = [
  ['Do you like cooking?', 'I really like cooking for my family.', 'C', 1],
  ['How do you usually get to work?', 'I usually go to work by motorbike.', 'D', 2],
  ['What is your favourite place in your city?', 'My favourite place is the park near my house.', 'B', 2],
  ['Would you rather learn online or in a classroom?', 'I prefer learning in a classroom to learning online.', 'C, ví dụ university', 2],
  ['Why do some people collect old things?', 'I think some people collect old things mainly because they can learn something new from them.', 'A', 3],
  ['Should children have less homework?', 'I think children should have less homework mainly because they need to relax after school.', 'B, ví dụ: my six-year-old son needs time to play in the evening', 3],
  ['Why do some adults stop doing sport?', 'I think some adults stop doing sport mainly because they feel tired after work.', 'Ví dụ của D', 3],
  ['How can cities become quieter?', 'The best way to make cities quieter is to use public transport more often.', 'E', 4],
]
export const WEATHER = '“It is quite hot and sunny today. I like this weather because I can go for a walk in the evening.”'
export const FEELINGS = '**As for how I felt, at first I was worried because I didn’t know what would happen. Later, when everything went well, I felt happy and much more confident. Looking back, I’m glad I did it.**'
export const ADVICE = '**I think you should start with** [một bước nhỏ: swimming lessons / short books / short walks] **and find a friend to join you. The main reason is that it is easier when someone supports you. For example, I was worried at university, but my classmates helped me.**'

/** Sáu câu cuối của email quản lý, dùng cho mọi loại đề. */
export const EMAIL_TAIL = '**I would also suggest sharing more information with all members. If the club did this, everyone would feel more involved.**\n\n**I understand that this may take some time. However, I believe it would be good for all of us.**\n\n**If you need help, I would be happy to work with your team at the weekend. I look forward to hearing from you.**'
export const EMAIL_HEAD: Record<string, { s2: string; s4: string; sample: [string, string, string] }> = {
  idea: { s2: 'I am pleased that you asked for our opinions.', s4: 'The main reason is that members can spend time together.', sample: ['the tenth birthday of our cycling club', 'In my view, the best idea would be to organise a short bike ride for members and their friends.', 'my son and I could ride with other families and have lunch together.'] },
  problem: { s2: 'I am concerned that many members will be disappointed.', s4: 'The main reason is that members can stay healthy.', sample: ['the closure of the swimming pool', 'In my view, the club should find another pool as soon as possible.', 'many of us swim every week, and three months is too long to wait.'] },
  choice: { s2: 'I am pleased that you asked for our opinions.', s4: 'The main reason is that members can learn something new.', sample: ['the two plans for our reading club', 'Of the two options, I would prefer new books for the club room.', 'my son and I could borrow a different book every week and talk about it at home.'] },
  apply: { s2: 'I am pleased to hear about this opportunity.', s4: 'The main reason is that I can help other members.', sample: ['the radio interview about learning languages', 'I would like to apply for the role of club speaker.', 'I started learning English again while I was working full-time, so I can share my experience.'] },
  advice: { s2: 'I am pleased that you asked for our opinions.', s4: 'The main reason is that they can stay healthy.', sample: ['the health problems of office workers', 'The most important point is that office workers should walk for a few minutes every hour.', 'I walk around the office after every long meeting, and it helps me clear my head.'] },
}
export const fixedEmail = (id: string, key: string) => {
  const h = EMAIL_HEAD[id]
  return `**Dear Sir or Madam,**\n\n**I am writing in response to your email about** [danh từ]. **As a member of the club, ${h.s2}**\n\n${key} **${h.s4} For example,** [một câu riêng của đề].\n\n${EMAIL_TAIL}\n\n**Yours faithfully,**\n[Họ tên]`
}
export const sampleEmail = (id: string) => {
  const h = EMAIL_HEAD[id]
  return `**Dear Sir or Madam,**\n\n**I am writing in response to your email about** ${h.sample[0]}. **As a member of the club, ${h.s2}**\n\n${h.sample[1]} **${h.s4} For example,** ${h.sample[2]}\n\n${EMAIL_TAIL}\n\n**Yours faithfully,**\n[Họ tên]`
}

export interface PartFrame { id: string; name: string; len: string; q?: string; rows: [string, string][]; note?: string }
export const PART_FRAMES: PartFrame[] = [
  { id: 's1', name: 'Nói Part 1', len: '4 câu, 30 giây', q: 'Do you like museums?', rows: [
    ['Đáp', '**I really like** museums, especially small ones.'],
    ['Lý do', '**The main reason is that you can learn something new.**'],
    ['Ví dụ', '**For example, my six-year-old son asks a lot of questions about** old things, **and we find the answers together.**'],
    ['Kết', '**If I had more time, I would do this more often.**'],
  ], note: 'Ba câu hỏi liền nhau nên dùng ba bộ lý do khác nhau, nhưng đúng đề quan trọng hơn. Muốn đổi cụm: “What I like about it is that…”.' },
  { id: 's2a', name: 'Nói Part 2, câu 1: tả tranh', len: '5 câu, 45 giây', rows: [
    ['Ai đang làm gì', '**In this picture, I can see** a family looking at an old boat in a museum.'],
    ['Cảm xúc, đoán lý do', '**They look** interested, **probably because** they have never seen a boat like this.'],
    ['Phía sau, địa điểm', '**In the background, there are** some old photos on the wall, **so I think it was taken** in a history museum.'],
    ['Một người', '**The** man **on the left might be** explaining something to his son.'],
    ['Chốt', '**Overall, it looks like** a relaxing family day out.'],
  ], note: 'Tranh có một người: “He looks” hoặc “She looks”, “He might be” hoặc “She might be”. Phía sau có một vật: “there is”.' },
  { id: 's3a', name: 'Nói Part 3, câu 1: so sánh hai tranh', len: '5 câu, 45 giây', rows: [
    ['Điểm chung', '**Both pictures show** people learning something.'],
    ['Từng tranh', '**In the first one,** some children are walking around a museum, **while in the second one,** a girl is reading in a library.'],
    ['Khác về nơi chốn', '**The biggest difference is that the first place looks** busy and noisy, **but the second looks** quiet.'],
    ['Khác về người', '**The** people **in the first picture probably** feel excited, **whereas the** person **in the second** may need to concentrate.'],
    ['Chốt', '**Overall, both** are good ways to learn.'],
  ] },
  { id: 's23', name: 'Nói Part 2 và 3, câu 2 và 3', len: '5 câu, 45 giây', q: 'Should museums be free?', rows: [
    ['Đáp', '**I think** museums should be free for everyone, especially for families.'],
    ['Lý do 1', '**The main reason is that everyone can learn something new.**'],
    ['Ví dụ', '**For example, my six-year-old son asks a lot of questions about** old things, **and we find the answers together.**'],
    ['Lý do 2', '**Another reason is that** families **can spend time** together.'],
    ['Kết', '**There may be other opinions, but this is what I believe.**'],
  ], note: 'Khung này khoảng 60 từ. Muốn đủ 45 giây thì thêm một chi tiết của đề vào câu 1 hoặc câu ví dụ.' },
  { id: 's4', name: 'Nói Part 4', len: '12 câu, 2 phút', q: 'Tell me about something difficult you learned. How did you feel? Why should adults continue to learn?', rows: [
    ['Tên chuyện', '**I’d like to talk about the time when** I went back to university.'],
    ['Khi nào', '**This happened in** 2025, **when I was** working full-time at a private company.'],
    ['Khó khăn', '**The situation was that** I had not studied for a long time, and I could only study late in the evening.'],
    ['Việc làm, kết quả', '**So I** made a plan for every week, **and in the end,** I got used to it.'],
    ['Cảm xúc đầu', '**As for how I felt, at first I was worried because I didn’t know what would happen.**'],
    ['Cảm xúc sau', '**Later, when everything went well, I felt happy and much more confident.**'],
    ['Nhìn lại', '**Looking back, I’m glad I did it.**'],
    ['Đáp câu 3', '**As for** why adults should continue to learn, **I think** it is important **mainly because** the world changes quickly.'],
    ['Ví dụ', '**For example,** I use many tools at work that did not exist ten years ago.'],
    ['Lý do 2', '**Another reason is that** learning helps people feel more confident.'],
    ['Giả định', '**If** adults stopped learning, they **would** find it hard to keep up with their work.'],
    ['Chốt', '**So for me,** learning is not only for young people.'],
  ], note: 'Đề về chờ đợi: “Looking back, I’m glad I waited.” Đề về thư giãn: “at first I was tired because I had worked too much. Later, I felt relaxed and happy.” Quên giữa chừng thì nhảy sang “As for how I felt” hoặc “As for…”.' },
  { id: 'w2', name: 'Viết Part 2', len: '2 câu, 20–30 từ', q: 'What kind of museums do you like?', rows: [
    ['Đáp thẳng', 'I like small history museums in my city.'],
    ['Lý do tham gia', '**I joined this club because I’m interested in** history, **and I’d like to meet new people.**'],
  ], note: 'Viết Part 1 không dùng công thức: chỉ ghi cụm 1 đến 5 từ, ví dụ “In the evening.”, “By motorbike.”' },
  { id: 'w3', name: 'Viết Part 3', len: '3 câu, 30–40 từ', q: 'Do you prefer visiting museums alone or with other people?', rows: [
    ['Đáp', '**I prefer** visiting museums with my family **to** going alone.'],
    ['Lý do', '**The main reason is that you can spend time with other people.**'],
    ['Ví dụ', '**For example, my family is busy all week, so we really enjoy being together.**'],
  ], note: 'Đề “Why” đã bỏ câu 2 thì thêm “Another reason is that…” cho đủ 30 từ.' },
  { id: 'w4a', name: 'Viết Part 4, email gửi bạn', len: '5 câu, 40–50 từ', q: 'Bảo tàng sẽ đóng cửa ngày chủ nhật.', rows: [
    ['Mở', '**Hi** Phong, **Have you read the email from the club?**'],
    ['Tin chính', 'The museum is going to close on Sundays.'],
    ['Cảm xúc', '**I’m disappointed because it was my favourite activity.**'],
    ['Đề xuất', '**I think we should** ask for shorter opening hours instead, **and I’m going to tell the manager.**'],
    ['Hỏi lại', '**What do you think?** [Tên]'],
  ], note: 'Tin vui: “I’m excited because we can spend time together.”' },
]
export const JOIN_RULES: [string, string, string][] = [
  ['would, should, might, to, I’d rather', 'động từ nguyên mẫu', 'I would **go**'],
  ['suggest, interested in, prefer … to', 'danh từ hoặc V-ing', 'I would suggest **inviting** schools'],
  ['about, the benefit of', 'danh từ', 'your email about **the new price**'],
  ['is that, because, I believe, I understand that', 'cả câu có chủ ngữ và động từ', 'because **it saves time**'],
  ['If …, … would', 'động từ quá khứ sau If', 'If people **had** more time, they would read more'],
]
