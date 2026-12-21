import { createClient } from '@supabase/supabase-js';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';

const NATIVE_REDIRECT = 'de.eventapp.mobile://login-callback';
const isNative = Capacitor.isNativePlatform();

const nativeStorage = {
  getItem: async (key) => (await Preferences.get({ key })).value,
  setItem: async (key, value) => Preferences.set({ key, value }),
  removeItem: async (key) => Preferences.remove({ key }),
};

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storage: isNative ? nativeStorage : window.localStorage,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: !isNative,
    ...(isNative ? { flowType: 'pkce' } : {}),
  },
});

// Deep-Link Callback abfangen (funktioniert mit PKCE ?code= UND #access_token=)
let lastHandledUrl = '';
async function handleOAuthUrl(rawUrl) {
  if (!rawUrl || !rawUrl.startsWith(NATIVE_REDIRECT) || rawUrl === lastHandledUrl) return;
  lastHandledUrl = rawUrl;
  try {
    await Browser.close().catch(() => {});
    const parsed = new URL(rawUrl);
    const code = parsed.searchParams.get('code');
    if (code) {
      await supabase.auth.exchangeCodeForSession(code);
      return;
    }
    const hash = parsed.hash ? parsed.hash.slice(1) : '';
    const params = new URLSearchParams(hash);
    const access_token = params.get('access_token');
    const refresh_token = params.get('refresh_token');
    if (access_token && refresh_token) {
      await supabase.auth.setSession({ access_token, refresh_token });
    }
  } catch (err) {
    console.error('OAuth Deep-Link Fehler:', err);
  }
}

if (isNative) {
  App.addListener('appUrlOpen', ({ url }) => { handleOAuthUrl(url); });
  App.getLaunchUrl().then((res) => { if (res?.url) handleOAuthUrl(res.url); }).catch(() => {});
}

export async function signInWithGoogle() {
  if (isNative) {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: NATIVE_REDIRECT,
        skipBrowserRedirect: true,
      },
    });
    if (error) throw error;
    if (data?.url) await Browser.open({ url: data.url });
    return;
  }
  const redirectTo = window.location.origin + window.location.pathname;
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo },
  });
  if (error) throw error;
}

export async function callServerApi(path, options = {}) {
  const { data: { session } } = await supabase.auth.getSession();
  const res = await fetch(`${supabaseUrl}/functions/v1/server-api${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      apikey: supabaseKey,
      ...(session ? { Authorization: `Bearer ${session.access_token}` } : {}),
      ...(options.headers || {}),
    },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error || 'Serverfehler');
  return body;
}
