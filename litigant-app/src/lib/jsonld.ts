import type { Locale } from '@/i18n/routing';
import { SITE_URL } from './seo';
import { ERAU_PROFILE_URL, FIRM_SAME_AS, FOUNDER_PROFILES, PERSON_SAME_AS } from '@/data/social';

/** Homepage FAQ: rendered on the page and mirrored in its FAQPage markup. */
export const FAQ_BY_LOCALE: Record<Locale, { q: string; a: string }[]> = {
  ua: [
    {
      q: 'Чи веде Litigant справи про банкрутство підприємств?',
      a: 'Так. Адвокат представляє одну сторону: компанію-боржника, кредитора, директора або власника. Бюро веде справи в господарських судах Києва, Київської області, Одеси та інших регіонів. Арбітражного керуючого призначає суд, і в одній справі ці ролі не поєднуються.'
    },
    {
      q: 'Чи захищає бюро директора від субсидіарної відповідальності?',
      a: 'Так. За порушення після 15 листопада 2026 року діють ст. 67-1–67-3 Кодексу України з процедур банкрутства. Суд має встановити протиправну поведінку, збитки і причинний зв’язок, а особа звільняється від відповідальності, якщо доведе відсутність своєї вини.'
    },
    {
      q: 'Які практики охоплює Litigant Law Office?',
      a: 'Банкрутство і реструктуризація, White-Collar Crime, антирейдерська інженерія, корпоративні конфлікти, спори з державою, морське право, міжнародний арбітраж та GR-Litigation.'
    },
    {
      q: 'Як звернутися до адвоката?',
      a: 'Опишіть ситуацію кількома реченнями у формі внизу цієї сторінки й залиште телефон або email. Якщо справа вже в суді, додайте її номер і дату найближчого засідання. Документи на цьому етапі не потрібні. Відповімо протягом 24 годин.'
    },
    {
      q: 'В яких містах працює Litigant?',
      a: 'Головний офіс у Києві (вул. Антоновича, 23). Додатковий офіс в Одесі (вул. Бугаївська, 21). Міжнародне представництво у Кишиневі (Молдова) через статус представника НААУ.'
    },
    {
      q: 'Що таке White-Collar Crime та як Litigant може допомогти?',
      a: 'White-Collar Crime — кримінальні провадження економічного характеру: ухилення від сплати податків, шахрайство, зловживання владою, контрабанда. Litigant забезпечує захист власників бізнесу та менеджменту на всіх стадіях — від досудового розслідування до апеляції.'
    }
  ],
  en: [
    {
      q: 'Does Litigant represent creditors in Ukrainian insolvency proceedings?',
      a: 'Yes. The firm represents creditors, including foreign ones, as well as debtors and directors. Creditor claims must be filed with the commercial court within 30 days of the official publication on the opening of the case. Claims filed later are still considered, but the creditor loses the right to a deciding vote.'
    },
    {
      q: 'What practices does Litigant Law Office cover?',
      a: 'Bankruptcy and restructuring, maritime law, international arbitration, White-Collar Crime, anti-raiding engineering, corporate conflicts, disputes with the state and GR-Litigation.'
    },
    {
      q: 'How do I contact a lawyer?',
      a: 'Describe the situation in a few sentences in the form at the bottom of this page and leave your email or phone. If your number is not Ukrainian, please add an email. If the case is already in court, include its number and the next hearing date. No documents are needed at this stage. We reply within 24 hours.'
    },
    {
      q: 'Where does Litigant operate?',
      a: 'Main office in Kyiv (23 Antonovycha St). Additional office in Odesa (21 Buhaiivska St). International representation in Chișinău (Moldova) via UNBA representative status.'
    },
    {
      q: 'What is White-Collar Crime and how can Litigant help?',
      a: 'White-Collar Crime — criminal proceedings of an economic nature: tax evasion, fraud, abuse of power, smuggling. Litigant provides defence for business owners and management at all stages — from pre-trial investigation to appeal.'
    }
  ],
  ro: [
    {
      q: 'Reprezintă Litigant creditorii în procedurile de insolvență din Ucraina?',
      a: 'Da. Biroul reprezintă creditori, inclusiv străini, precum și debitori și administratori de companii. Creanțele se depun la instanța economică în termen de 30 de zile de la publicarea oficială a deschiderii procedurii. Creanțele depuse mai târziu sunt examinate, dar creditorul pierde dreptul la vot decisiv.'
    },
    {
      q: 'Ce practici acoperă Litigant Law Office?',
      a: 'Faliment și restructurare, drept maritim, arbitraj internațional, White-Collar Crime, inginerie anti-raider, conflicte corporative, litigii cu statul și GR-Litigation.'
    },
    {
      q: 'Cum contactez un avocat?',
      a: 'Descrieți situația în câteva fraze în formularul din josul acestei pagini și lăsați un email sau un număr de telefon. Dacă numărul nu este ucrainean, adăugați și un email. Dacă dosarul este deja în instanță, indicați numărul lui și data următoarei ședințe. În această etapă nu sunt necesare documente. Răspundem în 24 de ore.'
    },
    {
      q: 'În ce orașe activează Litigant?',
      a: 'Sediul principal — Kyiv (str. Antonovycha, 23). Birou suplimentar în Odesa (str. Buhaiivska, 21). Reprezentare internațională în Chișinău (Moldova) prin statutul de reprezentant UNBA.'
    },
    {
      q: 'Litigant are reprezentanță în Moldova?',
      a: 'Da. Iurii Grygorenko este Reprezentant oficial al UNBA (Asociația Națională a Avocaților din Ucraina) în Republica Moldova, cu sediul la Chișinău. Aceasta asigură coordonarea juridică internațională și colaborarea cu consilieri locali.'
    }
  ]
};

const HTML_LANG_FOR_FAQ: Record<Locale, string> = { ua: 'uk', en: 'en', ro: 'ro' };

export function buildJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LegalService',
        '@id': `${SITE_URL}/#firm`,
        name: 'Litigant Law Office',
        alternateName: 'АБ ЛІТІҐЕНТ',
        url: SITE_URL,
        logo: `${SITE_URL}/api/logo`,
        description:
          locale === 'ro'
            ? 'Birou de avocați ucrainean: insolvență, faliment și recuperarea creanțelor, drept maritim, arbitraj internațional și executarea sentințelor străine, White-Collar Crime, conflicte corporative și GR-Litigation. Kiev, Odesa, Chișinău.'
            : locale === 'en'
            ? 'Ukrainian law firm: bankruptcy, insolvency and creditor claims, maritime and shipping law, international arbitration and enforcement of foreign awards, White-Collar Crime, corporate conflicts and GR-Litigation. Kyiv, Odesa, Chișinău.'
            : 'Адвокатське бюро: банкрутство і відновлення платоспроможності підприємств, ФОП та фізичних осіб, захист кредиторів і директорів, податкові спори, White-Collar Crime, корпоративні конфлікти, морське право та GR-Litigation. Київ, Одеса, Кишинів.',
        telephone: '+380445010207',
        email: 'kyiv@litigant.legal',
        areaServed: ['UA', 'MD', 'RO', 'EU', 'GB', 'CH', 'TR', 'AE', 'SG'],
        knowsLanguage: ['uk', 'en', 'ro'],
        priceRange: '$$$$',
        address: [
          {
            '@type': 'PostalAddress',
            addressLocality: 'Kyiv',
            postalCode: '01004',
            streetAddress: 'вул. Антоновича, 23, літ. В',
            addressCountry: 'UA'
          },
          {
            '@type': 'PostalAddress',
            addressLocality: 'Odesa',
            postalCode: '65005',
            streetAddress: 'вул. Бугаївська, 21, оф. 701',
            addressCountry: 'UA'
          }
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+380445010207',
            email: 'kyiv@litigant.legal',
            contactType: 'legal',
            areaServed: 'Kyiv',
            availableLanguage: ['uk', 'en', 'ro'],
            // Kyiv office line
            description: 'Київ — головний офіс'
          },
          {
            '@type': 'ContactPoint',
            email: 'odesa@litigant.legal',
            contactType: 'legal',
            areaServed: 'Odesa',
            availableLanguage: ['uk', 'en'],
            description: 'Одеса — додатковий офіс'
          }
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00'
          }
        ],
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 50.4332,
          longitude: 30.5168
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Practices',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'White-Collar Crime' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Anti-Raiding Engineering' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bankruptcy & Restructuring' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Адвокат з банкрутства фізичних і юридичних осіб', url: `${SITE_URL}/ua/ekspertyza/bankrutstvo` } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'GR & Lobbying' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Disputes with the State' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Maritime & Shipping Law' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'International Arbitration & Enforcement of Awards' } }
          ]
        },
        knowsAbout: [
          'Адвокат з питань банкрутства',
          'Неплатоспроможність',
          'Відновлення платоспроможності',
          'Банкрутство фізичних осіб',
          'Банкрутство юридичних осіб',
          'Субсидіарна відповідальність',
          'White-Collar Crime Ukraine',
          'Bankruptcy Law Ukraine',
          'Corporate Conflicts',
          'Government Relations Ukraine',
          'Anti-Raiding',
          'Debt Restructuring',
          'Maritime Law',
          'Ship Arrest',
          'International Commercial Arbitration',
          'Enforcement of Foreign Arbitral Awards'
        ],
        founder: { '@id': `${SITE_URL}/#founder` },
        sameAs: FIRM_SAME_AS
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#founder`,
        name: 'Юрій Григоренко',
        alternateName: 'Iurii Grygorenko',
        jobTitle: locale === 'ua' ? 'Адвокат з питань банкрутства, керуючий партнер' : 'Managing Partner, Bankruptcy Attorney',
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Odesa National Maritime Academy' },
        worksFor: { '@id': `${SITE_URL}/#firm` },
        url: SITE_URL,
        sameAs: [...PERSON_SAME_AS, ...FOUNDER_PROFILES],
        knowsAbout: [
          'Адвокат з питань банкрутства',
          'Неплатоспроможність',
          'Відновлення платоспроможності',
          'Банкрутство фізичних осіб',
          'Банкрутство юридичних осіб',
          'Субсидіарна відповідальність',
          'White-Collar Crime Ukraine',
          'Bankruptcy Law Ukraine',
          'Corporate Conflicts',
          'Government Relations Ukraine',
          'Anti-Raiding',
          'Debt Restructuring',
          'Maritime Law',
          'Ship Arrest',
          'International Commercial Arbitration',
          'Enforcement of Foreign Arbitral Awards'
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Bar certificate',
            identifier: '№ 002787',
            url: ERAU_PROFILE_URL,
            recognizedBy: { '@type': 'Organization', name: 'Bar Council of Odesa Region' },
            dateCreated: '2016-03-16'
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Insolvency practitioner certificate',
            identifier: '№ 1842',
            url: 'https://grygorenko.pro',
            recognizedBy: { '@type': 'Organization', name: 'Ministry of Justice of Ukraine' },
            dateCreated: '2018-02-20'
          }
        ],
        memberOf: {
          '@type': 'Organization',
          name: 'Ukrainian National Bar Association (UNBA)'
        }
      },
    ]
  };
}

/**
 * Homepage FAQ — emitted ONLY on the home page, not from the layout.
 * Previously this was inside buildJsonLd's @graph, which meant every
 * locale page (including /ekspertyza/[practice]) ended up with two
 * conflicting FAQPage entities — the homepage one (`@id: /ua#faq`) and
 * the page's own. Google Search Console flagged practice landings with
 * "Об'єкт: Н/Д" because of that ambiguity.
 */
export function buildHomeFaqJsonLd(locale: Locale) {
  const faqs = FAQ_BY_LOCALE[locale];
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/${locale}#faq`,
    inLanguage: HTML_LANG_FOR_FAQ[locale],
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
}

export type BreadcrumbItem = { name: string; href: string };

export function buildBreadcrumb(locale: Locale, items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.href.startsWith('http') ? it.href : `${SITE_URL}/${locale}${it.href === '/' ? '' : it.href}`
    }))
  };
}

export function buildWebsiteSearch(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Litigant Law Office',
    inLanguage: HTML_LANG_FOR_FAQ[locale],
    publisher: { '@id': `${SITE_URL}/#firm` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/${locale}/analityka?q={search_term_string}` },
      'query-input': 'required name=search_term_string'
    }
  };
}

export type ArticleEntry = {
  url: string;
  title: string;
  description: string;
  image: string | null;
  datePublished?: string;
  publisher: string;
};

export function buildArticleList(items: ArticleEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((a, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Article',
        url: a.url,
        headline: a.title,
        description: a.description || undefined,
        image: a.image || undefined,
        datePublished: a.datePublished || undefined,
        author: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#founder`,
          name: 'Юрій Григоренко',
          alternateName: 'Iurii Grygorenko'
        },
        publisher: { '@type': 'Organization', name: a.publisher }
      }
    }))
  };
}

export type FaqEntry = { q: string; a: string };

export function buildFaqJsonLd(locale: Locale, scopeId: string, items: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/${locale}/${scopeId}#faq`,
    inLanguage: HTML_LANG_FOR_FAQ[locale],
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a }
    }))
  };
}

/**
 * Service entity for the Romanian regional landing (Constanța / Danube).
 * The provider is the firm itself (Kyiv/Odesa) — we do NOT claim a Romanian
 * address; areaServed tells Google who the service is for.
 */
const CONSTANTA_AREA = [
  { '@type': 'City', name: 'Constanța', containedInPlace: { '@type': 'Country', name: 'Romania' } },
  { '@type': 'City', name: 'Galați', containedInPlace: { '@type': 'Country', name: 'Romania' } },
  { '@type': 'City', name: 'Tulcea', containedInPlace: { '@type': 'Country', name: 'Romania' } },
  { '@type': 'Place', name: 'Giurgiulești', containedInPlace: { '@type': 'Country', name: 'Moldova' } },
  { '@type': 'Country', name: 'Romania' },
  { '@type': 'Country', name: 'Moldova' },
  { '@type': 'Country', name: 'Ukraine' }
];

/** Regional landing Service. Defaults describe the Romanian Constanța page. */
export function buildRegionalServiceJsonLd(opts: {
  url: string;
  name: string;
  description: string;
  serviceTypes: string[];
  inLanguage?: string;
  availableLanguage?: string[];
  areaServed?: object[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${opts.url}#service`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.inLanguage ?? 'ro',
    serviceType: opts.serviceTypes,
    provider: { '@id': `${SITE_URL}/#firm` },
    availableLanguage: opts.availableLanguage ?? ['ro', 'en', 'uk'],
    areaServed: opts.areaServed ?? CONSTANTA_AREA
  };
}
