import { SITE_URL } from '@/lib/seo';
import { PRACTICE_KEYS, PRACTICES, SLUG_BY_LOCALE } from '@/data/practices';
import { BANKRUPTCY_TOPICS } from '@/data/bankruptcy-ua';
import { INSIGHTS } from '@/data/insights';
import { PRACTITIONER_CASES } from '@/data/practitioner-cases';
import { ERAU_PROFILE_URL } from '@/data/social';

/**
 * /llms.txt: short machine-readable summary for AI assistants
 * (https://llmstxt.org). Built from the same data files as the pages, so it
 * cannot drift from the site. Rebuilt on every deploy.
 */
export const dynamic = 'force-static';

const HUB = `${SITE_URL}/ua/ekspertyza/${SLUG_BY_LOCALE.bankruptcy.ua}`;

export function GET() {
  const practices = PRACTICE_KEYS.map(
    (k) => `- [${PRACTICES[k].ua.h1}](${SITE_URL}/ua/ekspertyza/${SLUG_BY_LOCALE[k].ua}): ${PRACTICES[k].ua.metaDescription}`
  ).join('\n');
  const topics = BANKRUPTCY_TOPICS.map((t) => `- [${t.h1}](${HUB}/${t.slug}): ${t.summary}`).join('\n');
  const faq = [...PRACTICES.bankruptcy.ua.faq, ...BANKRUPTCY_TOPICS.flatMap((t) => t.faq)]
    .map(([q, a]) => `### ${q}\n\n${a}`)
    .join('\n\n');
  const articles = (locale: string) =>
    INSIGHTS.filter((a) => a.locale === locale)
      .map((a) => `- [${a.h1}](${SITE_URL}/${locale}/analityka/${a.slug}): ${a.metaDescription}`)
      .join('\n');

  const body = `# Litigant Law Office (АБ «ЛІТІҐЕНТ»)

> Адвокатське бюро Юрія Григоренка з офісами в Києві та Одесі. Адвокат з питань банкрутства, неплатоспроможності та відновлення платоспроможності фізичних і юридичних осіб. Також бюро захищає бізнес у кримінальних провадженнях, корпоративних конфліктах і спорах з державою, веде справи з морського права та міжнародного арбітражу. Справи в інших регіонах України – онлайн і в режимі відеоконференції, якщо суд це дозволяє.

## Адвокат

Юрій Григоренко (Iurii Grygorenko) – керуючий партнер, адвокат, свідоцтво № 002787 від 16.03.2016, Рада адвокатів Одеської області. Перевірити статус: ${ERAU_PROFILE_URL}

Секретар Комітету НААУ з питань банкрутства, голова Комітету НААУ з питань запобігання адміністративним правопорушенням, скоєним стосовно адвокатів, представник НААУ у Республіці Молдова. Склад комітетів: https://unba.org.ua/komitety Також арбітражний керуючий з 2018 року, свідоцтво Міністерства юстиції № 1842 від 20.02.2018.

Адвокат представляє одну сторону: боржника, кредитора або керівника компанії. Арбітражного керуючого призначає суд для ведення процедури. В одній справі ці ролі не поєднуються. Діяльність Юрія Григоренка як арбітражного керуючого описано окремо: https://grygorenko.pro

## Справи, у яких Юрій Григоренко був арбітражним керуючим

У цих справах його призначив суд, він діяв як керуючий, а не як адвокат сторони.

${PRACTITIONER_CASES.map((c) => `- [Справа № ${c.number}](${c.url}): ${c.text.ua}`).join('\n')}

## Банкрутство і неплатоспроможність

- [Огляд практики](${HUB}): ${PRACTICES.bankruptcy.ua.metaDescription}
${topics}

## Усі практики

${practices}

## Часті питання про банкрутство

${faq}

## Статті

${articles('ua')}

## For international clients (English)

Litigant Law Office is Ukrainian counsel for foreign creditors, shipowners, charterers, commodity traders, P&I clubs, investors and their lawyers: creditor claims in Ukrainian insolvency proceedings, debt recovery, ship arrest and release in Black Sea ports, cargo and charter-party claims, enforcement of foreign arbitral awards under the New York Convention. Working language: English.

${PRACTICE_KEYS.map((k) => `- [${PRACTICES[k].en.h1}](${SITE_URL}/en/ekspertyza/${SLUG_BY_LOCALE[k].en})`).join('\n')}
${articles('en')}

## Контакти

- Київ (головний офіс): вул. Антоновича, 23, літ. В, 01004, kyiv@litigant.legal
- Одеса: вул. Бугаївська, 21, оф. 701, 65005, odesa@litigant.legal
- Телефон: +38 (044) 501-02-07, +38 (094) 952-91-96
- Форма звернення: ${SITE_URL}/ua/kontakty

## Optional

- [Повний текст сайту](${SITE_URL}/llms-full.txt)
- [Про бюро](${SITE_URL}/ua/pro-nas)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' }
  });
}
