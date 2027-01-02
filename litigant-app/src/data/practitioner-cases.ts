import type { Locale } from '@/i18n/routing';

/**
 * Cases in which Iurii Grygorenko acted as the court-appointed insolvency
 * practitioner (NOT as an attorney for a party). Approved for litigant.legal by
 * the owner on 31.12.2026; decisions were read when the list was compiled on
 * grygorenko.pro. Never add debtor names or attorney cases (NDA) here.
 */
export type PractitionerCase = {
  number: string;
  url: string;
  text: Record<Locale, string>;
  /** Card on the homepage: what the case was and what the court record shows. */
  home?: Record<Locale, { subject: string; outcome: string }>;
};

const review = (id: number) => `https://reyestr.court.gov.ua/Review/${id}`;

export const PRACTITIONER_CASES: PractitionerCase[] = [
  {
    number: '908/1979/21',
    url: review(98759106),
    text: {
      ua: 'Банкрутство ТОВ, Господарський суд Запорізької області. З 3 серпня 2021 року розпорядник майна, з 18 листопада 2021 року ліквідатор.',
      en: 'Insolvency of a limited liability company, Commercial Court of Zaporizhzhia Region. Administrator of the estate from 3 August 2021, liquidator from 18 November 2021.',
      ro: 'Insolvența unei societăți cu răspundere limitată, Tribunalul Economic al regiunii Zaporijjea. Administrator judiciar din 3 august 2021, lichidator din 18 noiembrie 2021.'
    },
    home: {
      ua: { subject: 'Банкрутство ТОВ. Господарський суд Запорізької області.', outcome: 'Розпорядник майна, згодом ліквідатор.' },
      en: { subject: 'Insolvency of a limited liability company. Commercial Court of Zaporizhzhia Region.', outcome: 'Administrator of the estate, later liquidator.' },
      ro: { subject: 'Insolvența unei societăți cu răspundere limitată. Tribunalul Economic al regiunii Zaporijjea.', outcome: 'Administrator judiciar, ulterior lichidator.' }
    }
  },
  {
    number: '916/2091/22',
    url: review(124686677),
    text: {
      ua: 'Борги фізичної особи перед банками та за судовими рішеннями, Господарський суд Одеської області, 2022–2025. Суд затвердив звіт керуючого реалізацією і звільнив боржника від боргів.',
      en: 'Bank and judgment debts of an individual, Commercial Court of Odesa Region, 2022–2025. The court approved the practitioner’s report and discharged the debtor.',
      ro: 'Datorii ale unei persoane fizice față de bănci și în baza unor hotărâri judecătorești, Tribunalul Economic al regiunii Odesa, 2022–2025. Instanța a aprobat raportul practicianului și l-a eliberat pe debitor de datorii.'
    },
    home: {
      ua: { subject: 'Борги фізичної особи перед банками та за судовими рішеннями. Господарський суд Одеської області.', outcome: 'Суд затвердив звіт керуючого і звільнив боржника від боргів.' },
      en: { subject: 'Bank and judgment debts of an individual. Commercial Court of Odesa Region.', outcome: 'The court approved the practitioner’s report and discharged the debtor.' },
      ro: { subject: 'Datorii ale unei persoane fizice față de bănci și în baza unor hotărâri judecătorești. Tribunalul Economic al regiunii Odesa.', outcome: 'Instanța a aprobat raportul practicianului și l-a eliberat pe debitor de datorii.' }
    }
  },
  {
    number: '916/1701/24',
    url: review(127734816),
    text: {
      ua: 'Неплатоспроможність фізичної особи, Господарський суд Одеської області, 2024–2025. Погашення боргів завершено, боржника звільнено від боргів.',
      en: 'Insolvency of an individual, Commercial Court of Odesa Region, 2024–2025. The debt settlement procedure was completed and the debtor discharged.',
      ro: 'Insolvența unei persoane fizice, Tribunalul Economic al regiunii Odesa, 2024–2025. Procedura de stingere a datoriilor s-a încheiat, iar debitorul a fost eliberat de datorii.'
    }
  },
  {
    number: '910/13675/22',
    url: review(120542174),
    text: {
      ua: 'Борг фізичної особи перед приватним кредитором, Господарський суд міста Києва, 2023–2024. Звіт керуючого реалізацією затверджено, боржника звільнено від боргів.',
      en: 'Debt of an individual to a private creditor, Commercial Court of Kyiv, 2023–2024. The practitioner’s report was approved and the debtor discharged.',
      ro: 'Datoria unei persoane fizice față de un creditor privat, Tribunalul Economic al orașului Kiev, 2023–2024. Raportul practicianului a fost aprobat, iar debitorul a fost eliberat de datorii.'
    }
  },
  {
    number: '925/473/20',
    url: review(94642845),
    text: {
      ua: 'Реструктуризація боргів фізичної особи, Господарський суд Черкаської області, 2020–2021. Провадження закрито за заявою керуючого, Верховний Суд залишив ухвалу в силі.',
      en: 'Debt restructuring of an individual, Commercial Court of Cherkasy Region, 2020–2021. The case was closed on the practitioner’s application, and the Supreme Court upheld the ruling.',
      ro: 'Restructurarea datoriilor unei persoane fizice, Tribunalul Economic al regiunii Cerkasî, 2020–2021. Procedura a fost închisă la cererea practicianului, iar Curtea Supremă a menținut decizia.'
    },
    home: {
      ua: { subject: 'Реструктуризація боргів фізичної особи. Господарський суд Черкаської області.', outcome: 'Провадження закрито за заявою керуючого, Верховний Суд залишив ухвалу в силі.' },
      en: { subject: 'Debt restructuring of an individual. Commercial Court of Cherkasy Region.', outcome: 'Closed on the practitioner’s application, ruling upheld by the Supreme Court.' },
      ro: { subject: 'Restructurarea datoriilor unei persoane fizice. Tribunalul Economic al regiunii Cerkasî.', outcome: 'Procedură închisă la cererea practicianului, decizie menținută de Curtea Supremă.' }
    }
  }
];

export const PRACTITIONER_COPY: Record<
  Locale,
  { title: string; lead: string; link: string; note: string; more: string; moreUrl: string }
> = {
  ua: {
    title: 'Керівник бюро також веде процедури банкрутства',
    lead: 'Юрій Григоренко – арбітражний керуючий з 2018 року, свідоцтво Міністерства юстиції № 1842. У справах нижче його призначив суд, тож він діяв як керуючий, а не як адвокат сторони. Для клієнта бюро це означає, що адвокат знає, як керуючий перевіряє вимоги, майно і правочини.',
    link: 'Рішення в ЄДРСР',
    note: 'В одній справі ролі адвоката і керуючого не поєднуються. Результат кожної справи залежить від її обставин і рішення суду.',
    more: 'Інші справи арбітражного керуючого',
    moreUrl: 'https://grygorenko.pro/spravy'
  },
  en: {
    title: 'The head of the firm also conducts insolvency proceedings',
    lead: 'Iurii Grygorenko has been a licensed insolvency practitioner since 2018 (Ministry of Justice certificate No. 1842). In the cases below the court appointed him, so he acted as practitioner, not as counsel for a party. For the firm’s clients this means a lawyer who knows how a practitioner examines claims, assets and transactions.',
    link: 'Court decision (in Ukrainian)',
    note: 'The roles of attorney and practitioner are never combined in one case. The outcome of each case depends on its facts and the court’s ruling.',
    more: 'More cases as insolvency practitioner',
    moreUrl: 'https://grygorenko.pro/en/cases'
  },
  ro: {
    title: 'Conducătorul biroului administrează și proceduri de insolvență',
    lead: 'Iurii Grygorenko este practician în insolvență din 2018 (certificatul Ministerului Justiției nr. 1842). În cauzele de mai jos a fost numit de instanță, deci a acționat ca practician în insolvență, nu ca avocat al unei părți. Pentru clienții biroului aceasta înseamnă un avocat care știe cum sunt verificate creanțele, bunurile și actele debitorului.',
    link: 'Hotărârea instanței (în ucraineană)',
    note: 'Rolurile de avocat și de practician în insolvență nu se cumulează în aceeași cauză. Rezultatul fiecărei cauze depinde de circumstanțe și de decizia instanței.',
    more: 'Alte cauze ca practician în insolvență (în engleză)',
    moreUrl: 'https://grygorenko.pro/en/cases'
  }
};
