import type { PracticeContent } from './practices';

/**
 * Turkish-language landing for Turkish shipowners, charterers, grain and steel
 * traders working with Ukrainian ports. The site has no `tr` locale, so the
 * page lives under the English locale (/en/…) and only its content is Turkish.
 *
 * Keyword Planner (Turkey, Dec 2026): demuraj, deniz ticaret hukuku and tenfiz
 * davası are 100–1k/month; gemi haczi, uluslararası tahkim, ukrayna tahıl /
 * ithalat / ticaret are 10–100. "ukrayna avukat" has no measurable volume, so
 * the copy is built around the topics, not around "lawyer in Ukraine".
 *
 * Facts only from the firm's own record (see practices-intl.ts). The firm has
 * NO office in Turkey and no Turkish-speaking lawyer: correspondence is in
 * English. Do not add claims about Turkish law, local cases or numbers.
 */
export const TURKEY_SLUG = 'ukrayna-denizcilik-avukati';

export const TURKEY_TR: PracticeContent = {
  metaTitle: "Ukrayna'da Denizcilik Avukatı: Gemi Haczi, Demuraj, Hakem Kararı Tenfizi · Litigant",
  metaDescription:
    "Türk armatörler, kiracılar ve tahıl/çelik tüccarları için Ukrayna'da hukuki destek: Odessa, Çornomorsk, İzmail ve Reni limanlarında gemi haczi, demuraj ve navlun alacakları, yük hasarı, GAFTA ve İTO kararlarının Ukrayna'da tanınması ve tenfizi.",
  keywords:
    "ukrayna denizcilik avukatı, gemi haczi ukrayna, demuraj alacağı, deniz ticaret hukuku ukrayna, yabancı hakem kararının tanınması ve tenfizi ukrayna, tenfiz davası ukrayna, gafta tahkim, ukrayna tahıl ticareti hukuk, odessa avukat",
  h1: "Ukrayna'da denizcilik ve ticaret uyuşmazlıkları için avukat",
  intro: [
    "Türkiye, Ukrayna tahılının, çeliğinin ve gemilerinin en önemli ortaklarından biridir. Karadeniz'de yük taşıyan bir Türk armatörün, Ukrayna'dan buğday ya da mısır alan bir Türk tüccarın karşı tarafı, yükü veya parası çoğu zaman Ukrayna'dadır: Odessa, Çornomorsk, Pivdenni, İzmail ya da Reni'de. Uyuşmazlık çıktığında asıl etkili adım genellikle bir Ukrayna mahkemesinde atılır.",
    "Litigant, Kiev merkezli ve Odessa ofisli bir Ukrayna hukuk bürosudur. Kurucu avukat Iurii Grygorenko, Odessa Ulusal Denizcilik Akademisi Hukuk Fakültesi mezunudur ve 2018'den beri iflas idarecisi olarak da görev yapmaktadır. Türk armatörler, kiracılar, tüccarlar ve P&I kulüplerinin muhabirleri için Ukrayna'daki avukat olarak, İstanbul'daki avukatlarınızla birlikte çalışıyoruz.",
  ],
  servicesTitle: 'Türk müşterilerimiz için yaptıklarımız',
  services: [
    [
      'Ukrayna limanlarında gemi haczi',
      "Borçlunun gemisinin Odessa, Çornomorsk, İzmail veya Reni'de, deniz alacağınızın teminatı olarak ihtiyati haczi — Ukrayna Ticari Denizcilik Kanunu ve Ukrayna'nın taraf olduğu 1952 Brüksel Gemi Haczi Sözleşmesi uyarınca. Haczedilen geminizin banka teminatı veya P&I taahhüt mektubu karşılığında serbest bırakılması; haksız haczin kaldırılması.",
    ],
    [
      'Demuraj, navlun ve kira bedeli alacakları',
      "Ukraynalı kiracı, yükleten veya alıcıdan demuraj, ölü navlun, navlun ve kira bedelinin tahsili: alacağın Ukrayna'daki varlıklar, yük veya gemi üzerinde teminata bağlanması, ardından dava ya da tahkim kararının icrası.",
    ],
    [
      'Yük uyuşmazlıkları (tahıl, çelik, gübre)',
      "Ukrayna'da yüklenen yükte eksiklik, hasar ve kontaminasyon; konşimento ve gözetim (survey) uyuşmazlıkları. Yük limandan ayrılmadan önce Ukrayna'da delillerin tespiti.",
    ],
    [
      "Yabancı hakem kararlarının Ukrayna'da tanınması ve tenfizi",
      "Ukrayna ve Türkiye, 1958 New York Sözleşmesi'ne taraftır. GAFTA, FOSFA, LMAA, ICC ve İstanbul Tahkim Merkezi (İSTAC) kararlarını Ukraynalı borçluya karşı Ukrayna mahkemesinde tanıtıyor ve icra ediyoruz.",
    ],
    [
      'Ukraynalı karşı tarafa karşı ihtiyati tedbirler',
      "Tahkimden önce veya tahkim sırasında borçlunun Ukrayna'daki banka hesaplarının, yükünün ve varlıklarının dondurulması — kazanılan kararın tahsil edilebilmesi için.",
    ],
    [
      'Ukraynalı borçlunun iflası ve alacak takibi',
      'İflas eden Ukraynalı tüccar, acente veya terminale karşı alacağın masaya kaydı ve varlıkların takibi — iflas idarecisi tecrübemizle.',
    ],
  ],
  whenTitle: 'Türk şirketleri bize ne zaman başvuruyor',
  whenLead:
    "Tipik durumlar. Denizcilik uyuşmazlıklarında hız belirleyicidir: hukuki araçlar ancak gemi, yük veya para hâlâ Ukrayna'dayken işe yarar.",
  whenItems: [
    'Ukraynalı kiracı demurajı veya navlunu ödemiyor',
    'Ukrayna’dan alınan tahıl eksik ya da hasarlı teslim edildi, satıcı ödemeyi iade etmiyor',
    'Borçlunun gemisi İzmail veya Reni’de yükleme yapıyor ve kalkmadan önce haczedilmesi gerekiyor',
    'Geminiz veya yükünüz Ukrayna makamlarınca alıkonuldu',
    'Ukraynalı bir şirkete karşı GAFTA veya İSTAC kararınız var ve icra etmek istiyorsunuz',
  ],
  faqTitle: 'Sık sorulan sorular — Türkiye ve Ukrayna',
  faqLead: 'Türk armatörlerin ve tüccarların bize ilk sorduğu sorulara kısa cevaplar.',
  faq: [
    [
      'Türkiye’de ofisiniz var mı? Türkçe çalışıyor musunuz?',
      "Hayır. Biz bir Ukrayna hukuk bürosuyuz (Kiev ve Odessa). Ukrayna mahkemeleri ve makamları önünde işlem yapıyor, Türkiye'deki avukatlarınızla birlikte çalışıyoruz. Yazışmalar İngilizce yürütülür; Türkçe belgeleri tercüme ettirerek işleme alıyoruz.",
    ],
    [
      'Karadeniz’de çalışan borçlunun gemisini Ukrayna’da haczettirebilir miyim?',
      "Evet, gemi bir Ukrayna limanına girerse ve deniz alacağınız varsa. Ukrayna mahkemesi Ticari Denizcilik Kanunu ve 1952 Sözleşmesi uyarınca haciz kararı verebilir; mahkeme karşı teminat isteyebilir. Başvuruyu, delilleri ve teminatı paralel hazırlıyoruz ki gemi kalkmadan karar alınsın.",
    ],
    [
      "Londra'da veya İstanbul'da alınan hakem kararı Ukrayna'da tenfiz edilebilir mi?",
      "Evet. Ukrayna, Türkiye ve Birleşik Krallık 1958 New York Sözleşmesi'ne taraftır. Karar Ukrayna mahkemesince tanınır, ardından borçlunun varlıkları üzerinde icra edilir. Ret ancak Sözleşme'de sayılan sınırlı sebeplerle mümkündür.",
    ],
    [
      'Demuraj alacağı için önce ne yapmalıyım?',
      "Charter-party'yi, laytime hesabını, NOR ve SOF belgelerini gönderin. Borçlunun Ukrayna'daki varlıklarını (gemi, yük, hesaplar) kontrol edip, sözleşmedeki tahkim şartına göre teminat ve tahsil yolunu öneriyoruz.",
    ],
    [
      'Ücretler nasıl belirleniyor?',
      'Saatlik, aşama başına sabit veya tavanlı — belgelerin kısa incelenmesinden sonra. Acil gemi haczi taleplerini aynı gün değerlendiriyoruz.',
    ],
  ],
  ctaTitle: 'Ukraynalı bir karşı tarafla uyuşmazlığınız mı var?',
  ctaText:
    "Temel belgeleri — sözleşme, charter-party, konşimento, hakem kararı — gönderin; Ukrayna'daki hukuki yollar ve süreler hakkında ilk değerlendirmemizi iletelim. Yazışma dili: İngilizce.",
  ctaButton: 'Dosyanızı gönderin',
  backToOverview: '← Maritime law in Ukraine (English)',
  breadcrumbHome: 'Ana sayfa',
  breadcrumbPractices: 'Uzmanlık alanları',
  breadcrumbCurrent: 'Türkiye — denizcilik',
};
