/** Một bộ câu cho mọi phần. **đậm** = học thuộc, ___ = điền từ theo đề. */
export interface Grid { title: string; note?: string; head: string[]; rows: string[][] }

export const CORE: Grid = {
  title: 'Lõi 5 câu kèm từ vựng theo chủ đề',
  note: 'Ô trống là giữ nguyên câu cố định. Mỗi ô chọn một cụm dễ nhất với mình. Câu ＋ nói khi còn thời gian; chủ đề số nhiều thì nói “They are usually”. Khi dùng câu ④ thì nói ④ trước ③, để câu kết ⑤ nối ngay sau ví dụ.',
  head: ['Câu', 'Học hỏi: museums, books, films, travel', 'Thư giãn: music, walking, sport, sea', 'Con người: family, friends, food, festivals', 'Tiện lợi: shopping, transport, phone', 'Nơi sống: city, home, park, trees', 'Tiêu cực: traffic, waiting, crowds, noise'],
  rows: [
    ['① **I really like / I think** ___.', 'museums, reading, travelling', 'music, walking, swimming', 'family meals, parties', 'shopping online, buses', 'my city, parks', '**I don’t really like** traffic jams, noise'],
    ['＋ **It is usually** ___ **and** ___.', 'interesting, useful', 'quiet, relaxing', 'warm, fun', 'easy, cheap', 'clean, peaceful', 'noisy, stressful'],
    ['② **The main reason is that people can** ___.', 'learn something new / see new places', 'relax after a long day / stay healthy', 'spend time together / share their stories', 'save time and money / do things quickly', 'live in a quiet place / breathe clean air', 'waste a lot of time / feel tired'],
    ['③ **For example, last weekend I** ___ **with my six-year-old son, and we both enjoyed it a lot.**', 'went to a museum / read a book / watched a film', 'went for a walk / listened to music / went swimming', 'had a big dinner / visited our friends', 'went shopping / took the bus', 'went to the park / planted a tree', 'got stuck in traffic / waited for two hours … **we both felt very tired**'],
    ['④ **Another reason is that people can feel much happier.**', '', '', '', '', '', '**feel tired and stressed**'],
    ['⑤ **If I had the chance, I would do this more often.**', '', '', '', '', '', '**If I had the choice, I would avoid this.**'],
  ],
}
export const ASSEMBLE: Grid = {
  title: 'Ráp lõi vào từng phần', head: ['Phần', 'Cách ráp'],
  rows: [
    ['Nói Part 1', '① ② ③ ⑤'],
    ['Nói Part 2 và 3, câu 2 và 3', '① ② ④ ③ ⑤'],
    ['Nói Part 4', '4 câu kể + 3 câu cảm xúc + ① ② ④ ③ ⑤'],
    ['Viết Part 3', '① ② ③'],
    ['Email quản lý', '2 câu mở + ① ② ③ ④ ⑤ + 4 câu đóng'],
  ],
}
export const STORY = '**I’d like to talk about the time when I** ___. **This happened a few years ago, when I was very busy with my work. The situation was that** ___. **So I stayed calm and tried my best, and in the end, everything went well.**'
export const FEELINGS = '**As for how I felt, at first I was worried because I didn’t know what would happen. Later, when everything was fine, I felt happy and much more confident. Looking back, I’m glad I did it.**'
export const ONE_PHOTO = '**In this picture, I can see** ___. **They look** ___, **probably because** ___. **In the background, there are** ___. **Overall, it looks like** ___.'
export const TWO_PHOTOS = '**Both pictures show** ___. **In the first one, I can see** ___, **while in the second one, I can see** ___. **They look** ___, **probably because** ___. **The biggest difference is that the first place looks** ___, **but the second looks** ___.'
export const MAIL_OPEN = '**I am writing in response to your email about** ___. **As a member of the club, I would like to share my opinion.**'
export const MAIL_CLOSE = '**I understand that this may take some time. However, I believe we can find a good solution together. If you need help, I would be happy to work with your team. I look forward to hearing from you.**'
export const FRIEND = '**Have you read the email from the club?** ___. **I’m** ___ **because** ___. **I think we should** ___. **What do you think?**'
export const W2 = '___. **I joined this club because I’m interested in** ___, **and I’d like to meet new people.**'
export const W3 = '**I think / I really like** ___. **The main reason is that people can** ___. **For example, last weekend I** ___ **with my six-year-old son, and we both enjoyed it a lot.**'
export const EXTRA: Grid = {
  title: 'Phần học thêm ngoài lõi', head: ['Dùng cho', 'Câu'],
  rows: [
    ['Nói Part 4, kể', STORY], ['Nói Part 4, cảm xúc', FEELINGS], ['Tả một tranh', ONE_PHOTO], ['So sánh hai tranh', TWO_PHOTOS],
    ['Email quản lý, mở', MAIL_OPEN], ['Email quản lý, đóng', MAIL_CLOSE], ['Email bạn', FRIEND], ['Viết Part 2', W2],
  ],
}
export const COMMON: Grid = {
  title: 'Từ dùng được cho hầu hết chủ đề', note: 'Khi bí ý, nói thêm một câu ở cột cuối.', head: ['Loại', 'Từ', 'Câu mở rộng'],
  rows: [
    ['Khen', 'interesting, useful, easy, cheap, relaxing, safe', 'It is very **useful** for everyone.'],
    ['Chê', 'expensive, difficult, crowded, noisy, boring, stressful', 'It can be **expensive** for a big family.'],
    ['Cảm xúc', 'happy, proud, tired, worried, surprised, relaxed', 'I felt very **proud**.'],
    ['Hành động', 'learn, help, share, visit, try, meet, enjoy, save, choose, take care of', 'People can **help** each other.'],
    ['Danh từ', 'people, place, time, idea, problem, experience, choice', 'It was a good **experience**.'],
    ['Mức độ', 'a lot, much better, very, usually, sometimes, together', 'We talked **a lot**.'],
  ],
}
export const PHOTO_WORDS: Grid = {
  title: 'Từ vựng tả tranh', note: 'Một người thì nói “He looks” hoặc “She looks”. Một vật thì nói “there is”.', head: ['Câu', 'Ngoài trời: park, beach', 'Chợ, cửa hàng', 'Văn phòng, lớp học', 'Đường phố, xe, ga', 'Trong nhà, bữa ăn'],
  rows: [
    ['**I can see** ___', 'a family walking, some children playing', 'a woman buying vegetables, a man selling fruit', 'some people working on laptops, students talking', 'some people waiting for a train, a man riding a bike', 'a family having dinner, two friends cooking'],
    ['**They look** ___', 'happy, relaxed', 'busy, friendly', 'serious, interested', 'tired, bored', 'happy, comfortable'],
    ['**probably because** ___', 'the weather is nice', 'the food is fresh', 'they have a lot of work', 'they are late', 'they are together'],
    ['**In the background, there are** ___', 'some trees, some boats', 'some shops, some boxes', 'some desks, some books', 'some cars, some buildings', 'some chairs, some pictures'],
    ['**Overall, it looks like** ___', 'a relaxing day out', 'a busy morning', 'a normal working day', 'a busy city', 'a happy family evening'],
    ['**the first place looks** ___', 'open, quiet', 'busy, colourful', 'modern, quiet', 'crowded, noisy', 'small, warm'],
  ],
}
export const STORY_WORDS: Grid = {
  title: 'Từ vựng cho Nói Part 4', note: 'Câu hỏi cuối là chuyện xấu (stress, waiting, being afraid) thì dùng cột Tiêu cực của bảng lõi.', head: ['Câu', 'Học, thử thách, việc mới', 'Thay đổi, quyết định, rủi ro', 'Làm nhóm, sáng tạo', 'Giúp đỡ, chia sẻ', 'Du lịch, thư giãn, chờ đợi'],
  rows: [
    ['**the time when I** ___', 'went back to university', 'changed my job', 'wrote a book with my team', 'helped my friend Phong', 'took my family to Vung Tau'],
    ['**The situation was that** ___', 'I had to study late in the evening', 'I had a safe job, but I wanted something new', 'we had very different ideas', 'he had a problem at work', 'the traffic was terrible, and we waited for hours'],
    ['② **people can** ___', 'learn something new', 'learn something new', 'learn something new', 'learn something new', 'relax after a long day'],
  ],
}
/** Phần thay của email quản lý theo loại đề: danh từ câu mở, câu ①, cụm ②, cụm ③. */
export const MAIL: Record<string, [string, string, string, string]> = {
  idea: ['the club’s birthday', 'organise a short bike ride for all members', 'spend time together', 'went cycling'],
  problem: ['the closure of the swimming pool', 'find another pool as soon as possible', 'stay healthy', 'went swimming'],
  choice: ['the two plans for our club', 'buy new books for the club room', 'learn something new', 'read a book'],
  apply: ['the radio interview', 'choose members who speak clearly, and I would like to apply', 'learn something new', 'listened to the radio'],
  advice: ['the health of office workers', 'walk for a few minutes every hour', 'stay healthy', 'went for a walk'],
}
export const mail = (v: readonly [string, string, string, string]) => `**Dear Sir or Madam,**\n\n**I am writing in response to your email about** ${v[0]}. **As a member of the club, I would like to share my opinion.**\n\n**I think the best idea would be to** ${v[1]}. **The main reason is that people can** ${v[2]}. **For example, last weekend I** ${v[3]} **with my six-year-old son, and we both enjoyed it a lot. Another reason is that people can feel much happier. If the club did this, many members would be very pleased.**\n\n${MAIL_CLOSE}\n\n**Yours faithfully,**\n[Họ tên]`
export const BLANK_MAIL = mail(['___', '___', '___', '___'])
export const FRIEND_MAIL = '**Hi Phong,**\n\n**Have you read the email from the club?** ___. **I’m** ___ **because** ___. **I think we should** ___. **What do you think?**\n\n[Tên]'
export const CORE_PLAIN = CORE.rows.filter((r) => !r[0].startsWith('＋')).map((r) => r[0].slice(2))
