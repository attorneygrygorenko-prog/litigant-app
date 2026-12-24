import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { Link } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';
import { OG_IMAGE, SITE_URL } from '@/lib/seo';
import { PRACTICES, SLUG_BY_LOCALE } from '@/data/practices';
import { INSIGHTS, INSIGHT_LABELS, insightBySlug } from '@/data/insights';
import { buildBreadcrumb, buildFaqJsonLd } from '@/lib/jsonld';

/**
 * On-site articles (Legal Insights). Each article exists in ONE language, so
 * it is generated only for its own locale; the same slug under another locale
 * redirects to that locale's Legal Insights list (keeps LangSwitch working).
 */
export const revalidate = 86400;
export const dynamicParams = true;

const HTML_LANG: Record<Locale, string> = { ua: 'uk', en: 'en', ro: 'ro' };

export function generateStaticParams() {
  return INSIGHTS.map((a) => ({ locale: a.locale, slug: a.slug }));
}

export function generateMetadata({ params: { locale, slug } }: { params: { locale: Locale; slug: string } }): Metadata {
  const a = insightBySlug(slug);
  if (!a || a.locale !== locale) return {};
  const url = `${SITE_URL}/${locale}/analityka/${slug}`;
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    keywords: a.keywords,
    alternates: { canonical: url, languages: { [HTML_LANG[locale]]: url } },
    openGraph: {
      title: a.metaTitle,
      description: a.metaDescription,
      url,
      type: 'article',
      publishedTime: a.date,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: a.h1 }],
    },
  };
}

const h2 = {
  fontFamily: 'var(--serif)',
  fontSize: 28,
  fontWeight: 600,
  margin: '44px 0 14px',
  color: 'var(--n)',
} as const;
const para = { fontSize: 17, lineHeight: 1.8, color: 'var(--t)', marginBottom: 16 } as const;

export default function InsightPage({ params: { locale, slug } }: { params: { locale: Locale; slug: string } }) {
  const a = insightBySlug(slug);
  if (!a) notFound();
  if (a.locale !== locale) redirect(`/${locale}/analityka`);
  setRequestLocale(locale);

  const L = INSIGHT_LABELS[locale];
  const url = `${SITE_URL}/${locale}/analityka/${slug}`;
  const practice = PRACTICES[a.practice][locale];
  const practiceHref = `/ekspertyza/${SLUG_BY_LOCALE[a.practice][locale]}`;
  const related = INSIGHTS.filter((x) => x.locale === locale && x.slug !== slug).slice(0, 3);

  const breadcrumbLd = buildBreadcrumb(locale, [
    { name: L.home, href: '/' },
    { name: L.insights, href: '/analityka' },
    { name: a.h1, href: `/analityka/${slug}` },
  ]);
  const faqLd = a.faq.length ? buildFaqJsonLd(locale, `analityka/${slug}`, a.faq.map(([q, ans]) => ({ q, a: ans }))) : null;
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: a.h1,
    description: a.metaDescription,
    inLanguage: HTML_LANG[locale],
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    mainEntityOfPage: url,
    image: OG_IMAGE,
    author: { '@type': 'Person', '@id': `${SITE_URL}/#founder`, name: 'Iurii Grygorenko' },
    publisher: { '@id': `${SITE_URL}/#firm` },
  };

  return (
    <article lang={HTML_LANG[locale]}>
      {[breadcrumbLd, articleLd, faqLd].filter(Boolean).map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}

      <section className="ph">
        <div className="wrap">
          <div className="bc">
            <Link href="/">{L.home}</Link>
            <span>/</span>
            <Link href="/analityka">{L.insights}</Link>
            <span>/</span>
            <span>{practice.breadcrumbCurrent}</span>
          </div>
          <h1>{a.h1}</h1>
        </div>
      </section>

      <section className="sec">
        <div className="wrap" style={{ maxWidth: 780 }}>
          <p style={{ fontSize: 13, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--m)', marginBottom: 24 }}>
            {L.byline} · {new Intl.DateTimeFormat(locale === 'ua' ? 'uk-UA' : locale === 'ro' ? 'ro-RO' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(a.date))}
          </p>
          <p style={{ ...para, fontSize: 19, color: 'var(--n)' }}>{a.lead}</p>

          {a.sections.map((s, i) => (
            <div key={i}>
              <h2 style={h2}>{s.h2}</h2>
              {s.p.map((t, j) => (
                <p key={j} style={para}>{t}</p>
              ))}
              {s.list && (
                <ul style={{ ...para, paddingLeft: 22, listStyle: 'disc' }}>
                  {s.list.map((t, j) => (
                    <li key={j} style={{ marginBottom: 8 }}>{t}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div style={{ margin: '44px 0 0', padding: '28px 32px', background: 'var(--f)', borderLeft: '3px solid var(--g)' }}>
            <p style={{ ...para, marginBottom: 12, fontFamily: 'var(--serif)', fontSize: 21, fontWeight: 600, color: 'var(--n)' }}>{a.ctaTitle}</p>
            <p style={{ ...para, fontSize: 16 }}>{a.ctaText}</p>
            <p style={{ margin: 0, fontSize: 15 }}>
              <Link href="/kontakty" style={{ fontWeight: 600 }}>{a.ctaButton} →</Link>
              <span style={{ color: 'var(--m)' }}> · </span>
              <Link href={practiceHref}>{L.practice}: {practice.breadcrumbCurrent}</Link>
            </p>
          </div>
        </div>
      </section>

      {a.faq.length > 0 && (
        <section className="sec" style={{ background: 'var(--f)' }}>
          <div className="wrap" style={{ maxWidth: 780 }}>
            <h2 style={{ ...h2, marginTop: 0 }}>{L.faq}</h2>
            {a.faq.map(([q, ans], i) => (
              <details
                key={i}
                style={{ borderTop: i === 0 ? '1px solid var(--b)' : 'none', borderBottom: '1px solid var(--b)', padding: '18px 0' }}
              >
                <summary style={{ fontFamily: 'var(--serif)', fontSize: 18, fontWeight: 600, color: 'var(--n)', cursor: 'pointer', listStyle: 'none' }}>
                  {q}
                </summary>
                <p style={{ fontSize: 15.5, lineHeight: 1.8, color: 'var(--t)', marginTop: 12 }}>{ans}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="sec">
          <div className="wrap" style={{ maxWidth: 780 }}>
            <h2 style={{ ...h2, marginTop: 0 }}>{L.related}</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {related.map((r) => (
                <li key={r.slug} style={{ padding: '12px 0', borderBottom: '1px solid var(--b)', fontSize: 17 }}>
                  <Link href={`/analityka/${r.slug}`}>{r.h1}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
