export const STEPS = [
  { name: 'Đáp', how: 'Chọn mở câu theo kiểu câu hỏi, chép từ khóa của đề vào ô trống.', en: '8 mở câu bên dưới' },
  { name: 'Lý do', how: 'Bỏ bước này nếu đã mở bằng “mainly because” hoặc “The main… is that”.', en: 'The main reason is that… / Another reason is that…' },
  { name: 'Ví dụ', how: 'Lấy một chuyện trong bối cảnh riêng.', en: 'For example, …' },
  { name: 'Kết', how: 'Một điểm trừ rồi một điểm cộng, hoặc một mong muốn.', en: 'It can be…, but… / If I had more time, I would… more often.' },
]

export type OpenerId = 'fav' | 'habit' | 'describe' | 'last' | 'prefer' | 'why' | 'main' | 'how'
export const OPENERS: { id: OpenerId; ask: string; en: string }[] = [
  { id: 'fav', ask: 'What is your favourite…?', en: 'My favourite [X] is [Y].' },
  { id: 'habit', ask: 'Do you…? How often…?', en: 'Yes, I [V]… / Not really. I [V]… / I usually [V]…' },
  { id: 'describe', ask: 'Tell me about… Describe…', en: 'I’d describe [X] as [tính từ] and [tính từ].' },
  { id: 'last', ask: 'The last time…', en: 'The last time I [V quá khứ] was [khi nào], in/at [ở đâu].' },
  { id: 'prefer', ask: 'Do you prefer A or B?', en: 'I prefer [danh từ / V-ing] to [danh từ / V-ing]. / I’d rather [V] than [V].' },
  { id: 'why', ask: 'Why…? Do you think…? Do you agree?', en: 'I think [ý chính] mainly because [lý do].' },
  { id: 'main', ask: 'What are the benefits / differences / difficulties…?', en: 'The main benefit of [X] is that [câu]. / The main difference between [A] and [B] is that [câu]. / The main difficulty with [X] is that [câu].' },
  { id: 'how', ask: 'What should we do? How can people…?', en: 'The best way to [V của đề] is to [V].' },
]

export const REASONS = [
  { idea: 'Thời gian', good: 'it saves a lot of time', bad: 'it takes too much time' },
  { idea: 'Tiền', good: 'it costs less', bad: 'it can be quite expensive' },
  { idea: 'Sức khỏe', good: 'it helps people relax', bad: 'it can be stressful' },
  { idea: 'Học hỏi', good: 'you learn something new', bad: 'it is hard to learn without help' },
  { idea: 'Con người', good: 'it brings people together', bad: 'people spend less time together' },
  { idea: 'An toàn, môi trường', good: 'it is safer and cleaner', bad: 'it is bad for the environment' },
]

export const BRIDGES = [
  'I’ve never [V3], but the closest experience was when I [V quá khứ].',
  'I don’t know much about [X], but as a father / in my job, I [V].',
]

export interface Block { id: string; name: string; phrases: string }
export const DEFAULT_BLOCKS: Block[] = [
  { id: 'A', name: 'Gia đình', phrases: 'I live with my parents, my wife and my six-year-old son\nmy son has just started primary school\nwe have dinner together most evenings\nI help him with his homework' },
  { id: 'B', name: 'Công việc', phrases: 'I work for an intellectual property company\nwe help businesses protect their brands and inventions\nI used to work for the government\nI need to talk to clients every day' },
  { id: 'C', name: 'Học tập', phrases: 'I’m doing a master’s degree in education\nI study late in the evening\nI’m learning English for my degree\nI learn best when I practise with someone' },
  { id: 'D', name: 'Chuyến đi', phrases: 'last summer we drove to Vung Tau for the weekend\nwe swam in the sea and ate fresh seafood\nit was a chance to forget about work\nthe traffic was terrible' },
  { id: 'E', name: 'Bạn bè, sức khỏe', phrases: 'I go for a walk in the park near my house\nit helps me clear my head\nI met my friend Phong for coffee\nwe have known each other for years' },
]

export interface Story { id: string; name: string; line: string; feelings: string; topics: string }
export const DEFAULT_STORIES: Story[] = [
  { id: 's1', name: 'Đổi việc', line: 'I decided to change my job', feelings: 'nervous → confident', topics: 'quyết định, lựa chọn, thay đổi, thói quen mới, rủi ro' },
  { id: 's2', name: 'Đi học lại', line: 'I went back to university', feelings: 'worried → proud', topics: 'thử thách, nỗ lực, thành tựu, kỹ năng mới, nhận tin vui, vội vã' },
  { id: 's3', name: 'Vũng Tàu', line: 'I took my family to Vung Tau', feelings: 'tired → relaxed', topics: 'thư giãn, du lịch, thiên nhiên, cười, chờ đợi' },
  { id: 's4', name: 'Viết sách', line: 'my team wrote a book for students', feelings: 'unsure → satisfied', topics: 'làm việc nhóm, nhiều thế hệ, sáng tạo, nhận góp ý tốt, tự tin' },
  { id: 's5', name: 'Giúp bạn', line: 'I helped my friend Phong with a problem at work', feelings: 'concerned → happy', topics: 'giúp đỡ, chia sẻ, thăm bạn' },
  { id: 'g1', name: 'Nhận một món quà', line: '', feelings: '', topics: 'quà tặng' },
  { id: 'g2', name: 'Lần đầu dùng internet', line: '', feelings: '', topics: 'internet, công nghệ' },
  { id: 'g3', name: 'Đặt một câu hỏi khó', line: '', feelings: '', topics: 'câu hỏi khó' },
  { id: 'g4', name: 'Tiết kiệm tiền', line: '', feelings: '', topics: 'tiết kiệm, muốn mua mà chưa mua được' },
  { id: 'g5', name: 'Người nước ngoài hoặc người bất lịch sự', line: '', feelings: '', topics: 'người nước ngoài, phép lịch sự' },
]

/* **đậm** = phần học thuộc; chữ thường = phần thay theo đề. */
export const SAMPLES: { part: string; q: string; text: string }[] = [
  { part: 'Part 1 · 30 giây', q: 'Tell me about your family.', text: '**I live with** four other people: my parents, my wife and my six-year-old son. **What I like about living together is that** there is always someone to talk to. **For example,** I often work late, but we still have dinner together most evenings. **It can be** noisy, **but** I wouldn’t change it.' },
  { part: 'Part 1 · 30 giây', q: 'What do you usually do at the weekend?', text: '**I usually** go for a walk in the park near my house at the weekend. **The main reason is that** it helps me clear my head. **For example,** last Saturday I walked there with my son and then met my friend Phong for coffee. **If I had more time, I would** do it **more often.**' },
  { part: 'Part 2, câu 1 · 45 giây', q: 'Describe this picture.', text: '**In this picture, I can see** a group of people waiting on a railway platform. **They look** a little tired, **probably because** the train is late. **In the background, there are** some old buildings and a big clock, **so I think it was taken** at a station in a large city. The woman on the left **might be** telling her family that she will be late. **Overall, it looks like** an ordinary weekday morning.' },
  { part: 'Part 2, câu 3 · 45 giây', q: 'Why do some people find travelling stressful?', text: '**I think** people find travelling stressful **mainly because** it takes too much time, especially when there are delays or long queues. **For example,** last summer we drove to Vung Tau for the weekend, and the traffic was so bad that my son started crying. **Another reason is that** it can be quite expensive for a big family. **It can be** tiring, **but** once you arrive, you forget about it.' },
  { part: 'Part 3, câu 1 · 45 giây', q: 'Compare the two pictures.', text: '**Both pictures show** people working. **In the first one,** a woman is taking care of plants on a farm, **while in the second one,** a man is using a laptop in an office. **The biggest difference is that the first place looks** open and active, **but the second looks** quiet and organised. **The person in the first picture probably** gets physically tired, **whereas the person in the second** may have more stress.' },
  { part: 'Part 4 · 2 phút', q: 'Tell me about a difficult decision you made. How did you feel about it? Why do people find it hard to make decisions?', text: '**I’d like to talk about the time when** I decided to change my job. **This happened in** 2022, **when I was** working for the government. **The situation was that** I had a safe job and I had been there for about twelve years, but I wanted to try something new. **So I** talked to my wife and thought about it carefully, **and in the end,** I left and joined a private company.\n\n**As for how I felt, at first I was** quite nervous **because** my family depended on my income. **Later, when** I got used to the new job, **I felt** much more confident. **Looking back, I’m glad I** did it.\n\n**As for** why people find decisions difficult, **I think** people worry **mainly because** they can’t see the future. **For example,** a new job may pay more, but you may spend less time with your family. **Another reason is that** they don’t want to disappoint other people. **If** people talked to someone they trusted, **they would** feel less alone. **So for me,** a good decision takes time, but waiting too long is also a mistake.' },
]

export type SpeakPart = 'p1' | 'p23' | 'pic' | 'p4'
export interface SpeakPrompt { part: SpeakPart; q: string; opener?: OpenerId; hint?: string }
export const SPEAK_PROMPTS: SpeakPrompt[] = [
  { part: 'p1', q: 'Tell me about the area where you live.', opener: 'describe', hint: 'A' },
  { part: 'p1', q: 'What is your favourite meal of the day?', opener: 'fav', hint: 'A' },
  { part: 'p1', q: 'How do you usually get to work?', opener: 'habit', hint: 'B' },
  { part: 'p1', q: 'When was the last time you met an old friend?', opener: 'last', hint: 'E' },
  { part: 'p1', q: 'Do you like cooking?', opener: 'habit', hint: 'A' },
  { part: 'p1', q: 'Tell me about a teacher you remember.', opener: 'describe', hint: 'C' },
  { part: 'p1', q: 'What do you do when you cannot sleep?', opener: 'habit', hint: 'E' },
  { part: 'p1', q: 'What is the weather like today?', opener: 'describe', hint: 'E' },
  { part: 'p1', q: 'Do you prefer mornings or evenings?', opener: 'prefer', hint: 'C' },
  { part: 'p1', q: 'What is your favourite place in your city?', opener: 'fav', hint: 'E' },
  { part: 'p23', q: 'Why do people enjoy cooking for others?', opener: 'why', hint: 'A' },
  { part: 'p23', q: 'What are the benefits of learning a musical instrument?', opener: 'main', hint: 'A' },
  { part: 'p23', q: 'When was the last time you waited a long time for something?', opener: 'last', hint: 'D' },
  { part: 'p23', q: 'What are the differences between working at home and working in an office?', opener: 'main', hint: 'B' },
  { part: 'p23', q: 'How can cities become quieter?', opener: 'how', hint: 'E' },
  { part: 'p23', q: 'Do you think children should have less homework?', opener: 'why', hint: 'A' },
  { part: 'p23', q: 'Would you rather learn online or in a classroom?', opener: 'prefer', hint: 'C' },
  { part: 'p23', q: 'What are the difficulties of travelling with children?', opener: 'main', hint: 'D' },
  { part: 'p23', q: 'What should we do to protect beaches?', opener: 'how', hint: 'D' },
  { part: 'p23', q: 'Will robots replace teachers? Why or why not?', opener: 'why', hint: 'C' },
  { part: 'p23', q: 'Why do some people collect old things?', opener: 'why', hint: 'A' },
  { part: 'p23', q: 'How can people make new friends after the age of 40?', opener: 'how', hint: 'E' },
  { part: 'p4', q: 'Tell me about a time you learned something difficult.\nHow did you feel while you were learning it?\nWhy should adults continue to learn?', hint: 'Đi học lại' },
  { part: 'p4', q: 'Tell me about a time you worked with other people on a project.\nHow did you feel about working together?\nWhat makes a good team?', hint: 'Viết sách' },
  { part: 'p4', q: 'Tell me about a time you were able to relax.\nHow did you feel before and after?\nDo people today have enough free time?', hint: 'Vũng Tàu' },
  { part: 'p4', q: 'Tell me about a time you made a big change in your life.\nHow did you feel about it?\nWhy are some people afraid of change?', hint: 'Đổi việc' },
  { part: 'p4', q: 'Tell me about a time you helped someone.\nHow did you feel afterwards?\nHow can we encourage people to help each other?', hint: 'Giúp bạn' },
  { part: 'p4', q: 'Tell me about a time you had to wait for something important.\nHow did you feel?\nAre people less patient now than in the past?', hint: 'Vũng Tàu hoặc Đi học lại' },
]

export const FRAME_INFORMAL = '**Hi Phong,**\n\n**Have you read the email from the club?** [câu nêu tin chính]. **I’m** [cảm xúc] **because** [câu nêu lý do]. **I think we should** [V], **and I’m going to tell the manager. What do you think?**\n\n[Tên]'
export const frameFormal = (key: string) => `**Dear Sir or Madam,**\n\n**I am writing in response to your email about** [danh từ, ví dụ: the closure of the pool]. **As a member of the club, I am** [pleased / concerned] **that** [câu].\n\n${key} **The main reason is that** [câu]. **For example,** [chuyện của mình].\n\n**I would also suggest** [V-ing]. **If the club** [V quá khứ], **more people would** [V].\n\n**I understand that** [câu nêu khó khăn]. **However, I believe** [câu nêu cách giải quyết].\n\n**If you need help, I would be happy to** [V]. **I look forward to hearing from you.**\n\n**Yours faithfully,**\n[Họ tên]`

export const EMAIL_TYPES = [
  { id: 'idea', name: 'Góp ý sự kiện', key: '**In my view, the best idea would be to** [V].', club: 'Cycling Club', p2: 'Why did you join the cycling club?', p3: ['Where do you like to cycle?', 'My son wants to cycle to school, but I’m worried. What should I do?', 'Do you think cities should have more cycle lanes?'], notice: 'Dear members, Next month our club will be ten years old and we would like to celebrate. What kind of event should we organise, and how can we invite people who are not members yet? The Manager' },
  { id: 'problem', name: 'Có sự cố', key: '**In my view, the club should** [V] **as soon as possible.**', club: 'Swimming Club', p2: 'How often do you go swimming?', p3: ['When did you learn to swim?', 'I’m afraid of deep water. Can you give me some advice?', 'Should every child learn to swim at school?'], notice: 'Dear members, The swimming pool must close for repairs for three months, so we cannot hold our weekly sessions. We are sorry about this. What do you think the club should do during this time? The Manager' },
  { id: 'choice', name: 'Chọn một trong hai', key: '**Of the two options, I would prefer** [X].', club: 'Reading Club', p2: 'What do you like reading?', p3: ['When do you usually find time to read?', 'I never finish the books I start. What can I do?', 'Are paper books better than e-books?'], notice: 'Dear members, We have received some money and can choose only one plan: buy new books for the club room, or pay a writer to give a short course. Which plan do you prefer, and why? The Manager' },
  { id: 'apply', name: 'Ứng cử một vai trò', key: '**I would like to apply for the role of** [X].', club: 'Language Club', p2: 'Why are you learning a language?', p3: ['How do you practise new words?', 'I feel shy when I speak English. Any advice?', 'Is it better to learn a language alone or with others?'], notice: 'Dear members, A radio station would like to interview two members about learning languages as an adult. If you are interested, please tell us which role you want, host or speaker, and why you are suitable. The Manager' },
  { id: 'advice', name: 'Xin lời khuyên, lợi ích', key: '**The most important point is that** [câu].', club: 'Healthy Living Club', p2: 'What do you do to stay healthy?', p3: ['Who do you usually exercise with?', 'I work ten hours a day and never exercise. How can I start?', 'Should companies give workers time to exercise?'], notice: 'Dear members, Many office workers in our city sit all day and have health problems. We want to write a short guide for them. What advice should we give, and what are the main benefits of being active? The Manager' },
]
