'use client';

import { useEffect } from 'react';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const COOKIE_NAME = 'litigant_utm';
const TTL_DAYS = 30;

type Utm = Record<string, string>;

function readCookie(name: string): string | null {
  const match = document.cookie.split('; ').find((c) => c.startsWith(`${name}=`));
  return match ? match.split('=').slice(1).join('=') : null;
}

function readStoredUtm(): Utm | null {
  try {
    const raw = readCookie(COOKIE_NAME);
    return raw ? (JSON.parse(decodeURIComponent(raw)) as Utm) : null;
  } catch {
    return null;
  }
}

function readUrlUtm(): Utm | null {
  const params = new URL(window.location.href).searchParams;
  const collected: Utm = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) collected[key] = value.slice(0, 200);
  }
  return Object.keys(collected).length ? collected : null;
}

/** sessionStorage copy is read by HeroTag and ScrollTrigger on later pages. */
function syncSession(utm: Utm | null) {
  try {
    for (const key of UTM_KEYS) {
      const value = utm?.[key];
      if (typeof value === 'string') window.sessionStorage.setItem(key, value);
      else if (!utm) window.sessionStorage.removeItem(key);
    }
  } catch {
    /* sessionStorage unavailable — degrade silently */
  }
}

/**
 * Remembers campaign tags only after «Accept» in the cookie banner. Until then
 * they live in memory, so accepting on a later page still keeps the source.
 */
export default function UtmCapture() {
  useEffect(() => {
    const fromUrl = readUrlUtm();
    // First touch wins for the cookie; the latest link wins for the session.
    const firstTouch = readStoredUtm() ?? fromUrl;
    const latest = fromUrl ?? firstTouch;

    const apply = () => {
      if (readCookie('litigant_consent') !== 'accepted') {
        document.cookie = `${COOKIE_NAME}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        syncSession(null);
        return;
      }
      if (latest) syncSession(latest);
      if (!firstTouch || readCookie(COOKIE_NAME)) return;
      const expires = new Date(Date.now() + TTL_DAYS * 86400 * 1000).toUTCString();
      const value = encodeURIComponent(JSON.stringify(firstTouch));
      document.cookie = `${COOKIE_NAME}=${value}; expires=${expires}; path=/; SameSite=Lax`;
    };

    apply();
    window.addEventListener('cookie-consent-change', apply);
    return () => window.removeEventListener('cookie-consent-change', apply);
  }, []);

  return null;
}
