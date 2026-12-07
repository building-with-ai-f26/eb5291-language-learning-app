import { hangulGroups, hangulRomanization } from './hangul-content.js';

function element(tag, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function drawPenStroke(context, coordinates) {
  context.beginPath();
  context.moveTo(coordinates[0], coordinates[1]);
  for (let index = 2; index < coordinates.length; index += 2) {
    context.lineTo(coordinates[index], coordinates[index + 1]);
  }
  context.stroke();
}

function strokeDiagram(strokes, activeStroke) {
  const canvas = element('canvas');
  canvas.width = canvas.height = 120;
  canvas.setAttribute('aria-hidden', 'true');
  const context = canvas.getContext('2d');
  context.translate(10, 10);
  context.strokeStyle = '#d4e3df';
  context.setLineDash([2, 4]);
  drawPenStroke(context, [0, 50, 100, 50]);
  drawPenStroke(context, [50, 0, 50, 100]);
  context.setLineDash([]);
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.lineWidth = 4;
  context.strokeStyle = '#b0c4bf';
  for (const { coordinates } of strokes.slice(0, activeStroke)) drawPenStroke(context, coordinates);

  const { coordinates } = strokes[activeStroke];
  context.strokeStyle = '#0b6b5e';
  drawPenStroke(context, coordinates);
  const [previousX, previousY, endX, endY] = coordinates.slice(-4);
  const angle = Math.atan2(endY - previousY, endX - previousX);
  const point = (offset) => [endX - 9 * Math.cos(angle + offset), endY - 9 * Math.sin(angle + offset)];
  context.lineWidth = 2.5;
  drawPenStroke(context, [...point(-0.55), endX, endY, ...point(0.55)]);
  return canvas;
}

export function createHangulGuide(speechControls) {
  const guide = element('section', '', 'hangul-guide');
  const intro = element('p', 'Start with the basic vowels and consonants. The Latin letters show Revised Romanization. Select a letter to see its stroke order and hear it in a syllable.');
  const picker = element('div', '', 'hangul-picker');
  const panel = element('section', '', 'hangul-letter-detail');
  panel.setAttribute('aria-labelledby', 'hangul-letter-title');
  const options = [];

  function selectLetter(index, moveFocus = false) {
    window.speechSynthesis?.cancel();
    const selected = options[index];
    options.forEach(({ control }, optionIndex) => {
      control.setAttribute('aria-pressed', String(optionIndex === index));
    });
    const { letter, label, data: [sample, pronunciation, strokes] } = selected;
    const romanization = hangulRomanization[letter];
    const isVowel = typeof romanization === 'string';
    const sampleRomanization = isVowel ? romanization : `${romanization[0]}a`;
    const letterTitle = element('h3', '', 'hangul-letter-title');
    letterTitle.id = 'hangul-letter-title';
    const glyph = element('span', letter);
    glyph.lang = 'ko';
    letterTitle.append(glyph, ' ', element('span', label, 'hangul-detail-romanization'));
    letterTitle.tabIndex = -1;
    const sound = element('div', '', 'hangul-sound');
    const sampleText = element('strong', 'Example ');
    const syllable = element('span', sample);
    syllable.lang = 'ko';
    sampleText.append(syllable, ` (${sampleRomanization})`);
    sound.append(sampleText, ...speechControls(sample, `Listen to ${sample}`, `Listen to ${sample}`));
    if (letter === 'ㅇ') sound.append(...speechControls('앙', 'Listen to 앙 (ang)', 'Listen to 앙 (ang)'));

    const steps = element('ol', '', 'hangul-strokes');
    for (const [stepIndex, { cue }] of strokes.entries()) {
      const step = element('li', '', 'hangul-stroke');
      step.append(strokeDiagram(strokes, stepIndex), element('span', cue));
      steps.append(step);
    }

    const returnToChart = element('button', 'Back to letter chart', 'vocabulary-button');
    returnToChart.type = 'button';
    returnToChart.addEventListener('click', () => selected.control.focus());
    const pronunciationNote = element('p', pronunciation);
    const position = !isVowel && romanization[0] && romanization[1]
      ? element('p', `Use ${romanization[0]} before a vowel and ${romanization[1]} before another consonant or at the end of a word.`)
      : null;
    panel.replaceChildren(letterTitle, sound, ...(position ? [position] : []), pronunciationNote, element('h4', 'How to write it'),
      element('p', 'Follow the arrows. Each box adds one pen stroke.'), steps, returnToChart);
    if (moveFocus) letterTitle.focus();
  }

  for (const { title: groupTitle, letters } of hangulGroups) {
    const group = element('div', '', 'hangul-group');
    const heading = element('h3', groupTitle);
    const keys = element('div', '', 'hangul-keys');
    keys.setAttribute('role', 'group');
    keys.setAttribute('aria-label', groupTitle);
    for (const [letter, data] of Object.entries(letters)) {
      const index = options.length;
      const romanization = hangulRomanization[letter];
      const label = typeof romanization === 'string' ? romanization : [romanization[0] || 'silent', ...romanization.slice(1)].join(' / ');
      const control = element('button', '', 'vocabulary-button');
      control.type = 'button';
      const glyph = element('span', letter);
      glyph.lang = 'ko';
      control.append(glyph, ' ', element('span', label, 'hangul-key-romanization'));
      control.addEventListener('click', () => selectLetter(index, true));
      keys.append(control);
      options.push({ letter, label, data, control });
    }
    group.append(heading, keys);
    picker.append(group);
  }

  selectLetter(0);
  guide.append(intro, picker, panel);
  return guide;
}
