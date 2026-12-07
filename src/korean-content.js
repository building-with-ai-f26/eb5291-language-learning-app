// Keep the answer first in choice data. The exercise shuffles choices before showing them.
const choice = (prompt, answer, alternatives, explanation) => ({
  prompt, answer, alternatives, explanation,
});
const order = (prompt, tiles, explanation, punctuation = '.') => ({
  prompt, tiles, explanation, punctuation,
});

const hangulMore = [
  {
    title: 'Combine two vowel shapes',
    rule: 'A combined vowel can reach below and to the right of the first consonant. In 와, write ㅇ first, then ㅗ underneath and ㅏ to the right. Say the two parts of ㅘ together in one beat. Several written vowels sound alike in everyday speech, so use the shape and spelling as well as the sound to recognize them.',
    examples: [
      ['사과', 'apple', '과 fits ㄱ and ㅘ into one block. The vowel spans the bottom and right of ㄱ.'],
      ['거울', 'mirror', 'Read 거 and 울 as two blocks. Compare with 워, which combines ㅜ and ㅓ in one block.'],
    ],
    practice: [
      choice('Which block combines initial ㅇ with ㅘ?', '와', ['워', '오'], 'ㅘ combines ㅗ and ㅏ. Together with silent ㅇ, it forms 와.'),
      choice('How many syllable blocks are in 사과?', '2', ['1', '3'], 'There are two blocks, 사 and 과. The combined vowel in 과 is part of one syllable.'),
    ],
    quiz: choice('Which vowel is in 궈?', 'ㅝ', ['ㅘ', 'ㅚ'], 'ㅝ combines ㅜ and ㅓ.'),
  },
  {
    title: 'Hear plain, airy, and tense consonants',
    rule: 'Compare ㄱ, ㅋ, and ㄲ with the same vowel. ㅋ has a noticeable puff of air and ㄲ has a tighter release with little air. ㄱ is the plain member of the set and may sound different at the start of a word and between vowels. Try holding a hand in front of your mouth as you say 카 and 까.',
    examples: [
      ['자, 차, 짜', 'Three contrasting practice syllables', 'Hold the vowel steady. Compare plain ㅈ, aspirated ㅊ, and tense ㅉ.'],
      ['바, 파, 빠', 'Three contrasting practice syllables', 'All three start with closed lips. Listen for the greater puff of air in 파.'],
    ],
    practice: [
      choice('Which practice syllable begins with an airy ㅋ?', '카', ['가', '까'], 'The extra horizontal line distinguishes ㅋ from ㄱ.'),
      choice('Which practice syllable begins with a tense consonant?', '따', ['다', '타'], 'ㄸ is the tense consonant. ㄷ is plain and ㅌ is aspirated.'),
    ],
    quiz: choice('Which letter starts 짜?', 'ㅉ', ['ㅈ', 'ㅊ'], 'The doubled shape ㅉ represents the tense consonant.'),
  },
  {
    title: 'Link final consonants to vowels',
    rule: 'When the next syllable starts with silent ㅇ, a single final consonant often carries over into the following vowel in speech. Keep the original spelling. Some consonants and combinations follow additional sound rules, so listen to the whole word.',
    examples: [
      ['음악', 'music', 'The final ㅁ in 음 links to the following 아 sound. It sounds like 으막.'],
      ['먹어요', 'I eat.', 'The final ㄱ in 먹 links to the following 어 sound. It sounds like 머거요.'],
    ],
    practice: [
      choice('Which consonant links forward in 음악?', 'ㅁ', ['ㅇ', 'ㄱ'], 'The ㅁ at the end of 음 is followed by a syllable starting with silent ㅇ.'),
      choice('Which is the spelling of “I eat”?', '먹어요', ['머거요', '먹어오'], 'Keep 먹 in the spelling even when its final ㄱ links in speech.'),
    ],
    quiz: choice('What does the first ㅇ in 음악 do?', 'It holds the vowel position silently.', ['It sounds like ng.', 'It joins the previous syllable.'], '음 begins with a vowel sound. Its first ㅇ is silent.'),
  },
];

const foundationsMore = [
  {
    title: 'Set a topic or point out the subject',
    pattern: '은/는 · 이/가',
    rule: 'Use 은/는 to set the topic or contrast it with something else. Use 이/가 to mark the subject, often when identifying who or what fits the statement. After a consonant use 은 or 이. After a vowel use 는 or 가.',
    examples: [
      ['저는 배가 고파요.', 'I’m hungry.', '저는 sets the speaker as the topic. 배가 marks the subject of 고파요.'],
      ['누가 왔어요? 민지가 왔어요.', 'Who came? Minji came.', '민지가 identifies who came. Use 가 after the vowel in 민지.'],
    ],
    practice: [
      choice('Which topic marker attaches to 책?', '은', ['는', '가'], '책 ends in ㄱ, so attach 은.'),
      choice('Complete the answer to “Who came?”: 친구___ 왔어요.', '가', ['이', '를'], 'The subject 친구 ends in a vowel, so attach 가.'),
    ],
    quiz: choice('Complete “Minji came” when identifying who arrived: 민지___ 왔어요.', '가', ['이', '를'], '가 marks the subject after the vowel in 민지.'),
  },
  {
    title: 'Describe people and things',
    pattern: '크다 → 커요 · 큰 집',
    rule: 'Korean descriptive verbs can end a sentence without a separate word for “is”. To put a description before a noun, many stems take -(으)ㄴ. A consonant-ending stem takes 은, and a vowel-ending stem normally takes ㄴ.',
    examples: [
      ['가방이 작아요.', 'The bag is small.', '작아요 is the predicate, so there is no separate “is”.'],
      ['작은 가방이 있어요.', 'There’s a small bag.', '작 ends with a consonant, so add 은 before the noun 가방.'],
    ],
    practice: [
      choice('Complete “a big house”: ___ 집.', '큰', ['커요', '크다'], '크다 uses 큰 directly before a noun.'),
      choice('Which word finishes “The room is small”: 방이 ___?', '작아요', ['작은', '작은 방'], 'An ending such as 아요 makes 작아요 the predicate.'),
    ],
    quiz: choice('Which phrase means “a small room”?', '작은 방', ['방이 작아요', '방이 커요'], '작은 modifies 방 directly.'),
  },
  {
    title: 'Say where something is',
    pattern: '옆에 · 앞에 · 뒤에',
    rule: 'Put the reference place first, then a position word and the particle 에. Use 옆에 for next to, 앞에 for in front of, and 뒤에 for behind. Finish with 있어요 to say something is there.',
    examples: [
      ['학교 옆에 공원이 있어요.', 'There’s a park next to the school.', '학교 is the reference point. 옆에 locates the park.'],
      ['책이 의자 아래에 있어요.', 'The book is under the chair.', '의자 comes before 아래에, the location meaning “under”.'],
    ],
    practice: [
      choice('Which phrase means “behind the bank”?', '은행 뒤에', ['은행 앞에', '은행 옆에'], '뒤에 means behind, and 은행 is the reference point.'),
      order('Build “There’s a cat under the desk.” Start with the location.', ['책상', '아래에', '고양이가', '있어요'], '책상 아래에 gives the location. 고양이가 identifies what is there.'),
    ],
    quiz: choice('Complete “The bus stop is in front of the library”: 버스 정류장이 도서관 ___ 있어요.', '앞에', ['옆에', '뒤에'], '앞에 means in front of.'),
  },
];

const everydayMore = [
  {
    title: 'Ask who, where, and when',
    pattern: '누구 · 어디 · 언제',
    rule: 'A question word normally stays where its answer would go. Use 누구 for who, 어디 for where, and 언제 for when. Attach the particle the answer would take, as in 어디에 for a destination.',
    examples: [
      ['어디에 가요?', 'Where are you going?', '어디 takes 에 because 가요 asks about the destination.'],
      ['언제 출발해요?', 'When are you leaving?', '언제 takes the place that a time expression would occupy.'],
    ],
    practice: [
      choice('Complete “When do you eat lunch?”: ___ 점심을 먹어요?', '언제', ['어디', '누구'], '언제 asks when.'),
      choice('Complete “Who came?”: ___ 왔어요?', '누가', ['언제', '어디에'], '누가 is the form used for 누구 plus the subject marker 가.'),
    ],
    quiz: choice('Which question asks about a destination?', '어디에 가요?', ['언제 가요?', '누가 가요?'], '어디에 asks where someone is going.'),
  },
  {
    title: 'Say you don’t or can’t do something',
    pattern: '안 · 못',
    rule: 'Place 안 before an action to say you do not do it. Use 못 when you cannot do it or circumstances prevent it. With many noun + 하다 expressions, put 안 or 못 just before 해요, as in 운동을 안 해요.',
    examples: [
      ['오늘은 운동을 안 해요.', 'I’m not exercising today.', '안 makes the action negative.'],
      ['다리가 아파서 못 걸어요.', 'I can’t walk because my leg hurts.', '못 expresses inability, even if the speaker wants to walk.'],
    ],
    practice: [
      choice('Complete “I can’t go today”: 오늘은 ___ 가요.', '못', ['안', '꼭'], '못 communicates that something prevents you from going.'),
      order('Build “I don’t study on Sundays.” Start with Sunday.', ['일요일에는', '공부를', '안', '해요'], 'With 공부를 해요, place 안 directly before 해요.'),
    ],
    quiz: choice('Which sentence means “I can’t eat spicy food”?', '매운 음식을 못 먹어요.', ['매운 음식을 안 먹어요.', '매운 음식을 먹어요.'], '못 먹어요 expresses inability. 안 먹어요 just says you do not eat it.'),
  },
  {
    title: 'Handle common irregular stems',
    pattern: '듣다 → 들어요 · 돕다 → 도와요',
    rule: 'In some ㄷ verbs, ㄷ changes to ㄹ before a vowel ending. Some ㅂ stems change ㅂ to 우 or 오 before vowel endings. Check new verbs individually. 받다 and 입다 keep their consonants.',
    examples: [
      ['음악을 들어요.', 'I listen to music.', '듣다 changes to 들- before 어요.'],
      ['친구를 도와요.', 'I help a friend.', '돕다 changes to 도오- before 아요, and the vowels contract to 도와요.'],
    ],
    practice: [
      choice('Which is the polite form of 걷다 meaning “walk”?', '걸어요', ['걷어요', '걸아요'], 'The last ㄷ in 걷 changes to ㄹ before 어요.'),
      choice('Which is the polite form of 입다 meaning “wear”?', '입어요', ['이워요', '입아요'], '입다 is regular. Keep the final ㅂ.'),
    ],
    quiz: choice('Complete “I listen to the radio”: 라디오를 ___.', '들어요', ['듣어요', '듣아요'], '듣다 changes to 들- before 어요.'),
  },
];

const plansMore = [
  {
    title: 'Count things and tell the time',
    pattern: '한 개 · 두 시 · 십 분',
    rule: 'Use native Korean numbers with common counters and with hours. 하나, 둘, 셋, 넷 shorten to 한, 두, 세, 네 before many counters. Use Sino-Korean numbers with minutes and most prices.',
    examples: [
      ['사과 세 개 주세요.', 'Three apples, please.', '셋 shortens to 세 before 개, a common counter for objects.'],
      ['두 시 십 분에 만나요.', 'Let’s meet at 2:10.', '두 goes with the hour and 십 with the minutes. 에 marks the time.'],
    ],
    practice: [
      choice('Which phrase means “four cups”?', '네 잔', ['넷 잔', '사 잔'], '넷 shortens to 네 before 잔.'),
      choice('Which phrase means “three o’clock”?', '세 시', ['셋 시', '삼 시'], '셋 becomes 세 before the hour counter 시.'),
    ],
    quiz: choice('Which phrase means “one o’clock”?', '한 시', ['하나 시', '일 시'], 'Use the shortened native form 한 before 시.'),
  },
  {
    title: 'Ask someone to do something',
    pattern: '-아/어 주세요',
    rule: 'For a polite request to do an action, use its 아/어 form followed by 주세요. The given action stays before 주세요. 하다 becomes 해, as in 확인해 주세요.',
    examples: [
      ['창문을 닫아 주세요.', 'Please close the window.', '닫다 uses 닫아 before 주세요.'],
      ['천천히 말해 주세요.', 'Please speak slowly.', '말하다 becomes 말해 in this request.'],
    ],
    practice: [
      choice('Complete “Please read this”: 이것을 ___ 주세요.', '읽어', ['읽어요', '읽다'], 'The verb takes its connecting form 읽어 before 주세요.'),
      order('Build “Please open the door.” Put the object first.', ['문을', '열어', '주세요'], '열다 becomes 열어. Follow it with 주세요.'),
    ],
    quiz: choice('Which is a polite request to sit down?', '앉아 주세요.', ['앉아요.', '앉고 싶어요.'], '앉아 주세요 asks the listener to sit.'),
  },
  {
    title: 'Ask for permission',
    pattern: '-아/어도 돼요',
    rule: 'Attach -아/어도 돼요 to say an action is allowed. Use question intonation to ask if it is okay. The negative permission form often uses 안 돼요 with -(으)면, as in 들어가면 안 돼요.',
    examples: [
      ['여기 앉아도 돼요?', 'Is it okay to sit here?', '앉아요 becomes 앉아도 돼요 in a permission question.'],
      ['여기서 사진을 찍으면 안 돼요.', 'You can’t take photos here.', '찍으면 안 돼요 says taking photos is prohibited.'],
    ],
    practice: [
      choice('Which asks permission to enter?', '들어가도 돼요?', ['들어갈 거예요?', '들어가면 안 돼요.'], '들어가도 돼요? asks whether entering is okay.'),
      order('Build “May I take a photo?” Start with the object.', ['사진을', '찍어도', '돼요'], '찍어도 돼요? asks if one can take a photo.', '?'),
    ],
    quiz: choice('Finish the question “May I drink this?”: 이거 ___ 돼요?', '마셔도', ['마시고', '마셔서'], '마시다 becomes 마셔도 before 돼요.'),
  },
];

const conversationLessons = [
  {
    title: 'Say what you can do',
    pattern: '-(으)ㄹ 수 있어요',
    rule: 'Use -(으)ㄹ 수 있어요 for ability or possibility and -(으)ㄹ 수 없어요 for the opposite. The verb takes ㄹ after a vowel or 을 after most consonants. Write 수 as a separate word.',
    examples: [
      ['한글을 읽을 수 있어요.', 'I can read Hangul.', '읽 ends in a consonant, so use 읽을 before 수 있어요.'],
      ['지금 갈 수 없어요.', 'I can’t go right now.', '가 becomes 갈. 없어요 makes the action impossible for now.'],
    ],
    practice: [
      choice('Complete “I can swim”: 수영할 수 ___.', '있어요', ['없어요', '싶어요'], '수 있어요 expresses ability.'),
      order('Build “I can read this book.” Start with the object.', ['이 책을', '읽을', '수', '있어요'], '읽을 modifies 수, which is written separately.'),
    ],
    quiz: choice('Which means “I can get there by bus”?', '버스로 갈 수 있어요.', ['버스로 갈 수 없어요.', '버스로 가고 싶어요.'], '갈 수 있어요 expresses possibility.'),
  },
  {
    title: 'Make suggestions',
    pattern: '-(으)ㄹ까요?',
    rule: 'Use -(으)ㄹ까요? to suggest doing something together or to offer to do it. Who will do the action is usually clear from context.',
    examples: [
      ['같이 산책할까요?', 'Shall we take a walk together?', '산책하다 becomes 산책할까요. 같이 clarifies that the action is shared.'],
      ['제가 문을 닫을까요?', 'Shall I close the door?', '제가 says the speaker is offering to do it. 닫 takes 을.'],
    ],
    practice: [
      choice('Complete “Shall we eat together?”: 같이 먹___?', '을까요', ['었어요', '어도 돼요'], '먹 ends in a consonant, so use 을까요.'),
      choice('Which is an offer to help?', '제가 도와드릴까요?', ['제가 도와드렸어요.', '제가 도와드릴 수 없어요.'], 'The question with 드릴까요 offers to act for the listener.'),
    ],
    quiz: choice('Which suggests going together?', '같이 갈까요?', ['같이 갔어요.', '같이 가고 싶어요.'], '갈까요? invites the other person to decide with you.'),
  },
  {
    title: 'Use respectful verb forms',
    pattern: '-(으)시- · 계시다',
    rule: 'Use -(으)시- to show respect toward the person doing the action. This is separate from the polite sentence ending 요, which is for the listener. Some verbs have a special respectful form, such as 계시다 in place of 있다 for someone’s presence.',
    examples: [
      ['할머니가 집에 계세요.', 'Grandmother is at home.', '계세요 is the polite form of 계시다 for a respected person’s presence.'],
      ['선생님이 오세요.', 'The teacher is coming.', '오다 takes the respectful form 오시다, which becomes 오세요.'],
    ],
    practice: [
      choice('Which politely says the teacher is here?', '선생님이 여기 계세요.', ['선생님이 여기 없어요.', '선생님이 여기 가요.'], '계세요 respectfully indicates the teacher’s presence.'),
      choice('Which respectful form comes from 가다?', '가세요', ['갔어요', '가요'], '가다 takes 시 before the polite ending.'),
    ],
    quiz: choice('Which piece shows respect toward the subject in 가시다?', '시', ['가', '다'], '시 is the subject honorific marker.'),
  },
  {
    title: 'Compare choices',
    pattern: '보다 · 더 · 제일',
    rule: 'Attach 보다 to the reference item in a comparison. Put 더 before the quality if you want to emphasize “more”. Use 제일 or 가장 for “most”.',
    examples: [
      ['오늘은 어제보다 더 따뜻해요.', 'Today is warmer than yesterday.', '어제보다 gives the comparison point. 더 goes before 따뜻해요.'],
      ['이 메뉴가 제일 매워요.', 'This dish is the spiciest.', '제일 marks the highest degree.'],
    ],
    practice: [
      choice('Complete “The bus is cheaper than the taxi”: 택시___ 버스가 더 싸요.', '보다', ['까지', '에게'], '보다 marks the thing being compared against.'),
      order('Build “This book is more interesting than that book.” Start with this book.', ['이 책이', '저 책보다', '더', '재미있어요'], '저 책보다 establishes the comparison. 더 modifies 재미있어요.'),
    ],
    quiz: choice('Which word means “most” in 이게 제일 좋아요?', '제일', ['이게', '좋아요'], '제일 gives the superlative meaning.'),
  },
  {
    title: 'Talk about experiences',
    pattern: '-아/어 본 적이 있어요',
    rule: 'Use -아/어 본 적이 있어요 for something you have done before. Use 본 적이 없어요 when you have never done it. The verb first takes its 아/어 form, followed by 본 적이.',
    examples: [
      ['제주도에 가 본 적이 있어요.', 'I’ve been to Jeju Island.', '가 본 적이 있어요 describes an experience of going.'],
      ['한복을 입어 본 적이 없어요.', 'I’ve never worn hanbok.', '입어 comes before 본 적이 없어요.'],
    ],
    practice: [
      choice('Complete “I’ve tried kimchi”: 김치를 ___ 본 적이 있어요.', '먹어', ['먹다', '먹고'], 'Use the connecting form 먹어 before 본 적이.'),
      choice('Which means “I’ve never seen that movie”?', '그 영화를 본 적이 없어요.', ['그 영화를 보고 싶어요.', '그 영화를 본 적이 있어요.'], '본 적이 없어요 denies the past experience.'),
    ],
    quiz: choice('Which expresses a past experience?', '서울에 가 본 적이 있어요.', ['서울에 갈 수 있어요.', '서울에 가고 싶어요.'], '가 본 적이 있어요 means having been there before.'),
  },
];

const connectionsLessons = [
  {
    title: 'Connect actions and contrast ideas',
    pattern: '-고 · -지만',
    rule: 'Attach -고 to a stem to link two actions or descriptions. Use -지만 when the second idea contrasts with the first. The last predicate usually carries the polite ending.',
    examples: [
      ['아침을 먹고 회사에 가요.', 'I eat breakfast and go to work.', '먹고 connects the first action to 가요.'],
      ['이 가방은 예쁘지만 비싸요.', 'This bag is pretty, but expensive.', '예쁘지만 introduces the contrast.'],
    ],
    practice: [
      choice('Complete “It’s small but comfortable”: 작___ 편해요.', '지만', ['고 싶어요', '을 수'], '지만 introduces a contrasting idea.'),
      order('Build “I drink coffee and read a book.” Begin with coffee.', ['커피를', '마시고', '책을', '읽어요'], '마시고 connects the two predicates.'),
    ],
    quiz: choice('Which ending makes the contrast in 가깝지만 비싸요?', '지만', ['고', '면'], '지만 means “but” here.'),
  },
  {
    title: 'Give reasons and consequences',
    pattern: '-아/어서 · -(으)니까',
    rule: 'Use -아/어서 to give a reason for an outcome. Use -(으)니까 when your reason leads into a suggestion or command, among other uses. Place the reason clause first.',
    examples: [
      ['길이 막혀서 늦었어요.', 'I was late because traffic was bad.', '막혀서 gives the cause of being late.'],
      ['비가 오니까 택시를 타요.', 'It’s raining, so let’s take a taxi.', '오니까 provides the reason for the suggestion.'],
    ],
    practice: [
      choice('Complete “I rested because I was tired”: 피곤___ 쉬었어요.', '해서', ['하지만', '하고 싶어서'], '피곤하다 takes 해 before 서.'),
      choice('Which can introduce the reason for the suggestion “let’s go inside”?', '추우니까', ['추울 수', '추워요'], '추우니까 can lead into a suggestion.'),
    ],
    quiz: choice('Which part means “because traffic was bad”?', '길이 막혀서', ['길이 막히지만', '길이 막히면'], '막혀서 introduces the cause.'),
  },
  {
    title: 'Set conditions',
    pattern: '-(으)면',
    rule: 'Add -(으)면 to set a condition. Most consonant-ending stems take 으면. Vowel-ending stems and ㄹ-ending stems take 면. Put the condition before its result.',
    examples: [
      ['시간이 있으면 전화해 주세요.', 'If you have time, please call.', '있 ends with a consonant and takes 으면.'],
      ['문을 열면 바람이 들어와요.', 'If you open the door, air comes in.', '열 ends in ㄹ and takes 면.'],
    ],
    practice: [
      choice('Complete “If you go”: 가___.', '면', ['으면', '지만'], '가 ends in a vowel, so it takes 면.'),
      choice('Complete “If you read it”: 읽___.', '으면', ['면', '어서'], '읽 ends in a consonant and takes 으면.'),
    ],
    quiz: choice('Which means “if it rains”?', '비가 오면', ['비가 오지만', '비가 와서'], '오 takes 면 after its vowel.'),
  },
  {
    title: 'Describe what a noun does',
    pattern: '-는 사람 · -(으)ㄴ 책 · -(으)ㄹ 곳',
    rule: 'Put the describing clause before the noun. For action verbs, -는 often describes a present action and -(으)ㄴ describes a completed action. Use -(으)ㄹ for an expected or intended action.',
    examples: [
      ['저기 걷는 사람이 친구예요.', 'The person walking over there is my friend.', '걷는 modifies 사람 and describes a present action.'],
      ['어제 읽은 책이 재미있었어요.', 'The book I read yesterday was interesting.', '읽은 modifies 책 and describes a completed action.'],
    ],
    practice: [
      choice('Which means “the book I will read”?', '읽을 책', ['읽은 책', '읽는 책'], '읽을 points to the intended action.'),
      choice('Which means “the person who’s working”?', '일하는 사람', ['일한 사람', '일할 사람'], 'The ending 는 describes an action in progress or present activity.'),
    ],
    quiz: choice('Which phrase refers to a completed action?', '어제 본 영화', ['지금 보는 영화', '내일 볼 영화'], '본 describes the movie already watched.'),
  },
  {
    title: 'Report what someone said',
    pattern: '-다고 · -(이)라고',
    rule: 'Use -다고 with many descriptive verb statements and -(이)라고 with nouns. In present-tense action verb statements, Korean usually uses -ㄴ다고 after a vowel-ending stem or -는다고 after a consonant-ending stem.',
    examples: [
      ['친구가 내일 온다고 했어요.', 'My friend said they’re coming tomorrow.', '오다 takes ㄴ다고 to report the present-form action statement.'],
      ['민지가 학생이라고 했어요.', 'Minji said she’s a student.', '학생 is a noun with a final consonant, so use 이라고.'],
    ],
    practice: [
      choice('Complete “They said it was big”: 크___ 했어요.', '다고', ['이라고', '는다고'], '크다 is descriptive and takes 다고.'),
      choice('Complete “They said they were an actor”: 배우___ 했어요.', '라고', ['이라고', '는다고'], '배우 is a noun ending in a vowel, so use 라고.'),
    ],
    quiz: choice('Which reports “The teacher said the library is quiet”?', '선생님이 도서관이 조용하다고 했어요.', ['선생님이 도서관이 조용하니까 했어요.', '선생님이 도서관이 조용하면 했어요.'], '조용하다 is descriptive and takes 다고 in an indirect statement.'),
  },
];

export const koreanLevels = [
  {
    title: 'Read Hangul',
    description: 'Recognize letters, build syllable blocks, and read your first words.',
    lessons: [
      { title: 'Hangul letter chart', chart: true },
      {
        title: 'Vowels and syllable blocks',
        rule: 'Hangul fits letters into syllable blocks. A block starts with a consonant slot. Use ㅇ as a silent placeholder when the syllable starts with a vowel. Write ㅏ, ㅓ, and ㅣ to its right, and ㅗ and ㅜ below it.',
        examples: [
          ['아이', 'child', '아 = ㅇ + ㅏ. 이 = ㅇ + ㅣ. Both syllables begin with a vowel sound.'],
          ['오이', 'cucumber', '오 = ㅇ + ㅗ. The horizontal vowel goes under ㅇ.'],
        ],
        practice: [
          choice('Which block combines ㅇ and ㅏ?', '아', ['어', '오'], 'Put ㅏ to the right of silent ㅇ to make 아.'),
          choice('Which word has ㅗ in its first block?', '오이', ['아이', '우유'], 'The ㅗ sits under ㅇ in 오.'),
        ],
      },
      {
        title: 'Read open syllables',
        rule: 'Try swapping in ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅅ, or ㅈ. Read each block from its initial consonant to its vowel before moving to the next syllable. Some written vowels have a second short stroke for a y sound, as in ㅑ, ㅕ, ㅛ, and ㅠ.',
        examples: [
          ['나무', 'tree', '나 = ㄴ + ㅏ. 무 = ㅁ + ㅜ.'],
          ['우유', 'milk', '우 uses ㅜ. 유 uses ㅠ, so its vowel starts with a y sound.'],
        ],
        practice: [
          choice('Which block combines ㄴ and ㅏ?', '나', ['누', '마'], 'ㄴ goes on the left and ㅏ goes on the right.'),
          choice('Which word ends with ㅠ?', '우유', ['나무', '바다'], '유 combines silent ㅇ and ㅠ.'),
        ],
      },
      {
        title: 'Final consonants: 받침',
        rule: 'A consonant at the bottom of a block is called 받침. In isolation, ㄴ ends with an n sound, ㅁ with m, and ㅇ with ng. The same ㅇ is silent at the start of a block. When a vowel follows, the connected pronunciation may change.',
        examples: [
          ['산', 'mountain', 'ㅅ and ㅏ go at the top. Final ㄴ goes underneath.'],
          ['방', 'room', 'The ㅇ at the bottom has an ng sound.'],
        ],
        practice: [
          choice('Which block ends with ㄴ?', '산', ['사', '방'], '산 adds ㄴ below 사.'),
          choice('Which syllable ends with an ng sound?', '방', ['바', '밤'], 'Final ㅇ makes ng. Final ㅁ makes m.'),
        ],
      },
      ...hangulMore,
    ],
    review: [
      choice('Which syllable uses ㅜ?', '우', ['오', '유'], '우 combines ㅇ with ㅜ.'),
      choice('Which blocks make 나무?', '나 + 무', ['누 + 미', '마 + 누'], 'Read ㄴ + ㅏ, then ㅁ + ㅜ.'),
      choice('Which syllable has a final ㅁ?', '밤', ['방', '반'], 'The letter at the bottom of 밤 is ㅁ.'),
      choice('Which direction is the first stroke of ㅓ?', 'Left to right', ['Top to bottom', 'Right to left'], 'Draw the short line from the left first, then draw the vertical line down.'),
      choice('Where does ㅗ go in the block 오?', 'Below ㅇ', ['To the right of ㅇ', 'Above ㅇ'], 'The long horizontal vowel sits below the initial consonant.'),
      ...hangulMore.map(({ quiz }) => quiz),
    ],
  },
  {
    title: 'Build your first sentences',
    description: 'Introduce yourself, mark the object, and say what you have.',
    vocabulary: [
      ['학생', 'student'], ['배우', 'actor'],
      ['의사', 'doctor'], ['가방', 'bag'],
      ['커피', 'coffee'], ['책', 'book'],
      ['시간', 'time'], ['물', 'water'],
      ['학교', 'school'], ['공원', 'park'],
      ['앞', 'front'], ['옆', 'side'],
    ],
    lessons: [
      {
        title: 'Introduce yourself with 이에요 and 예요',
        pattern: '이에요 · 예요',
        rule: 'A polite introduction can begin with 저는 (“as for me”). Put 이에요 after a noun ending in a consonant and 예요 after a noun ending in a vowel. Keep the ending attached to the noun.',
        examples: [
          ['저는 학생이에요.', 'I’m a student.', '저 + 는 sets the topic. 학생 ends in ㅇ, so it takes 이에요.'],
          ['저는 배우예요.', 'I’m an actor.', '배우 ends in a vowel, so it takes 예요.'],
        ],
        practice: [
          choice('Complete the introduction: 저는 의사___.', '예요', ['이에요', '있어요'], '의사 ends in the vowel ㅏ, so use 예요.'),
          order('Build “I’m a student.” Start with the topic.', ['저는', '학생이에요'], '저는 sets the topic. 학생이에요 tells us who the speaker is.'),
        ],
      },
      {
        title: 'Mark what the action affects',
        pattern: '을 · 를',
        rule: 'Korean often ends a sentence with the verb. Mark the object with 을 after a consonant and 를 after a vowel. The particle attaches to the noun. The subject is often left out when it’s clear.',
        examples: [
          ['밥을 먹어요.', 'I eat a meal.', '밥 ends with ㅂ, so use 을. 먹어요 is the action.'],
          ['커피를 마셔요.', 'I drink coffee.', '커피 ends in a vowel, so use 를. 마셔요 comes last.'],
        ],
        practice: [
          choice('Which particle marks 책 as the object?', '을', ['를', '가'], '책 ends with ㄱ, so use 을.'),
          order('Build “I drink coffee.” Start with 저는 and put the action last.', ['저는', '커피를', '마셔요'], '커피를 marks what you drink. 마셔요 is the verb.'),
        ],
      },
      {
        title: 'Say what you have',
        pattern: '있어요 · 없어요',
        rule: '있어요 means something exists or is available. Use 없어요 for its absence. The thing you have or lack can take 이 after a consonant and 가 after a vowel.',
        examples: [
          ['시간이 있어요.', 'I have time.', '시간 ends in ㄴ, so it takes 이. 있어요 says time is available.'],
          ['우유가 없어요.', 'There’s no milk.', '우유 ends in a vowel, so it takes 가. 없어요 expresses absence.'],
        ],
        practice: [
          choice('Complete “I have a book”: 책이 ___.', '있어요', ['없어요', '예요'], 'Use 있어요 to say the book is present or available.'),
          order('Build “There’s no water.” Put the thing that is missing first.', ['물이', '없어요'], '물 ends in ㄹ and takes 이. 없어요 says there is none.'),
        ],
      },
      ...foundationsMore,
    ],
    review: [
      choice('Complete “I’m a teacher”: 저는 선생님___.', '이에요', ['예요', '없어요'], '선생님 ends in ㅁ, so it takes 이에요.'),
      choice('Complete “I see a movie”: 영화___ 봐요.', '를', ['을', '이'], '영화 ends in a vowel and is the object of 봐요.'),
      order('Build “There’s coffee.” Put coffee first.', ['커피가', '있어요'], '커피 ends in a vowel and takes 가.'),
      ...foundationsMore.map(({ quiz }) => quiz),
    ],
  },
  {
    title: 'Talk about your day',
    description: 'Use polite verbs, say when things happened, and talk about places.',
    vocabulary: [
      ['가다', 'to go'], ['읽다', 'to read'],
      ['공부하다', 'to study'], ['먹다', 'to eat'],
      ['걷다', 'to walk'], ['듣다', 'to listen'],
      ['도와요', 'help, polite form'], ['어제', 'yesterday'],
      ['언제', 'when'], ['어디', 'where'],
      ['집', 'home'], ['도서관', 'library'],
    ],
    lessons: [
      {
        title: 'Use everyday polite verbs',
        pattern: '-아요 · -어요 · -해요',
        rule: 'Dictionary forms end in 다. In polite conversation, many verb stems take 아요 after ㅏ or ㅗ and 어요 after other vowels. Vowels can combine, and 하다 changes to 해요. Learn frequent forms as pairs.',
        examples: [
          ['집에 가요.', 'I’m going home.', '가다 → 가요. The two ㅏ sounds combine into one.'],
          ['한국어를 공부해요.', 'I study Korean.', '공부하다 → 공부해요. 한국어를 is the object.'],
        ],
        practice: [
          choice('What is the everyday polite form of 먹다?', '먹어요', ['먹아요', '먹해요'], 'The stem 먹 has ㅓ, so it takes 어요.'),
          choice('What is the everyday polite form of 운동하다?', '운동해요', ['운동하아요', '운동어요'], 'The 하다 portion becomes 해요.'),
        ],
      },
      {
        title: 'Distinguish destinations from actions',
        pattern: '장소 + 에 · 에서',
        rule: 'Use 에 for a destination with verbs such as 가요. Use 에서 for the place where an action happens, such as studying or drinking something.',
        examples: [
          ['도서관에 가요.', 'I go to the library.', '에 marks the library as the destination.'],
          ['도서관에서 책을 읽어요.', 'I read a book at the library.', '에서 marks where the reading happens.'],
        ],
        practice: [
          choice('Complete “I go to school”: 학교___ 가요.', '에', ['에서', '를'], 'Here the school is a destination, so use 에.'),
          order('Build “I drink tea at home.” Start with the place.', ['집에서', '차를', '마셔요'], '집에서 marks the place of the action. 차를 marks the object.'),
        ],
      },
      {
        title: 'Say what happened yesterday',
        pattern: '-았어요 · -었어요',
        rule: 'Past-tense polite forms often use 았어요 or 었어요. Vowels can combine, as in 가다 → 갔어요. Verbs ending in 하다 use 했어요. 어제 means yesterday.',
        examples: [
          ['어제 학교에 갔어요.', 'I went to school yesterday.', '갔어요 is the past of 가요. 에 marks the destination.'],
          ['어제 친구를 만났어요.', 'I met a friend yesterday.', '만났어요 is the past of 만나요. 친구를 is the object.'],
        ],
        practice: [
          choice('Complete “I ate bread yesterday”: 어제 빵을 ___.', '먹었어요', ['먹어요', '마셨어요'], '먹다 becomes 먹었어요 in the polite past.'),
          order('Build “I studied Korean yesterday.” Start with yesterday.', ['어제', '한국어를', '공부했어요'], '공부했어요 uses the past form 했어요.'),
        ],
      },
      ...everydayMore,
    ],
    review: [
      choice('Which is the everyday polite form of 마시다?', '마셔요', ['마시아요', '마시해요'], '마시 + 어요 contracts to 마셔요.'),
      choice('Complete “I study at school”: 학교___ 공부해요.', '에서', ['에', '가'], 'The action of studying happens at school.'),
      order('Build “I went to the library yesterday.” Start with yesterday.', ['어제', '도서관에', '갔어요'], '에 marks the destination and 갔어요 marks the past.'),
      ...everydayMore.map(({ quiz }) => quiz),
    ],
  },
  {
    title: 'Make plans and requests',
    description: 'Ask for something, talk about what you want, and say what comes next.',
    vocabulary: [
      ['내일', 'tomorrow'], ['점심', 'lunch'],
      ['한 잔', 'one cup or glass'], ['한 개', 'one item'],
      ['시', 'hour, when telling time'], ['분', 'minute'],
      ['창문', 'window'], ['천천히', 'slowly'],
      ['말하다', 'to speak'], ['찍다', 'to take a photo'],
      ['앉다', 'to sit'], ['만나다', 'to meet'],
    ],
    lessons: [
      {
        title: 'Ask for something with 주세요',
        pattern: '명사 + 주세요',
        rule: 'In a shop or café, name what you want and add 주세요. To order one cup, put 한 잔 after the item. This is a polite request.',
        examples: [
          ['물 주세요.', 'Water, please.', '물 names what you want. 주세요 makes it a request.'],
          ['커피 한 잔 주세요.', 'One cup of coffee, please.', '한 잔 counts one cup or glass.'],
        ],
        practice: [
          choice('What goes at the end of “Tea, please”: 차 ___?', '주세요', ['있어요', '마셔요'], '주세요 turns the item into a polite request.'),
          order('Order “One cup of tea, please.” Begin with the drink.', ['차', '한 잔', '주세요'], 'Name the drink, give the quantity, then use 주세요.'),
        ],
      },
      {
        title: 'Say what you want to do',
        pattern: '-고 싶어요',
        rule: 'Drop 다 from a dictionary verb and add 고 싶어요 to say you want to do it. The 고 attaches to the verb stem. Use rising intonation to ask someone what they want.',
        examples: [
          ['한국에 가고 싶어요.', 'I want to go to Korea.', '가다 → 가고 싶어요. 한국에 marks the destination.'],
          ['뭐 먹고 싶어요?', 'What do you want to eat?', '뭐 means what. 먹고 싶어요 means want to eat.'],
        ],
        practice: [
          choice('Complete “I want to watch a movie”: 영화를 ___.', '보고 싶어요', ['봐요', '봤어요'], '보다 becomes 보 + 고 싶어요 to express wanting.'),
          order('Build “I want to read a book.” Begin with the object.', ['책을', '읽고', '싶어요'], '읽고 싶어요 means want to read. 책을 is the object.'),
        ],
      },
      {
        title: 'Talk about tomorrow',
        pattern: '-(으)ㄹ 거예요',
        rule: 'Use -(으)ㄹ 거예요 to talk about plans or expectations. For stems ending in a vowel, add ㄹ. For most stems ending in a consonant, add 을. A stem already ending in ㄹ keeps it. 내일 means tomorrow.',
        examples: [
          ['내일 집에 갈 거예요.', 'I’ll go home tomorrow.', '가다 → 가 + ㄹ → 갈 거예요.'],
          ['내일 점심을 먹을 거예요.', 'I’ll eat lunch tomorrow.', '먹 ends in a consonant, so add 을 before 거예요.'],
        ],
        practice: [
          choice('Complete “I’ll read it tomorrow”: 내일 ___.', '읽을 거예요', ['읽었어요', '읽고 싶어요'], '읽 ends in a consonant, so use 을 거예요 here.'),
          order('Build “I’ll meet a friend tomorrow.” Start with tomorrow.', ['내일', '친구를', '만날', '거예요'], '만나다 becomes 만날 거예요. 친구를 marks the object.'),
        ],
      },
      ...plansMore,
    ],
    review: [
      order('Order “One cup of coffee, please.” Begin with the drink.', ['커피', '한 잔', '주세요'], '커피 is the drink, 한 잔 is the quantity, and 주세요 makes the request.'),
      choice('Complete “I want to go home”: 집에 ___.', '가고 싶어요', ['갈 거예요', '갔어요'], '가고 싶어요 expresses wanting to go.'),
      choice('Which means “I’ll study tomorrow”?', '내일 공부할 거예요.', ['어제 공부했어요.', '공부하고 싶어요.'], '내일 means tomorrow and 할 거예요 expresses the plan.'),
      ...plansMore.map(({ quiz }) => quiz),
    ],
  },
  {
    title: 'Keep a conversation going',
    description: 'Talk about abilities and experiences, make suggestions, and show respect.',
    vocabulary: [
      ['지금', 'now'], ['버스', 'bus'],
      ['같이', 'together'], ['산책하다', 'to take a walk'],
      ['할머니', 'grandmother'], ['계시다', 'to be somewhere, respectful'],
      ['더', 'more'], ['제일', 'most'],
      ['따뜻하다', 'to be warm'], ['맵다', 'to be spicy'],
      ['한복', 'traditional Korean clothing'], ['입다', 'to wear'],
    ],
    lessons: conversationLessons,
    review: conversationLessons.map(({ quiz }) => quiz),
  },
  {
    title: 'Connect and explain ideas',
    description: 'Give reasons, set conditions, describe actions, and report what people said.',
    vocabulary: [
      ['아침', 'morning or breakfast'], ['회사', 'company or workplace'],
      ['비싸다', 'to be expensive'], ['막히다', 'to be blocked or congested'],
      ['늦다', 'to be late'], ['피곤하다', 'to be tired'],
      ['타다', 'to ride or take transportation'], ['바람', 'wind'],
      ['사람', 'person'], ['영화', 'movie'],
      ['조용하다', 'to be quiet'], ['재미있다', 'to be interesting or fun'],
    ],
    lessons: connectionsLessons,
    review: connectionsLessons.map(({ quiz }) => quiz),
  },
];
