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
      <p>Session recording is optional and off by default. If you start it, PostHog records how you use this page with all page text and inputs masked. You can stop at any time.</p>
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

function learningProfileActive() {
  return Boolean(document.querySelector('#learning-home:not([hidden]), #spanish-course:not([hidden])'));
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
  for (const selector of ['#learning-home', '#spanish-course']) {
    observer.observe(document.querySelector(selector), { attributes: true, attributeFilter: ['hidden'] });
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
        maskAllElementAttributes: true,
        recordHeaders: false,
        recordBody: false,
        recordCrossOriginIframes: false,
        recordCanvas: false,
        captureJsonLd: false,
        maskCapturedNetworkRequestFn: () => undefined,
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
