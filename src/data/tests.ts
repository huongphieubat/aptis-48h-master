import { P1_DRILLS, P2_DRILL_SETS, P3_DRILL_SETS, P4_DRILL_SETS } from './listeningData'
import { GRAMMAR_QUIZ } from './readingAndGrammarData'

export type Skill = 'gv' | 'listening' | 'reading' | 'writing' | 'speaking'
export const SKILL_NAME: Record<Skill, string> = { gv: 'Ngữ pháp và Từ vựng', listening: 'Nghe', reading: 'Đọc', writing: 'Viết', speaking: 'Nói' }

export interface Line { who: 'female' | 'male'; text: string }
export type Item =
  | { kind: 'mc'; q: string; options: string[]; answer: number; audio?: Line[]; audioId?: string; note?: string }
  | { kind: 'match'; title: string; intro?: string; options: string[]; rows: { label: string; answer: string; audio?: Line[] }[]; audio?: Line[] }
  | { kind: 'order'; title: string; lead: string; sentences: string[] }
  | { kind: 'write'; id: string; q: string; min: number; max: number; style?: 'short' | 'informal' | 'formal' }
  | { kind: 'speak'; id: string; q: string; photos?: PhotoId[]; prep?: number; secs: number }
export interface Section { skill: Skill; minutes: number; items: Item[] }
export interface Test { id: 'level' | 'mock'; name: string; about: string; sections: Section[] }

/* Ảnh dẫn từ Wikimedia Commons, kèm tên tác giả và giấy phép. */
export const PHOTOS = {
  metro: ['A crowd of passengers wait for the next Esplanade train in Howrah metro station.jpg', 'Projjalm', 'CC0'],
  market: ['Vegetable market, Ahmedabad.jpg', 'Bernard Gagnon', 'CC BY-SA 3.0'],
  beachWalk: ['Family on a beach.jpg', 'swotai', 'CC BY 2.0'],
  musician: ['Street musician, French Quarter March 2014 01.jpg', 'T.Tseng', 'CC BY 2.0'],
  planting: ['Volunteers planting (55066598042).jpg', 'Joshua Tree National Park', 'Public domain'],
  gym: ['Two people in a gym using BOSU balls.jpg', 'www.localfitness.com.au', 'CC BY-SA 3.0'],
  farm: ['FARMERS GOV - Vue Her - Diversified Farmer (20181109-FPAC-LSC-0817).jpg', 'USDAgov', 'Public domain'],
  laptops: ['Wikimedia Morocco Mini-Hackathon 2026 day 2 - Three individuals with laptops one thumbs up office meeting - 0072.jpg', 'DERDAKI ILIAS', 'CC BY-SA 4.0'],
  beachSwim: ['Family in Busan beach.jpg', 'AramBobba', 'CC BY-SA 4.0'],
  hikers: ['Group of hikers having lunch along the Pinnel Mountain National Recreation Trail (29060567993).jpg', 'Bureau of Land Management Alaska', 'CC BY 2.0'],
  streetMarket: ['Street vegetable market (4353641290).jpg', 'gailhampshire', 'CC BY 2.0'],
  supermarket: ['Aisle in L Intermarche supermarket in Quebec City.jpg', 'Wilfredo Rodríguez (Wilfredor)', 'CC BY-SA 4.0'],
  bikes: ['Amsterdam, 2023 - biking people over the city bridge Odebrug, crossing the Prins Hendrikkade. On the background the train track at the East side of Central Station - free download street photography by Fons Heijnsbroek.tif', 'Fons Heijnsbroek', 'CC0'],
  trolley: ['04-Trolley tours-Passengers inside trolley bus, Savannah, Georgia.jpg', 'Myotus', 'CC BY 4.0'],
  football: ['Children playing football 01.jpg', 'Francis ackson soko', 'CC BY-SA 4.0'],
} as const
export type PhotoId = keyof typeof PHOTOS

export const PHOTO_SETS: { photos: PhotoId[]; qs: [string, string, string] }[] = [
  { photos: ['metro'], qs: ['Describe this picture.', 'Tell me about the last time you travelled by public transport.', 'Why do many people prefer to use their own car or motorbike?'] },
  { photos: ['market'], qs: ['Describe this picture.', 'Where do you usually buy food?', 'What are the benefits of buying food from local people?'] },
  { photos: ['musician'], qs: ['Describe this picture.', 'When and where do you listen to music?', 'Should cities allow people to perform in the street?'] },
  { photos: ['planting'], qs: ['Describe this picture.', 'Tell me about the last time you did something useful for other people.', 'How can we encourage people to volunteer?'] },
  { photos: ['beachWalk'], qs: ['Describe this picture.', 'Tell me about the last time you spent a day with your family.', 'Why is it important for families to spend time together?'] },
  { photos: ['farm', 'laptops'], qs: ['Compare these two pictures.', 'Which of these jobs would you prefer? Why?', 'What makes a job satisfying?'] },
  { photos: ['streetMarket', 'supermarket'], qs: ['Compare these two pictures.', 'What are the differences between shopping in these two places?', 'Will small markets disappear in the future?'] },
  { photos: ['bikes', 'trolley'], qs: ['Compare these two pictures.', 'What are the benefits of each way of travelling?', 'How can people be encouraged to use their cars less?'] },
  { photos: ['gym', 'football'], qs: ['Compare these two pictures.', 'Which of these activities would you rather do? Why?', 'Why do some adults stop doing sport?'] },
  { photos: ['beachSwim', 'hikers'], qs: ['Compare these two pictures.', 'Which place would you rather visit? Why?', 'How can tourists protect the places they visit?'] },
]

const f = (text: string): Line => ({ who: 'female', text })
const m = (text: string): Line => ({ who: 'male', text })
const mc = (q: string, options: string[], answer: number, audio?: Line[], audioId?: string): Item => ({ kind: 'mc', q, options, answer, audio, audioId })

const nap = [f('Everyone in my family sleeps after lunch, and for years I thought it was a waste of time. Then I started a job that begins at six in the morning, and by two o’clock I could hardly read my own emails. So I tried it: twenty minutes, no more, on the sofa in our break room. My manager laughed at first. These days he does it too. What surprised me most wasn’t that I felt less tired. It was that I stopped making silly mistakes in the afternoon. If you ask me, companies that ban it are simply losing money.')]
const museum = [m('I had read three wonderful reviews of the new science museum, so perhaps I expected too much. The building is beautiful, I’ll give them that, and the staff could not have been more helpful. But almost every screen had a queue, and half of the experiments were switched off. My daughter, who is nine, spent more time in the gift shop than in the exhibition. Would I go back? In a year, maybe, once they have solved these problems. At the moment, though, I would tell friends to wait.')]
const cityTalk = [
  f('Did you hear the council wants to close the city centre to cars at weekends? I think the shops will suffer. People won’t carry heavy bags to a bus stop.'),
  m('I’m not so sure. When they tried it in the old town, sales went up.'),
  f('Really? Well, that surprises me. But at least the air would be better. I can hardly breathe there on Saturdays.'),
  m('Oh, absolutely. That alone is a good reason to do it. My worry is the buses. They’re full already, and nobody is talking about adding more.'),
  f('They’ll add them if people ask. What I like is the idea of music and food in the street. It would bring the place to life.'),
  m('Hmm, that sounds noisy to me. I’d rather have somewhere quiet to sit.'),
]

const reading4: [string, string][] = [
  ['A form of travel that almost vanished', 'Thirty years ago, it was possible to fall asleep in one European capital and wake up in another without leaving the ground. Then, one after another, the routes were cut. Budget airlines were selling seats for less than the price of a restaurant meal, and new high-speed lines made many journeys so short that there was no need for a bed. By the middle of the 2010s, several national companies had sold their sleeping carriages, and most people assumed that the night train would soon be found only in museums and old films. Older travellers were sad, but few of them had bought a ticket in years.'],
  ['Travellers with a different priority', 'What changed was not the trains but the passengers. A growing number of people, many of them under thirty, began to ask how much pollution their holidays were causing. In some countries there was even a new word for the feeling of guilt that comes from flying. For these travellers, a journey that takes eleven hours instead of two is not a problem to be solved. It is a choice they are proud of, and one they are happy to describe to their friends. Social media has helped as well, because photographs taken from the window of a slow train are easy to share and invite questions from others.'],
  ['One company that refused to give up', 'While others were closing their services, the Austrian railway did the opposite. It bought used carriages from a neighbouring country, repaired them, and kept the lines running. Many experts called the decision foolish. Within a few years, however, the trains were often full, and the company was ordering completely new ones. Its managers say there was no secret: they simply believed that people who were asleep did not mind how long the journey took, as long as they arrived in the morning. Other countries watched with interest, and some railways that had once closed their own night services began to work with it.'],
  ['The sums are harder than they look', 'Running a train at night is an expensive business. A normal carriage can carry about eighty people and may make several trips a day. A sleeping carriage has room for perhaps thirty, and it can be used only once every twenty-four hours. Staff must be paid extra for working at night, and the beds have to be cleaned each morning. In addition, trains pay for every kilometre of track they use, while flights between countries pay no tax on their fuel. Even when every bed is sold, therefore, the income from one night may hardly cover the cost of the journey.'],
  ['What passengers actually experience', 'Reports from travellers are mixed. Some describe the pleasure of drinking tea while dark villages pass the window, or of waking up beside a lake. Others remember strangers who snored, a shower that did not work, and a border guard knocking at three in the morning. The cheapest places are still ordinary seats, and very few people sleep well in them. Those who enjoyed the trip most tend to have paid for a private cabin, or to have brought earplugs. Almost everyone agrees on one point, however: the experience is easier to enjoy when nobody has to work the next morning.'],
  ['Barriers that money alone cannot remove', 'Even with enough customers, starting a new route is slow. Countries use different electrical systems, different safety rules and, in some places, tracks of a different width. A driver who is qualified on one side of a border may not be allowed to work on the other. At night, moreover, engineers close many lines for repairs. As a result, planning a single international service can take several years, and it needs the agreement of organisations that have rarely worked together before. Even buying a ticket can be complicated, since the companies involved often use booking systems that cannot exchange information with one another.'],
  ['A modest but useful future', 'Nobody seriously expects night trains to replace planes. Even their strongest supporters admit that they suit only certain distances, roughly between eight hundred and fifteen hundred kilometres. On those routes, though, they offer something that no other form of transport can: they turn travelling time into sleeping time, and save the cost of a hotel. If governments agree on common rules, the next generation may see them as we see buses or bicycles, not as something romantic, but simply as one sensible option among several. That would be a quiet kind of success, but probably a more lasting one than any return to the luxury of the past.'],
]

const MOCK: Test = {
  id: 'mock',
  name: 'Đề thử đủ 5 phần',
  about: 'Đúng số phần và thời lượng của Aptis ESOL General, khoảng 2 giờ 45 phút. Có thể làm từng phần riêng. Nội dung tự soạn, không phải đề thật.',
  sections: [
    { skill: 'gv', minutes: 25, items: [
      mc('She ___ in this company since 2019.', ['works', 'has worked', 'worked'], 1),
      mc('If it ___ tomorrow, we will cancel the trip.', ['rains', 'will rain', 'rained'], 0),
      mc('This is the restaurant ___ we first met.', ['which', 'where', 'that'], 1),
      mc('I’m not used to ___ up so early.', ['get', 'getting', 'got'], 1),
      mc('The report ___ by Friday.', ['must finish', 'must be finished', 'must been finished'], 1),
      mc('He asked me where I ___.', ['living', 'did live', 'lived'], 2),
      mc('There isn’t ___ milk left in the fridge.', ['much', 'many', 'few'], 0),
      mc('You ___ wear a uniform. It’s your choice.', ['mustn’t', 'don’t have to', 'can’t'], 1),
      mc('By the time we arrived, the film ___.', ['started', 'has started', 'had started'], 2),
      mc('She speaks English ___ than her brother.', ['more fluently', 'fluenter', 'most fluently'], 0),
      mc('I wish I ___ more free time.', ['have', 'had', 'will have'], 1),
      mc('They have ___ finished their homework, so they can go out.', ['yet', 'already', 'still'], 1),
      mc('___ being tired, he finished the race.', ['Although', 'Despite', 'However'], 1),
      mc('We were ___ tired to cook, so we ordered pizza.', ['too', 'enough', 'so'], 0),
      mc('The woman ___ car was stolen called the police.', ['who', 'whose', 'which'], 1),
      mc('I’d rather ___ at home tonight.', ['stay', 'to stay', 'staying'], 0),
      mc('He suggested ___ a taxi.', ['to take', 'take', 'taking'], 2),
      mc('If I had known, I ___ you.', ['would call', 'would have called', 'had called'], 1),
      mc('Neither of the answers ___ correct.', ['is', 'are being', 'be'], 0),
      mc('Look at those clouds. It ___ rain.', ['will to', 'is going to', 'goes to'], 1),
      mc('She has worked here ___ ten years.', ['since', 'for', 'during'], 1),
      mc('You’re coming to the party, ___?', ['don’t you', 'aren’t you', 'isn’t it'], 1),
      mc('He made me ___ the whole letter again.', ['write', 'to write', 'writing'], 0),
      mc('Could you tell me what time ___?', ['does the shop open', 'the shop opens', 'opens the shop'], 1),
      mc('(On the phone) “Hello, ___ is Anna. Can I speak to Tom?”', ['I', 'here', 'this'], 2),
      { kind: 'match', title: 'Chọn từ gần nghĩa nhất', options: ['start', 'buy', 'angry', 'quick', 'strange', 'repair', 'quiet', 'brave', 'heavy', 'polite'], rows: [{ label: 'purchase', answer: 'buy' }, { label: 'rapid', answer: 'quick' }, { label: 'furious', answer: 'angry' }, { label: 'odd', answer: 'strange' }, { label: 'fix', answer: 'repair' }] },
      { kind: 'match', title: 'Chọn từ đúng với định nghĩa', options: ['neighbour', 'receipt', 'deadline', 'luggage', 'colleague', 'salary', 'recipe', 'audience', 'passenger', 'pharmacy'], rows: [{ label: 'a person you work with', answer: 'colleague' }, { label: 'the last date to finish something', answer: 'deadline' }, { label: 'a paper that shows what you paid', answer: 'receipt' }, { label: 'instructions for cooking a dish', answer: 'recipe' }, { label: 'the bags you take on a trip', answer: 'luggage' }] },
      { kind: 'match', title: 'Chọn từ điền vào câu', options: ['avoid', 'improve', 'borrow', 'recommend', 'refuse', 'complain', 'attend', 'reduce', 'arrive', 'decide'], rows: [{ label: 'Can I ___ your pen for a minute?', answer: 'borrow' }, { label: 'Can you ___ a good hotel near here?', answer: 'recommend' }, { label: 'I want to ___ my English before the exam.', answer: 'improve' }, { label: 'All staff must ___ the meeting on Monday.', answer: 'attend' }, { label: 'We left early to ___ the traffic.', answer: 'avoid' }] },
      { kind: 'match', title: 'Chọn từ hay đi cùng', options: ['attention', 'a photo', 'homework', 'a promise', 'weight', 'a lie', 'fire', 'a noise', 'a joke', 'a storm'], rows: [{ label: 'take', answer: 'a photo' }, { label: 'pay', answer: 'attention' }, { label: 'do', answer: 'homework' }, { label: 'lose', answer: 'weight' }, { label: 'keep', answer: 'a promise' }] },
      { kind: 'match', title: 'Chọn từ hay đi cùng (tính từ và danh từ)', options: ['rain', 'coffee', 'traffic', 'mistake', 'hair', 'journey', 'sleep', 'price', 'window', 'pencil'], rows: [{ label: 'strong', answer: 'coffee' }, { label: 'heavy (from the sky)', answer: 'rain' }, { label: 'deep', answer: 'sleep' }, { label: 'silly', answer: 'mistake' }, { label: 'reasonable (when you buy something)', answer: 'price' }] },
    ] },
    { skill: 'listening', minutes: 40, items: [
      mc('What time does the shop close today?', ['5:00', '6:30', '8:00'], 0, [f('Good afternoon, customers. Please note that we normally stay open until eight, and until six thirty on Sundays. Because of the holiday, however, we will be closing at five today.')]),
      mc('What does the man want his wife to buy?', ['eggs', 'bread', 'rice'], 1, [m('Hi, it’s me. I’ve found the eggs, they were behind the milk, and there’s enough rice for tonight. But could you get some bread on your way home? See you soon.')]),
      mc('Where are they going to meet?', ['at the station', 'at the café', 'at the cinema'], 1, [f('Shall we meet at the cinema?'), m('It’s always crowded outside. What about the café next door?'), f('Good idea. I’ll come straight from the station.')]),
      mc('Which bus should the caller take?', ['number 14', 'number 40', 'number 4'], 1, [m('To get to our office, take the number forty bus from the main square. The number four doesn’t stop here any more, and the fourteen only runs at night.')]),
      mc('Why is the woman calling?', ['to change an appointment', 'to cancel an appointment', 'to ask about a price'], 0, [f('Hello, I have an appointment with Doctor Lee on Tuesday morning. I still need to see her, but I’ve just been asked to work that day. Is there anything on Thursday?')]),
      mc('How much did the man pay for the bicycle?', ['£90', '£120', '£150'], 0, [f('Nice bike! Was it expensive?'), m('It was a hundred and fifty in the shop, but I found the same one online for a hundred and twenty. In the end my neighbour sold me his for ninety.')]),
      mc('What did the speaker enjoy most about the trip?', ['the food', 'the hotel', 'the people'], 2, [m('The hotel was fine, nothing special, and everybody had told us about the food, so we knew it would be good. What I’ll remember, though, is how friendly everyone was.')]),
      mc('What is the weather going to be like at the weekend?', ['windy', 'sunny', 'rainy'], 1, [f('It’s been a wet and windy week, but the good news is that the rain will move away on Friday evening, leaving clear blue skies for Saturday and Sunday.')]),
      mc('What does the man do now?', ['He is a teacher.', 'He is a driver.', 'He is a cook.'], 2, [f('Are you still teaching?'), m('No, I left the school two years ago. I drove a taxi for a while, and then a friend opened a restaurant and needed someone in the kitchen.')]),
      mc('What is the problem with the room?', ['It is too small.', 'It is too noisy.', 'It is too cold.'], 1, [f('Good morning. I’m in room twelve. It’s a lovely big room, and nice and warm, but it’s right above the bar and I couldn’t sleep until two.')]),
      mc('What does the teacher ask the students to do first?', ['read the text', 'write a summary', 'talk to a partner'], 2, [m('Today we’ll read a text about water. Later you’ll write a short summary. Before you open your books, though, turn to the person next to you and discuss what you already know.')]),
      mc('What does the woman think of the new phone?', ['It is difficult to use.', 'It is too expensive.', 'It is not very different.'], 2, [m('So, is the new phone worth the money?'), f('It didn’t cost me much, actually, and it’s easy enough. To be honest, if you put it beside my old one, I doubt you could tell which is which.')]),
      mc('What does the speaker want people to do?', ['give money', 'give their time', 'give old clothes'], 1, [f('Thank you all for the coats and shoes. Our cupboards are full. We have also raised enough money to last until spring. What we are short of now is people. Even two hours a week would help.')]),
      { kind: 'match', title: 'Bốn người nói về cách học một ngôn ngữ. Mỗi người thích cách nào? Có hai ý thừa.', options: ['watching films', 'using an app', 'speaking with a friend', 'reading stories', 'taking a course', 'living abroad'], rows: [
        { label: 'Người 1', answer: 'taking a course', audio: [f('I tried to do it alone, and every time I gave up after a month. I need somebody to tell me what to do and to give me homework. Being in a room with ten others twice a week keeps me going.')] },
        { label: 'Người 2', answer: 'using an app', audio: [m('I’m on the train for forty minutes every day, so I get my phone out and do three or four short exercises. It counts how many days I’ve practised, and I’d hate to break the chain now.')] },
        { label: 'Người 3', answer: 'speaking with a friend', audio: [f('Grammar books send me to sleep. My neighbour comes from Spain, so on Sundays we have coffee. Half an hour in her language, half an hour in mine. I make mistakes, she laughs, and I remember.')] },
        { label: 'Người 4', answer: 'reading stories', audio: [m('People say you have to talk from day one, but I’m rather shy. I started with children’s books, one page a night. Now I’m on real novels, and I hardly ever need the dictionary.')] },
      ] },
      { kind: 'match', title: 'Nam và nữ nói về việc cấm ô tô ở trung tâm thành phố. Ai có ý kiến này?', options: ['Man', 'Woman', 'Both'], audio: cityTalk, rows: [
        { label: 'Shops will lose customers.', answer: 'Woman' },
        { label: 'The air will be cleaner.', answer: 'Both' },
        { label: 'Public transport is not ready.', answer: 'Man' },
        { label: 'Street events would be a good thing.', answer: 'Woman' },
      ] },
      mc('(Bài nói 1) What surprised the speaker most about sleeping at work?', ['She felt less tired.', 'She made fewer mistakes.', 'Her manager agreed.'], 1, nap, 'nap'),
      mc('(Bài nói 1) What is her opinion of companies that do not allow it?', ['They are losing money.', 'They are right to be careful.', 'They do not know the rules.'], 0, nap, 'nap'),
      mc('(Bài nói 2) How did the speaker feel about his visit?', ['disappointed', 'amused', 'proud'], 0, museum, 'museum'),
      mc('(Bài nói 2) What does he advise his friends to do?', ['go immediately', 'visit later', 'choose another museum'], 1, museum, 'museum'),
    ] },
    { skill: 'reading', minutes: 35, items: [
      mc('Hi Mai, I’m ___ the airport now.', ['at', 'on', 'to'], 0),
      mc('My flight is two hours ___.', ['last', 'late', 'slow'], 1),
      mc('Can you ___ the children from school?', ['bring up', 'pick up', 'look up'], 1),
      mc('There is some soup in the ___.', ['fridge', 'garden', 'bathroom'], 0),
      mc('I’ll ___ you when I land.', ['say', 'speak', 'call'], 2),
      { kind: 'order', title: 'Xếp câu 1: một người làm vườn', lead: 'When Rosa Lin was ten, her grandfather gave her a packet of tomato seeds.', sentences: ['She planted them in an old bucket and put it on the balcony.', 'To her surprise, that bucket produced more than forty tomatoes in its first summer.', 'Her neighbours asked how she had done it, so she began to give them advice.', 'Some of those neighbours later helped her to open a small garden shop.', 'Today the shop has five branches, and every customer still gets a free packet of seeds.'] },
      { kind: 'order', title: 'Xếp câu 2: đăng ký thẻ thư viện', lead: 'It is easy to become a member of the city library.', sentences: ['First, fill in the form on our website.', 'After you have sent it, you will receive an email with a number.', 'Bring this number and your identity card to the front desk.', 'The librarian will check them and take your photo.', 'Your card will then be ready in about five minutes.'] },
      { kind: 'match', title: 'Bốn người viết về việc sống không có mạng xã hội. Ai nói điều này?', intro: 'A. Linh: I closed all my accounts in January. The first week was awful, because I kept reaching for my phone. After that I started to sleep better, and I have read more books this year than in the last five. I do miss the photos of my nieces, though my sister now sends them by email.\n\nB. Peter: I run a small bakery, and nearly all my customers find me online. I would love to be free of it, but for me it is a tool, like an oven. I post for ten minutes in the morning and then I put the phone in a drawer.\n\nC. Amina: My friends decided to stop together for a month. It was a kind of game, and the first person to go back had to buy dinner. Nobody won, really. We all returned on the same day, but we do meet in person more often now.\n\nD. Tom: I have never had an account, so I cannot say what I am missing. People think it is a statement. It isn’t. I simply prefer the telephone. The only problem is that I hear about parties after they have happened.', options: ['Linh', 'Peter', 'Amina', 'Tom'], rows: [
        { label: 'needs social media for work', answer: 'Peter' },
        { label: 'is sometimes the last to hear news', answer: 'Tom' },
        { label: 'found the beginning difficult', answer: 'Linh' },
        { label: 'stopped as part of a group', answer: 'Amina' },
        { label: 'limits the time spent online each day', answer: 'Peter' },
        { label: 'did not stop for ever', answer: 'Amina' },
        { label: 'gets family pictures in another way', answer: 'Linh' },
      ] },
      { kind: 'match', title: 'Bài dài: The return of the night train. Chọn tiêu đề cho mỗi đoạn. Có một tiêu đề thừa.', options: [...reading4.map((x) => x[0]), 'Why high-speed trains are unpopular'], rows: reading4.map(([h, text], i) => ({ label: `${i + 1}. ${text}`, answer: h })) },
    ] },
    { skill: 'writing', minutes: 50, items: [
      { kind: 'write', id: 'w1a', q: 'Part 1. You want to join a walking club. What is your job?', min: 1, max: 5, style: 'short' },
      { kind: 'write', id: 'w1b', q: 'What do you do in your free time?', min: 1, max: 5, style: 'short' },
      { kind: 'write', id: 'w1c', q: 'How do you get to work?', min: 1, max: 5, style: 'short' },
      { kind: 'write', id: 'w1d', q: 'What is the weather like today?', min: 1, max: 5, style: 'short' },
      { kind: 'write', id: 'w1e', q: 'What time do you usually get up?', min: 1, max: 5, style: 'short' },
      { kind: 'write', id: 'w2', q: 'Part 2. Why do you want to join the walking club? (20–30 từ)', min: 20, max: 30 },
      { kind: 'write', id: 'w3a', q: 'Part 3. Hi! Welcome to the club. Where do you like to walk? (30–40 từ)', min: 30, max: 40 },
      { kind: 'write', id: 'w3b', q: 'My friends think walking is boring. What can I tell them? (30–40 từ)', min: 30, max: 40 },
      { kind: 'write', id: 'w3c', q: 'Do you think people walk less than in the past? (30–40 từ)', min: 30, max: 40 },
      { kind: 'write', id: 'w4a', q: 'Part 4. You received this email from the club: “Dear members, From next month we can organise only one walk each week, because two of our guides are leaving. We must choose between a short walk in the city on Wednesday evening and a long walk in the countryside on Sunday. Please tell us what you think. The Manager.”\n\nWrite an email to your friend, who is also a member. Say how you feel and what you think the club should do. (40–50 từ)', min: 40, max: 50, style: 'informal' },
      { kind: 'write', id: 'w4b', q: 'Write an email to the manager. Give your opinion, explain your choice and suggest a solution. (120–150 từ)', min: 120, max: 150, style: 'formal' },
    ] },
    { skill: 'speaking', minutes: 12, items: [
      { kind: 'speak', id: 's1a', q: 'Part 1. Please tell me about your home.', secs: 30 },
      { kind: 'speak', id: 's1b', q: 'What do you like to eat?', secs: 30 },
      { kind: 'speak', id: 's1c', q: 'What did you do last weekend?', secs: 30 },
      { kind: 'speak', id: 's2a', q: 'Part 2. Describe this picture.', photos: ['metro'], secs: 45 },
      { kind: 'speak', id: 's2b', q: 'Tell me about a time you had to travel in a crowded place.', photos: ['metro'], secs: 45 },
      { kind: 'speak', id: 's2c', q: 'How can cities make public transport better?', photos: ['metro'], secs: 45 },
      { kind: 'speak', id: 's3a', q: 'Part 3. Compare these two pictures.', photos: ['farm', 'laptops'], secs: 45 },
      { kind: 'speak', id: 's3b', q: 'What would be difficult about each of these jobs?', photos: ['farm', 'laptops'], secs: 45 },
      { kind: 'speak', id: 's3c', q: 'Which of these jobs will be more important in the future? Why?', photos: ['farm', 'laptops'], secs: 45 },
      { kind: 'speak', id: 's4', q: 'Part 4. Tell me about a time you tried something new.\nHow did you feel about it?\nWhy do some people prefer to do the same things every day?', prep: 60, secs: 120 },
    ] },
  ],
}

const p2 = P2_DRILL_SETS[0]
const p3 = P3_DRILL_SETS[0]
const gender = (h: 'female' | 'male') => h
const LEVEL: Test = {
  id: 'level',
  name: 'Đo năng lực',
  about: 'Khoảng 50 phút, đủ 5 phần. Làm trước để trang biết nên ưu tiên phần nào.',
  sections: [
    { skill: 'gv', minutes: 7, items: GRAMMAR_QUIZ.map((q) => ({ kind: 'mc', q: q.question, options: [...q.options], answer: q.correctIndex, note: q.explanation })) },
    { skill: 'listening', minutes: 14, items: [
      ...P1_DRILLS.map((d): Item => ({ kind: 'mc', q: d.question.replace(/^\d+\. /, ''), options: [...d.options], answer: d.correctIndex, audio: [d.id === 'p1-4' ? m(d.script) : f(d.script)], note: d.trapNote })),
      { kind: 'match', title: 'Bốn người nói về nơi họ chạy bộ. Có hai ý thừa.', options: p2.options, rows: p2.speakers.map((s, i) => ({ label: `Người ${i + 1}`, answer: s.correctOption, audio: [{ who: gender(s.voiceHint), text: s.script }] })) },
      { kind: 'match', title: 'Nam và nữ nói về trồng rau trong thành phố. Ai có ý kiến này?', options: ['Man', 'Woman', 'Both'], audio: p3.dialogue.map((d) => ({ who: d.speaker === 'Man' ? 'male' : 'female', text: d.text })), rows: p3.statements.map((s) => ({ label: s.text.replace(/^\d+\. /, ''), answer: s.answer })) },
      ...P4_DRILL_SETS.flatMap((d): Item[] => {
        const audio = [d.id === 'q16-break' ? m(`${d.scriptFirstHalf} ${d.scriptSecondHalf}`) : f(`${d.scriptFirstHalf} ${d.scriptSecondHalf}`)]
        return [d.q1, d.q2].map((q) => ({ kind: 'mc', q: q.question.replace(/^Q\d \(.*?\): /, ''), options: [...q.options], answer: q.correctIndex, audio, audioId: d.id, note: q.explanation }))
      }),
    ] },
    { skill: 'reading', minutes: 12, items: [
      { kind: 'order', title: 'Xếp câu: một quán cà phê', lead: 'Two years ago, Hana lost her job in a bank.', sentences: ['Instead of looking for another one, she decided to follow an old dream.', 'That dream was to open a café where people could borrow books.', 'She found a small, empty shop near the river and painted it herself.', 'When it opened, only six customers came on the first day.', 'Now there is often a queue outside, and she has hired three people.'] },
      { kind: 'match', title: 'Ai nói điều này về việc làm ở nhà?', intro: 'A. Duc: I save two hours a day because I don’t travel. My children love it, but I have to lock the door when I have a meeting.\n\nB. Sara: I tried it for a year and felt lonely. I am back in the office now, and I am glad to hear other voices.\n\nC. Ken: My company lets me choose. I stay at home when I need to write, and I go in when I need ideas.\n\nD. Mia: I moved to a village because my job is online. The internet is slow, but my rent is half what it was.', options: ['Duc', 'Sara', 'Ken', 'Mia'], rows: [
        { label: 'pays less for housing', answer: 'Mia' }, { label: 'missed other people', answer: 'Sara' }, { label: 'is sometimes disturbed by family', answer: 'Duc' }, { label: 'decides according to the task', answer: 'Ken' }, { label: 'no longer works at home', answer: 'Sara' }] },
      { kind: 'match', title: 'Chọn tiêu đề cho mỗi đoạn. Có một tiêu đề thừa.', options: ['An unexpected side effect', 'A simple idea', 'Not suitable everywhere', 'Who pays for it', 'How it spread'], rows: [
        { label: '1. In 2009 a teacher in a small Danish town put a wooden box on her fence. Inside were ten books and a note: take one, leave one. She wanted only to empty her shelves.', answer: 'A simple idea' },
        { label: '2. A neighbour copied her, then a school. Someone put a photo online, and within three years there were boxes in more than forty countries, each built by a person who had never met the teacher.', answer: 'How it spread' },
        { label: '3. The surprise was not that people read more. It was that they stopped to talk. In several streets, residents who had lived side by side for years learned each other’s names while looking for a novel.', answer: 'An unexpected side effect' },
        { label: '4. There have been failures. In rainy areas the books were ruined, and in busy city centres some boxes were emptied overnight. The idea seems to work best where people pass on foot and stay for a long time.', answer: 'Not suitable everywhere' }] },
    ] },
    { skill: 'writing', minutes: 12, items: [
      { kind: 'write', id: 'l3', q: 'Reply in a club chat room: Is it better to exercise alone or with other people? (30–40 từ)', min: 30, max: 40 },
      { kind: 'write', id: 'l4', q: 'Your sports club has sent this email: “Dear members, The price of membership will go up by 30% next month, because our costs are higher. We are sorry. Please tell us what you think. The Manager.”\n\nWrite an email to the manager. (120–150 từ)', min: 120, max: 150, style: 'formal' },
    ] },
    { skill: 'speaking', minutes: 6, items: [
      { kind: 'speak', id: 'ls1', q: 'What do you do to relax?', secs: 30 },
      { kind: 'speak', id: 'ls2', q: 'Describe this picture.', photos: ['market'], secs: 45 },
      { kind: 'speak', id: 'ls4', q: 'Tell me about a time you had to work very hard.\nHow did you feel about it?\nIs hard work always the key to success?', prep: 60, secs: 120 },
    ] },
  ],
}
export const TESTS: Test[] = [LEVEL, MOCK]
