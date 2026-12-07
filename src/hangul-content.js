// Each stroke gives its writing cue and the points in pen order on a 100 × 100 grid.
const stroke = (cue, ...coordinates) => ({ cue, coordinates });
const across = (y, from = 20, to = 80, cue = 'Draw right.') => stroke(cue, from, y, to, y);
const down = (x, from = 20, to = 80, cue = 'Draw down.') => stroke(cue, x, from, x, to);
const circle = (centerY, radius) => {
  const points = Array.from({ length: 33 }, (_, index) => {
    const angle = -Math.PI / 2 - index * Math.PI / 16;
    return [50 + radius * Math.cos(angle), centerY + radius * Math.sin(angle)];
  }).flat();
  return stroke('Start at the top and circle counterclockwise.', ...points);
};

const baseVowels = {
  ㅏ: ['아', 'Open your mouth for a steady ah, close to the vowel in “father”.',
    [down(38), across(50, 38, 70)]],
  ㅑ: ['야', 'Glide from y into ㅏ, close to “yah”.',
    [down(38), across(42, 38, 70, 'Add the upper short line to the right.'), across(60, 38, 70, 'Add the lower short line to the right.')]],
  ㅓ: ['어', 'Open your mouth partway and keep your lips unrounded. A rough cue is the vowel in “cup”.',
    [across(50, 28, 62), down(62)]],
  ㅕ: ['여', 'Glide from y into ㅓ, keeping the lips unrounded.',
    [across(42, 28, 62, 'Draw the upper short line right.'), across(60, 28, 62, 'Draw the lower short line right.'), down(62)]],
  ㅗ: ['오', 'Round your lips for a steady o. Keep it shorter and steadier than English “oh”.',
    [down(50, 30, 62), across(62)]],
  ㅛ: ['요', 'Glide from y into rounded ㅗ, close to “yo”.',
    [down(42, 30, 62, 'Draw the left short line down.'), down(60, 30, 62, 'Draw the right short line down.'), across(62)]],
  ㅜ: ['우', 'Round your lips for an oo sound, close to “food”.',
    [across(38), down(50, 38, 70)]],
  ㅠ: ['유', 'Glide from y into ㅜ, close to “you”.',
    [across(38), down(42, 38, 70, 'Draw the left short line down.'), down(60, 38, 70, 'Draw the right short line down.')]],
  ㅡ: ['으', 'Raise the back of your tongue as for oo, with your lips relaxed and unrounded.',
    [across(50)]],
  ㅣ: ['이', 'Keep your tongue high and forward for an ee sound, close to “see”.',
    [down(50)]],
};

const baseConsonants = {
  ㄱ: ['가', 'A plain k-like sound using the back of your tongue. It can sound closer to g between vowels.',
    [stroke('Draw right, then turn down without lifting your pen.', 25, 25, 75, 25, 75, 75)]],
  ㄴ: ['나', 'Like n in “no”. Touch your tongue tip behind your upper teeth.',
    [stroke('Draw down, then turn right without lifting your pen.', 25, 25, 25, 75, 75, 75)]],
  ㄷ: ['다', 'A plain t-like sound with your tongue tip behind your upper teeth. It can sound closer to d between vowels.',
    [across(25, 25, 75, 'Draw the top line right.'), stroke('Start at the top left, draw down, then turn right.', 25, 25, 25, 75, 75, 75)]],
  ㄹ: ['라', 'Tap your tongue briefly between vowels, a little like the middle sound in American English “butter”. It sounds like l at the end of a syllable.',
    [stroke('Draw right across the top, then turn down.', 25, 25, 75, 25, 75, 50), stroke('Draw the middle line right to meet the first stroke.', 25, 50, 75, 50), stroke('Return to the left, draw down, then turn right.', 25, 50, 25, 75, 75, 75)]],
  ㅁ: ['마', 'Like m in “moon”. Keep your lips together as the sound begins.',
    [down(25, 25, 75, 'Draw the left side down.'), stroke('Draw right across the top, then turn down.', 25, 25, 75, 25, 75, 75), across(75, 25, 75, 'Close the bottom from left to right.')]],
  ㅂ: ['바', 'A plain p-like sound. Close both lips, then release. It can sound closer to b between vowels.',
    [down(25, 25, 75, 'Draw the left side down.'), down(75, 25, 75, 'Draw the right side down.'), across(50, 25, 75, 'Connect the sides across the middle.'), across(75, 25, 75, 'Connect the sides at the bottom.')]],
  ㅅ: ['사', 'Like s. Before ㅣ and y-like vowels, it can sound closer to sh.',
    [stroke('Start at the top and sweep down to the left.', 50, 25, 43, 47, 27, 72), stroke('Start near the center and sweep down to the right.', 44, 43, 53, 57, 73, 72)]],
  ㅇ: ['아', 'Silent at the start of a block, as in 아. At the bottom it sounds like ng in “sing”, as in 앙.',
    [circle(50, 25)]],
  ㅈ: ['자', 'A plain ch-like sound at the start of a word. It can sound closer to j between vowels.',
    [across(30, 25, 75, 'Draw the top line right.'), stroke('Sweep down from the middle of the line to the left.', 50, 30, 43, 52, 27, 75), stroke('Branch down to the right.', 44, 48, 55, 63, 73, 75)]],
  ㅊ: ['차', 'A ch sound with a stronger puff of air than ㅈ.',
    [across(20, 42, 58, 'Draw the short top line.'), across(38, 25, 75, 'Draw the longer line below it.'), stroke('Sweep from the middle down to the left.', 50, 38, 42, 58, 27, 78), stroke('Branch down to the right.', 45, 54, 57, 68, 73, 78)]],
  ㅋ: ['카', 'A k sound with a clear puff of air. Compare 가 and 카.',
    [stroke('Draw right across the top, then turn down.', 25, 25, 75, 25, 75, 75), across(50, 25, 75, 'Add the middle line from left to right.')]],
  ㅌ: ['타', 'A t sound with a clear puff of air. Compare 다 and 타.',
    [across(25, 25, 75, 'Draw the top line.'), across(50, 25, 75, 'Draw the middle line.'), stroke('Start at the top left, go down, then turn right.', 25, 25, 25, 75, 75, 75)]],
  ㅍ: ['파', 'A p sound with a clear puff of air. Compare 바 and 파.',
    [across(27, 22, 78, 'Draw the top line.'), down(36, 27, 73, 'Draw the left inner line down.'), down(64, 27, 73, 'Draw the right inner line down.'), across(73, 22, 78, 'Finish with the bottom line.')]],
  ㅎ: ['하', 'Breathe out gently for an h sound, like the start of “home”.',
    [across(20, 41, 59, 'Draw the short top line.'), across(35, 27, 73, 'Draw the longer line below it.'), circle(60, 19)]],
};

function fit(strokes, x, y, width, height = 1) {
  return strokes.map(({ cue, coordinates }) => ({
    cue,
    coordinates: coordinates.map((value, index) => index % 2 ? y + value * height : x + value * width),
  }));
}

function nextTo(first) {
  const rightSide = first === 'ㅏ' || first === 'ㅑ';
  return [...fit(baseVowels[first][2], 8, 0, 0.8), down(rightSide ? 64 : 80)];
}

function mixed(horizontal, vertical) {
  const second = baseVowels[vertical] ?? pairedVowels[vertical];
  return [...fit(baseVowels[horizontal][2], 0, 25, 0.66, 0.68),
    ...fit(second[2], 44, 4, 0.55, 0.96)];
}

const pairedVowels = {
  ㅐ: ['애', 'A steady vowel close to e in “bed”. Many Korean speakers pronounce ㅐ and ㅔ alike.', nextTo('ㅏ')],
  ㅒ: ['얘', 'Glide from y into ㅐ. It often sounds like ㅖ.', nextTo('ㅑ')],
  ㅔ: ['에', 'A steady e sound close to e in “bed”. It often sounds like ㅐ.', nextTo('ㅓ')],
  ㅖ: ['예', 'Glide from y into ㅔ, close to the start of “yes”.', nextTo('ㅕ')],
};

const extraVowels = {
  ...pairedVowels,
  ㅘ: ['와', 'Go from rounded ㅗ into ㅏ in one beat, close to “wah”.', mixed('ㅗ', 'ㅏ')],
  ㅙ: ['왜', 'Glide from w into ㅐ, close to the start of “wet”. It often sounds like ㅚ and ㅞ.', mixed('ㅗ', 'ㅐ')],
  ㅚ: ['외', 'Often pronounced like ㅞ, with a w glide into e. Some speakers use a single rounded vowel.', mixed('ㅗ', 'ㅣ')],
  ㅝ: ['워', 'Glide from rounded lips into unrounded ㅓ in one beat.', mixed('ㅜ', 'ㅓ')],
  ㅞ: ['웨', 'Glide from w into ㅔ, close to the start of “wet”.', mixed('ㅜ', 'ㅔ')],
  ㅟ: ['위', 'Commonly a quick w glide into ㅣ, close to “wee”.', mixed('ㅜ', 'ㅣ')],
  ㅢ: ['의', 'Start with unrounded ㅡ and glide to ㅣ in one beat. In words, the pronunciation can vary by position.', mixed('ㅡ', 'ㅣ')],
};

function doubled(letter) {
  const strokes = baseConsonants[letter][2];
  return [...fit(strokes, 2, 8, 0.48, 0.84), ...fit(strokes, 50, 8, 0.48, 0.84)];
}

const tenseConsonants = {
  ㄲ: ['까', 'A tight k sound with little air. Compare 가, 카, and 까.', doubled('ㄱ')],
  ㄸ: ['따', 'A tight t sound with little air. Compare 다, 타, and 따.', doubled('ㄷ')],
  ㅃ: ['빠', 'A tight p sound with little air. Compare 바, 파, and 빠.', doubled('ㅂ')],
  ㅆ: ['싸', 'A tighter s sound than ㅅ. Compare 사 and 싸.', doubled('ㅅ')],
  ㅉ: ['짜', 'A tight ch-like sound with little air. Compare 자, 차, and 짜.', doubled('ㅈ')],
};

export const hangulGroups = [
  { title: 'Basic vowels', letters: baseVowels },
  { title: 'Basic consonants', letters: baseConsonants },
  { title: 'Combined vowels', letters: extraVowels },
  { title: 'Tense consonants', letters: tenseConsonants },
];

// Revised Romanization. Consonant arrays give the onset and, where useful, the alternate final form.
export const hangulRomanization = {
  ㅏ: 'a', ㅑ: 'ya', ㅓ: 'eo', ㅕ: 'yeo', ㅗ: 'o', ㅛ: 'yo', ㅜ: 'u', ㅠ: 'yu', ㅡ: 'eu', ㅣ: 'i',
  ㅐ: 'ae', ㅒ: 'yae', ㅔ: 'e', ㅖ: 'ye', ㅘ: 'wa', ㅙ: 'wae', ㅚ: 'oe', ㅝ: 'wo', ㅞ: 'we', ㅟ: 'wi', ㅢ: 'ui',
  ㄱ: ['g', 'k'], ㄴ: ['n'], ㄷ: ['d', 't'], ㄹ: ['r', 'l'], ㅁ: ['m'], ㅂ: ['b', 'p'], ㅅ: ['s'],
  ㅇ: ['', 'ng'], ㅈ: ['j'], ㅊ: ['ch'], ㅋ: ['k'], ㅌ: ['t'], ㅍ: ['p'], ㅎ: ['h'],
  ㄲ: ['kk'], ㄸ: ['tt'], ㅃ: ['pp'], ㅆ: ['ss'], ㅉ: ['jj'],
};
