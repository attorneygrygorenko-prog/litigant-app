import type { Insight } from './insights';

/**
 * Topical Legal Insights (December 2026): new law and current court practice.
 * Facts were checked against public sources on 07.12.2026:
 *  - Law No. 5062-IX (simplified bankruptcy, Book Six of the Bankruptcy Code),
 *    in force 15.11.2026. Maximum duration 270 days (confirmed by the founder
 *    08.12.2026). Sources disagree on the claims deadline, so no number for it.
 *  - RD4U opened all claim categories for legal entities in September 2026;
 *    the Claims Commission is not yet operating.
 *  - Supreme Court (Commercial Cassation Court): subsidiary-liability cases grow
 *    from 2 (2018) to 39 (2025); case No. 916/5286/24 of 30.09.2026.
 *  - VAT risk status: CMU Resolution No. 1165, 8 criteria, regional commission.
 * Rules as in insights.ts: B2B, no invented cases or guarantees.
 */
export const TOPICAL_INSIGHTS: Insight[] = [
  /* ───────────── 1. Спрощене банкрутство мікро- і малого бізнесу ───────────── */
  {
    slug: 'sproshchene-bankrutstvo-malogo-biznesu',
    locale: 'ua',
    practice: 'bankruptcy',
    date: '2026-12-07',
    updated: '2026-12-24',
    metaTitle: 'Спрощене банкрутство малого бізнесу і ФОП з 15.11.2026: хто може і як працює · Litigant',
    metaDescription:
      'Закон № 5062-IX: спрощене банкрутство мікро- і малого бізнесу та ФОП до 270 днів. Критерії доступу, згода боржника, фіксована винагорода арбітражного керуючого, перевірка добросовісності і звільнення від боргів.',
    keywords:
      'спрощене банкрутство, банкрутство малого бізнесу, банкрутство ФОП, закон 5062-IX, книга шоста КУзПБ, банкрутство тов, банкрутство мікропідприємства, арбітражний керуючий',
    h1: 'Спрощене банкрутство мікро- і малого бізнесу: що змінилося з 15 листопада 2026 року',
    lead:
      'З 15 листопада 2026 року діє Закон № 5062-IX, який доповнив Кодекс України з процедур банкрутства книгою шостою — окремою спрощеною процедурою для мікро- і малого бізнесу, зокрема ФОП. Вона триває не довше 270 днів, дешевша і передбачувана за вартістю. Але доступ до неї обмежений чіткими критеріями, а «другий шанс» отримає лише добросовісний боржник.',
    sections: [
      {
        h2: 'Хто може скористатися спрощеною процедурою',
        p: [
          'Процедура доступна юридичним особам і фізичним особам — підприємцям, які належать до мікро- або малого підприємництва. Боржник має відповідати всім умовам одночасно:',
        ],
        list: [
          'зареєстрований щонайменше за рік до звернення до суду;',
          'загальна кредиторська заборгованість — не більше 2000 мінімальних зарплат для юридичної особи і не більше 1000 — для ФОП;',
          'на день подання заяви немає судових проваджень у спорах за ч. 2 ст. 7 Кодексу: це майнові спори за участю боржника, вимоги до нього, стягнення заробітної плати, податкового боргу;',
          'за останні три роки щодо боржника не відкривали такої самої спрощеної процедури;',
          'боржник не є державним чи комунальним підприємством або товариством з державною часткою — для них лишається загальна процедура.',
        ],
      },
      {
        h2: 'Без згоди боржника процедура не почнеться',
        p: [
          'Принципова новела: якщо заяву подає кредитор, боржник має письмово погодитися на спрощену процедуру протягом 10 днів. Без такої згоди заява кредитора залишається без розгляду, і спір іде звичайним шляхом.',
          'Для кредитора це означає, що спрощена процедура — не інструмент тиску, а спосіб швидко й дешево завершити справу з боржником, який сам визнає неплатоспроможність.',
        ],
      },
      {
        h2: 'Строки і вартість',
        p: [
          'Спрощене провадження не може тривати довше 270 днів — значно коротше, ніж звичайна справа про банкрутство, яка нерідко триває роками. Стадії розпорядження майном немає, документи подаються через електронний суд.',
          'Коли строк спливає, суд закриває справу, навіть якщо майно ще не продано. Продовжити його можна лише на час апеляції чи касації і лише для боржника, якого вже визнали банкрутом. Щоб перейти до загальної процедури, клопотання подають не пізніше ніж за 15 днів до кінця строку.',
          'Основна винагорода арбітражного керуючого фіксована за всю процедуру: вісім мінімальних зарплат для юридичної особи і чотири — для ФОП. Її авансує заявник. Бюджет процедури можна порахувати наперед — для малого бізнесу це часто вирішальний аргумент.',
        ],
      },
      {
        h2: '«Другий шанс» — лише для добросовісних',
        p: [
          'Ліквідатор перевіряє поведінку боржника і готує висновок про наявність чи відсутність зловживань. Під увагою насамперед:',
        ],
        list: [
          'недостовірна інформація, подана суду чи керуючому;',
          'приховування або виведення активів;',
          'фраудаторні правочини — відчуження майна на шкоду кредиторам протягом трьох років до відкриття справи;',
          'доведення до банкрутства.',
        ],
      },
      {
        h2: 'Що це означає для власника і директора',
        p: [
          'Якщо зловживань не виявлено, ФОП може отримати звільнення від боргів, а юридична особа — продовжити діяльність, якщо всі визнані вимоги погашено або їх не заявили. Якщо ж ознаки зловживань є, боржник втрачає доступ до звільнення від боргів, а власники і керівники ризикують субсидіарною відповідальністю.',
          'Тому готуватися до спрощеного банкрутства варто до подання заяви: перевірити правочини за останні роки, зібрати первинні документи і пояснення щодо кожного великого платежу.',
        ],
      },
    ],
    faq: [
      [
        'Чи може кредитор ініціювати спрощене банкрутство боржника?',
        'Може подати заяву, але процедура відкриється лише за письмовою згодою боржника, наданою протягом 10 днів. Без згоди кредитор використовує загальну процедуру.',
      ],
      [
        'Скільки коштує спрощене банкрутство?',
        'Основна винагорода арбітражного керуючого фіксована: вісім мінімальних зарплат для юридичної особи і чотири — для ФОП за всю процедуру. Окремо — судовий збір і витрати на публікації. Вартість правової допомоги ми погоджуємо після аналізу документів.',
      ],
      [
        'Чи можна подати заяву, якщо кредитор уже судиться з боржником?',
        'За буквальним змістом закону — ні: відкритий майновий спір є підставою відмовити у відкритті спрощеної процедури. Судова практика щодо цієї умови ще не склалася, тому варто перевірити кожне провадження в реєстрі до подання заяви. Загальна процедура банкрутства при цьому лишається доступною.',
      ],
      [
        'Чи підходить процедура, якщо борги більші за поріг?',
        'Ні. Якщо кредиторська заборгованість перевищує 2000 мінімальних зарплат для юридичної особи (1000 — для ФОП), застосовується звичайна процедура банкрутства або реструктуризація.',
      ],
      [
        'Хто перевіряє, чи боржник добросовісний?',
        'Ліквідатор аналізує правочини і поведінку боржника та подає суду висновок. Арбітражний керуючий бюро Юрій Григоренко веде процедури банкрутства з 2018 року.',
      ],
    ],
    ctaTitle: 'Розглядаєте спрощене банкрутство?',
    ctaText:
      'Надішліть баланс, перелік кредиторів і основні договори. Ми перевіримо, чи відповідає бізнес критеріям, оцінимо ризики субсидіарної відповідальності і запропонуємо найкоротший шлях.',
    ctaButton: 'Перевірити критерії',
  },

  /* ───────────── 2. Компенсація за зруйноване майно бізнесу ───────────── */
  {
    slug: 'kompensatsiia-zruinovanoho-maina-biznesu',
    locale: 'ua',
    practice: 'rd4u-damages',
    date: '2026-12-07',
    metaTitle: 'Компенсація за зруйноване майно бізнесу: RD4U, позов до РФ, докази · Litigant',
    metaDescription:
      'Як бізнесу отримати компенсацію за зруйноване чи втрачене через війну майно: усі категорії Реєстру збитків RD4U для юросіб відкрито, позови до РФ в українських судах, які докази зібрати вже зараз.',
    keywords:
      'компенсація за зруйноване майно, відшкодування збитків від війни, реєстр збитків, rd4u, rd4u бізнес, позов до рф, компенсація бізнесу за війну, воєнні збитки підприємства',
    h1: 'Компенсація за зруйноване майно бізнесу: RD4U, позов до РФ і докази',
    lead:
      'У вересні 2026 року Міжнародний реєстр збитків (RD4U) відкрив усі категорії заяв для юридичних осіб. Бізнес тепер може зареєструвати збитки від пошкодження нерухомості, втрати контролю над майном і прямі комерційні втрати. Але реєстр — лише перший крок, і помилки на ньому дорого коштують пізніше.',
    sections: [
      {
        h2: 'Що таке RD4U і чого від нього чекати',
        p: [
          'Реєстр збитків створено при Раді Європи. Він приймає, перевіряє і фіксує заяви, але не виплачує компенсацію і не вирішує спорів. Виплати має призначати Компенсаційна комісія, яка ще не працює: для її запуску потрібні ратифікації державами.',
          'Тобто зараз головне — правильно зареєструвати збиток і зберегти докази. Від якості заяви залежатиме, як її розглядатиме Комісія.',
        ],
      },
      {
        h2: 'Як обрати категорію',
        p: [
          'Для юридичних осіб діє кілька категорій: пошкодження і знищення активів, втрата контролю над майном на окупованих територіях, інші прямі збитки. Комерційна нерухомість, яка приносить дохід, і непрофільне нежитлове майно можуть подаватися за різними категоріями — помилка в категорії затримує розгляд.',
          'Заяви подаються онлайн, зокрема через «Дію». Одне й те саме майно не варто дублювати в кількох категоріях — краще одна повна заява з доказами.',
        ],
      },
      {
        h2: 'Докази: збирайте зараз, поки вони існують',
        list: [
          'документи про право власності або користування (витяги з реєстрів, договори оренди, баланс);',
          'акти обстеження пошкодженого майна, складені органами місцевого самоврядування або ДСНС;',
          'фото- і відеофіксація з датою та геолокацією;',
          'бухгалтерські документи: балансова вартість, інвентаризація, акти списання;',
          'висновок оцінювача або судового експерта про розмір збитків;',
          'документи про упущену вигоду: договори, які не вдалося виконати, фінансова звітність до і після.',
        ],
        p: ['Доказова база для RD4U і для суду фактично одна і та сама:'],
      },
      {
        h2: 'Позов до Російської Федерації в українському суді',
        p: [
          'Паралельно з реєстром бізнес може звернутися до українського суду з позовом про відшкодування шкоди до РФ. Верховний Суд послідовно не застосовує судовий імунітет РФ у справах про шкоду від збройної агресії. Рішення українського суду — додатковий доказ і основа для пошуку активів РФ.',
          'Реальне виконання таких рішень залежить від доступу до російських активів за кордоном, тому позов — довгостроковий, але не символічний інструмент.',
        ],
      },
      {
        h2: 'Страхування і податкові наслідки',
        p: [
          'Перевірте, чи покривав страховий поліс воєнні ризики: інколи страховик відмовляє безпідставно. Знищене майно потребує правильного бухгалтерського й податкового оформлення — це впливає і на оподаткування, і на доказ розміру збитку.',
        ],
      },
    ],
    faq: [
      [
        'Чи вже можна отримати гроші через RD4U?',
        'Ні. Реєстр лише фіксує заяви. Компенсацію призначатиме Компенсаційна комісія, яка ще не почала роботу. Зареєструватися варто вже зараз, поки докази доступні.',
      ],
      [
        'Чи можна подати і в RD4U, і позов до РФ?',
        'Так, ці шляхи не виключають один одного. Рішення українського суду підсилює доказову базу заяви.',
      ],
      [
        'Що робити, якщо майно на окупованій території?',
        'Для втрати контролю над майном є окрема категорія RD4U. Підтвердьте право власності і факт втрати доступу документами, свідченнями, супутниковими знімками.',
      ],
      [
        'Хто оцінює розмір збитку?',
        'Зазвичай оцінювач або судовий експерт. Оцінка має бути обґрунтованою і пов’язаною з документами про вартість майна і втрачений дохід.',
      ],
    ],
    ctaTitle: 'Майно бізнесу пошкоджене або втрачене?',
    ctaText:
      'Надішліть перелік майна і документи, які збереглися. Ми визначимо категорії RD4U, план збору доказів і доцільність позову до РФ.',
    ctaButton: 'Оцінити збитки',
  },

  /* ───────────── 3. Субсидіарна відповідальність директора ───────────── */
  {
    slug: 'subsydiarna-vidpovidalnist-dyrektora',
    locale: 'ua',
    practice: 'bankruptcy',
    date: '2026-12-07',
    updated: '2026-12-31',
    metaTitle: 'Субсидіарна відповідальність директора і засновника при банкрутстві: практика ВС 2026 · Litigant',
    metaDescription:
      'Коли кредитори можуть стягнути борги компанії з директора чи власника особисто: ст. 67-1 і 67-2 КУзПБ, незвернення із заявою про банкрутство, фраудаторні правочини, свіжа практика Верховного Суду і як захиститися.',
    keywords:
      'субсидіарна відповідальність, субсидіарна відповідальність директора, субсидиарная ответственность, відповідальність засновника за борги тов, доведення до банкрутства, стаття 67-1 КУзПБ, стаття 67-2 КУзПБ, фраудаторні правочини',
    h1: 'Субсидіарна відповідальність директора і засновника: як не платити боргів компанії особисто',
    lead:
      'Ще кілька років тому кредитори рідко доходили до особистого майна директора чи власника. Тепер це звичайна частина справи про банкрутство: за даними Касаційного господарського суду, кількість таких касаційних справ зросла з 2 у 2018 році до 39 у 2025-му. Пояснюємо, коли виникає ризик і як його зменшити.',
    sections: [
      {
        h2: 'Підстави відповідальності',
        p: [
          'Закон № 5062-IX виніс субсидіарну відповідальність в окремі статті. За порушення після 15 листопада 2026 року відповідають за несвоєчасне звернення до суду (ст. 67-1 КУзПБ) або за винні дії, що призвели до недостатності майна компанії (ст. 67-2). Відповідачами можуть бути керівник, засновники та інші особи, які фактично визначали дії боржника. До давніших порушень застосовують попередню редакцію, зокрема ч. 2 ст. 61.',
          'Найчастіші підстави:',
        ],
        list: [
          'доведення до банкрутства — рішення, які свідомо погіршили платоспроможність;',
          'невчасне звернення до суду із заявою про банкрутство при загрозі неплатоспроможності;',
          'виведення активів через фраудаторні правочини — продаж за безцінь, дарування, розрахунки з «своїми» кредиторами;',
          'відсутність або знищення бухгалтерських документів.',
        ],
      },
      {
        h2: 'Що каже свіжа практика',
        p: [
          'Верховний Суд розширює коло відповідальних: до субсидіарної відповідальності притягують і осіб, які незаконно набули майно боржника через фраудаторні правочини. Водночас суд проводить межу: у постанові від 30 вересня 2026 року у справі № 916/5286/24 КГС ВС зазначив, що засновник, який не був керівником чи членом виконавчого органу, не несе солідарної відповідальності за незвернення із заявою про банкрутство.',
          'Цей висновок зроблено до 15 листопада 2026 року, за попередньою редакцією Кодексу. Для пізніших порушень ст. 67-1 прямо називає і засновників: вони відповідають, якщо своїми рішеннями, діями чи бездіяльністю перешкодили компанії вчасно звернутися до суду.',
          'Отже, важливо, коли сталося порушення і яку роль людина відігравала в управлінні. І те, і друге треба доводити документами.',
        ],
      },
      {
        h2: 'Як зменшити ризик заздалегідь',
        list: [
          'фіксуйте ділові рішення протоколами з економічним обґрунтуванням;',
          'зберігайте первинні документи і передавайте їх ліквідатору повністю;',
          'не розраховуйтеся вибірково з пов’язаними особами, коли компанія вже не може платити всім;',
          'при перших ознаках неплатоспроможності оцініть разом з адвокатом, чи настав обов’язок звернутися до суду: закон дає на це три місяці;',
          'розгляньте реструктуризацію або спрощене банкрутство замість мовчазного «закриття».',
        ],
        p: ['Захист будується до того, як ліквідатор подасть заяву:'],
      },
      {
        h2: 'Якщо заяву вже подано',
        p: [
          'Суд установлює протиправну поведінку, збитки і причинний зв’язок між ними, а особа може звільнитися від відповідальності, довівши відсутність своєї вини (ст. 67-3 КУзПБ). Сильний захист — це документальне пояснення кожного спірного рішення, ринкова оцінка угод і доказ, що неплатоспроможність спричинили зовнішні обставини: війна, втрата ринку, дії контрагентів.',
        ],
      },
    ],
    faq: [
      [
        'Чи відповідає колишній директор?',
        'Може відповідати, якщо банкрутство спричинили саме його рішення в період повноважень. Звільнення з посади не знімає ризику.',
      ],
      [
        'Чи відповідає засновник, який не керував компанією?',
        'Лише за наявності вини, наприклад якщо давав обов’язкові вказівки або отримав майно боржника. За несвоєчасне звернення до суду він відповідає, якщо сам йому перешкодив: так установлює ст. 67-1 КУзПБ для порушень після 15 листопада 2026 року. Щодо давніших подій діє висновок КГС ВС у справі № 916/5286/24: засновник, який не був керівником чи членом виконавчого органу, за незвернення солідарно не відповідає.',
      ],
      [
        'Яка сума може бути стягнута?',
        'У межах вимог кредиторів, не погашених за рахунок майна боржника. Конкретний розмір залежить від підстави відповідальності і доведених збитків.',
      ],
      [
        'Кредитор вимагає підписати особисту поруку. Що робити?',
        'Порука — окремий і прямий ризик для особистого майна. Перш ніж підписувати, оцініть умови з юристом; про банкрутство поручителя ми писали окремо.',
      ],
    ],
    ctaTitle: 'Вам загрожує субсидіарна відповідальність?',
    ctaText:
      'Надішліть заяву ліквідатора або кредитора чи коротко опишіть ситуацію компанії. Ми оцінимо ризики і побудуємо захист — як адвокати і як арбітражний керуючий, що бачить справу зсередини.',
    ctaButton: 'Отримати оцінку ризиків',
  },

  /* ───────────── 4. Ризикові платники ПДВ ───────────── */
  {
    slug: 'vykliuchennia-z-ryzykovykh-platnykiv-pdv',
    locale: 'ua',
    practice: 'state-disputes',
    date: '2026-12-07',
    metaTitle: 'Як виключитися з ризикових платників ПДВ у 2026 році: комісія ДПС і суд · Litigant',
    metaDescription:
      'Ризиковий статус платника ПДВ: 8 критеріїв Порядку № 1165, подання до регіональної комісії ДПС, які документи працюють, оскарження в суді і позиція Верховного Суду щодо формальних рішень.',
    keywords:
      'ризикові платники пдв, виключення з ризикових платників, ризиковий платник пдв 2026, постанова 1165, розблокування податкових накладних, податковий адвокат, критерії ризиковості',
    h1: 'Ризиковий платник ПДВ: як виключитися з переліку в 2026 році',
    lead:
      'Статус ризикового платника ПДВ фактично зупиняє бізнес: податкові накладні блокуються, покупці відмовляються працювати. Виключитися з переліку можна — через регіональну комісію ДПС або через суд. Розповідаємо, що реально працює.',
    sections: [
      {
        h2: 'Звідки береться ризиковий статус',
        p: [
          'Підстави визначає Порядок зупинення реєстрації податкових накладних, затверджений постановою Кабміну № 1165. Критерії ризиковості платника — у додатку 1, їх вісім. Найчастіше застосовується критерій про наявність податкової інформації, що свідчить про ризиковість, — він найменш конкретний і найчастіше оскаржується.',
          'Рішення ухвалює регіональна комісія ДПС. Платник бачить його в електронному кабінеті разом із кодом критерію.',
        ],
      },
      {
        h2: 'Шлях 1: комісія ДПС',
        p: [
          'Платник подає до регіональної комісії повідомлення про надання пояснень і копій документів (форма J(F)1314901) разом із поясненнями (J(F)1360102). Комісія розглядає документи і вирішує, чи виключити платника з переліку.',
          'Що найкраще працює:',
        ],
        list: [
          'договори з контрагентами, зокрема зовнішньоекономічні;',
          'первинні документи: накладні, акти, ТТН, інвойси;',
          'банківські виписки, що підтверджують рух коштів;',
          'документи про наявність складів, техніки, персоналу;',
          'сертифікати якості, митні декларації — для імпорту й експорту.',
        ],
      },
      {
        h2: 'Шлях 2: суд',
        p: [
          'Якщо комісія відмовила або не дає відповіді, рішення оскаржують в адміністративному суді. Після набрання рішенням законної сили платника виключають з переліку.',
          'Верховний Суд у 2026 році послідовно вимагає від ДПС конкретних доказів ризиковості, а не посилання на формальний код критерію. Рішення, у якому не зазначено, яка саме податкова інформація стала підставою, суди визнають протиправними.',
          'Судовий шлях займає кілька місяців, тому паралельно варто продовжувати роботу з комісією і Таблицею даних платника ПДВ.',
        ],
      },
      {
        h2: 'Таблиця даних платника ПДВ',
        p: [
          'Таблиця даних — окремий інструмент: вона зменшує ризик блокування конкретних накладних за звичайними операціями, але сама по собі не знімає ризикового статусу. Подавати її варто разом із документами, що пояснюють профіль діяльності.',
        ],
      },
    ],
    faq: [
      [
        'Скільки триває виключення з ризикових?',
        'Через комісію — від кількох тижнів, залежно від повноти документів. Через суд — кілька місяців, з урахуванням апеляції.',
      ],
      [
        'Чи можна стягнути збитки через безпідставний ризиковий статус?',
        'Можна, але потрібно довести розмір збитків і причинний зв’язок. Найпростіше почати з визнання рішення протиправним.',
      ],
      [
        'Що робити з уже заблокованими податковими накладними?',
        'Окремо подавати пояснення і документи щодо кожної накладної або оскаржувати рішення про відмову в реєстрації. Строк для скарги на рішення про відмову в реєстрації ПН — короткий, тож не відкладайте.',
      ],
    ],
    ctaTitle: 'Компанію визнали ризиковою?',
    ctaText:
      'Надішліть рішення комісії і перелік контрагентів. Ми підготуємо пакет для комісії ДПС або позов і паралельно займемося блокованими накладними.',
    ctaButton: 'Зняти ризиковий статус',
  },

  /* ───────────── 5. Арешт рахунків компанії ───────────── */
  {
    slug: 'znyattia-areshtu-z-rakhunkiv-kompanii',
    locale: 'ua',
    practice: 'state-disputes',
    date: '2026-12-07',
    metaTitle: 'Зняття арешту з рахунків компанії: ДПС, виконавець, слідчий · Litigant',
    metaDescription:
      'Рахунки підприємства арештовані? Як зняти арешт, накладений податковою, державним чи приватним виконавцем або слідчим суддею у кримінальному провадженні. Строки оскарження і перші кроки.',
    keywords:
      'зняття арешту з рахунків, арешт рахунків підприємства, арешт рахунків тов, арешт коштів податкова, арешт виконавцем, скасування арешту майна кпк, адвокат арешт рахунків',
    h1: 'Арешт рахунків компанії: як зняти його швидко',
    lead:
      'Банк повідомляє, що рахунки арештовано, зарплата і платежі постачальникам зупинені. Перше, що потрібно з’ясувати, — хто і на якій підставі наклав арешт. Від цього залежать і спосіб, і строки захисту, а вони бувають дуже короткими.',
    sections: [
      {
        h2: 'Крок перший: встановити джерело арешту',
        p: ['Запитайте в банку документ, на підставі якого заблоковано рахунок. Найчастіше це одне з трьох:'],
        list: [
          'податкова — арешт коштів у зв’язку з податковим боргом;',
          'державний або приватний виконавець — у виконавчому провадженні за судовим рішенням чи іншим виконавчим документом;',
          'слідчий суддя — арешт майна у кримінальному провадженні на клопотання слідчого чи прокурора.',
        ],
      },
      {
        h2: 'Арешт за податковим боргом',
        p: [
          'Арешт коштів на рахунках податкова може накласти лише через суд. Захист — заперечення в цій справі, оскарження податкового повідомлення-рішення, яке породило борг, або погашення чи розстрочення боргу. Якщо борг оскаржено і рішення не набрало остаточності, це сильний аргумент проти арешту.',
        ],
      },
      {
        h2: 'Арешт виконавцем',
        p: [
          'Дії виконавця оскаржуються до суду, який видав виконавчий документ, або до суду за місцем виконання. Строк короткий — як правило, 10 днів з дня, коли ви дізналися про порушення.',
          'Підстави: арешт понад суму боргу, арешт коштів, на які не можна звертати стягнення, порушення порядку відкриття провадження, виконання вже сплаченого боргу. Часто швидше домовитися з кредитором і виконавцем про зняття арешту з частини рахунків під графік погашення.',
        ],
      },
      {
        h2: 'Арешт у кримінальному провадженні',
        p: [
          'Ухвалу слідчого судді про арешт можна оскаржити в апеляційному порядку — строк лише 5 днів з дня оголошення ухвали, а якщо компанію не викликали — з дня отримання її копії. Окремо власник може клопотати про скасування арешту, якщо в ньому відпала потреба або його наклали необґрунтовано.',
          'Компанія, яка не є підозрюваною, має сильну позицію: арешт її коштів має бути пропорційним і обґрунтованим конкретними обставинами провадження, а не загальною «перевіркою».',
        ],
      },
    ],
    faq: [
      [
        'Чи можна виплатити зарплату з арештованого рахунку?',
        'Залежить від підстави і обсягу арешту. Інколи вдається зняти арешт з частини коштів або відкрити окремий рахунок — це питання до юриста у вашій конкретній ситуації.',
      ],
      [
        'Арешт накладено, а нас не повідомили. Строки вже сплили?',
        'Строки зазвичай рахуються з дня, коли компанія дізналася або отримала документ. Збережіть докази дати, коли ви про це дізналися, і звертайтеся негайно.',
      ],
      [
        'Хто з адвокатів займається такими справами?',
        'Податкові арешти і спори з виконавцями ведемо в практиці спорів з державою, кримінальні — в практиці захисту бізнесу від кримінального переслідування.',
      ],
    ],
    ctaTitle: 'Рахунки компанії арештовані?',
    ctaText:
      'Надішліть повідомлення банку і будь-які документи про арешт. Ми встановимо підставу, порахуємо строки і запропонуємо найшвидший шлях розблокування.',
    ctaButton: 'Розблокувати рахунки',
  },

  /* ───────────── 7. EN: RD4U for foreign investors ───────────── */
  {
    slug: 'rd4u-claims-foreign-investors',
    locale: 'en',
    practice: 'rd4u-damages',
    date: '2026-12-08',
    metaTitle: 'RD4U for Foreign Investors: Filing a Register of Damage Claim for Assets in Ukraine · Litigant',
    metaDescription:
      'How a foreign company or international group files a war damage claim with the Register of Damage for Ukraine (RD4U): who can claim, the Ukrainian subsidiary route, Diia and non-resident directors, evidence, valuation and claims against Russia in Ukrainian courts.',
    keywords:
      'rd4u, rd4u foreign investors, register of damage ukraine, register of damage for ukraine claim, war damage claims ukraine, foreign investor war damage ukraine, rd4u lawyer, claim against russia ukraine, international claims commission ukraine',
    h1: 'RD4U for foreign investors: how to file a Register of Damage claim for assets in Ukraine',
    lead:
      'Since September 2026 every claim category for legal entities in the Register of Damage for Ukraine (RD4U) is open. Foreign investors — manufacturers, energy and agri groups, logistics companies — can now record losses on Ukrainian plants, warehouses, solar parks and vessels. The process, however, runs through Ukrainian systems and Ukrainian evidence, and that is where foreign claimants most often get stuck.',
    sections: [
      {
        h2: 'Who can claim',
        p: [
          'Group C claims are open to any legal entity formed under the law of any state except the Russian Federation, regardless of corporate form or ownership. In practice, a foreign group usually owns Ukrainian assets through a Ukrainian subsidiary, and the subsidiary — as the owner of the damaged property — is the claimant.',
          'Categories cover damage to and destruction of assets, loss of control over property in occupied territories, relocation costs, other economic losses and humanitarian expenses for employees. Choosing the right category matters: a claim filed under the wrong one, or the same asset counted twice, slows the review.',
        ],
      },
      {
        h2: 'The Diia step and non-resident directors',
        p: [
          'Group C claims are submitted only through Diia, the Ukrainian state e-services platform. The company’s head files the claim personally or grants a digital authorisation to a representative, such as a Ukrainian lawyer.',
          'For foreign-owned companies this is the most common bottleneck: the director is outside Ukraine and has no Ukrainian qualified e-signature. The authorisation route should be settled first, before the evidence and valuation work, so the claim is not blocked at the final step.',
        ],
      },
      {
        h2: 'Evidence that survives review',
        p: ['The RD4U Secretariat checks title, the fact of damage and the amount. A strong file usually contains:'],
        list: [
          'extracts from Ukrainian property registers and the company’s balance sheet;',
          'inspection reports by the State Emergency Service or local authorities;',
          'a criminal proceeding opened for the attack and the company’s victim status;',
          'dated and geo-tagged photo and video, satellite imagery for occupied areas;',
          'a valuation by a qualified appraiser or forensic expert under Ukrainian methodology;',
          'financial statements before and after the loss, for lost profit.',
        ],
      },
      {
        h2: 'A Ukrainian court judgment against Russia',
        p: [
          'In parallel, the Ukrainian subsidiary can sue the Russian Federation in a Ukrainian commercial court. Since 2022 the Supreme Court of Ukraine has declined to apply Russia’s sovereign immunity in cases arising from the aggression, and the claimant pays no court fee. The judgment is not binding on the future Commission, but a valuation tested in court is weighty supporting evidence.',
        ],
      },
      {
        h2: 'What happens next',
        p: [
          'The Register records and classifies claims; it does not pay. Compensation will be awarded by an International Claims Commission once the Convention establishing it enters into force. A claim filed now, with a complete evidence base, is the best position for that stage — and the Ukrainian evidence and judgments can also support other recovery routes, such as investment-treaty claims.',
        ],
      },
    ],
    faq: [
      [
        'Can the foreign parent company file instead of the Ukrainian subsidiary?',
        'The claimant is normally the owner of the damaged property. Where the parent owned the asset directly, it can claim itself; where the asset sits in a Ukrainian subsidiary, the subsidiary files. We review the ownership structure first.',
      ],
      [
        'Do we need to travel to Ukraine?',
        'Usually not. Evidence, court proceedings and the Diia submission are handled in Ukraine by Ukrainian counsel; the key practical issue is the director’s authorisation, which we plan at the outset.',
      ],
      [
        'In what language do you work?',
        'English. Ukrainian documents are summarised or translated for your board and international counsel.',
      ],
      [
        'How is the work priced?',
        'Hourly, fixed per claim or hybrid with a success component, after a free pre-analysis of the case. Valuation by an independent appraiser is a separate cost.',
      ],
    ],
    ctaTitle: 'Assets in Ukraine destroyed, damaged or lost?',
    ctaText:
      'Send a short description of the assets, the ownership structure and what evidence you have. We will return a pre-analysis with the recommended RD4U category and next steps.',
    ctaButton: 'Request RD4U pre-analysis',
  },
  /* ───────────── 6. EN: war risk, safe port and delays in Ukrainian ports ───────────── */
  {
    slug: 'war-risk-safe-port-delays-ukrainian-ports',
    locale: 'en',
    practice: 'maritime',
    date: '2026-12-07',
    metaTitle: 'War Risk, Safe Port and Demurrage in Ukrainian Ports: Who Pays for Delays? · Litigant',
    metaDescription:
      'Air raids, port closures and strikes in Odesa, Chornomorsk and the Danube ports: how safe port warranties, war risk clauses (CONWARTIME, VOYWAR) and laytime exceptions allocate delay costs, and how to secure claims in Ukraine.',
    keywords:
      'safe port warranty ukraine, war risk clause ukraine, conwartime, voywar, demurrage claim, odesa port delay, black sea war risk, maritime lawyer ukraine, ship arrest ukraine',
    h1: 'War risk, safe port and delays in Ukrainian ports: who pays?',
    lead:
      'Ukrainian ports keep working under fire. Vessels in Odesa, Chornomorsk, Pivdennyi, Izmail and Reni wait out air-raid alerts, temporary closures and damage to berths. Each delay raises the same question between owners, charterers and cargo interests: who carries the cost? The answer is in the charterparty, and the leverage is often in Ukraine.',
    sections: [
      {
        h2: 'Safe port warranty: judged at nomination',
        p: [
          'Under English law, which governs most Black Sea charters, a safe port warranty is prospective: it is assessed when the charterer nominates the port. A port that is reasonably expected to be safe at nomination does not put the charterer in breach merely because an attack happens later. Where the danger is known and continuing, owners may argue that a Ukrainian port was unsafe at nomination — but in a voyage charter with named ports, an implied warranty is hard to establish.',
          'Abnormal occurrences — a sudden strike on a port that was operating normally — are generally treated differently from a known, ongoing risk.',
        ],
      },
      {
        h2: 'War risk clauses',
        p: [
          'Standard war risk clauses such as BIMCO CONWARTIME (time charters) and VOYWAR (voyage charters) typically allow owners to refuse orders to an area that, in their reasonable judgement, may expose the vessel, crew or cargo to war risks, and require charterers to reimburse additional war risk premiums and crew war bonuses. They do not, by themselves, terminate the charter.',
          'Many Black Sea fixtures add bespoke Ukraine clauses on JWC listed areas, corridor transits and premium sharing. Read them first: bespoke wording overrides the standard form.',
        ],
      },
      {
        h2: 'Laytime and demurrage during alerts and closures',
        p: [
          'Whether time lost to an air-raid alert or a harbour-master closure counts as laytime depends on the exceptions clauses. Without a specific exception, the general rule is that delay risk falls on the charterer once laytime runs; and once a vessel is on demurrage, only clear wording stops the clock.',
          'Evidence wins these disputes:',
        ],
        list: [
          'statements of facts recording each alert and suspension of cargo operations;',
          'harbour master and port authority notices of closure;',
          'agent reports and terminal logs;',
          'correspondence on re-nomination, waiting and shifting.',
        ],
      },
      {
        h2: 'Securing the claim in Ukraine',
        p: [
          'If the counterparty is Ukrainian, the most effective security is usually local: arrest of a vessel under the 1952 Arrest Convention, to which Ukraine is a party, or freezing of cargo and bank accounts. London arbitration and Ukrainian interim measures work together, and the eventual LMAA or GAFTA award is recognised in Ukraine under the New York Convention.',
          'Speed matters: interim measures only bite while the vessel, cargo or money is still in Ukraine.',
        ],
      },
    ],
    faq: [
      [
        'Can owners refuse to proceed to a Ukrainian port?',
        'Under typical war risk clauses, owners may refuse orders if, in their reasonable judgement, the port may expose the vessel or crew to war risks. Bespoke Ukraine clauses in the fixture may limit or extend that right.',
      ],
      [
        'Does an air-raid alert stop demurrage?',
        'Only if the charterparty contains an exception that clearly covers it. Otherwise, once on demurrage, the clock usually keeps running.',
      ],
      [
        'Who pays additional war risk premium for a Ukrainian call?',
        'Under CONWARTIME and VOYWAR-type clauses, usually the charterers, unless the fixture provides a different split.',
      ],
      [
        'Do you work with our London solicitors?',
        'Yes. We act as Ukrainian counsel alongside English solicitors, P&I correspondents and arbitration counsel. Correspondence in English.',
      ],
    ],
    ctaTitle: 'Delay or war-risk dispute involving a Ukrainian port?',
    ctaText:
      'Send the charterparty, recap, NOR and SOF. We will review the Ukrainian side — security, evidence and enforcement — and coordinate with your London team.',
    ctaButton: 'Send your file',
  },
];
