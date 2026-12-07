// Brackets mark the focus of the sentence. The last five models feed the test.
export function createModelLesson(id, title, pattern, rule, notes, sentences) {
  const models = sentences.trim().split('\n').map((line) => {
    const [marked, meaning, distractors] = line.trim().split(' | ');
    const [before, focus, after] = marked.split(/[\[\]]/u);
    return { before, focus, after, meaning, distractors: distractors?.split(', ') ?? [],
      phrase: before + focus + after };
  });
  return {
    id, title, pattern, rule, models,
    examples: models.slice(0, 3).map(({ phrase, meaning }, index) => [phrase, meaning, notes[index]]),
  };
}
