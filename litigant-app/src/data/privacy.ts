import type { Locale } from '@/i18n/routing';

/**
 * Privacy policy (/ua|en|ro/privacy). Describes what the code really does —
 * when a form, tracker or processor changes, update this text and the date.
 * Sources of truth: api/lead, api/contact, api/lead-magnet, lib/crm,
 * AnalyticsScripts (all consent-gated tags), CookieBanner, UtmCapture,
 * app/layout (cookieless Vercel statistics).
 */
export const PRIVACY_UPDATED = '2026-12-25';

type Section = { h2: string; p?: string[]; list?: string[]; after?: string[] };
type Policy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lead: string;
  updated: string;
  sections: Section[];
};

export const PRIVACY: Record<Locale, Policy> = {
  ua: {
    metaTitle: 'Політика конфіденційності | Litigant Law Office',
    metaDescription:
      'Які персональні дані збирає сайт litigant.legal, навіщо, кому їх передає, скільки зберігає і як вимагати їх видалення.',
    title: 'Політика конфіденційності',
    lead: 'Що ми дізнаємося про вас, коли ви відвідуєте сайт або пишете нам, і що з цим робимо.',
    updated: 'Оновлено',
    sections: [
      {
        h2: '1. Хто відповідає за дані',
        p: [
          'Володілець персональних даних: Адвокатське бюро «ЛІТІҐЕНТ» (Litigant Law Office), код ЄДРПОУ 44896530. Керує бюро адвокат Юрій Григоренко.',
          'Адреса: 01004, м. Київ, вул. Антоновича, 23, літ. В. З питань персональних даних пишіть на kyiv@litigant.legal або телефонуйте +38 (044) 501-02-07.'
        ]
      },
      {
        h2: '2. Які дані ми отримуємо',
        list: [
          'З форм сайту: ім’я, телефон і/або email, а у формі подання кейсу також посада, компанія, галузь, орієнтовна вартість активу й опис ситуації.',
          'З листування і дзвінків: ваші контакти і те, що ви самі повідомили.',
          'Технічні дані: IP-адреса, тип пристрою і браузера, переглянуті сторінки, мова, джерело переходу. Рекламні мітки (UTM) запам’ятовуємо лише за вашою згодою.',
          'З відкритих джерел: якщо першими написали ми, то контакти вашої компанії взято з державних реєстрів або інших загальнодоступних джерел.'
        ],
        after: [
          'Не надсилайте через форму документи, паспортні дані чи відомості про здоров’я. Для першої відповіді вистачить короткого опису, решту узгодимо захищеним каналом.'
        ]
      },
      {
        h2: '3. Навіщо і на якій підставі',
        list: [
          'Щоб відповісти на звернення, перевірити конфлікт інтересів і підготувати договір: дії, що передують укладенню правочину на вашу вимогу (п. 3 ч. 1 ст. 11 Закону України «Про захист персональних даних»).',
          'Щоб надавати правничу допомогу і вести облік: виконання договору та вимоги закону.',
          'Щоб захищати сайт від спаму, бачити знеособлену статистику відвідувань і пропонувати послуги бізнесу: законний інтерес бюро (п. 6 ч. 1 ст. 11). Від листів із пропозиціями можна відмовитися відповіддю на будь-який із них.',
          'Щоб докладно вивчати відвідуваність через Google Analytics, пам’ятати, з якої реклами ви прийшли, показувати рекламу і записувати дії на сторінках: лише за вашою згодою в банері cookies.'
        ],
        after: [
          'Якщо ви перебуваєте в Європейському Союзі, ті самі підстави відповідають пунктам (a), (b), (c) і (f) статті 6(1) Регламенту (ЄС) 2016/679 (GDPR).'
        ]
      },
      {
        h2: '4. Адвокатська таємниця',
        p: [
          'На відомості, які ви повідомили адвокату, поширюється стаття 22 Закону України «Про адвокатуру та адвокатську діяльність». Питання, з яким ви звернулися, залишається таємницею і тоді, коли бюро відмовилося від укладення договору на підставах, передбачених цим Законом.'
        ]
      },
      {
        h2: '5. Кому передаємо дані',
        p: ['Ми не продаємо персональні дані. Технічно їх обробляють сервіси, на яких працюють сайт і пошта:'],
        list: [
          'Vercel (США): хостинг сайту і CRM, знеособлена статистика відвідувань.',
          'Neon (сервери у Франкфурті, Німеччина): база даних CRM, куди потрапляють звернення.',
          'Google (ЄС і США): таблиця звернень і пошта. Відповіді на наші листи може попередньо сортувати сервіс Google Gemini. Google Analytics працює лише після вашої згоди в банері cookies.',
          'Resend (США): надсилання службових повідомлень про звернення.',
          'Meta, LinkedIn, Microsoft Clarity (США, Ірландія): лише якщо ви натиснули «Прийняти» в банері cookies.'
        ],
        after: [
          'Частина цих сервісів розташована за межами України та Європейського Союзу. Державним органам ми розкриваємо дані лише тоді, коли цього прямо вимагає закон, і в межах, які допускає адвокатська таємниця.'
        ]
      },
      {
        h2: '6. Скільки зберігаємо',
        list: [
          'Звернення, які не стали договором: до 3 років від останнього контакту.',
          'Матеріали клієнтських справ: строк дії договору і строки, встановлені законом для адвокатської діяльності, податкового та бухгалтерського обліку.',
          'Адреси тих, хто відмовився від листів: доки це потрібно, щоб більше їм не писати.'
        ]
      },
      {
        h2: '7. Cookies і статистика',
        list: [
          'NEXT_LOCALE: запам’ятовує мову сайту. До 1 року.',
          'litigant_consent: запам’ятовує ваш вибір у банері. 365 днів, якщо ви погодилися, 30 днів, якщо відмовилися.',
          'litigant_utm: зберігає рекламні мітки з посилання, за яким ви прийшли. 30 днів. Зберігається лише після «Прийняти».',
          'Google Analytics (_ga і подібні): статистика відвідувань, до 2 років. Вмикається лише після «Прийняти».',
          'Meta Pixel, LinkedIn Insight, Microsoft Clarity: реклама і запис дій на сторінках. Вмикаються лише після «Прийняти».'
        ],
        after: [
          'Щоб змінити вибір, видаліть cookies сайту litigant.legal у браузері: банер з’явиться знову.'
        ]
      },
      {
        h2: '8. Ваші права',
        p: ['Ви можете:'],
        list: [
          'дізнатися, які дані про вас ми маємо, і отримати їх копію;',
          'виправити неточні дані;',
          'вимагати видалення даних або обмеження їх обробки;',
          'заперечити проти обробки, зокрема проти листів із пропозиціями;',
          'відкликати згоду, якщо обробка ґрунтувалася на ній.'
        ],
        after: [
          'Напишіть на kyiv@litigant.legal з адреси, яку ви нам залишали, або вкажіть, як ми можемо вас упізнати. Відповідаємо не пізніше ніж за 30 календарних днів. Дані, які закон зобов’язує нас зберігати, видалити раніше строку не можна, і про це ми скажемо прямо.',
          'Скаргу можна подати Уповноваженому Верховної Ради України з прав людини або до суду. Мешканці ЄС можуть звернутися до наглядового органу своєї країни, мешканці Молдови до Національного центру із захисту персональних даних.'
        ]
      },
      {
        h2: '9. Зміни',
        p: ['Коли змінюються форми або сервіси сайту, ми оновлюємо цю сторінку і дату вгорі.']
      }
    ]
  },
  en: {
    metaTitle: 'Privacy Policy | Litigant Law Office',
    metaDescription:
      'What personal data litigant.legal collects, why, who receives it, how long it is kept and how to have it erased.',
    title: 'Privacy Policy',
    lead: 'What we learn about you when you visit this site or write to us, and what we do with it.',
    updated: 'Updated',
    sections: [
      {
        h2: '1. Who is responsible',
        p: [
          'The data controller is the law office “LITIGENT” (Адвокатське бюро «ЛІТІҐЕНТ», trading as Litigant Law Office), Ukrainian company code (EDRPOU) 44896530, headed by attorney Iurii Grygorenko.',
          'Address: 23 Antonovycha St., lit. V, Kyiv 01004, Ukraine. For anything about personal data, write to kyiv@litigant.legal or call +38 (044) 501-02-07.'
        ]
      },
      {
        h2: '2. What data we receive',
        list: [
          'From the site’s forms: your name, phone and/or email; in the case form also your position, company, industry, approximate asset value and a description of the situation.',
          'From emails and calls: your contact details and whatever you choose to tell us.',
          'Technical data: IP address, device and browser type, pages viewed, language, referring source. We remember campaign tags (UTM) only with your consent.',
          'From public sources: if we wrote to you first, your company’s contact details came from state registers or other publicly available sources.'
        ],
        after: [
          'Please do not send documents, passport data or health information through a form. A short description is enough for a first answer; we will agree on a secure channel for the rest.'
        ]
      },
      {
        h2: '3. Why we use it and on what basis',
        list: [
          'To answer your enquiry, check for conflicts of interest and prepare an engagement agreement: steps taken at your request before entering into a contract (GDPR Art. 6(1)(b)).',
          'To provide legal services and keep records: performance of the contract and legal obligations (Art. 6(1)(b) and (c)).',
          'To protect the site from spam, see anonymised visit statistics and offer our services to businesses: our legitimate interests (Art. 6(1)(f)). You can opt out of such emails by replying to any of them.',
          'To study site traffic in detail with Google Analytics, remember which campaign brought you here, run advertising and record on-page behaviour: only with your consent in the cookie banner (Art. 6(1)(a)).'
        ],
        after: [
          'For individuals in Ukraine the corresponding grounds are set out in Article 11 of the Law of Ukraine “On Personal Data Protection”.'
        ]
      },
      {
        h2: '4. Attorney–client privilege',
        p: [
          'What you tell the attorney is protected by Article 22 of the Law of Ukraine “On the Bar and Practice of Law”. The matter you raised stays privileged even if the firm declines the engagement on the grounds set by that Law.'
        ]
      },
      {
        h2: '5. Who receives the data',
        p: ['We do not sell personal data. It is processed by the services that run our site and email:'],
        list: [
          'Vercel (USA): hosting of the site and CRM, anonymised visit statistics.',
          'Neon (servers in Frankfurt, Germany): the CRM database where enquiries are stored.',
          'Google (EU and USA): the enquiry spreadsheet and email. Replies to our emails may be pre-sorted by Google Gemini. Google Analytics runs only with your consent in the cookie banner.',
          'Resend (USA): internal notifications about new enquiries.',
          'Meta, LinkedIn, Microsoft Clarity (USA, Ireland): only if you pressed “Accept” in the cookie banner.'
        ],
        after: [
          'Some of these services are located outside Ukraine and the European Union, and the firm itself is in Ukraine. We disclose data to public authorities only where the law expressly requires it and within the limits of attorney–client privilege.'
        ]
      },
      {
        h2: '6. How long we keep it',
        list: [
          'Enquiries that did not become an engagement: up to 3 years from the last contact.',
          'Client files: for the term of the agreement and the periods the law sets for legal practice, tax and accounting records.',
          'Addresses of people who opted out of emails: as long as needed to avoid writing to them again.'
        ]
      },
      {
        h2: '7. Cookies and statistics',
        list: [
          'NEXT_LOCALE: remembers the site language. Up to 1 year.',
          'litigant_consent: remembers your choice in the banner. 365 days if you accepted, 30 days if you declined.',
          'litigant_utm: stores campaign tags from the link that brought you here. 30 days. Stored only after “Accept”.',
          'Google Analytics (_ga and similar): visit statistics, up to 2 years. Loaded only after “Accept”.',
          'Meta Pixel, LinkedIn Insight, Microsoft Clarity: advertising and session recording. Loaded only after “Accept”.'
        ],
        after: [
          'To change your choice, delete the litigant.legal cookies in your browser and the banner will appear again.'
        ]
      },
      {
        h2: '8. Your rights',
        p: ['You may:'],
        list: [
          'find out what data we hold about you and receive a copy;',
          'correct inaccurate data;',
          'ask us to erase data or restrict its processing;',
          'object to processing, including emails offering our services;',
          'receive data you gave us in a portable format, where the GDPR applies;',
          'withdraw consent where processing was based on it.'
        ],
        after: [
          'Write to kyiv@litigant.legal from the address you gave us, or tell us how we can identify you. We reply within 30 calendar days. Data we are legally required to keep cannot be erased early, and we will say so plainly.',
          'You can complain to the Ukrainian Parliament Commissioner for Human Rights or go to court. Residents of the EU can contact their national supervisory authority; residents of Moldova, the National Center for Personal Data Protection.'
        ]
      },
      {
        h2: '9. Changes',
        p: ['When the site’s forms or services change, we update this page and the date at the top.']
      }
    ]
  },
  ro: {
    metaTitle: 'Politica de confidențialitate | Litigant Law Office',
    metaDescription:
      'Ce date personale colectează litigant.legal, în ce scop, cui le transmite, cât le păstrează și cum puteți cere ștergerea lor.',
    title: 'Politica de confidențialitate',
    lead: 'Ce aflăm despre dvs. când vizitați site-ul sau ne scrieți și ce facem cu aceste date.',
    updated: 'Actualizat',
    sections: [
      {
        h2: '1. Cine răspunde de date',
        p: [
          'Operatorul datelor este biroul de avocați „LITIGENT” (Адвокатське бюро «ЛІТІҐЕНТ», denumire comercială Litigant Law Office), cod EDRPOU 44896530, Ucraina, condus de avocatul Iurii Grygorenko.',
          'Adresa: str. Antonovycha 23, lit. V, Kiev 01004, Ucraina. Pentru orice întrebare despre datele personale scrieți la kyiv@litigant.legal sau sunați la +38 (044) 501-02-07.'
        ]
      },
      {
        h2: '2. Ce date primim',
        list: [
          'Din formularele site-ului: numele, telefonul și/sau emailul, iar în formularul de caz și funcția, compania, domeniul, valoarea aproximativă a activului și descrierea situației.',
          'Din corespondență și apeluri: datele dvs. de contact și ceea ce alegeți să ne comunicați.',
          'Date tehnice: adresa IP, tipul dispozitivului și al browserului, paginile vizitate, limba, sursa accesării. Etichetele de campanie (UTM) le reținem numai cu acordul dvs.',
          'Din surse publice: dacă noi v-am scris primii, datele de contact ale companiei provin din registre de stat sau din alte surse accesibile publicului.'
        ],
        after: [
          'Vă rugăm să nu trimiteți prin formular documente, date din pașaport sau informații despre sănătate. Pentru un prim răspuns ajunge o scurtă descriere; pentru rest stabilim un canal securizat.'
        ]
      },
      {
        h2: '3. Scopuri și temeiuri',
        list: [
          'Pentru a răspunde solicitării, a verifica conflictul de interese și a pregăti contractul: demersuri făcute la cererea dvs. înainte de încheierea contractului (art. 6 alin. (1) lit. b) GDPR).',
          'Pentru a acorda asistență juridică și a ține evidența: executarea contractului și obligații legale (lit. b) și c)).',
          'Pentru a proteja site-ul de spam, a vedea statistici anonimizate de vizitare și a oferi serviciile noastre companiilor: interesul legitim al biroului (lit. f)). Puteți refuza astfel de mesaje răspunzând la oricare dintre ele.',
          'Pentru analiza detaliată a traficului prin Google Analytics, reținerea campaniei prin care ați ajuns aici, publicitate și înregistrarea acțiunilor pe pagini: numai cu acordul dvs. în bannerul de cookie-uri (lit. a)).'
        ],
        after: [
          'Pentru persoanele din Ucraina, temeiurile corespunzătoare sunt prevăzute la art. 11 din Legea Ucrainei „Privind protecția datelor cu caracter personal”.'
        ]
      },
      {
        h2: '4. Secretul profesional al avocatului',
        p: [
          'Ceea ce îi comunicați avocatului este protejat de art. 22 din Legea Ucrainei „Privind avocatura și activitatea de avocat”. Problema cu care v-ați adresat rămâne secretă și atunci când biroul refuză încheierea contractului pe temeiurile prevăzute de această lege.'
        ]
      },
      {
        h2: '5. Cui transmitem datele',
        p: ['Nu vindem date personale. Ele sunt prelucrate tehnic de serviciile pe care funcționează site-ul și emailul:'],
        list: [
          'Vercel (SUA): găzduirea site-ului și a CRM-ului, statistici anonimizate de vizitare.',
          'Neon (servere în Frankfurt, Germania): baza de date CRM în care ajung solicitările.',
          'Google (UE și SUA): tabelul solicitărilor și emailul. Răspunsurile la mesajele noastre pot fi sortate preliminar de Google Gemini. Google Analytics funcționează numai cu acordul dvs. în bannerul de cookie-uri.',
          'Resend (SUA): notificări interne despre solicitări noi.',
          'Meta, LinkedIn, Microsoft Clarity (SUA, Irlanda): numai dacă ați apăsat „Accept” în bannerul de cookie-uri.'
        ],
        after: [
          'Unele dintre aceste servicii se află în afara Ucrainei și a Uniunii Europene, iar biroul are sediul în Ucraina. Autorităților publice le dezvăluim date numai când legea o cere expres și în limitele secretului profesional.'
        ]
      },
      {
        h2: '6. Cât timp le păstrăm',
        list: [
          'Solicitările care nu au dus la un contract: până la 3 ani de la ultimul contact.',
          'Dosarele clienților: pe durata contractului și pe termenele stabilite de lege pentru activitatea de avocat, evidența fiscală și contabilă.',
          'Adresele celor care au refuzat mesajele: cât este necesar pentru a nu le mai scrie.'
        ]
      },
      {
        h2: '7. Cookie-uri și statistici',
        list: [
          'NEXT_LOCALE: reține limba site-ului. Până la 1 an.',
          'litigant_consent: reține alegerea dvs. din banner. 365 de zile dacă ați acceptat, 30 de zile dacă ați refuzat.',
          'litigant_utm: păstrează etichetele de campanie din linkul prin care ați ajuns aici. 30 de zile. Se păstrează numai după „Accept”.',
          'Google Analytics (_ga și similare): statistici de vizitare, până la 2 ani. Se încarcă numai după „Accept”.',
          'Meta Pixel, LinkedIn Insight, Microsoft Clarity: publicitate și înregistrarea acțiunilor pe pagini. Se încarcă numai după „Accept”.'
        ],
        after: [
          'Pentru a schimba alegerea, ștergeți din browser cookie-urile litigant.legal, iar bannerul va apărea din nou.'
        ]
      },
      {
        h2: '8. Drepturile dvs.',
        p: ['Puteți:'],
        list: [
          'să aflați ce date avem despre dvs. și să primiți o copie;',
          'să corectați datele inexacte;',
          'să cereți ștergerea datelor sau restricționarea prelucrării;',
          'să vă opuneți prelucrării, inclusiv mesajelor cu oferte;',
          'să primiți datele furnizate într-un format portabil, acolo unde se aplică GDPR;',
          'să retrageți acordul, dacă prelucrarea s-a bazat pe el.'
        ],
        after: [
          'Scrieți la kyiv@litigant.legal de pe adresa pe care ne-ați lăsat-o sau indicați cum vă putem identifica. Răspundem în cel mult 30 de zile calendaristice. Datele pe care legea ne obligă să le păstrăm nu pot fi șterse înainte de termen și vă vom spune acest lucru direct.',
          'Puteți depune o plângere la Comisarul Parlamentului Ucrainei pentru Drepturile Omului sau în instanță. Locuitorii UE se pot adresa autorității de supraveghere din țara lor (în România, ANSPDCP), iar cei din Moldova, Centrului Național pentru Protecția Datelor cu Caracter Personal.'
        ]
      },
      {
        h2: '9. Modificări',
        p: ['Când se schimbă formularele sau serviciile site-ului, actualizăm această pagină și data de mai sus.']
      }
    ]
  }
};
