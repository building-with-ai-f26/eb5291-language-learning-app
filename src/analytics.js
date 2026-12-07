import './analytics.css';

const panel = document.querySelector('[data-analytics-surface]');
const surface = panel.dataset.analyticsSurface;
const properties = { app: 'word_of_mouth', surface };
const clickEvent = surface === 'product_page' ? 'try_app_clicked' : 'hear_it_clicked';
const events = new Set(['$pageview', clickEvent]);
const consentKey = `word-of-mouth.analytics-consent.${surface}`;
const token = import.meta.env.VITE_POSTHOG_TOKEN?.trim();
const apiHost = import.meta.env.VITE_POSTHOG_API_HOST?.trim();
const replayAvailable = surface === 'learner_app'
  && (import.meta.env.DEV || import.meta.env.VITE_POSTHOG_REPLAY_TEST === 'true');
const eventKeys = new Set(['token', 'distinct_id', '$device_id', '$session_id', '$window_id', '$process_person_profile']);
// These selectors use app-defined values. Profile names appear only in text and inputs.
const replayLayoutAttributes = new Set([
  'class', 'id', 'lang', 'aria-current', 'aria-disabled', 'aria-expanded', 'aria-invalid', 'aria-pressed',
  'data-course-target', 'data-next', 'data-page', 'data-result', 'data-role', 'data-state', 'data-step',
]);
// Only these app-owned controls and curriculum fields may show readable text in replay.
const replayPublicText = [
  '.app-brand', '#welcome-title', '#welcome-screen .description', '.welcome-storage',
  '.sign-in-divider', '.sign-in-word-pair p', '#create-local-profile',
  '#username-title label', '#username-error', '#username-form button', '.welcome-example :is(p, dt, dd)',
  '#learning-title', '.learner-nav button', '.course-menu-toggle', '.course-hero :is(h1, p, button)',
  '.language-list h2', '.saved-courses :is(h3, button)', '.dashboard-courses button', '#resume-title',
  '#resume-label', '#resume-description', '#resume-script span', '.dashboard-actions button',
  '.test-directory :is(h2, summary, span, button)', '.dashboard-filters :is(h2, p, label)', '.exercise-header :is(button, p)',
  '.course-overview :is(h2, button, p)', '.overview-objectives li',
  '[data-leave-profile]', '[data-google-auth] > button',
  '.site-sidebar :is(h2, button, a)', '.saved-courses :is(h2, p)', '#try-languages :is(h2, p)',
  '.learning-progress :is(h2, dt, dd)', '#path-title', '.path > h2', '.course-rows button',
  '#topic-practice :is(h2, h3, h4, li, button)', '#topic-locked',
  '#vocabulary :is(h2, button)', '#vocabulary-word', '#vocabulary-meaning', '#vocabulary-example p',
  '#review-progress', '#answer-feedback', '#practice-summary-title', '#practice-summary-progress',
  '#review-score', '#review-outcome',
  '#sentence-lesson :is(h2, h3, button, legend, summary)', '#sentence-progress', '#sentence-feedback', '#sentence-rule',
  '#grammar-guide :is(h2, button)', '#grammar-rules', '#tutorial-locked',
  '#best-friend-lesson :is(h2, h3, button)', '#best-friend-examples', '#best-friend-feedback',
  '#grammar-tutorial :is(h2, h3, button, legend)', '#tutorial-progress', '#tutorial-comparison', '#tutorial-feedback',
  ':is(#german-feed, #korean-feed, #spanish-feed) :is(h1, h2, h3, h4, p, button, summary, strong, .hangul-stroke)',
  '.analytics-panel summary', '.analytics-panel button', '.analytics-panel details > p',
  '.analytics-panel [data-replay] > p', '[data-recording-state]',
].join(', ');
let consent;
let sdk;
let loading;
let replay = false;
let replayAttempt = 0;
let replayStatusTimer;

panel.className = 'analytics-panel';
panel.innerHTML = `
  <details>
    <summary>Privacy choices</summary>
    <p>Optional analytics counts visits and the main action on this page.</p>
    <div class="analytics-actions">
      <button type="button" data-allow>Allow analytics</button>
      <button type="button" data-decline>Decline analytics</button>
    </div>
    <div data-replay hidden>
      <p>Session recording is optional and off by default. Public lessons and controls are visible in replay. Profile names, inputs, and other private text are masked. You can stop at any time.</p>
      <div class="analytics-actions">
        <button type="button" data-start-replay>Allow and start masked recording</button>
      </div>
      <p data-replay-status role="status"></p>
    </div>
    <p data-analytics-status role="status"></p>
  </details>
  <div class="recording-control" data-recording-control hidden>
    <span data-recording-state role="status"></span>
    <button type="button" data-stop-replay>Stop recording</button>
  </div>`;

const allow = panel.querySelector('[data-allow]');
const decline = panel.querySelector('[data-decline]');
const status = panel.querySelector('[data-analytics-status]');
const replayControls = panel.querySelector('[data-replay]');
const replayStatus = panel.querySelector('[data-replay-status]');
const startReplay = panel.querySelector('[data-start-replay]');
const stopReplay = panel.querySelector('[data-stop-replay]');
const recordingControl = panel.querySelector('[data-recording-control]');
const recordingState = panel.querySelector('[data-recording-state]');

try {
  consent = localStorage.getItem(consentKey);
} catch {
  // The choice still applies to this page when storage is unavailable.
}

function saveConsent(choice) {
  consent = choice;
  try {
    localStorage.setItem(consentKey, choice);
  } catch {
    // The choice still applies to this page.
  }
}

const learnerScreens = ['#learning-home', '#spanish-course', '#korean-course', '#german-course']
  .map((selector) => document.querySelector(selector)).filter(Boolean);

function learningProfileActive() {
  return learnerScreens.some((screen) => !screen.hidden);
}

function updateReplayControls() {
  const eligible = replayAvailable && consent === 'allowed' && sdk && learningProfileActive();
  replayControls.hidden = !eligible;
  if (!eligible && replay) {
    endReplay();
    status.textContent = 'Recording stopped when you left the profile.';
  }
}

if (replayAvailable) {
  const observer = new MutationObserver(updateReplayControls);
  for (const screen of learnerScreens) {
    observer.observe(screen, { attributes: true, attributeFilter: ['hidden'] });
  }
}

function filterEvent(event) {
  if (consent !== 'allowed') return null;
  if (event.event === '$snapshot' && replay) {
    return { ...event, properties: { ...event.properties, ...properties } };
  }
  if (!events.has(event.event)) return null;
  const safe = Object.fromEntries(Object.entries(event.properties).filter(([key]) => eventKeys.has(key)));
  return { event: event.event, uuid: event.uuid, timestamp: event.timestamp, properties: { ...safe, ...properties } };
}

function maskReplayAttribute(name, value, element) {
  if (replayLayoutAttributes.has(name)) return value;
  if (element instanceof HTMLLinkElement && element.rel === 'stylesheet') {
    const stylesheet = new URL(element.href);
    const assets = new URL('./assets/', window.location.href);
    if (stylesheet.origin === assets.origin && stylesheet.pathname.startsWith(assets.pathname)
        && stylesheet.pathname.endsWith('.css') && !stylesheet.search && !stylesheet.hash
        && ['_cssText', 'href', 'rel'].includes(name)) {
      return value;
    }
  }
  return '*'.repeat(value.length);
}

function maskReplayText(text, element) {
  if (element?.closest('#continue-local-profile') && text.startsWith('Continue as ')) {
    return `Continue as ${text.slice('Continue as '.length).replace(/\S/g, '*')}`;
  }
  if (!element?.closest('input, textarea, select, [contenteditable], #learning-username, .private-profile-name, .profile-initial, #continue-local-profile')
      && element?.closest(replayPublicText)) {
    return text;
  }
  return text.replace(/\S/g, '*');
}

function maskReplayMetadataUrl(request) {
  // The SDK also calls this hook with only a URL when building replay metadata.
  if (!request || !Object.hasOwn(request, 'name') || Object.keys(request).length !== 1
      || typeof request.name !== 'string') return undefined;
  const url = URL.parse(request.name);
  if (!url || url.origin !== window.location.origin) return undefined;

  const path = url.pathname.replace(/index\.html$/, '');
  if (path !== '/' && path !== '/eb5291-language-learning-app/') return undefined;
  return { name: new URL(path, window.location.origin).href };
}

function enableAnalytics() {
  if (!token || !apiHost || consent !== 'allowed') return;
  if (loading || sdk) return;
  status.textContent = 'Loading analytics…';
  loading = import('posthog-js').then(({ default: posthog }) => {
    if (consent !== 'allowed') return;
    sdk = posthog.init(token, {
      api_host: apiHost,
      persistence: 'memory',
      persistence_name: 'word_of_mouth',
      opt_out_capturing_cookie_prefix: 'wom_consent_',
      person_profiles: 'never',
      save_referrer: false,
      save_campaign_params: false,
      autocapture: false,
      capture_pageview: false,
      capture_pageleave: false,
      capture_exceptions: false,
      capture_performance: false,
      capture_heatmaps: false,
      rageclick: false,
      disable_surveys: true,
      disable_web_experiments: true,
      disable_conversations: true,
      disable_product_tours: true,
      advanced_disable_toolbar_metrics: true,
      advanced_disable_feature_flags: true,
      disable_session_recording: true,
      enable_recording_console_log: false,
      request_batching: false,
      session_recording: {
        maskAllInputs: true,
        maskTextSelector: '*',
        maskTextFn: maskReplayText,
        maskAllElementAttributes: false,
        maskAttributeFn: maskReplayAttribute,
        recordHeaders: false,
        recordBody: false,
        recordCrossOriginIframes: false,
        recordCanvas: false,
        captureJsonLd: false,
        maskCapturedNetworkRequestFn: maskReplayMetadataUrl,
      },
      before_send: filterEvent,
    });
    sdk.opt_in_capturing({ captureEventName: false });
    sdk.register(properties);
    sdk.capture('$pageview', properties);
    status.textContent = 'Analytics allowed. Replay is off.';
    updateReplayControls();
  }).catch(() => {
    status.textContent = 'Analytics could not load. You can still use this page.';
  }).finally(() => {
    loading = undefined;
  });
}

allow.disabled = !token || !apiHost;
if (allow.disabled) status.textContent = 'Analytics is not configured in this preview.';
else if (consent === 'declined') status.textContent = 'Analytics and replay are off.';
else if (consent === 'allowed') enableAnalytics();

allow.addEventListener('click', () => {
  if (consent === 'allowed' && sdk) return;
  saveConsent('allowed');
  if (sdk) {
    sdk.opt_in_capturing({ captureEventName: false });
    updateReplayControls();
    status.textContent = 'Analytics allowed. Replay is off.';
  } else enableAnalytics();
});

function endReplay() {
  clearInterval(replayStatusTimer);
  replayAttempt += 1;
  const wasRecording = replay;
  replay = false;
  if (wasRecording) sdk.stopSessionRecording();
  startReplay.disabled = false;
  recordingControl.hidden = true;
}

decline.addEventListener('click', () => {
  endReplay();
  saveConsent('declined');
  sdk?.opt_out_capturing();
  replayControls.hidden = true;
  replayStatus.textContent = '';
  status.textContent = 'Analytics and replay are off.';
});

startReplay.addEventListener('click', async () => {
  if (!replayAvailable || consent !== 'allowed' || !sdk || replay || !learningProfileActive()) return;
  replay = true;
  const attempt = ++replayAttempt;
  startReplay.disabled = true;
  recordingControl.hidden = false;
  recordingState.textContent = 'Starting masked recording…';
  replayStatus.textContent = '';
  stopReplay.focus();

  try {
    // Load the installed recorder only after separate recording consent.
    await import('posthog-js/dist/posthog-recorder');
    if (attempt !== replayAttempt) return;
    sdk.startSessionRecording();
  } catch {
    if (attempt === replayAttempt) reportReplayFailure();
    return;
  }

  const deadline = Date.now() + 8000;
  replayStatusTimer = setInterval(() => {
    if (sdk.sessionRecordingStarted()) {
      clearInterval(replayStatusTimer);
      recordingState.textContent = 'Masked recording is on';
    } else if (Date.now() >= deadline) {
      reportReplayFailure();
    }
  }, 250);
});

function reportReplayFailure() {
  endReplay();
  replayStatus.textContent = 'Recording couldn’t start in this browser. You can keep learning.';
  if (panel.contains(document.activeElement) || document.activeElement === document.body) {
    focusReplayChoice();
  }
}

function focusReplayChoice() {
  if (panel.querySelector('details').open) startReplay.focus();
  else panel.querySelector('summary').focus();
}

stopReplay.addEventListener('click', () => {
  endReplay();
  replayStatus.textContent = 'Recording stopped. Analytics is still allowed.';
  focusReplayChoice();
});

document.addEventListener('click', (event) => {
  const control = event.target.closest?.(`[data-analytics-event="${clickEvent}"]`);
  if (!control || control.getAttribute('aria-disabled') === 'true' || consent !== 'allowed') return;
  sdk?.capture(clickEvent, properties, { transport: 'sendBeacon' });
}, true);
