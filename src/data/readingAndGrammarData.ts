export interface ReadingPartRule {
  part: string
  format: string
  timeBudget: string
  mnemonic: string
  warningDec2026: string
}

export const READING_RULES: ReadingPartRule[] = [
  {
    part: 'Part 1: Điền 5 từ vào chỗ trống',
    format: 'Đoạn email ngắn đời thường, chọn 1 trong 3 từ dễ (A1–A2).',
    timeBudget: '3 phút',
    mnemonic: 'Đọc lướt cụm từ trước & sau chỗ trống → check nghĩa & cụm cố định (attend meetings, take a break, on Friday).',
    warningDec2026: 'Dễ lấy trọn điểm — làm nhanh nhưng đọc kỹ giới từ in/on/at và thì động từ.',
  },
  {
    part: 'Part 2 & Part 3: Sắp xếp 2 đoạn văn (5 câu/đoạn)',
    format: 'Cho câu 0 làm mẫu, sắp xếp 5 câu còn lại thành mạch truyện/quy trình logic.',
    timeBudget: '8 phút (4p/đoạn)',
    mnemonic: 'BỘ 3 DẤU HIỆU NỐI: (1) Thời gian: First → Next → Then → After that → Finally/Now; (2) Đại từ: Danh từ xuất hiện trước → He/She/They/This/That/These nối ngay sau; (3) Mạo từ: a/an (lần đầu) → the (lần hai).',
    warningDec2026: 'HOT T12/2026: Films, History of Transportation, New Coffee Shop, Famous Singer, Library Card, Finding Hotel.',
  },
  {
    part: 'Part 4: Nối quan điểm 4 người (A–B–C–D) với 7 câu hỏi',
    format: '4 đoạn ngắn về cùng 1 chủ đề, trả lời "Who thinks...?" (7 câu).',
    timeBudget: '10 phút',
    mnemonic: 'Đọc 7 câu hỏi gạch từ khóa TRƯỚC → Đọc trọn Người A chốt hết các câu của A → Tiếp B → C → D. Không nhảy qua nhảy lại gây rối mắt!',
    warningDec2026: 'T12/2026 có nhiều bài mới (Healthy Diet, Job Interview, Public Transport) bên cạnh Music Festival, Childhood Games. Luôn đọc ý paraphrase!',
  },
  {
    part: 'Part 5: Nối 7 tiêu đề (Matching Headings)',
    format: '7 đoạn văn + 8 tiêu đề (dư 1 tiêu đề nhiễu). Đây là phần quyết định B2/C1!',
    timeBudget: '14 phút',
    mnemonic: 'ĐỌC CÂU ĐẦU + CÂU CUỐI mỗi đoạn → Tự tóm 1 cụm ý chính trong đầu → Tìm tiêu đề đồng nghĩa (paraphrase). Làm đoạn dễ/ngắn trước để loại trừ!',
    warningDec2026: 'CẢNH BÁO ĐỎ T12/2026: British Council ĐẢO THỨ TỰ đoạn văn ở Four-Day Workweek & Mountain Summits! Phải luyện chế độ Xáo Trộn bên dưới, tuyệt đối không học vẹt A-B-C-D!',
  },
]

export interface OrderingDrill {
  id: string
  title: string
  hotBadge: string
  leadSentence: string
  // Ordered correctly from 1 to 5
  correctOrder: { id: string; text: string; clue: string }[]
}

export const ORDERING_DRILLS: OrderingDrill[] = [
  {
    id: 'ord-films',
    title: 'Films (Lịch sử điện ảnh)',
    hotBadge: '🔥 Siêu HOT 2026 (9+ ca)',
    leadSentence: '0. The first film was shown in 1895 in Paris, France.',
    correctOrder: [
      { id: 'f1', text: 'Old movies were very different from today’s movies.', clue: 'Mở ý chung so sánh phim cũ vs phim nay sau câu 0.' },
      { id: 'f2', text: 'That’s because the movies were only in black and white, and sometimes without sound.', clue: '"That’s because" giải thích trực tiếp cho "very different".' },
      { id: 'f3', text: 'Not only did these technological limitations exist, the movies were also low budget.', clue: '"these technological limitations" nối trực tiếp "black and white / without sound".' },
      { id: 'f4', text: 'Due to the lack of money, actors also had few opportunities to earn money through acting.', clue: '"the lack of money" nối trực tiếp "low budget".' },
      { id: 'f5', text: 'Now things have changed, actors and filmmakers can earn millions of dollars from film production.', clue: '"Now things have changed" chốt đối lập quá khứ → hiện tại.' },
    ],
  },
  {
    id: 'ord-report',
    title: 'How to Submit a Report (Quy trình nộp bài)',
    hotBadge: '🔥 Kho đề Edulife',
    leadSentence: '0. Follow these simple steps to complete your assignment.',
    correctOrder: [
      { id: 'r1', text: 'Before you start to write your report, you should look at websites for the information you need.', clue: '"Before you start" luôn mở đầu quy trình.' },
      { id: 'r2', text: 'Remember to save links to websites and include them in your report.', clue: '"links to websites" nối trực tiếp "look at websites".' },
      { id: 'r3', text: 'You should also include a list of books that you use for reference.', clue: '"also include" bổ sung ngay sau "include them".' },
      { id: 'r4', text: 'When you have finished your report, correct all the mistakes.', clue: '"When you have finished" đánh dấu bước kiểm tra lỗi.' },
      { id: 'r5', text: 'After you make the corrections, send your report by email.', clue: '"After you make the corrections" nối trực tiếp "correct all the mistakes".' },
    ],
  },
  {
    id: 'ord-transport',
    title: 'The History of Transportation (Lịch sử giao thông)',
    hotBadge: '🔥 HOT 20/12/2026',
    leadSentence: '0. People have always looked for faster ways to travel from place to place.',
    correctOrder: [
      { id: 't1', text: 'In ancient times, walking and riding horses were the only options for covering long distances.', clue: 'Mốc thời gian xa nhất: "In ancient times".' },
      { id: 't2', text: 'Later, the invention of the wheel made it possible to build carts pulled by animals.', clue: '"Later" + nối tiếp động vật kéo xe.' },
      { id: 't3', text: 'During the 19th century, steam engines completely transformed travel by introducing trains and steamships.', clue: 'Mốc thế kỷ 19: "During the 19th century".' },
      { id: 't4', text: 'This breakthrough allowed both passengers and heavy goods to cross continents in days instead of months.', clue: '"This breakthrough" thay cho "steam engines".' },
      { id: 't5', text: 'Today, modern airplanes and high-speed rail connect almost every corner of the globe.', clue: '"Today" chốt mạch thời gian hiện tại.' },
    ],
  },
]

export interface HeadingPassage {
  id: string
  title: string
  hotBadge: string
  distractorHeading: string
  paragraphs: {
    id: string
    text: string
    correctHeading: string
    keyClue: string
  }[]
}

export const HEADING_PASSAGES: HeadingPassage[] = [
  {
    id: 'head-four-day',
    title: 'The Arrival of the Four-Day Workweek',
    hotBadge: '🔥 #1 HOT T12/2026 (Từ kho Edulife + Review)',
    distractorHeading: 'A rapid increase in company profits worldwide',
    paragraphs: [
      {
        id: 'fd-1',
        text: 'For many decades, working five or even six days a week was seen as the norm. About 100 years ago, Henry Ford proposed giving workers Saturday and Sunday off with full pay. However, with modern technology and a greater focus on work-life balance, that lifestyle is becoming less relevant.',
        correctHeading: 'A way of life now out of date',
        keyClue: 'for many decades... becoming less relevant = lối sống nay đã lỗi thời.',
      },
      {
        id: 'fd-2',
        text: 'Supporters of the four-day workweek argue that employees feel more satisfied, relaxed, and motivated. Having an extra day off improves mental health, lets them care for family, and boosts productivity when they return to work.',
        correctHeading: 'Benefits for employees',
        keyClue: 'satisfied, relaxed, improves mental health, boosts productivity = lợi ích cho nhân viên.',
      },
      {
        id: 'fd-3',
        text: 'Businesses in the service or retail sectors may struggle to maintain continuous operations with reduced staffing. To compensate, they may have to hire more people, leading to increased costs in salaries, training, and management.',
        correctHeading: 'Undesirable financial consequences',
        keyClue: 'increased costs in salaries, training = hệ quả tài chính không mong muốn.',
      },
      {
        id: 'fd-4',
        text: 'A shortened workweek does not always bring relief. Many employees worry that the workload will be compressed into shorter hours, increasing psychological and physical pressure and making work efficiency decline.',
        correctHeading: 'Unforeseen challenges for employees',
        keyClue: 'workload compressed, psychological pressure = thách thức khó lường cho nhân viên.',
      },
      {
        id: 'fd-5',
        text: 'One of the biggest barriers is the stability of long-standing habits. The five-day structure is closely linked to schools, government agencies, and entertainment centers, so adjusting the entire system faces wide opposition.',
        correctHeading: 'Difficult to change old habits',
        keyClue: 'stability of long-standing habits... adjusting faces opposition = khó đổi thói quen cũ.',
      },
      {
        id: 'fd-6',
        text: 'While office workers may benefit, professions requiring physical presence such as police, firefighters, or emergency services cannot simply cut working days. This could widen the gap between occupational classes.',
        correctHeading: 'Unfair for employees',
        keyClue: 'widen the gap between occupational classes = thiếu công bằng giữa các nhóm lao động.',
      },
      {
        id: 'fd-7',
        text: 'Given these difficulties, experts suggest more flexible approaches instead of shortening the week, such as remote working, job sharing, or flexible working hours to achieve work-life balance smoothly.',
        correctHeading: 'Alternative solutions worth considering',
        keyClue: 'more flexible approaches: remote working, job sharing = giải pháp thay thế đáng cân nhắc.',
      },
    ],
  },
  {
    id: 'head-mountains',
    title: 'Mountain Summits (Chinh phục đỉnh núi)',
    hotBadge: '🔥 #1 HOT 20/12/2026 (Từ kho Edulife)',
    distractorHeading: 'The environmental damage caused by ski resorts',
    paragraphs: [
      {
        id: 'mt-1',
        text: 'The term "mountain" has evolved over time. Before the 19th century, people were shy about conquering mountains. Today, with technology, mountains symbolize challenges to overcome or destinations for adventure.',
        correctHeading: 'Changing the perspective towards mountain',
        keyClue: 'evolved over time... before 19th century vs today = thay đổi góc nhìn về núi.',
      },
      {
        id: 'mt-2',
        text: 'Climbing a mountain leads to a profound sense of accomplishment — conquering personal fears, pushing limits, and triggering adrenaline like other extreme sports.',
        correctHeading: 'Unique sense of achievement',
        keyClue: 'profound sense of accomplishment = cảm giác thành tựu độc đáo.',
      },
      {
        id: 'mt-3',
        text: 'In today’s digital age, climbing is frequently documented on social media, turning personal milestones into public spectacles that inspire others while raising questions about authenticity.',
        correctHeading: 'Publicity of achievement',
        keyClue: 'documented on social media... public spectacles = công khai thành tích.',
      },
      {
        id: 'mt-4',
        text: 'Some climbers focus more on taking photos for social media than respecting nature. Long lines form near summits as people ignore weather warnings, leading to serious accidents where personal image outweighs safety.',
        correctHeading: 'Misguided priorities',
        keyClue: 'personal image valued more than safety = ưu tiên sai lệch.',
      },
      {
        id: 'mt-5',
        text: 'Engaging in extreme mountain climbing can forge strong bonds, yet it may also create risky situations where participants prioritize adrenaline over safety together.',
        correctHeading: 'Worrying connections',
        keyClue: 'forge bonds... yet prioritize adrenaline over safety = mối liên kết đáng lo ngại.',
      },
      {
        id: 'mt-6',
        text: 'Shared experiences in challenging mountain environments deepen intimacy. Couples or friends who navigate climbs together find their bonds strengthened through mutual support.',
        correctHeading: 'Intimate relationships',
        keyClue: 'deepen intimacy... couples or friends strengthened = mối quan hệ gắn kết sâu sắc.',
      },
      {
        id: 'mt-7',
        text: 'While adventure is thrilling, there is growing recognition of the importance of stability. Balancing adventure with security prompts people to reflect on long-term goals.',
        correctHeading: 'Focus on stability',
        keyClue: 'importance of stability... balancing adventure with security = chú trọng sự ổn định.',
      },
    ],
  },
  {
    id: 'head-women-math',
    title: 'Women Mathematicians (Nữ toán học)',
    hotBadge: '🔥 Siêu HOT 2026 (9+ ca · Kho Edulife)',
    distractorHeading: 'Why fewer students choose pure mathematics today',
    paragraphs: [
      {
        id: 'wm-1',
        text: 'In 2014, Maryam Mirzakhani became the first woman in 70 years to win the Fields Medal. For centuries, women’s mathematical achievements were omitted from historical records or erased.',
        correctHeading: 'Gender obscures achievements',
        keyClue: 'omitted from historical records / erasure = giới tính che khuất thành tựu.',
      },
      {
        id: 'wm-2',
        text: 'Largely self-taught despite obstacles, Sophie Germain made major contributions to number theory and won the prestigious Paris Academy of Sciences prize in 1816 — a turning point acknowledging women in science.',
        correctHeading: 'Acknowledging achievement of a pioneer',
        keyClue: 'first woman to win... turning point in acknowledgment = ghi nhận người tiên phong.',
      },
      {
        id: 'wm-3',
        text: 'Maria Agnesi wrote a landmark calculus textbook, yet her curve was mistranslated and credit for aspects of her work was later attributed to male mathematicians who built upon her ideas.',
        correctHeading: 'Men unfairly credited',
        keyClue: 'credit attributed to male mathematicians = nam giới được ghi công bất công.',
      },
      {
        id: 'wm-4',
        text: 'Millicent Fawcett delivered a lecture on Newton at just 19 and spent decades advocating for women’s education and suffrage, demonstrating lifelong intellectual capability.',
        correctHeading: 'A long career showing exceptional ability',
        keyClue: 'at 19... over the decades... exceptional capabilities = sự nghiệp dài thể hiện năng lực xuất chúng.',
      },
      {
        id: 'wm-5',
        text: 'Calling female mathematicians "women geniuses" or "female prodigies" may unintentionally imply that excellence is rare among women rather than the result of hard work.',
        correctHeading: 'Labels can change perspective on people',
        keyClue: 'gender label... unintentionally reinforce = nhãn dán làm thay đổi cách nhìn.',
      },
      {
        id: 'wm-6',
        text: 'To address gender imbalance, universities now run outreach programs, female scholarships, and STEM mentorship to create equal opportunities.',
        correctHeading: 'Attempting to create a gender balance',
        keyClue: 'address gender imbalance... scholarships & mentorship = nỗ lực cân bằng giới.',
      },
      {
        id: 'wm-7',
        text: 'Standardized admission criteria can ignore diverse paths faced by women balancing academic and societal expectations. A one-size-fits-all approach may not foster true equity.',
        correctHeading: 'Uniformity is not always an advantage',
        keyClue: 'one-size-fits-all / uniform methods = sự đồng nhất không phải lúc nào cũng tốt.',
      },
    ],
  },
]

export interface GrammarTopic {
  title: string
  rule: string
  signalWords: string
  example: string
}

export const GRAMMAR_CHEATSHEET: GrammarTopic[] = [
  {
    title: '1. Các Thì Cốt Lõi (Tenses)',
    rule: 'HTĐ (thói quen/lịch) · HTTD (đang xảy ra) · QKĐ (có mốc thời gian rõ) · HTHT (không rõ thời gian / kéo dài đến hiện tại) · QKHT (xảy ra trước 1 hành động QKĐ).',
    signalWords: 'HTHT: since, for, just, already, yet, recently, so far · QKĐ: yesterday, ago, last..., in 1990 · QKHT: before + QKĐ, by the time.',
    example: 'I have lived in HCMC since 2017. / Before I went to bed, I had finished my report.',
  },
  {
    title: '2. Loại từ (Noun – Adj – Adv)',
    rule: 'a/an/the/my + (Adv) + Adj + N · be/feel/look/seem/become + Adj · V thường + Adv (đuôi -ly).',
    signalWords: 'Đuôi N: -tion, -ment, -ness, -ity · Đuôi Adj: -ful, -less, -ous, -ive, -al · Đuôi Adv: -ly.',
    example: 'She speaks English fluently (V + Adv). / It was an extremely challenging task (Adv + Adj + N).',
  },
  {
    title: '3. V1 / to V / V-ing',
    rule: 'Sau giới từ (in/on/at/of/about/before/after) + V-ing · enjoy/avoid/suggest/consider/mind/spend time + V-ing · decide/want/plan/hope/agree/manage + to V · modal (should/must/can/would) + V1.',
    signalWords: 'look forward to + V-ing · be used to + V-ing (quen với) ≠ used to + V1 (đã từng).',
    example: 'I look forward to hearing from you. / We should consider installing soundproof panels.',
  },
  {
    title: '4. Mệnh đề Quan hệ (Relative Clauses)',
    rule: 'Who (người, S) · Whom (người, O) · Which (vật) · Whose (+ N, sở hữu) · Where (nơi chốn + S V) · That (KHÔNG đứng sau dấu phẩy hoặc giới từ!).',
    signalWords: 'Rút gọn: Chủ động → V-ing · Bị động → V3/ed.',
    example: 'The park where I jog every morning is very peaceful. / The book written by him became a bestseller.',
  },
  {
    title: '5. Hòa hợp Chủ ngữ – Động từ (S–V)',
    rule: 'Each/Every/Everyone/Nobody/V-ing đầu câu + V số ít · The number of + N nhiều + V ít ≠ A number of + N nhiều + V nhiều · Neither A nor B / Either A or B chia theo B.',
    signalWords: 'S1 + as well as / together with / with + S2 → chia theo S1!',
    example: 'Every student has to take the test. / A number of members are attending the meeting.',
  },
  {
    title: '6. So sánh (Comparison)',
    rule: 'Bằng: as + adj/adv + as · Hơn: -er / more ... than · Nhất: the -est / the most ... · Càng... càng: The + so sánh hơn + S V, the + so sánh hơn + S V.',
    signalWords: 'Nhấn mạnh so sánh hơn dùng: much / far / a lot (KHÔNG dùng "very" trước so sánh hơn!).',
    example: 'The more you practice, the more confident you become.',
  },
  {
    title: '7. Câu Điều kiện (If) & Wish',
    rule: 'Loại 1 (có thật): If + HTĐ, will + V1 · Loại 2 (không có thật hiện tại): If + QKĐ (were), would + V1 · Loại 3 (không có thật quá khứ): If + had V3, would have V3.',
    signalWords: 'Wish hiện tại → QKĐ (were) · Wish quá khứ → had V3 · Unless = If... not.',
    example: 'If I were you, I would talk to the manager. / Unless it rains, we will go jogging.',
  },
  {
    title: '8. Giới từ & Liên từ Hay Bẫy',
    rule: 'IN (tháng/năm/mùa/buổi/thành phố) · ON (ngày/thứ/cuối tuần Mỹ) · AT (giờ/at night/at the weekend Anh) · Because / Although + S V ≠ Because of / Despite / In spite of + N/V-ing.',
    signalWords: 'interested IN · good AT · depend ON · afraid OF · responsible FOR · focus ON.',
    example: 'Despite the heavy rain, they enjoyed the concert. / Although it rained heavily, they enjoyed it.',
  },
  {
    title: '9. Collocations & Từ đồng nghĩa Vàng (Vocab)',
    rule: 'APTIS Vocab hỏi 4 dạng: Đồng nghĩa (Synonym), Định nghĩa, Điền từ vào câu, và Ghép cặp (Collocation).',
    signalWords: 'make a decision/mistake/effort · do homework/exercise/research · take a break/risk/part in · heavy rain · strong coffee · high standard.',
    example: 'crucial = vital/essential · huge = enormous · reduce = decrease · anxious = worried.',
  },
]

export interface GrammarQuizQuestion {
  id: string
  type: 'Grammar' | 'Vocabulary'
  question: string
  options: [string, string, string]
  correctIndex: number
  explanation: string
}

export const GRAMMAR_QUIZ: GrammarQuizQuestion[] = [
  {
    id: 'gq-1',
    type: 'Grammar',
    question: 'Before she moved to Hanoi, she _____ in Da Nang for five years.',
    options: ['has lived', 'had lived', 'was living'],
    correctIndex: 1,
    explanation: 'Hành động xảy ra trước một hành động khác trong quá khứ ("Before she moved") → Quá khứ hoàn thành (had + V3).',
  },
  {
    id: 'gq-2',
    type: 'Grammar',
    question: 'I look forward to _____ from you at your earliest convenience.',
    options: ['hear', 'hearing', 'heard'],
    correctIndex: 1,
    explanation: 'Cụm cố định trong Email Formal Writing Part 4: "look forward to + V-ing".',
  },
  {
    id: 'gq-3',
    type: 'Grammar',
    question: '_____ the heavy traffic, we still arrived at the exam center on time.',
    options: ['Although', 'Despite', 'However'],
    correctIndex: 1,
    explanation: '"the heavy traffic" là cụm danh từ → dùng Despite (hoặc In spite of). Although phải đi với mệnh đề (S + V).',
  },
  {
    id: 'gq-4',
    type: 'Grammar',
    question: 'If I _____ you, I would practice Listening in short 7-minute sprints.',
    options: ['am', 'was', 'were'],
    correctIndex: 2,
    explanation: 'Câu điều kiện loại 2 đưa lời khuyên: "If I were you, I would + V1".',
  },
  {
    id: 'gq-5',
    type: 'Grammar',
    question: 'The club manager, together with two assistants, _____ organizing the book fair.',
    options: ['is', 'are', 'were'],
    correctIndex: 0,
    explanation: 'S1 + together with + S2 → động từ chia theo S1 ("The club manager" số ít → is).',
  },
  {
    id: 'gq-6',
    type: 'Grammar',
    question: 'This is the quiet café _____ I usually read books on Sunday mornings.',
    options: ['which', 'where', 'that'],
    correctIndex: 1,
    explanation: 'Chỉ nơi chốn có đủ S + V ("I usually read books") phía sau → dùng where (= in which).',
  },
  {
    id: 'gq-7',
    type: 'Grammar',
    question: 'We should consider _____ soundproof glass to stop the noise complaints.',
    options: ['install', 'to install', 'installing'],
    correctIndex: 2,
    explanation: 'Động từ "consider" luôn đi với V-ing (cực hay dùng trong Writing Part 4!).',
  },
  {
    id: 'gq-8',
    type: 'Grammar',
    question: 'The earlier we leave, _____ we will arrive at the beach.',
    options: ['the sooner', 'sooner', 'the soonest'],
    correctIndex: 0,
    explanation: 'Cấu trúc so sánh càng... càng: "The + so sánh hơn..., the + so sánh hơn...".',
  },
  {
    id: 'gq-9',
    type: 'Grammar',
    question: 'He used to _____ late every night, but now he is used to _____ up at 6 AM.',
    options: ['staying / wake', 'stay / waking', 'stay / wake'],
    correctIndex: 1,
    explanation: 'used to + V1 (thói quen cũ) ≠ be used to + V-ing (đã quen với việc gì ở hiện tại).',
  },
  {
    id: 'gq-10',
    type: 'Grammar',
    question: '_____ you finish your homework early, you won’t be able to join the movie night.',
    options: ['Unless', 'If', 'When'],
    correctIndex: 0,
    explanation: 'Unless = If... not (Trừ khi bạn làm xong sớm, bạn sẽ không thể tham gia).',
  },
  {
    id: 'gq-11',
    type: 'Vocabulary',
    question: 'Choose the closest synonym for "essential":',
    options: ['optional', 'crucial', 'ordinary'],
    correctIndex: 1,
    explanation: 'essential = crucial = vital (thiết yếu, cực kỳ quan trọng).',
  },
  {
    id: 'gq-12',
    type: 'Vocabulary',
    question: 'Which verb collocates naturally with "an effort" and "a decision"?',
    options: ['do', 'make', 'take'],
    correctIndex: 1,
    explanation: 'Collocation chuẩn: make an effort, make a decision, make a mistake, make a difference.',
  },
  {
    id: 'gq-13',
    type: 'Vocabulary',
    question: 'Choose the closest synonym for "relieve" (stress):',
    options: ['reduce', 'increase', 'ignore'],
    correctIndex: 0,
    explanation: 'relieve stress = reduce / ease stress (giảm căng thẳng).',
  },
  {
    id: 'gq-14',
    type: 'Vocabulary',
    question: 'Which word means "feeling worried and nervous about something uncertain"?',
    options: ['fulfilled', 'anxious', 'delighted'],
    correctIndex: 1,
    explanation: 'anxious = worried / nervous (lo âu, bồn chồn — từ khóa vàng Speaking Part 4).',
  },
  {
    id: 'gq-15',
    type: 'Vocabulary',
    question: 'We had to _____ the concert until next Saturday due to bad weather.',
    options: ['postpone', 'attend', 'achieve'],
    correctIndex: 0,
    explanation: 'postpone = put off (trì hoãn, dời lịch).',
  },
]
