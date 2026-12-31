'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import LogoMark from './LogoMark';
import s from './HolidayGreeting.module.css';

/**
 * New Year greeting, New Year 2027 only: it stops showing by itself at UNTIL.
 * After that this file, its CSS module and the mount in [locale]/layout.tsx
 * can be deleted. Once per browser session, like the other popups.
 */
const UNTIL = Date.parse('2027-01-08T00:00:00+02:00');
const SESSION_KEY = 'greeting_2027_shown';
const DELAY_MS = 1500;

const COPY = {
  ua: {
    label: 'Новорічна ухвала',
    title: 'Клопотання про щасливий 2027-й',
    accent: 'задоволено повністю',
    text: 'Оскарженню не підлягає. Зі старими боргами допоможемо, нові на свята радимо робити тільки мандаринами.',
    thanks: 'Тихих вам свят. І дякуємо тим, хто їх береже.',
    ok: 'Дякую, і вас',
    close: 'Закрити'
  },
  en: {
    label: 'New Year order',
    title: 'The motion for a happy 2027 is',
    accent: 'granted in full',
    text: 'No appeal lies. We can help with the old debts; any new ones this week are best owed in tangerines.',
    thanks: 'A quiet holiday to you, and our thanks to those who keep it safe.',
    ok: 'Thank you, same to you',
    close: 'Close'
  },
  ro: {
    label: 'Încheiere de Anul Nou',
    title: 'Cererea pentru un 2027 fericit a fost',
    accent: 'admisă în totalitate',
    text: 'Fără drept de apel. Cu datoriile vechi vă ajutăm noi, iar pe cele noi, de sărbători, faceți-le doar în mandarine.',
    thanks: 'Sărbători liniștite. Și mulțumim celor care le păzesc.',
    ok: 'Mulțumesc, la fel',
    close: 'Închide'
  }
};

export default function HolidayGreeting() {
  const locale = useLocale() as keyof typeof COPY;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const okRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (Date.now() >= UNTIL) return;
    // Never interrupt someone on the contact or privacy page.
    if (!pathname || /\/(kontakty|privacy)\/?$/.test(pathname)) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      return;
    }
    let timer = 0;
    const show = () => {
      const typing = document.activeElement?.matches('input, textarea, select');
      if (typing || document.querySelector('.ei-overlay')) return;
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        /* ignore */
      }
      setOpen(true);
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(show, DELAY_MS);
    };
    // First visit: the cookie choice goes first, the greeting follows it.
    if (document.cookie.includes('litigant_consent=')) schedule();
    else window.addEventListener('cookie-consent-change', schedule, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('cookie-consent-change', schedule);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    // ExitIntent checks this flag so that two dialogs never stack.
    document.body.dataset.greeting = 'open';
    okRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      delete document.body.dataset.greeting;
      window.removeEventListener('keydown', onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  if (!open) return null;
  const c = COPY[locale] ?? COPY.en;

  return (
    <div
      className={s.overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className={s.card} role="dialog" aria-labelledby="hg-title" aria-describedby="hg-text">
        <button type="button" className={s.close} onClick={close} aria-label={c.close}>
          ×
        </button>
        <svg className={s.clock} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
          <circle cx="60" cy="60" r="56" />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1="60" y1="8" x2="60" y2={i % 3 ? 12 : 16} transform={`rotate(${i * 30} 60 60)`} />
          ))}
          <line className={s.hour} x1="60" y1="60" x2="60" y2="32" />
          <line className={s.minute} x1="60" y1="60" x2="60" y2="18" />
        </svg>
        <p className={s.label}>{c.label}</p>
        <h2 id="hg-title" className={s.title}>
          {c.title} <em>{c.accent}</em>
        </h2>
        <div id="hg-text">
          <p className={s.text}>{c.text}</p>
          <p className={s.text}>{c.thanks}</p>
        </div>
        <button ref={okRef} type="button" className="btn btn-g" onClick={close}>
          {c.ok}
        </button>
        <p className={s.sign}>
          <LogoMark size={20} /> Litigant
        </p>
      </div>
    </div>
  );
}
