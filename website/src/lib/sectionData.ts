export type Entry = { id: string; title: string; summary: string; image: string; external?: string; date?: string };
export const sections: Record<string, { interests: string; projects: string }> = {
  en: { interests: "interests", projects: "projects" },
  fa: { interests: "علاقه‌مندی‌ها", projects: "پروژه‌ها" },
  ps: { interests: "لېوالتیاوې", projects: "پروژې" },
  no: { interests: "interesser", projects: "prosjekter" },
  zh: { interests: "兴趣", projects: "项目" },
};
export const sectionTitles: Record<string, { interests: string; projects: string }> = {
  en: { interests: "Interests", projects: "Projects" },
  fa: { interests: "علاقه‌مندی‌ها", projects: "پروژه‌ها" },
  ps: { interests: "لېوالتیاوې", projects: "پروژې" },
  no: { interests: "Interesser", projects: "Prosjekter" },
  zh: { interests: "兴趣", projects: "项目" },
};
const images = {
  mountain: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Noszak.jpg",
  isak: "/Isak_Khan.svg",
  loy: "https://loykandahar.com/LoyKandahar.svg",
  tawpac: "https://tawpac.com/tawpac.svg",
};
const english = {
  interests: [
    { id: "travel", title: "Travel", summary: "Journeys through places, landscapes and communities, including the mountains and valleys of Afghanistan.", image: images.mountain },
    { id: "adventure", title: "Adventure", summary: "Exploring unfamiliar places and taking on journeys that bring new perspectives.", image: images.isak },
    { id: "culture", title: "Culture & heritage", summary: "An interest in the stories, languages, traditions and heritage that shape communities.", image: images.isak },
    { id: "photography", title: "Photography", summary: "Documenting places, people and moments encountered along the way.", image: images.isak },
  ],
  projects: [
    { id: "kantop", title: "KanTop", summary: "An independent project by Isak Khan. More information will be added as it develops.", image: images.isak },
    { id: "loykandahar", title: "Loy Kandahar", summary: "A digital initiative preserving the history and heritage of Loy Kandahar.", image: images.loy, external: "https://LoyKandahar.com" },
    { id: "visitwakhan", title: "Visit Wakhan", summary: "A platform highlighting travel and tourism opportunities in the Wakhan region.", image: images.mountain, external: "https://VisitWakhan.com" },
    { id: "zarghuna", title: "Zarghuna Group", summary: "The business group behind Isak Khan’s ventures.", image: images.isak, external: "https://Zarghuna.com" },
    { id: "tawpac", title: "TawPac", summary: "In 2026, Isak Khan founded the Wakhan Public Affairs Committee (TawPac), one of his main projects and a key part of his commitment to the development of the Wakhan Corridor in Afghanistan. TawPac focuses on road safety, sustainable tourism, environmental protection, and the well-being of local communities. Through this initiative, he aims to support the region’s long-term development while helping protect its natural environment and cultural heritage.", image: images.tawpac, external: "https://tawpac.com" },
    { id: "yakdam", title: "YakDam", summary: "A venture founded by Isak Khan. Further information will be published here.", image: images.isak },
    { id: "itek", title: "iTek", summary: "A technology venture associated with Isak Khan.", image: images.isak },
  ],
};
const translations: Record<string, Record<string, Partial<Entry>>> = {
  fa: {
    travel: { title: "سفر", summary: "سفر در میان سرزمین‌ها، چشم‌اندازها و جوامع؛ از جمله کوه‌ها و دره‌های افغانستان." },
    adventure: { title: "ماجراجویی", summary: "کشف مکان‌های ناشناخته و تجربهٔ سفرهایی که دیدگاه‌های تازه می‌آفرینند." },
    culture: { title: "فرهنگ و میراث", summary: "علاقه به داستان‌ها، زبان‌ها، سنت‌ها و میراث جوامع." },
    photography: { title: "عکاسی", summary: "ثبت مکان‌ها، مردم و لحظه‌های مسیر سفر." },
    kantop: { title: "کن‌تاپ", summary: "پروژه‌ای مستقل از اسحاق خان؛ با پیشرفت آن، اطلاعات بیشتری منتشر خواهد شد." },
    loykandahar: { title: "لوی کندهار", summary: "ابتکاری دیجیتال برای پاسداری از تاریخ و میراث لوی قندهار." },
    visitwakhan: { title: "ویزیت واخان", summary: "پلتفرمی برای معرفی فرصت‌های سفر و گردشگری در منطقهٔ واخان." },
    zarghuna: { title: "گروه زرغونه", summary: "گروه تجاری پشت فعالیت‌های اسحاق خان." },
    yakdam: { title: "یک‌دم", summary: "یک کسب‌وکار بنیان‌گذاری‌شده توسط اسحاق خان." },
    itek: { title: "آی‌تیک", summary: "یک کسب‌وکار فناوری مرتبط با اسحاق خان." },
    tawpac: { title: "تاوپک", summary: "اسحاق خان در سال ۲۰۲۶ کمیته امور عمومی واخان (TawPac) را بنیان‌گذاری کرد؛ یکی از پروژه‌های اصلی او که بخشی مهم از تعهدش به توسعهٔ دهلیز واخان در افغانستان است. تاوپک بر ایمنی جاده‌ها، گردشگری پایدار، حفاظت از محیط زیست و رفاه جوامع محلی تمرکز دارد. این ابتکار با هدف پشتیبانی از توسعهٔ درازمدت منطقه و حفاظت از محیط طبیعی و میراث فرهنگی آن فعالیت می‌کند." },
  },
  ps: {
    travel: { title: "سفر", summary: "د سیمو، طبیعي منظرو او ټولنو ترمنځ سفرونه، په ځانګړي ډول د افغانستان غرونه او درې." },
    adventure: { title: "ماجراجويي", summary: "د نوو ځایونو پېژندل او داسې سفرونه چې نوې تجربې رامنځته کوي." },
    culture: { title: "کلتور او میراث", summary: "د ټولنو له کیسو، ژبو، دودونو او کلتوري میراث سره لېوالتیا." },
    photography: { title: "انځورګري", summary: "د سفر پر مهال د ځایونو، خلکو او شېبو ثبتول." },
    kantop: { title: "کن‌ټاپ", summary: "د اسحاق خان یوه خپلواکه پروژه ده؛ د پرمختګ په ترڅ کې به نور معلومات خپاره شي." },
    loykandahar: { title: "لوی کندهار", summary: "یوه ډیجیټلي هڅه چې د لوی کندهار تاریخ او میراث ساتي." },
    visitwakhan: { title: "ویزېټ واخان", summary: "د واخان سیمې د سفر او سېلانیانو د فرصتونو د پېژندلو پلېټفارم." },
    zarghuna: { title: "زرغونه ګروپ", summary: "هغه سوداګریزه ډله چې د اسحاق خان د سوداګریزو فعالیتونو تر شا ده." },
    tawpac: { title: "ټاوپک", summary: "اسحاق خان په ۲۰۲۶ کال کې د واخان د عامه چارو کمېټه (TawPac) بنسټ‌کېښوده؛ دا د هغه له مهمو پروژو څخه یوه ده او په افغانستان کې د واخان دهلېز پرمختګ ته د هغه د ژمنتیا مهمه برخه ده. ټاوپک د سړکونو پر خوندیتوب، دوامدار سیاحت، د چاپېریال ساتنې او د سیمه‌ییزو ټولنو پر هوساینې تمرکز کوي. د دې نوښت موخه د سیمې د اوږدمهاله پرمختګ ملاتړ او د هغې د طبیعي چاپېریال او کلتوري میراث ساتنه ده." },
    yakdam: { title: "يک‌دم" },
    itek: { title: "آی‌ټيک" },
  },
  no: {
    travel: { title: "Reise", summary: "Reiser gjennom steder, landskap og lokalsamfunn, blant annet fjellene og dalene i Afghanistan." },
    adventure: { title: "Eventyr", summary: "Å utforske ukjente steder og oppleve reiser som gir nye perspektiver." },
    culture: { title: "Kultur og arv", summary: "Interesse for historiene, språkene, tradisjonene og kulturarven som former samfunn." },
    photography: { title: "Fotografi", summary: "Å dokumentere steder, mennesker og øyeblikk underveis." },
    kantop: { title: "KanTop", summary: "Et selvstendig prosjekt av Isak Khan. Mer informasjon kommer etter hvert." },
    loykandahar: { title: "Loy Kandahar", summary: "Et digitalt initiativ for å bevare historien og kulturarven til Loy Kandahar." },
    visitwakhan: { title: "Visit Wakhan", summary: "En plattform som fremmer reise- og turismemuligheter i Wakhan-regionen." },
    zarghuna: { title: "Zarghuna Foundation", summary: "En stiftelse oppkalt til ære for Isak Khans mor." },
    tawpac: { title: "TawPac", summary: "I 2026 grunnla Isak Khan Wakhan Public Affairs Committee (TawPac), et av hans hovedprosjekter og en viktig del av hans engasjement for utviklingen av Wakhan-korridoren i Afghanistan. TawPac arbeider med trafikksikkerhet, bærekraftig turisme, miljøvern og lokalsamfunnenes velferd. Initiativet skal støtte regionens langsiktige utvikling og bidra til å bevare naturmiljøet og kulturarven." },
  },
  zh: {
    travel: { title: "旅行", summary: "穿行于不同地方、自然景观与社区之间，包括阿富汗的山脉和山谷。" },
    adventure: { title: "探险", summary: "探索陌生的地方，在旅途中获得新的体验与视角。" },
    culture: { title: "文化与遗产", summary: "关注塑造社区的故事、语言、传统与文化遗产。" },
    photography: { title: "摄影", summary: "记录旅途中遇见的地方、人们与瞬间。" },
    kantop: { title: "KanTop", summary: "Isak Khan 的独立项目。随着项目发展，将在此发布更多信息。" },
    loykandahar: { title: "Loy Kandahar", summary: "致力于保存大坎大哈历史与文化遗产的数字项目。" },
    visitwakhan: { title: "Visit Wakhan", summary: "介绍瓦罕地区旅行与旅游机会的平台。" },
    zarghuna: { title: "Zarghuna 基金会", summary: "以 Isak Khan 母亲的名字命名的基金会。" },
    tawpac: { title: "TawPac", summary: "2026年，Isak Khan 创立了瓦罕公共事务委员会（TawPac）。这是他的主要项目之一，也是他致力于推动阿富汗瓦罕走廊发展的重要体现。TawPac 关注道路安全、可持续旅游、环境保护以及当地社区福祉。该倡议旨在支持该地区的长期发展，同时保护其自然环境和文化遗产。" },
  },
};
export function getFeed(lang: string, section: "interests" | "projects"): Entry[] {
  return english[section].map((item) => ({ ...item, ...(translations[lang]?.[item.id] || {}) }));
}
export function getEntry(lang: string, section: "interests" | "projects", id: string): Entry | undefined {
  return getFeed(lang, section).find((item) => item.id === id);
}

export const travelSlugs: Record<string, string> = {
  en: "travel",
  fa: "سفر",
  ps: "سفر",
  no: "reise",
  zh: "旅行",
};
export function getTravelSlug(lang: string): string {
  return travelSlugs[lang] || travelSlugs.en;
}
export const localizedProjectSlugs: Record<string, Record<string, string>> = {
  fa: {
    kantop: "کن‌تاپ",
    loykandahar: "لوی_کندهار",
    visitwakhan: "ویزیت_واخان",
    zarghuna: "گروه_زرغونه",
    tawpac: "تاوپک",
    yakdam: "یکدم",
    itek: "آی‌تیک",
  },
  ps: {
    kantop: "کنټاپ",
    loykandahar: "لوی_کندهار",
    visitwakhan: "ويزيټ_واخان",
    zarghuna: "زرغونه_ګروپ",
    tawpac: "ټاوپک",
    yakdam: "يکدم",
    itek: "آی_ټيک",
  },
};

export function getEntrySlug(lang: string, id: string): string {
  return lang === "en" && id === "zarghuna" ? "zarghuna_group" : localizedProjectSlugs[lang]?.[id] || (id === "travel" ? getTravelSlug(lang) : id);
}

export function getCanonicalEntryId(lang: string, slug: string): string {
  if (slug === getTravelSlug(lang)) return "travel";
  if (lang === "en" && slug === "zarghuna_group") return "zarghuna";
  const localized = localizedProjectSlugs[lang] || {};
  return Object.keys(localized).find((id) => localized[id] === slug) || slug;
}

export const travelCategorySlugs: Record<string, { countries: string; places: string }> = {
  en: { countries: "countries", places: "places" },
  fa: { countries: "کشورها", places: "مکان‌ها" },
  ps: { countries: "هېوادونه", places: "ځایونه" },
  no: { countries: "land", places: "steder" },
  zh: { countries: "国家", places: "地点" },
};
