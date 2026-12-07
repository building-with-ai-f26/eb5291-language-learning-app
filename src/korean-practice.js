import { hangulRomanization } from './hangul-content.js';
import { koreanLevels } from './korean-content.js';
import { grammarExamples, linkingExamples } from './korean-practice-content.js';
import { shuffle } from './shuffle.js';

export const practiceLength = 20;
export const lessonTestLength = 5;
export const lessonPassPercent = 80;

const initials = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const vowels = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
const finals = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];

function choice(prompt, answer, candidates, explanation) {
  const unique = [...new Set(candidates)].filter((value) => value !== answer);
  return { prompt, answer, alternatives: shuffle(unique).slice(0, 3), explanation };
}

function selectExamples(groups, test) {
  if (!test) return groups.flat();
  // Keep a test from asking two versions of the same example.
  const formats = shuffle(groups[0].map((_, index) => index));
  return shuffle(groups).slice(0, lessonTestLength)
    .map((variants, index) => variants[formats[index % formats.length]]);
}

function romanizedLabel(letter) {
  const value = hangulRomanization[letter];
  return typeof value === 'string' ? value : [value[0] || 'silent', ...value.slice(1)].join(' / ');
}

function chartQuestions(test) {
  const vowelsToTest = 'ㅑㅕㅐㅚㅢ';
  const consonantsToTest = 'ㄴㄷㄲㅊㅍ';
  const reserved = vowelsToTest + consonantsToTest;
  const letters = Object.keys(hangulRomanization);
  const groups = letters.filter((letter) => reserved.includes(letter) === test).map((letter) => {
    const label = romanizedLabel(letter);
    const options = letters.filter((other) => typeof hangulRomanization[other] === typeof hangulRomanization[letter]);
    const explanation = `${letter} is shown as ${label} on the Hangul chart.`;
    return [
      choice(`What is the romanization shown for ${letter}?`, label, options.map(romanizedLabel), explanation),
      choice(`Which letter is shown as “${label}” on the Hangul chart?`, letter,
        options.filter((other) => romanizedLabel(other) !== label), explanation),
    ];
  });
  return selectExamples(groups, test);
}

function compose(initial, vowel, final = '') {
  return String.fromCodePoint(0xac00 + (initials.indexOf(initial) * 21 + vowels.indexOf(vowel)) * 28 + finals.indexOf(final));
}

function blockQuestions(rows, test) {
  const groups = rows.filter((_, index) => (index % 4 === 0) === test).map(([initial, vowel, final, focus]) => {
    const parts = [initial, vowel, final].filter(Boolean);
    const index = { initial: 0, vowel: 1, final: 2 }[focus];
    const symbol = compose(initial, vowel, final);
    const replacements = { initial: initials, vowel: vowels, final: finals.slice(1) }[focus];
    const alternatives = replacements.map((replacement) => {
      const updated = [...parts];
      updated[index] = replacement;
      return compose(...updated);
    });
    const explanation = `${parts.join(' + ')} makes ${symbol}.`;
    return [
      choice(`Which syllable block uses ${parts.join(' + ')}?`, symbol, alternatives, explanation),
      choice(`What is the ${focus} letter in ${symbol}?`, parts[index], replacements, explanation),
    ];
  });
  return selectExamples(groups, test);
}

const basicVowels = [...'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ'];
const combinedVowels = [...'ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ'];
const readingBlocks = [
  basicVowels.flatMap((vowel) => ['ㅇ', 'ㅁ'].map((initial) => [initial, vowel, '', 'vowel'])),
  [...'ㄱㄴㄷㄹㅁㅂㅅㅈ'].flatMap((initial) => ['ㅏ', 'ㅗ', 'ㅣ'].map((vowel) => [initial, vowel, '', 'initial'])),
  [...'ㄴㅁㅇㄹㄱㅂ'].flatMap((final) => ['ㅏ', 'ㅗ', 'ㅜ'].map((vowel) => ['ㅁ', vowel, final, 'final'])),
  combinedVowels.flatMap((vowel) => ['ㅇ', 'ㄱ'].map((initial) => [initial, vowel, '', 'vowel'])),
  [...'ㄱㅋㄲㄷㅌㄸㅂㅍㅃㅈㅊㅉㅅㅆ'].flatMap((initial) => ['ㅏ', 'ㅗ'].map((vowel) => [initial, vowel, '', 'initial'])),
];

function linkingQuestions(test) {
  const practice = linkingExamples.slice(0, -lessonTestLength);
  const examples = test ? linkingExamples.slice(-lessonTestLength) : practice;
  const groups = examples.map(([word, reading]) => {
    const changedIndex = [...word].findIndex((block, index) => block !== reading[index]);
    const originalBlock = word[changedIndex];
    const final = finals[(originalBlock.codePointAt(0) - 0xac00) % 28];
    const explanation = `${word} is written this way and read approximately as [${reading}]. The final ${final} links to the next vowel.`;
    return [
      choice(`Which reading matches ${word} when the sounds link?`, `[${reading}]`,
        practice.map(([, sound]) => `[${sound}]`), explanation),
      choice(`Which is the spelling for the linked reading [${reading}]?`, word,
        [reading, ...practice.map(([spelling]) => spelling)], explanation),
      choice(`Which final consonant links forward in ${word}?`, final, finals.slice(1), explanation),
    ];
  });
  return selectExamples(groups, test);
}

function grammarQuestions(levelIndex, lessonIndex, test) {
  const rows = grammarExamples[levelIndex - 1][lessonIndex].map(([marked, meaning]) => {
    const [before, focus, after] = marked.split(/[\[\]]/u);
    return { korean: before + focus + after, cloze: before + '___' + after, focus, meaning };
  });
  const practice = rows.slice(0, -lessonTestLength);
  const sample = test ? rows.slice(-lessonTestLength) : practice;
  const groups = sample.map(({ korean, cloze, focus, meaning }) => {
    const explanation = `${korean} means “${meaning}” The form to notice is ${focus}.`;
    const punctuation = korean.match(/[.?!]$/u)?.[0] ?? '';
    const tiles = korean.replace(/[.?!]$/u, '').split(' ');
    const interchangeable = ['가장 제일', '써 적어'].find((pair) => pair.split(' ').includes(focus))?.split(' ') ?? [];
    const candidates = practice.map((row) => row.focus).filter((word) => !interchangeable.includes(word));
    return [
      choice(`Which Korean sentence means “${meaning}”?`, korean, practice.map((row) => row.korean), explanation),
      choice(`What does “${korean}” mean?`, meaning, practice.map((row) => row.meaning), explanation),
      choice(`Complete ${cloze} It should mean “${meaning}”`, focus, candidates, explanation),
      { prompt: `Build the model sentence for “${meaning}”`, tiles, punctuation, explanation },
    ];
  });
  return selectExamples(groups, test);
}

export function lessonQuestions(levelIndex, lessonIndex, test = false) {
  let pool;
  if (levelIndex > 0) {
    pool = grammarQuestions(levelIndex, lessonIndex, test);
  } else if (lessonIndex === 0) {
    pool = chartQuestions(test);
  } else if (lessonIndex <= readingBlocks.length) {
    pool = blockQuestions(readingBlocks[lessonIndex - 1], test);
  } else {
    pool = linkingQuestions(test);
  }
  if (!test) pool.push(...(koreanLevels[levelIndex].lessons[lessonIndex].practice ?? []));
  const unique = new Map(pool.map((question) => [question.prompt, question]));
  return shuffle([...unique.values()]).slice(0, test ? lessonTestLength : practiceLength);
}
