const desktopPanel = window.matchMedia('(min-width: 61rem)');

function element(tag, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function linkButton(label, open, className) {
  const button = element('button', label, className);
  button.type = 'button';
  button.addEventListener('click', open);
  return button;
}

function drawPath(canvas, states) {
  const width = 44;
  const rowHeight = 62;
  const context = canvas.getContext('2d');
  if (!context) return;
  canvas.width = width * 2;
  canvas.height = rowHeight * states.length * 2;
  context.scale(2, 2);
  context.lineWidth = 3;
  const dots = states.map((_, index) => [index % 2 ? 31 : 13, (index + 0.5) * rowHeight]);

  let previousX = 26;
  let previousY = 6;
  dots.forEach(([x, y], index) => {
    const { passed } = states[index];
    const middle = (previousY + y) / 2;
    context.beginPath();
    context.moveTo(previousX, previousY);
    context.bezierCurveTo(previousX, middle, x, middle, x, y);
    context.strokeStyle = passed ? '#08796b' : '#becdca';
    context.stroke();
    previousX = x;
    previousY = y;
  });

  dots.forEach(([x, y], index) => {
    const { passed, current } = states[index];
    context.beginPath();
    context.arc(x, y, current ? 8 : 6, 0, Math.PI * 2);
    context.fillStyle = passed ? '#08796b' : '#fff';
    context.fill();
    context.strokeStyle = passed || current ? '#08796b' : '#a7bab5';
    context.lineWidth = 2.5;
    context.stroke();
  });
}

export function createCourseProgress(panel, { language, scoreLabel, levels }) {
  const disclosure = element('details', '', 'course-progress-disclosure');
  const summary = element('summary', '', 'course-progress-summary');
  const title = element('h2', `${language} progress`);
  const score = element('span', '', 'course-progress-score');
  score.setAttribute('role', 'status');
  const meter = element('progress');
  meter.setAttribute('aria-label', `${language} course progress`);
  summary.append(title, score, meter);
  const scroll = element('div', '', 'course-progress-scroll');
  const sections = levels.map((level, index) => {
    const section = element('section', '', 'course-progress-level');
    const heading = element('h3');
    const label = `Level ${index + 1} · ${level.title}`;
    const levelLink = level.open ? linkButton(label, level.open, 'course-progress-level-link') : element('span', label);
    heading.append(levelLink);
    const track = element('div', '', 'course-progress-track');
    const canvas = element('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    const list = element('ol', '', 'course-progress-lessons');
    const entries = level.lessons.map((lesson) => {
      const item = element('li');
      const button = linkButton(lesson.title, lesson.open, 'course-progress-lesson-link');
      const status = element('span');
      item.append(button, status);
      list.append(item);
      return { lesson, item, button, status };
    });
    track.append(canvas, list);
    section.append(heading, track);
    const quiz = level.quiz ? linkButton('Level quiz', level.quiz.open, 'course-progress-quiz') : null;
    if (quiz) section.append(quiz);
    scroll.append(section);
    return { section, level, canvas, entries, levelLink, quiz };
  });
  disclosure.append(summary, scroll);
  panel.replaceChildren(disclosure);
  disclosure.open = desktopPanel.matches;
  desktopPanel.addEventListener('change', ({ matches }) => {
    if (!panel.closest('.overview-aside')) disclosure.open = matches;
  });

  let active;
  function keepActiveEntryVisible() {
    if (!active || !disclosure.open) return;
    const entry = active.getBoundingClientRect();
    const viewport = scroll.getBoundingClientRect();
    if (entry.top < viewport.top || entry.bottom > viewport.bottom) {
      scroll.scrollTop += entry.top - viewport.top - 12;
    }
  }

  disclosure.addEventListener('toggle', keepActiveEntryVisible);

  return function update(levelIndex, lessonIndex, quizActive = false) {
    let total = 0;
    let completed = 0;
    active = null;
    for (const [index, { level, levelLink, canvas, entries, quiz }] of sections.entries()) {
      const currentLevel = levelIndex === index;
      if (currentLevel && lessonIndex === undefined && !quizActive) {
        levelLink.setAttribute('aria-current', 'location');
        active = levelLink;
      } else {
        levelLink.removeAttribute('aria-current');
      }
      const states = entries.map(({ lesson, item, button, status }, entryIndex) => {
        const passed = Boolean(lesson.passed?.());
        const locked = Boolean(lesson.locked?.());
        const current = currentLevel && lessonIndex === entryIndex;
        if (lesson.passed) total += 1;
        if (passed) completed += 1;
        button.disabled = locked;
        if (current) {
          button.setAttribute('aria-current', 'step');
          active = item;
        } else {
          button.removeAttribute('aria-current');
        }
        status.textContent = passed ? 'Passed' : locked ? 'Locked' : current ? 'Current lesson' : '';
        return { passed, current };
      });
      drawPath(canvas, states);
      if (quiz) {
        quiz.textContent = level.quiz.passed() ? 'Level quiz · Passed' : 'Level quiz';
        if (currentLevel && quizActive) {
          quiz.setAttribute('aria-current', 'location');
          active = quiz;
        } else {
          quiz.removeAttribute('aria-current');
        }
      }
    }
    const message = `${completed} of ${total} ${scoreLabel} passed`;
    if (score.textContent !== message) score.textContent = message;
    meter.max = total;
    meter.value = completed;
    keepActiveEntryVisible();
  };
}
