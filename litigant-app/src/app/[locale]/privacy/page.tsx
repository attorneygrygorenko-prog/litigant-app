import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import PageHero from '@/components/PageHero';
import type { Locale } from '@/i18n/routing';
import { SITE_URL, alternates } from '@/lib/seo';
import { buildBreadcrumb } from '@/lib/jsonld';
import { PRIVACY, PRIVACY_UPDATED } from '@/data/privacy';

const HOME: Record<Locale, string> = { ua: 'Головна', en: 'Home', ro: 'Acasă' };
const DATE_LOCALE: Record<Locale, string> = { ua: 'uk-UA', en: 'en-GB', ro: 'ro-RO' };

const h2 = {
  fontFamily: 'var(--serif)',
  fontSize: 28,
  fontWeight: 600,
  margin: '44px 0 14px',
  color: 'var(--n)'
} as const;
const para = { fontSize: 17, lineHeight: 1.8, color: 'var(--t)', marginBottom: 16 } as const;

export function generateMetadata({ params: { locale } }: { params: { locale: Locale } }): Metadata {
  const p = PRIVACY[locale];
  const url = `${SITE_URL}/${locale}/privacy`;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: url, ...alternates('/privacy') },
    openGraph: { title: p.metaTitle, description: p.metaDescription, url }
  };
}

/** Turns the contact email inside the text into a mailto link. */
function withEmail(text: string) {
  return text.split(/(kyiv@litigant\.legal)/).map((part, i) =>
    part === 'kyiv@litigant.legal' ? (
      <a key={i} href={`mailto:${part}`} style={{ textDecoration: 'underline' }}>{part}</a>
    ) : (
      part
    )
  );
}

export default function PrivacyPage({ params: { locale } }: { params: { locale: Locale } }) {
  setRequestLocale(locale);
  const p = PRIVACY[locale];
  const breadcrumbLd = buildBreadcrumb(locale, [
    { name: HOME[locale], href: '/' },
    { name: p.title, href: '/privacy' }
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <PageHero breadcrumb={p.title} title={p.title} lead={p.lead} />
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 780 }}>
          <p style={{ fontSize: 14, color: 'var(--m)' }}>
            {p.updated}:{' '}
            <time dateTime={PRIVACY_UPDATED}>
              {new Intl.DateTimeFormat(DATE_LOCALE[locale], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(PRIVACY_UPDATED))}
            </time>
          </p>
          {p.sections.map((s) => (
            <div key={s.h2}>
              <h2 style={h2}>{s.h2}</h2>
              {s.p?.map((t) => <p key={t} style={para}>{withEmail(t)}</p>)}
              {s.list && (
                <ul style={{ ...para, paddingLeft: 22, listStyle: 'disc' }}>
                  {s.list.map((t) => <li key={t} style={{ marginBottom: 8 }}>{t}</li>)}
                </ul>
              )}
              {s.after?.map((t) => <p key={t} style={para}>{withEmail(t)}</p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
