import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';

import { Link } from '@/i18n/routing';
import type { Locale } from '@/i18n/routing';
import { OG_IMAGE, SITE_URL, languagesFor } from '@/lib/seo';
import {
  PRACTICE_BY_SLUG,
  PRACTICE_KEYS,
  PRACTICES,
  SLUG_BY_LOCALE,
} from '@/data/practices';
import { buildBreadcrumb, buildFaqJsonLd } from '@/lib/jsonld';
import { CONSTANTA_SLUG } from '@/data/constanta-ro';
import { TURKEY_SLUG } from '@/data/turkey-tr';
import { INSIGHTS, INSIGHT_LABELS } from '@/data/insights';
import { BANKRUPTCY_TOPICS } from '@/data/bankruptcy-ua';
import { PRACTITIONER_CASES, PRACTITIONER_COPY } from '@/data/practitioner-cases';

export const revalidate = 86400;

interface RouteParams {
  locale: Locale;
  practice: string;
}

/**
 * Pre-render усі (locale × practice-slug) комбінації — Next.js будує їх
 * статично при `next build`. 12 routes = 4 practices × 3 locales.
 */
export function generateStaticParams() {
  const params: { locale: Locale; practice: string }[] = [];
  for (const locale of ['ua', 'en', 'ro'] as const) {
    for (const key of PRACTICE_KEYS) {
      params.push({ locale, practice: SLUG_BY_LOCALE[key][locale] });
    }
  }
  return params;
}

export async function generateMetadata({
  params: { locale, practice },
}: {
  params: RouteParams;
}): Promise<Metadata> {
  const key = PRACTICE_BY_SLUG[practice];
  if (!key) return {};
  const content = PRACTICES[key][locale];
  const slug = SLUG_BY_LOCALE[key];

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: content.keywords,
    alternates: {
      canonical: `${SITE_URL}/${locale}/ekspertyza/${slug[locale]}`,
      languages: languagesFor({
        ua: `${SITE_URL}/ua/ekspertyza/${slug.ua}`,
        en: `${SITE_URL}/en/ekspertyza/${slug.en}`,
        ro: `${SITE_URL}/ro/ekspertyza/${slug.ro}`,
      }),
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: `${SITE_URL}/${locale}/ekspertyza/${slug[locale]}`,
      type: 'article',
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: content.metaTitle }],
    },
  };
}

export default function PracticeLandingPage({
  params: { locale, practice },
}: {
  params: RouteParams;
}) {
  setRequestLocale(locale);

  const key = PRACTICE_BY_SLUG[practice];
  if (!key) notFound();

  // Redirect to canonical locale-specific slug if user hit wrong-locale slug
  // (e.g., /en/ekspertyza/bankrutstvo → /en/ekspertyza/bankruptcy). Preserves
  // any old backlinks while collapsing duplicate-content into one canonical URL.
  const expectedSlug = SLUG_BY_LOCALE[key][locale];
  if (expectedSlug !== practice) {
    redirect(`/${locale}/ekspertyza/${expectedSlug}`);
  }

  const c = PRACTICES[key][locale];
  const slug = expectedSlug;

  const breadcrumbLd = buildBreadcrumb(locale, [
    { name: c.breadcrumbHome, href: '/' },
    { name: c.breadcrumbPractices, href: '/ekspertyza' },
    { name: c.breadcrumbCurrent, href: `/ekspertyza/${slug}` },
  ]);
  const faqLd = buildFaqJsonLd(
    locale,
    `ekspertyza/${slug}`,
    c.faq.map(([q, a]) => ({ q, a }))
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      {/* Hero */}
      <section className="ph">
        <div className="wrap">
          <div className="bc">
            <Link href="/">{c.breadcrumbHome}</Link>
            <span>/</span>
            <Link href="/ekspertyza">{c.breadcrumbPractices}</Link>
            <span>/</span>
            <span>{c.breadcrumbCurrent}</span>
          </div>
          <h1>{c.h1}</h1>
        </div>
      </section>

      {/* Intro */}
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 820 }}>
          {c.intro.map((p, i) => (
            <p
              key={i}
              style={{
                fontSize: 17,
                lineHeight: 1.8,
                color: 'var(--t)',
                marginBottom: 18,
              }}
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Services list */}
      <section className="sec" style={{ background: 'var(--f)' }}>
        <div className="wrap" style={{ maxWidth: 920 }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 30, fontWeight: 600, marginBottom: 28, color: 'var(--n)' }}>
            {c.servicesTitle}
          </h2>
          <div className="svc-list">
            {c.services.map(([title, text], i) => (
              <div key={i} className="svc">
                <div className="svc-dot" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UA: «адвокат з банкрутства» topic landings */}
      {locale === 'ua' && key === 'bankruptcy' && (
        <section className="sec" style={{ paddingBottom: 0 }}>
          <div className="wrap" style={{ maxWidth: 920 }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 30, fontWeight: 600, marginBottom: 20, color: 'var(--n)' }}>
              Оберіть свою ситуацію
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {BANKRUPTCY_TOPICS.map((t) => (
                <li key={t.slug} style={{ padding: '16px 0', borderBottom: '1px solid var(--b)' }}>
                  <Link href={`/ekspertyza/${slug}/${t.slug}`} style={{ fontSize: 18, fontWeight: 600 }}>{t.name} →</Link>
                  <p style={{ fontSize: 15.5, lineHeight: 1.7, color: 'var(--m)', margin: '6px 0 0' }}>{t.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* When clients turn to us */}
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 820 }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 30, fontWeight: 600, marginBottom: 14, color: 'var(--n)' }}>
            {c.whenTitle}
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--m)', marginBottom: 24 }}>
            {c.whenLead}
          </p>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {c.whenItems.map((item, i) => (
              <li
                key={i}
                style={{
                  display: 'flex',
                  gap: 14,
                  alignItems: 'flex-start',
                  padding: '14px 0',
                  borderBottom: '1px solid var(--b)',
                  fontSize: 16,
                  lineHeight: 1.55,
                  color: 'var(--t)',
                }}
              >
                <span
                  style={{
                    color: 'var(--g)',
                    fontWeight: 600,
                    fontSize: 13,
                    flexShrink: 0,
                    marginTop: 4,
                    minWidth: 24,
                  }}
                >
                  0{i + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {/* RO: internal link to the Constanța / Danube regional landing */}
          {locale === 'ro' && (key === 'maritime' || key === 'intl-arbitration') && (
            <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--m)', marginTop: 28 }}>
              Lucrați din Constanța, Galați, Tulcea sau Giurgiulești?{' '}
              <Link href={`/${CONSTANTA_SLUG}`}>Avocat ucrainean pentru Constanța și Dunăre →</Link>
            </p>
          )}
          {/* Internal links to on-site articles for this practice + locale */}
          {INSIGHTS.some((a) => a.locale === locale && a.practice === key) && (
            <div style={{ marginTop: 28 }}>
              <p style={{ fontSize: 13, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--m)', marginBottom: 8 }}>
                {INSIGHT_LABELS[locale].related}
              </p>
              {INSIGHTS.filter((a) => a.locale === locale && a.practice === key).map((a) => (
                <p key={a.slug} style={{ fontSize: 15, lineHeight: 1.7, margin: '4px 0' }}>
                  <Link href={`/analityka/${a.slug}`}>{a.h1} →</Link>
                </p>
              ))}
            </div>
          )}
          {/* EN: internal link to the Turkish-language landing */}
          {locale === 'en' && (key === 'maritime' || key === 'intl-arbitration') && (
            <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--m)', marginTop: 28 }} lang="tr">
              Türkiye’den mi çalışıyorsunuz?{' '}
              <Link href={`/${TURKEY_SLUG}`}>Ukrayna’da gemi haczi, demuraj ve tenfiz — Türkçe →</Link>
            </p>
          )}
        </div>
      </section>

      {/* EN-only unique section: differentiates EN landings from UA/RO
          for content-similarity heuristics. */}
      {locale === 'en' && c.enUniqueSection && (
        <section className="en-unique sec sec-off">
          <div className="wrap">
            <div className="line-g" />
            <h2>{c.enUniqueSection.heading}</h2>
            <p>{c.enUniqueSection.body}</p>
            <div className="en-stats">
              {c.enUniqueSection.stats.map((s, i) => (
                <div key={i} className="en-stat">
                  <span className="en-stat-icon">→</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Cases as court-appointed insolvency practitioner (not as counsel) */}
      {key === 'bankruptcy' && (
        <section className="sec">
          <div className="wrap" style={{ maxWidth: 820 }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 30, fontWeight: 600, marginBottom: 14, color: 'var(--n)' }}>
              {PRACTITIONER_COPY[locale].title}
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--m)', marginBottom: 24 }}>
              {PRACTITIONER_COPY[locale].lead}
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {PRACTITIONER_CASES.map((pc) => (
                <li key={pc.number} style={{ padding: '16px 0', borderBottom: '1px solid var(--b)' }}>
                  <strong style={{ fontSize: 16, color: 'var(--n)' }}>№ {pc.number}</strong>
                  <p style={{ fontSize: 15.5, lineHeight: 1.7, color: 'var(--m)', margin: '6px 0' }}>{pc.text[locale]}</p>
                  <a
                    href={pc.url}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${PRACTITIONER_COPY[locale].link}, № ${pc.number}`}
                    style={{ fontSize: 14, textDecoration: 'underline' }}
                  >
                    {PRACTITIONER_COPY[locale].link} ↗
                  </a>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--m)', margin: '20px 0 0' }}>
              {PRACTITIONER_COPY[locale].note}{' '}
              <a href={PRACTITIONER_COPY[locale].moreUrl} target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>
                {PRACTITIONER_COPY[locale].more} ↗
              </a>
            </p>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="sec" style={{ background: 'var(--f)' }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 30, fontWeight: 600, marginBottom: 14, color: 'var(--n)' }}>
            {c.faqTitle}
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--m)', marginBottom: 32 }}>
            {c.faqLead}
          </p>
          <div>
            {c.faq.map(([q, a], i) => (
              <details
                key={i}
                style={{
                  borderTop: i === 0 ? '1px solid var(--b)' : 'none',
                  borderBottom: '1px solid var(--b)',
                  padding: '18px 0',
                }}
              >
                <summary
                  style={{
                    fontFamily: 'var(--serif)',
                    fontSize: 18,
                    fontWeight: 600,
                    color: 'var(--n)',
                    cursor: 'pointer',
                    listStyle: 'none',
                    paddingRight: 24,
                    position: 'relative',
                  }}
                >
                  {q}
                </summary>
                <p
                  style={{
                    fontSize: 15.5,
                    lineHeight: 1.8,
                    color: 'var(--t)',
                    marginTop: 12,
                  }}
                >
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sec" style={{ background: 'var(--n)', color: 'var(--w)' }}>
        <div className="wrap" style={{ maxWidth: 720, textAlign: 'center' }}>
          <h2
            style={{
              fontFamily: 'var(--serif)',
              fontSize: 32,
              fontWeight: 600,
              marginBottom: 18,
              color: 'var(--w)',
              letterSpacing: '.04em',
            }}
          >
            {c.ctaTitle}
          </h2>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.75,
              color: 'rgba(255,255,255,.78)',
              marginBottom: 32,
            }}
          >
            {c.ctaText}
          </p>
          <Link
            href="/kontakty"
            style={{
              display: 'inline-block',
              fontFamily: 'var(--sans)',
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '.12em',
              textTransform: 'uppercase',
              padding: '14px 32px',
              border: '1px solid var(--g1)',
              color: 'var(--g1)',
              textDecoration: 'none',
            }}
          >
            {c.ctaButton}
          </Link>
          <div style={{ marginTop: 32 }}>
            <Link
              href="/ekspertyza"
              style={{
                fontSize: 13,
                color: 'rgba(255,255,255,.6)',
                textDecoration: 'none',
                letterSpacing: '.04em',
              }}
            >
              {c.backToOverview}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
