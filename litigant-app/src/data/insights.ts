import type { Locale } from '@/i18n/routing';
import type { PracticeKey } from './practices';
import { TOPICAL_INSIGHTS } from './insights-topical';

/**
 * On-site Legal Insights articles, written for keyword clusters found in
 * Google Keyword Planner (see docs/KEYWORDS-2026-12.md). Each article is in one
 * language only.
 *
 * Rules for the copy: B2B positioning (individual insolvency only for
 * entrepreneurs, owners and guarantors); no invented cases, numbers or
 * guarantees; deadlines that change often are described in general terms with
 * a call to check them with counsel.
 */
export interface InsightSection {
  h2: string;
  p: string[];
  list?: string[];
}

export interface Insight {
  slug: string;
  locale: Locale;
  practice: PracticeKey;
  date: string; // ISO
  /** ISO date of the last substantive edit; falls back to `date`. */
  updated?: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  lead: string;
  sections: InsightSection[];
  faq: Array<[string, string]>;
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
}

export const INSIGHT_LABELS: Record<
  Locale,
  { home: string; insights: string; byline: string; faq: string; related: string; practice: string; ourArticles: string; readMore: string }
> = {
  ua: {
    home: 'Головна',
    insights: 'Legal Insights',
    byline: 'Юрій Григоренко, адвокат, арбітражний керуючий',
    faq: 'Часті питання',
    related: 'Читайте також',
    practice: 'Практика',
    ourArticles: 'Статті Litigant',
    readMore: 'Читати',
  },
  en: {
    home: 'Home',
    insights: 'Legal Insights',
    byline: 'Iurii Grygorenko, attorney at law',
    faq: 'FAQ',
    related: 'Further reading',
    practice: 'Practice',
    ourArticles: 'Litigant guides',
    readMore: 'Read',
  },
  ro: {
    home: 'Acasă',
    insights: 'Legal Insights',
    byline: 'Iurii Grygorenko, avocat',
    faq: 'Întrebări frecvente',
    related: 'Citiți și',
    practice: 'Practică',
    ourArticles: 'Ghiduri Litigant',
    readMore: 'Citește',
  },
};

export const INSIGHTS: Insight[] = [
  ...TOPICAL_INSIGHTS,
  /* ───────────────────────── UA ───────────────────────── */
  {
    slug: 'restrukturyzatsiia-borgiv-biznesu',
    locale: 'ua',
    practice: 'bankruptcy',
    date: '2026-12-07',
    updated: '2026-12-24',
    metaTitle: 'Реструктуризація боргів бізнесу: санація, мирова угода чи банкрутство · Litigant',
    metaDescription:
      'Як реструктуризувати борги компанії або ФОП і зберегти бізнес: позасудові домовленості, превентивна реструктуризація, санація в процедурі банкрутства. Коли який шлях працює і з чого почати.',
    keywords: 'реструктуризація боргів, реструктуризація боргів підприємства, реструктуризація заборгованості, превентивна реструктуризація, санація боржника, мирова угода з кредиторами',
    h1: 'Реструктуризація боргів бізнесу: як зберегти компанію, а не продати її з торгів',
    lead:
      'Коли компанія не встигає платити банку, постачальникам і бюджету, власник зазвичай бачить два варіанти: тягнути час або ліквідуватися. Насправді українське право дає щонайменше три інструменти реструктуризації, і кожен працює в своїй ситуації. Пояснюємо, як вибрати.',
    sections: [
      {
        h2: 'Що таке реструктуризація боргів і чим вона відрізняється від відстрочки',
        p: [
          'Реструктуризація — це зміна умов усіх ключових боргів одночасно: строків, графіка, розміру, валюти, забезпечення. Відстрочка від одного кредитора лише переносить проблему; реструктуризація будує модель, за якою бізнес реально може розрахуватися з усіма, і закріплює її юридично.',
          'Головна умова — бізнес має бути життєздатним: генерувати операційний грошовий потік, але не витримувати накопиченого боргового навантаження. Якщо операційно компанія збиткова, реструктуризація лише відкладе банкрутство.',
        ],
      },
      {
        h2: 'Три шляхи реструктуризації',
        p: ['Вибір залежить від кількості кредиторів, наявності забезпечених вимог банку і того, наскільки кредитори готові домовлятися.'],
        list: [
          'Позасудова домовленість. Підходить, коли кредиторів небагато і з ними є діалог. Результат — договори про реструктуризацію, мирові угоди, новація. Швидко і без публічності, але кожен кредитор погоджується окремо.',
          'Превентивна реструктуризація. Компанія погоджує з кредиторами план, а господарський суд його затверджує. Справу про банкрутство не відкривають, керівництво зберігає повноваження. Звернутися треба раніше, ніж суд прийме заяву кредитора про банкрутство. Ця процедура замінила досудову санацію.',
          'Санація в процедурі банкрутства. Коли тиск кредиторів уже не зупинити домовленостями, провадження у справі про банкрутство вводить мораторій на задоволення вимог і дає час на план санації під контролем суду та арбітражного керуючого.',
        ],
      },
      {
        h2: 'Що робить реструктуризацію успішною',
        p: [
          'Кредитори погоджуються не на прохання, а на цифри. План має показувати, що в реструктуризації кредитор отримає більше, ніж у ліквідації: прогноз грошових потоків, оцінку активів, черговість погашення, забезпечення виконання.',
          'Друга умова — прозорість. Будь-які сумнівні операції за останні роки (виведення активів, платежі пов’язаним особам) кредитори і суд побачать. Їх треба виявити і пояснити заздалегідь, інакше переговори закінчаться заявою про банкрутство і позовом про субсидіарну відповідальність директора.',
        ],
      },
      {
        h2: 'Ризики для власника і директора',
        p: [
          'Затягування — найдорожча помилка. Якщо компанія вже має ознаки неплатоспроможності, а керівник не діє, це стає аргументом для субсидіарної відповідальності за ст. 67-1 КУзПБ (до порушень, учинених до 15 листопада 2026 року, застосовують попередні правила). Окремий ризик — особисті поруки власника за кредитами компанії: реструктуризація має охоплювати і їх, інакше банк стягне борг з поручителя.',
        ],
      },
      {
        h2: 'З чого почати',
        p: ['Перші два тижні вирішують, який шлях буде доступний. Ми зазвичай робимо так:'],
        list: [
          'Аудит боргового портфеля: хто кредитор, яка сума, яке забезпечення, які строки і санкції.',
          'Аналіз ризиків: поруки, застави, сумнівні операції, податкові борги.',
          'Модель погашення, яку можна показати кредиторам.',
          'Вибір інструменту і переговори з ключовими кредиторами.',
        ],
      },
    ],
    faq: [
      [
        'Чи можна реструктуризувати податковий борг?',
        'Податковий борг реструктуризується за правилами Податкового кодексу (розстрочення, відстрочення), а в межах санації — разом з іншими вимогами за правилами КУзПБ. Яка процедура вигідніша, залежить від суми і стадії стягнення.',
      ],
      [
        'Скільки триває реструктуризація?',
        'Позасудові домовленості — від кількох тижнів. Превентивна реструктуризація і санація — від кількох місяців; строк виконання плану визначається самим планом і Кодексом.',
      ],
      [
        'Чи можна зберегти контроль над компанією під час санації?',
        'У превентивній реструктуризації так: органи управління зберігають повноваження. З уведенням санації у справі про банкрутство керівника звільняють, а управління переходить до керуючого санацією (ст. 50 КУзПБ).',
      ],
    ],
    ctaTitle: 'Борги вже тиснуть на бізнес?',
    ctaText: 'Надішліть перелік кредиторів і суми боргів. Ми оцінимо, який шлях реструктуризації реальний для вашої компанії, і назвемо перші кроки.',
    ctaButton: 'Обговорити реструктуризацію',
  },
  {
    slug: 'bankrutstvo-fop-i-poruchytelia',
    locale: 'ua',
    practice: 'bankruptcy',
    date: '2026-12-07',
    updated: '2026-12-24',
    metaTitle: 'Банкрутство фізичних осіб для ФОП і поручителів за борги компанії · Litigant',
    metaDescription:
      'Процедура неплатоспроможності фізичної особи для ФОП, власників і директорів, які поручилися за кредити бізнесу: коли подавати, реструктуризація чи погашення боргів, що з майном і ризики.',
    keywords: 'банкрутство фізичних осіб, банкрутство ФОП, неплатоспроможність фізичної особи, банкрутство поручителя, списання боргів, реструктуризація боргів фізичної особи',
    h1: 'Банкрутство фізичних осіб для ФОП і власників бізнесу, які поручилися за борги компанії',
    lead:
      'Бізнес закрився або збанкрутів, а борги залишилися на власнику: як на ФОП, як на поручителеві за кредитом компанії, як на директорі після субсидіарного позову. Процедура неплатоспроможності фізичної особи дозволяє вийти з цієї ситуації законно. Розповідаємо, як вона працює саме для підприємців.',
    sections: [
      {
        h2: 'Кому підходить процедура',
        p: [
          'Кодекс України з процедур банкрутства містить окрему процедуру відновлення платоспроможності фізичної особи, яка поширюється і на ФОП. Для підприємців вона найчастіше потрібна у трьох ситуаціях: борги ФОП після припинення діяльності, особиста порука за кредитом компанії, яка вже не платить, і стягнення з директора чи засновника за субсидіарною відповідальністю.',
          'Ця стаття присвячена саме боргам, пов’язаним з бізнесом. Якщо борги особисті, процедура також доступна: про неї — на сторінці «Адвокат з банкрутства фізичних осіб і ФОП».',
        ],
      },
      {
        h2: 'Два шляхи: реструктуризація або погашення боргів',
        p: ['Після відкриття провадження суд вводить мораторій: виконавчі провадження зупиняються, нараховування неустойок припиняється. Далі можливі два сценарії.'],
        list: [
          'Реструктуризація боргів. Боржник пропонує план погашення, кредитори його схвалюють, суд затверджує. Строк плану обмежений Кодексом (до п’яти років). Майно і бізнес зберігаються, якщо план виконується.',
          'Погашення боргів. Якщо плану немає або він не схвалений, майно продається на електронних торгах, виручка розподіляється між кредиторами, а залишок боргів після завершення процедури списується — за винятком боргів, які за законом не списуються.',
        ],
      },
      {
        h2: 'Що з майном і сім’єю',
        p: [
          'До ліквідаційної маси входить майно боржника, зокрема частка у спільному майні подружжя. Закон захищає єдине житло в певних межах і майно, на яке не можна звернути стягнення. Тому до подання заяви треба розібратися, яке майно реально зачепить процедура, а яке ні.',
          'Головне правило — не відчужувати майно перед процедурою. Правочини за останні роки перевіряє керуючий реструктуризацією, і дарування родичам чи продаж за безцінь будуть оскаржені, а боржник втратить шанс на списання боргів.',
        ],
      },
      {
        h2: 'Добросовісність — ключовий фактор',
        p: [
          'Суд оцінює, чи діяв боржник добросовісно: чи не приховував майно і доходи, чи не набирав боргів, свідомо не маючи наміру платити. Від цього залежить, чи будуть борги списані. Тому справу готуємо з повним розкриттям інформації і поясненнями щодо походження боргів.',
        ],
      },
      {
        h2: 'Як ми супроводжуємо справу',
        list: [
          'Аналіз боргів, поруки, майна і правочинів за останні роки.',
          'Вибір стратегії: реструктуризація, погашення або спершу захист від субсидіарного позову.',
          'Підготовка заяви, декларації про майновий стан і доказів.',
          'Супровід у господарському суді, робота з кредиторами і керуючим реструктуризацією.',
        ],
        p: [],
      },
    ],
    faq: [
      [
        'Чи можна збанкрутувати як поручитель, якщо компанія ще працює?',
        'Так, якщо вимога банку до вас як поручителя вже виникла і ви не можете її виконати. Але спершу варто оцінити, чи не дешевше реструктуризувати борг самої компанії: тоді зникне і вимога до поручителя.',
      ],
      [
        'Що буде з ФОП під час процедури?',
        'Доходи і майно ФОП враховуються в плані реструктуризації або в ліквідаційній масі. Якщо справа завершується погашенням боргів, ухвала суду є підставою для державної реєстрації припинення підприємницької діяльності (ст. 137 КУзПБ).',
      ],
      [
        'Скільки коштує процедура?',
        'Окрім гонорару адвоката, є судовий збір і винагорода керуючого реструктуризацією, яку авансує боржник. Точну суму називаємо після аналізу боргів і майна.',
      ],
    ],
    ctaTitle: 'Борги бізнесу залишилися на вас особисто?',
    ctaText: 'Опишіть, звідки борги — ФОП, порука чи субсидіарний позов — і яке майно у вас є. Ми скажемо, чи підходить вам процедура і який сценарій реальний.',
    ctaButton: 'Отримати оцінку справи',
  },
  {
    slug: 'podatkovyi-advokat-oskarzhennia-ppr',
    locale: 'ua',
    practice: 'state-disputes',
    date: '2026-12-07',
    metaTitle: 'Податковий адвокат: оскарження ППР і розблокування податкових накладних · Litigant',
    metaDescription:
      'Коли потрібен податковий адвокат: перевірка ДПС, акт, податкове повідомлення-рішення, блокування податкових накладних, ризиковість платника ПДВ. Адміністративне і судове оскарження, строки, документи.',
    keywords: 'податковий адвокат, податковий адвокат Київ, оскарження ППР, оскарження податкового повідомлення рішення, розблокування податкових накладних, блокування податкових накладних, ризикові платники ПДВ',
    h1: 'Податковий адвокат: як оскаржити ППР і розблокувати податкові накладні',
    lead:
      'Більшість податкових спорів програється не в суді, а раніше — на стадії перевірки і заперечень на акт. Пояснюємо, на яких етапах податковий адвокат реально змінює результат і що робити, якщо податкове повідомлення-рішення вже прийшло або накладні заблоковано.',
    sections: [
      {
        h2: 'Перевірка: момент, коли закладається результат спору',
        p: [
          'Акт перевірки — це доказова база ДПС для майбутнього ППР. Усе, що не заперечили на цьому етапі, потім доведеться спростовувати в суді. Тому адвокат потрібен ще під час перевірки: контроль підстав і повноважень інспекторів, перелік документів, які варто і не варто надавати, письмові пояснення.',
          'Після отримання акта подаються заперечення. Це не формальність: добре обґрунтовані заперечення часто зменшують донарахування ще до ППР.',
        ],
      },
      {
        h2: 'ППР прийшло: адміністративне чи судове оскарження',
        p: [
          'Податкове повідомлення-рішення можна оскаржити в адміністративному порядку — скаргою до ДПС України — або одразу в адміністративному суді. Адміністративне оскарження безкоштовне і зупиняє узгодження грошового зобов’язання, але строк на скаргу короткий: за загальним правилом — 10 робочих днів з дня отримання ППР.',
          'Судове оскарження доцільне, коли позиція ДПС системна і скарга не має перспективи, або коли потрібно швидко отримати судову практику на користь платника. Строки звернення до суду залежать від того, чи проходили адміністративне оскарження, тому їх треба рахувати індивідуально.',
        ],
      },
      {
        h2: 'Блокування податкових накладних',
        p: ['Зупинення реєстрації податкової накладної блокує податковий кредит контрагента і б’є по відносинах із клієнтами. Порядок дій:'],
        list: [
          'Подати пояснення і копії первинних документів на зупинену накладну.',
          'Подати таблицю даних платника ПДВ, щоб типові операції не блокувалися надалі.',
          'Якщо комісія регіонального рівня відмовила — оскаржити рішення до комісії центрального рівня або до адміністративного суду.',
          'Перевірити, чи не віднесено компанію до ризикових платників ПДВ: виключення з переліку — окрема процедура з власними строками.',
        ],
      },
      {
        h2: 'Що підвищує шанси виграти',
        p: [
          'Податкові спори виграють документи: первинні документи, які показують реальність операції, ланцюг постачання, транспорт і зберігання, ділова мета. Ми формуємо доказову позицію з першого дня, а не після програної скарги.',
          'Друге — узгоджена стратегія. Податковий спір часто йде паралельно з кримінальним провадженням за ухилення від сплати податків. Позиції в обох процесах мають бути послідовними: те, що сказали податковій, прочитає і слідчий.',
        ],
      },
    ],
    faq: [
      [
        'Чи можна зупинити стягнення до рішення суду?',
        'Під час адміністративного оскарження грошове зобов’язання вважається неузгодженим. У судовому порядку можна просити суд вжити заходів забезпечення позову.',
      ],
      [
        'Скільки коштує податковий адвокат?',
        'Залежить від стадії і суми спору: супровід перевірки, заперечення на акт, скарга, суд. Можлива фіксована оплата за етап. Вартість називаємо після ознайомлення з актом або ППР.',
      ],
      [
        'Чи працюєте ви з митними спорами?',
        'Так: коригування митної вартості, класифікація товарів, справи про порушення митних правил.',
      ],
    ],
    ctaTitle: 'Отримали акт, ППР або заблоковану накладну?',
    ctaText: 'Надішліть документ і дату його отримання. Строки в податкових спорах короткі — ми оцінимо позицію і перший крок протягом робочого дня.',
    ctaButton: 'Надіслати документи',
  },
  {
    slug: 'zakon-pro-lobiuvannia-reiestr-prozorosti',
    locale: 'ua',
    practice: 'lobbying-gr',
    date: '2026-12-07',
    metaTitle: 'Закон про лобіювання і Реєстр прозорості: хто має реєструватися · Litigant',
    metaDescription:
      'Закон України «Про лобіювання»: що таке лобіювання, хто такий суб’єкт лобіювання, реєстрація в Реєстрі прозорості НАЗК, звітність і відповідальність. Як компанії законно захищати свої інтереси в законодавстві.',
    keywords: 'закон про лобіювання, реєстр прозорості, суб’єкт лобіювання, лобіювання в Україні, реєстрація в реєстрі прозорості, звіт суб’єкта лобіювання, НАЗК лобіювання',
    h1: 'Закон про лобіювання і Реєстр прозорості: що це означає для бізнесу',
    lead:
      'Закон України «Про лобіювання» (№ 3606-IX) вперше легалізував і врегулював вплив бізнесу на ухвалення законів і рішень влади. Тепер лобіювання — це публічна діяльність з реєстрацією та звітністю в Реєстрі прозорості, який веде НАЗК. Розбираємо, кого це стосується і як працювати за новими правилами.',
    sections: [
      {
        h2: 'Що закон вважає лобіюванням',
        p: [
          'Лобіювання — це діяльність, спрямована на вплив на підготовку і ухвалення нормативних актів та інших рішень органів влади в інтересах певного замовника. Сюди потрапляють зустрічі з посадовцями, підготовка пропозицій до законопроєктів, звернення з позицією бізнесу — якщо це робиться систематично і в чиїхось інтересах.',
          'Не кожне звернення до держоргану є лобіюванням. Закон містить винятки, зокрема для участі в публічних консультаціях і реалізації конституційних прав. Межа між звичайним GR і лобіюванням — саме те питання, яке треба оцінити до початку кампанії.',
        ],
      },
      {
        h2: 'Хто такий суб’єкт лобіювання і коли потрібна реєстрація',
        p: [
          'Суб’єкт лобіювання — особа, внесена до Реєстру прозорості, яка здійснює лобіювання. Без реєстрації займатися лобіюванням заборонено. Для компанії є два шляхи: залучити зареєстрованого суб’єкта лобіювання за договором або зареєструватися самій, якщо лобіювання здійснюють її працівники.',
          'Юрій Григоренко — зареєстрований суб’єкт лобіювання. Це дозволяє нам вести GR-кампанії клієнтів відкрито і в межах закону.',
        ],
      },
      {
        h2: 'Реєстр прозорості і звітність',
        p: ['Реєстр прозорості веде Національне агентство з питань запобігання корупції. Суб’єкт лобіювання:'],
        list: [
          'реєструється в Реєстрі і вказує відомості про себе та замовників;',
          'подає періодичні звіти про лобіювання: в чиїх інтересах, щодо яких актів, які витрати;',
          'дотримується вимог закону щодо заборонених способів впливу.',
        ],
      },
      {
        h2: 'Відповідальність',
        p: [
          'За лобіювання без реєстрації, неподання або недостовірність звітів передбачено адміністративну відповідальність, а дані Реєстру відкриті — порушення побачать і журналісти, і конкуренти. Репутаційний ризик для бізнесу часто важливіший за штраф.',
        ],
      },
      {
        h2: 'Як ми допомагаємо',
        list: [
          'Оцінюємо, чи є ваша GR-діяльність лобіюванням за законом.',
          'Готуємо реєстрацію і звітність або працюємо як ваш суб’єкт лобіювання.',
          'Розробляємо законодавчі пропозиції, аналітику і позицію для профільних комітетів.',
          'Супроводжуємо кампанію до ухвалення рішення, а за потреби — оскаржуємо рішення в суді.',
        ],
        p: [],
      },
    ],
    faq: [
      [
        'Чи є лобіюванням участь у бізнес-асоціації?',
        'Залежить від того, хто і в чиїх інтересах контактує з органами влади. Асоціації та їх працівники можуть підпадати під закон — це оцінюється в кожному випадку.',
      ],
      [
        'Чи можна лобіювати інтереси іноземної компанії?',
        'Закон встановлює обмеження щодо окремих замовників, зокрема пов’язаних з державою-агресором. Для інших іноземних компаній лобіювання можливе з дотриманням вимог закону і звітності.',
      ],
    ],
    ctaTitle: 'Потрібно змінити закон або рішення влади?',
    ctaText: 'Опишіть, яке рішення і як впливає на ваш бізнес. Ми оцінимо, чи потрібна реєстрація, і запропонуємо план GR-кампанії.',
    ctaButton: 'Обговорити GR-кампанію',
  },
  {
    slug: 'demeredzh-stiahnennia',
    locale: 'ua',
    practice: 'maritime',
    date: '2026-12-07',
    metaTitle: 'Демередж: як стягнути плату за простій судна в Україні · Litigant',
    metaDescription:
      'Що таке демередж і диспач, як рахується сталійний час, які документи потрібні для претензії, як забезпечити вимогу арештом судна чи вантажу в українському порту і як виконати рішення LMAA.',
    keywords: 'демередж, стягнення демереджу, сталійний час, контрсталійний час, диспач, морський юрист, арешт судна, претензія за простій судна',
    h1: 'Демередж: як стягнути плату за простій судна з фрахтувальника чи вантажовласника',
    lead:
      'Простій під навантаженням у портах Одеси, Чорноморська чи Ізмаїла — одна з найчастіших причин спорів між судновласниками, фрахтувальниками і трейдерами. Сума демереджу швидко росте, а контрагент тягне з оплатою. Пояснюємо, як підготувати вимогу і як змусити боржника заплатити.',
    sections: [
      {
        h2: 'Демередж, сталійний час і диспач',
        p: [
          'Сталійний час (laytime) — період, який чартер відводить на навантаження і вивантаження без додаткової плати. Якщо його перевищено, починається контрсталійний час, за який фрахтувальник платить демередж за ставкою з чартеру. Якщо операції завершили раніше — судновласник може бути зобов’язаний заплатити диспач.',
          'Більшість чартерів у чорноморській торгівлі підпорядковані англійському праву з арбітражем LMAA. Якщо сторони обрали українське право — застосовується Кодекс торговельного мореплавства України.',
        ],
      },
      {
        h2: 'Документи для вимоги',
        p: ['Вимога про демередж — це розрахунок, і виграє той, у кого кращі документи:'],
        list: [
          'чартер і всі додаткові угоди та рекапи;',
          'нотис про готовність (NOR) і докази його вручення;',
          'таймшит і стейтмент оф фактс (SOF), підписані агентом і капітаном;',
          'розрахунок сталійного часу з урахуванням винятків чартеру (погода, вихідні, зміна порту);',
          'листування щодо причин затримки.',
        ],
      },
      {
        h2: 'Строки: не пропустіть договірний',
        p: [
          'Багато чартерів містять короткий строк на подання вимоги про демередж разом із підтвердними документами — нерідко 60–90 днів після завершення вивантаження. Пропуск такого строку може повністю позбавити права на вимогу, незалежно від загальної позовної давності.',
        ],
      },
      {
        h2: 'Як забезпечити вимогу в Україні',
        p: [
          'Якщо боржник — український фрахтувальник чи вантажовласник, реальний важіль знаходиться в Україні. Морську вимогу можна забезпечити арештом судна, що належить боржнику, вантажу або коштів на рахунках. Арешт робить боржника готовим до переговорів набагато швидше, ніж претензійні листи.',
          'Основний спір при цьому може розглядатися в Лондоні: українське забезпечення і арбітраж LMAA не суперечать одне одному. Після рішення арбітражу воно визнається і виконується в Україні за Нью-Йоркською конвенцією.',
        ],
      },
    ],
    faq: [
      [
        'Чи можна стягнути демередж, якщо чартеру не підписано?',
        'Можна, якщо умови погоджено в листуванні (рекап) — у морській практиці договір часто укладається саме так. Важливо зберегти все листування.',
      ],
      [
        'Хто відповідає за простій, якщо порт закритий через воєнні обставини?',
        'Залежить від застережень чартеру: військових, форс-мажорних і щодо безпечного порту. Розподіл ризиків визначається текстом договору.',
      ],
    ],
    ctaTitle: 'Контрагент не платить демередж?',
    ctaText: 'Надішліть чартер, NOR, SOF і розрахунок. Ми перевіримо вимогу, строки і запропонуємо спосіб забезпечення в Україні.',
    ctaButton: 'Надіслати документи',
  },

  /* ───────────────────────── EN ───────────────────────── */
  {
    slug: 'hiring-a-lawyer-in-ukraine',
    locale: 'en',
    practice: 'intl-arbitration',
    date: '2026-12-07',
    metaTitle: 'Hiring a Lawyer in Ukraine: A Practical Guide for Foreign Companies · Litigant',
    metaDescription:
      'How foreign companies choose and instruct a lawyer in Ukraine: checking the Unified Register of Advocates, engagement terms, powers of attorney, apostille and translations, fees, and working with your home counsel.',
    keywords: 'lawyer in Ukraine, Ukrainian lawyer, law firm Ukraine, Ukraine law firm, lawyer Kyiv, law firm Kyiv, lawyer Odessa, English-speaking lawyer Ukraine',
    h1: 'Hiring a lawyer in Ukraine: a practical guide for foreign companies',
    lead:
      'A Ukrainian counterparty stopped paying, a vessel is stuck in Odesa, or an award has to be enforced in Kyiv. You need local counsel quickly, often without a referral. This guide explains how to check a Ukrainian lawyer, what to agree on, and which documents to prepare so the work can start within days.',
    sections: [
      {
        h2: 'Check that the lawyer is an advocate',
        p: [
          'Only an advocate (адвокат) can represent clients in most Ukrainian court proceedings. Every advocate is listed in the Unified Register of Advocates of Ukraine, kept by the Ukrainian National Bar Association and searchable online. Ask for the register entry and check the name, licence status and region before you sign anything.',
          'Our founder, Iurii Grygorenko, is listed in the Register; the link is on our About page.',
        ],
      },
      {
        h2: 'Agree on scope, team and language',
        list: [
          'Scope: a defined matter (arrest, claim, enforcement) rather than open-ended "assistance".',
          'Team: who actually does the work and who signs court documents.',
          'Language: reporting in English, with Ukrainian court documents summarised or translated.',
          'Coordination: how the Ukrainian steps fit the strategy of your lead counsel in London, Piraeus, Geneva or elsewhere.',
        ],
        p: [],
      },
      {
        h2: 'Documents you will need',
        p: [
          'Ukrainian courts require a power of attorney or a lawyer’s engagement document. A power of attorney signed abroad must normally be notarised and apostilled (Ukraine is a party to the Hague Apostille Convention) and translated into Ukrainian. Prepare corporate documents of the claimant as well: an extract from the company register showing who may sign.',
          'In urgent matters such as a vessel arrest, start the apostille process on day one: it is often the slowest step.',
        ],
      },
      {
        h2: 'Fees and payment',
        p: [
          'Ukrainian firms usually work on hourly rates, fixed fees per stage or capped budgets. Court fees are paid separately. Payments from abroad to a Ukrainian law firm are made by bank transfer against an invoice under the engagement agreement.',
        ],
      },
      {
        h2: 'Where Litigant fits',
        p: [
          'We are a Ukrainian law firm with offices in Kyiv and Odesa, focused on maritime and shipping disputes, international arbitration and enforcement of foreign awards, debt recovery and insolvency, and war-damage claims (RD4U). We report in English and work as Ukrainian counsel alongside your home lawyers.',
        ],
      },
    ],
    faq: [
      [
        'Can a foreign company sue in Ukraine without a local entity?',
        'Yes. A foreign company can be a party to Ukrainian proceedings directly, represented by a Ukrainian advocate under a power of attorney.',
      ],
      [
        'Do Ukrainian courts work during martial law?',
        'Yes. Courts operate, including in Kyiv and Odesa; some hearings are held by video link. Timelines can be longer, so urgent measures should be requested early.',
      ],
      [
        'Can we meet in person?',
        'Yes, in Kyiv or Odesa, or online. Most foreign clients work with us remotely.',
      ],
    ],
    ctaTitle: 'Need counsel on the ground in Ukraine?',
    ctaText: 'Tell us about the matter and the counterparty. We will reply with a first view on remedies, timing and the documents to prepare.',
    ctaButton: 'Submit a matter',
  },
  {
    slug: 'gafta-fosfa-award-enforcement-ukraine',
    locale: 'en',
    practice: 'intl-arbitration',
    date: '2026-12-07',
    metaTitle: 'Enforcing GAFTA and FOSFA Awards in Ukraine · Litigant',
    metaDescription:
      'How to enforce a GAFTA or FOSFA arbitration award against a Ukrainian grain or oilseed trader: New York Convention, recognition in a Ukrainian court, grounds for refusal, interim measures and asset tracing.',
    keywords: 'GAFTA arbitration, FOSFA arbitration, GAFTA award enforcement, enforce arbitration award Ukraine, recognition of foreign arbitral award Ukraine, enforcement of arbitral award Ukraine',
    h1: 'Enforcing GAFTA and FOSFA awards against a Ukrainian counterparty',
    lead:
      'Ukrainian grain and oilseed contracts are typically made on GAFTA or FOSFA forms with London arbitration. Winning the award is half the job: the money is in Ukraine. This guide explains how a GAFTA or FOSFA award is recognised and enforced in Ukraine and what makes enforcement fail.',
    sections: [
      {
        h2: 'The legal basis',
        p: [
          'GAFTA and FOSFA awards are made in London. The United Kingdom and Ukraine are both parties to the 1958 New York Convention, so a Ukrainian court must recognise the award unless one of the limited grounds in Article V applies. Recognition is followed by enforcement against the debtor’s assets through the Ukrainian enforcement service or a private enforcement officer.',
        ],
      },
      {
        h2: 'The procedure in Ukraine',
        list: [
          'Application for recognition and enforcement to the competent Ukrainian court, with the award, the arbitration agreement (the contract) and certified Ukrainian translations.',
          'Hearing, where the debtor may object only on Convention grounds; the court does not review the merits.',
          'Court ruling and enforcement document.',
          'Enforcement against bank accounts, grain stocks, receivables and other assets.',
        ],
        p: ['There is a time limit for applying, counted from the award, so do not wait for the debtor to "come back to the table".'],
      },
      {
        h2: 'Why enforcement fails, and how to prevent it',
        p: [
          'The most common objection is improper notice: the Ukrainian party claims it was not properly informed of the appointment of arbitrators or of the proceedings. Keep evidence of every notice — emails to the addresses in the contract, courier receipts — and make sure the debtor’s correct legal name and registration number are used.',
          'The second risk is empty pockets. Ukrainian traders can move grain and money quickly. Interim measures — freezing accounts or goods — can be requested together with the application, and asset tracing should start before you file.',
        ],
      },
      {
        h2: 'Default awards and two-tier arbitration',
        p: [
          'Both GAFTA and FOSFA have a first-tier tribunal and an appeal board. Enforce the final award, after the appeal stage or the expiry of the time to appeal. A default award, where the Ukrainian party did not participate, is enforceable too, but proper notice becomes the main battlefield.',
        ],
      },
    ],
    faq: [
      [
        'Can we arrest grain or accounts before the award?',
        'Yes. Interim measures in support of foreign arbitration can be sought in Ukraine where assets are at risk; we prepare the application and the security package in parallel.',
      ],
      [
        'What if the debtor is insolvent?',
        'Then the award becomes the basis for a creditor claim in Ukrainian insolvency proceedings, and for challenging asset transfers made before the bankruptcy.',
      ],
    ],
    ctaTitle: 'Holding a GAFTA or FOSFA award against a Ukrainian company?',
    ctaText: 'Send us the award, the contract and the notice trail. We will assess enforceability and the debtor’s assets in Ukraine.',
    ctaButton: 'Submit the award',
  },

  /* ───────────────────────── RO ───────────────────────── */
  {
    slug: 'recuperare-creante-ucraina',
    locale: 'ro',
    practice: 'bankruptcy',
    date: '2026-12-07',
    metaTitle: 'Recuperarea creanțelor de la o firmă din Ucraina · Litigant',
    metaDescription:
      'Cum recuperează o companie din Moldova sau România banii de la un partener din Ucraina: verificarea debitorului, notificare, instanța comercială, executarea hotărârilor și sentințelor arbitrale, insolvență.',
    keywords: 'recuperare creanțe Ucraina, recuperare creanțe, recuperare datorii firmă Ucraina, executare hotărâre Ucraina, avocat Ucraina',
    h1: 'Recuperarea creanțelor de la o firmă din Ucraina: ghid pentru companiile din Moldova și România',
    lead:
      'Ați livrat marfă sau servicii unui partener ucrainean și plata întârzie. Distanța, limba și războiul fac ca mulți creditori să amâne. Între timp debitorul își mută activele. Explicăm pașii prin care o creanță față de o firmă din Ucraina devine bani încasați.',
    sections: [
      {
        h2: 'Pasul 1: verificarea debitorului',
        p: [
          'Înainte de orice cheltuială verificăm firma în registrele publice ucrainene: dacă este activă, cine o conduce, dacă are executări silite, dosare în instanță sau o procedură de insolvență deschisă. Din aceste date reiese dacă merită să mergeți în instanță sau dacă trebuie să vă înscrieți direct la masa credală.',
        ],
      },
      {
        h2: 'Pasul 2: notificarea și negocierea',
        p: [
          'O notificare oficială de plată trimisă de un avocat ucrainean, în ucraineană, are alt efect decât e-mailurile managerului de vânzări. Mulți debitori propun un grafic de plată în acest stadiu. Acordul se formalizează astfel încât, la nevoie, să poată fi executat.',
        ],
      },
      {
        h2: 'Pasul 3: instanța sau arbitrajul',
        list: [
          'Dacă contractul trimite la instanțele ucrainene sau nu conține o clauză de jurisdicție, acțiunea se depune la instanța comercială din Ucraina.',
          'Dacă contractul prevede arbitraj (de exemplu, la Chișinău, București sau Kiev), sentința arbitrală se recunoaște apoi în Ucraina: Moldova, România și Ucraina sunt părți la Convenția de la New York din 1958.',
          'O hotărâre judecătorească din Moldova sau România se poate recunoaște în Ucraina în baza tratatelor internaționale aplicabile.',
        ],
        p: [],
      },
      {
        h2: 'Pasul 4: executarea',
        p: [
          'Hotărârea sau sentința recunoscută se execută prin serviciul de executare de stat sau printr-un executor privat: blocarea conturilor, poprirea creanțelor, sechestrul și vânzarea bunurilor. Pentru a nu pierde activele, putem cere măsuri asigurătorii chiar la depunerea acțiunii.',
        ],
      },
      {
        h2: 'Dacă debitorul este în insolvență',
        p: [
          'Creanța se înscrie la masa credală în termenul prevăzut de Codul ucrainean al procedurilor de insolvență. Cu experiența noastră de administrator judiciar urmărim și contestarea tranzacțiilor prin care debitorul și-a scos activele înainte de insolvență.',
        ],
      },
    ],
    faq: [
      [
        'În ce limbă lucrăm?',
        'Corespondența cu noi poate fi în română sau engleză. Procedurile din Ucraina se desfășoară în ucraineană; ne ocupăm de traduceri.',
      ],
      [
        'Ce documente trebuie trimise?',
        'Contractul, facturile, documentele de livrare (CMR, conosamente), corespondența cu debitorul și actele de reconciliere, dacă există.',
      ],
    ],
    ctaTitle: 'Un partener din Ucraina nu plătește?',
    ctaText: 'Trimiteți contractul și facturile neachitate. Verificăm debitorul și vă propunem calea cea mai rapidă de recuperare.',
    ctaButton: 'Trimite cazul',
  },
  {
    slug: 'insolventa-partener-ucrainean',
    locale: 'ro',
    practice: 'bankruptcy',
    date: '2026-12-07',
    metaTitle: 'Insolvența unui partener din Ucraina: cum vă recuperați banii · Litigant',
    metaDescription:
      'Ce face un creditor din Moldova sau România când partenerul ucrainean intră în insolvență: înscrierea creanței la masa credală, termene, comitetul creditorilor, contestarea tranzacțiilor frauduloase, răspunderea administratorilor.',
    keywords: 'insolvență Ucraina, insolventa, faliment firmă Ucraina, avocat insolvență, masa credală Ucraina, creditor străin insolvență Ucraina',
    h1: 'Insolvența unui partener din Ucraina: ce trebuie să facă un creditor străin',
    lead:
      'Ați aflat că firma ucraineană care vă datorează bani a intrat în insolvență. Creditorii străini au aceleași drepturi ca cei ucraineni, dar doar dacă acționează la timp. Explicăm ce trebuie făcut în primele săptămâni.',
    sections: [
      {
        h2: 'Înscrierea creanței la masa credală',
        p: [
          'Codul ucrainean al procedurilor de insolvență (în vigoare din 21.10.2019) acordă creditorilor 30 de zile de la publicarea anunțului oficial despre deschiderea procedurii pentru a-și declara creanțele. O creanță declarată mai târziu se satisface cu prioritate mai mică. Cererea se depune la instanța comercială, în ucraineană, cu documentele justificative.',
        ],
      },
      {
        h2: 'Participarea la deciziile procedurii',
        p: [
          'Creditorii înscriși votează în adunarea și comitetul creditorilor: aleg sau schimbă administratorul judiciar, aprobă planul de reorganizare sau vânzarea activelor. Un creditor străin pasiv lasă aceste decizii pe mâna debitorului și a creditorilor afiliați lui.',
        ],
      },
      {
        h2: 'Contestarea tranzacțiilor și răspunderea administratorilor',
        list: [
          'Tranzacțiile prin care debitorul și-a înstrăinat activele înainte de insolvență (vânzări sub preț, donații către persoane afiliate) pot fi contestate în termenul retroactiv prevăzut de Cod.',
          'Conducătorii și fondatorii pot răspunde subsidiar cu bunurile proprii, dacă acțiunile lor au dus la insolvență (art. 67-2 din Cod).',
        ],
        p: [],
      },
      {
        h2: 'Cum lucrăm',
        p: [
          'Iurii Grygorenko este avocat și administrator judiciar și cunoaște procedura din ambele părți. Pentru creditorii din Moldova și România declarăm creanța, reprezentăm interesele în adunarea creditorilor, verificăm activitatea administratorului și urmărim activele scoase din patrimoniu.',
        ],
      },
    ],
    faq: [
      [
        'Ce se întâmplă dacă am ratat termenul de 30 de zile?',
        'Creanța poate fi declarată și ulterior, dar va fi satisfăcută într-o ordine inferioară. Merită totuși declarată: dă dreptul de a urmări procedura și de a contesta tranzacțiile.',
      ],
      [
        'Am o sentință arbitrală împotriva debitorului. Ajută?',
        'Da. Sentința recunoscută în Ucraina este o dovadă solidă a creanței și reduce riscul ca administratorul judiciar să o conteste.',
      ],
    ],
    ctaTitle: 'Partenerul ucrainean a intrat în insolvență?',
    ctaText: 'Trimiteți numele firmei și documentele creanței. Verificăm stadiul procedurii și termenele și declarăm creanța la timp.',
    ctaButton: 'Trimite cazul',
  },
];

export function insightBySlug(slug: string): Insight | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}
