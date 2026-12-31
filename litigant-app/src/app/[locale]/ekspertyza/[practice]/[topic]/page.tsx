import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { Link } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';
import { OG_IMAGE, SITE_URL } from '@/lib/seo';
import { PRACTICE_BY_SLUG, PRACTICES, SLUG_BY_LOCALE } from '@/data/practices';
import { BANKRUPTCY_TOPICS, BANKRUPTCY_UPDATED, bankruptcyTopicBySlug } from '@/data/bankruptcy-ua';
import { buildBreadcrumb, buildFaqJsonLd } from '@/lib/jsonld';
import { ERAU_PROFILE_URL } from '@/data/social';

/**
 * Ukrainian-only landings under the bankruptcy practice («адвокат з
 * банкрутства …»). Other locales redirect to their own practice page, so
 * LangSwitch never ends in a 404.
 */
export const revalidate = 86400;

interface Params {
  params: { locale: Locale; practice: string; topic: string };
}

const PARENT = `/ekspertyza/${SLUG_BY_LOCALE.bankruptcy.ua}`;

export function generateStaticParams() {
  return BANKRUPTCY_TOPICS.map((t) => ({
    locale: 'ua',
    practice: SLUG_BY_LOCALE.bankruptcy.ua,
    topic: t.slug,
  }));
}

export function generateMetadata({ params: { locale, topic } }: Params): Metadata {
  const t = bankruptcyTopicBySlug(topic);
  if (!t || locale !== 'ua') return {};
  const url = `${SITE_URL}/ua${PARENT}/${t.slug}`;
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: { canonical: url, languages: { uk: url } },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url,
      type: 'article',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: t.h1 }],
    },
  };
}

const h2 = { fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 600, margin: '44px 0 14px', color: 'var(--n)' } as const;
const para = { fontSize: 17, lineHeight: 1.8, color: 'var(--t)', marginBottom: 16 } as const;

export default function BankruptcyTopicPage({ params: { locale, practice, topic } }: Params) {
  if (PRACTICE_BY_SLUG[practice] !== 'bankruptcy') notFound();
  const t = bankruptcyTopicBySlug(topic);
  if (!t) notFound();
  if (locale !== 'ua') redirect(`/${locale}/ekspertyza/${SLUG_BY_LOCALE.bankruptcy[locale]}`);
  if (practice !== SLUG_BY_LOCALE.bankruptcy.ua) redirect(`/ua${PARENT}/${t.slug}`);
  setRequestLocale(locale);

  const parent = PRACTICES.bankruptcy.ua;
  const path = `${PARENT}/${t.slug}`;
  const url = `${SITE_URL}/ua${path}`;
  const updated = t.updated ?? BANKRUPTCY_UPDATED;

  const ld = [
    buildBreadcrumb(locale, [
      { name: parent.breadcrumbHome, href: '/' },
      { name: parent.breadcrumbPractices, href: '/ekspertyza' },
      { name: parent.breadcrumbCurrent, href: PARENT },
      { name: t.name, href: path },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      url,
      name: t.h1,
      description: t.metaDescription,
      serviceType: t.name,
      inLanguage: 'uk',
      provider: { '@id': `${SITE_URL}/#firm` },
      areaServed: t.areas ?? [{ '@type': 'Country', name: 'Україна' }],
    },
    buildFaqJsonLd(locale, path.slice(1), t.faq.map(([q, a]) => ({ q, a }))),
  ];

  return (
    <article lang="uk">
      {ld.map((x, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />
      ))}

      <section className="ph">
        <div className="wrap">
          <div className="bc">
            <Link href="/">{parent.breadcrumbHome}</Link>
            <span>/</span>
            <Link href="/ekspertyza">{parent.breadcrumbPractices}</Link>
            <span>/</span>
            <Link href={PARENT}>{parent.breadcrumbCurrent}</Link>
            <span>/</span>
            <span>{t.name}</span>
          </div>
          <h1>{t.h1}</h1>
        </div>
      </section>

      <section className="sec">
        <div className="wrap" style={{ maxWidth: 780 }}>
          <p style={{ ...para, fontSize: 19, color: 'var(--n)' }}>{t.lead}</p>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--m)' }}>
            Юрій Григоренко, адвокат (<a href={ERAU_PROFILE_URL} target="_blank" rel="noopener">свідоцтво № 002787</a>),
            секретар Комітету НААУ з питань банкрутства, арбітражний керуючий з 2018 року. Оновлено{' '}
            <time dateTime={updated}>
              {new Intl.DateTimeFormat('uk-UA', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(updated))}
            </time>
          </p>

          {t.sections.map((s) => (
            <div key={s.h2}>
              <h2 style={h2}>{s.h2}</h2>
              {s.p?.map((x) => <p key={x} style={para}>{x}</p>)}
              {s.list && (
                <ul style={{ ...para, paddingLeft: 22, listStyle: 'disc' }}>
                  {s.list.map((x) => <li key={x} style={{ marginBottom: 8 }}>{x}</li>)}
                </ul>
              )}
              {s.after && <p style={para}>{s.after}</p>}
            </div>
          ))}

          {t.related && (
            <p style={para}>
              Докладніше: <Link href={t.related.href}>{t.related.label}</Link>
            </p>
          )}

          <div style={{ margin: '44px 0 0', padding: '28px 32px', background: 'var(--f)', borderLeft: '3px solid var(--g)' }}>
            <p style={{ ...para, marginBottom: 12, fontFamily: 'var(--serif)', fontSize: 21, fontWeight: 600, color: 'var(--n)' }}>{t.ctaTitle}</p>
            <p style={{ ...para, fontSize: 16 }}>{t.ctaText}</p>
            <p style={{ margin: 0, fontSize: 15 }}>
              <Link href="/kontakty" style={{ fontWeight: 600 }}>Звернутися до адвоката →</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--f)' }}>
        <div className="wrap" style={{ maxWidth: 780 }}>
          <h2 style={{ ...h2, marginTop: 0 }}>Часті питання</h2>
          {t.faq.map(([q, a], i) => (
            <details key={q} style={{ borderTop: i === 0 ? '1px solid var(--b)' : 'none', borderBottom: '1px solid var(--b)', padding: '18px 0' }}>
              <summary style={{ fontFamily: 'var(--serif)', fontSize: 18, fontWeight: 600, color: 'var(--n)', cursor: 'pointer', listStyle: 'none' }}>{q}</summary>
              <p style={{ fontSize: 15.5, lineHeight: 1.8, color: 'var(--t)', marginTop: 12 }}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="wrap" style={{ maxWidth: 780 }}>
          <h2 style={{ ...h2, marginTop: 0 }}>Інші питання неплатоспроможності</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {BANKRUPTCY_TOPICS.filter((x) => x.slug !== t.slug).map((x) => (
              <li key={x.slug} style={{ padding: '12px 0', borderBottom: '1px solid var(--b)', fontSize: 17 }}>
                <Link href={`${PARENT}/${x.slug}`}>{x.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
