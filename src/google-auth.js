const projectUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

if (projectUrl && publishableKey?.startsWith('sb_publishable_')) {
  void initializeGoogleAuth();
}

async function initializeGoogleAuth() {
  const callback = new URL(window.location.href);
  const redirectTo = new URL('./', callback).href;
  const fragment = new URLSearchParams(callback.hash.slice(1));
  const code = callback.searchParams.get('code');
  const callbackFailed = [callback.searchParams, fragment].some(
    (params) => params.has('error') || params.has('error_code') || params.has('error_description'),
  );

  // Remove OAuth parameters before other modules can record the page URL.
  if (code || callbackFailed) {
    for (const name of ['code', 'error', 'error_code', 'error_description']) {
      callback.searchParams.delete(name);
    }
    if (fragment.has('error') || fragment.has('error_code') || fragment.has('error_description')) {
      callback.hash = '';
    }
    window.history.replaceState(window.history.state, '', callback);
  }

  const controls = [...document.querySelectorAll('[data-google-auth]')].map((container) => {
    const button = document.createElement('button');
    const status = document.createElement('small');
    button.className = 'vocabulary-button';
    button.type = 'button';
    status.setAttribute('role', 'status');
    container.append(button, status);
    container.hidden = false;
    return { button, status };
  });
  let signedIn = false;
  let busy = true;
  let message = 'Checking sign-in…';

  function render() {
    for (const { button, status } of controls) {
      button.textContent = signedIn ? 'Sign out' : 'Continue with Google';
      button.disabled = busy;
      status.textContent = message;
      status.style.display = 'block';
    }
  }

  render();
  try {
    const { createClient } = await import('@supabase/supabase-js');
    const { auth } = createClient(projectUrl, publishableKey, {
      auth: { flowType: 'pkce', detectSessionInUrl: false },
    });
    const result = code && !callbackFailed
      ? await auth.exchangeCodeForSession(code)
      : await auth.getSession();
    signedIn = Boolean(result.data.session);
    busy = false;
    message = callbackFailed || result.error ? 'Google sign-in could not be completed. Please try again.' : '';
    render();

    auth.onAuthStateChange((event, session) => {
      signedIn = Boolean(session);
      render();
    });

    for (const { button } of controls) {
      button.addEventListener('click', async () => {
        const signingOut = signedIn;
        busy = true;
        message = signingOut ? 'Signing out…' : 'Opening Google…';
        render();
        try {
          if (signingOut) {
            const { error } = await auth.signOut({ scope: 'local' });
            if (error) throw error;
            signedIn = false;
            message = 'Signed out of Google in Word of Mouth.';
          } else {
            const { data, error } = await auth.signInWithOAuth({
              provider: 'google',
              options: { redirectTo, skipBrowserRedirect: true },
            });
            if (error || !data.url) throw error ?? new Error('No sign-in URL');
            window.location.assign(data.url);
            return;
          }
        } catch {
          message = signingOut ? 'Could not sign out. Please try again.' : 'Could not open Google sign-in. Please try again.';
        }
        busy = false;
        render();
      });
    }
  } catch {
    message = 'Google sign-in is unavailable. You can still use your local profile.';
    render();
  }
}
