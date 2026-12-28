import Head from "next/head";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import { sections, sectionTitles, getFeed, getTravelSlug, travelCategorySlugs } from "../../lib/sectionData";
import { SectionFeed } from "../../components/SectionFeed";
import Link from "../../Link";

import { Layout } from "../../components/Layout";

type Section = { heading: string; paragraphs: string[] };
type Article = { title: string; subtitle: string; intro: string; sections: Section[] };

const articles: Record<string, Article> = {
  en: {
    title: "Kandahar",
    subtitle: "A historic heart of southern Afghanistan",
    intro: "Kandahar is one of Afghanistan’s most historic and culturally significant cities. Located in the south of the country, it has long connected trade routes, communities and traditions across the region. The surrounding province is known for its agricultural landscapes, historic sites and strong cultural identity.",
    sections: [
      { heading: "History and heritage", paragraphs: [
        "Kandahar has a long history shaped by successive empires, migration and trade. Its strategic position made it an important centre in different periods of Afghan and regional history. The modern Afghan state is closely associated with the city: Ahmad Shah Durrani established the Durrani Empire in 1747 and made Kandahar its early capital.",
        "The old city and its historic monuments reflect layers of cultural influence. Kandahar remains an important place for understanding the history of southern Afghanistan and the development of the Afghan state."
      ]},
      { heading: "The Arghandab Valley", paragraphs: [
        "The Arghandab River and its valley have supported settlement and farming around Kandahar for generations. Irrigated fields and orchards are central to the region’s landscape, with pomegranates, grapes and other fruit among its well-known agricultural products.",
        "Water is essential to life in this largely dry environment. Traditional irrigation practices, canals and community management have helped sustain agriculture, although drought and pressure on water resources remain serious challenges."
      ]},
      { heading: "Culture and everyday life", paragraphs: [
        "Kandahar is an important centre of Pashtun culture and the Pashto language. Family, hospitality, poetry, craftsmanship and local markets play a visible role in community life. Pashto is widely spoken, alongside Dari and other languages used across Afghanistan.",
        "Food is also part of the region’s identity. Local dishes, fresh fruit and traditional ways of welcoming guests express the area’s agricultural wealth and social customs."
      ]},
      { heading: "Places of significance", paragraphs: [
        "The Shrine of the Cloak (Khirqa Sharif) is among Kandahar’s best-known religious and historic landmarks. The city also contains historic mosques, bazaars and neighbourhoods that speak to its role as a centre of learning, faith and commerce.",
        "Beyond the city, the Arghandab countryside and surrounding districts offer a view of the province’s gardens, villages and varied landscapes. These places form part of a heritage that deserves careful preservation."
      ]},
      { heading: "Kandahar today", paragraphs: [
        "Today, Kandahar is a major urban and economic centre in southern Afghanistan. Agriculture, trade, transport and small businesses remain important to livelihoods. Its people continue to navigate challenges while maintaining strong connections to their land, language and traditions.",
        "A deeper appreciation of Kandahar comes from seeing both its historical importance and the lives of the communities who shape it. Protecting cultural heritage, supporting sustainable water use and creating opportunities for local people are important to the province’s future."
      ]}
    ]
  },
  ps: {
    title: "کندهار",
    subtitle: "د افغانستان د سوېل تاریخي زړه",
    intro: "کندهار د افغانستان له تر ټولو تاریخي او کلتوري پلوه مهمو ښارونو څخه دی. دا ښار د هېواد په سوېل کې پروت دی او له پخوا راهیسې یې د سیمې د سوداګرۍ لارې، ولسونه او دودونه سره نښلولي دي. د کندهار ولایت د کرنیزو ځمکو، تاریخي ځایونو او پیاوړي کلتوري هویت له امله پېژندل کېږي.",
    sections: [
      { heading: "تاریخ او میراث", paragraphs: [
        "کندهار اوږد تاریخ لري چې د بېلابېلو امپراتوریو، کډوالیو او سوداګرۍ تر اغېز لاندې جوړ شوی دی. د دې ښار ستراتیژیک موقعیت په بېلابېلو تاریخي پړاوونو کې ورته ځانګړی اهمیت ورکړی دی. د افغانستان معاصر دولت هم له کندهار سره نږدې تړاو لري؛ احمد شاه دراني په ۱۷۴۷ کال کې دراني امپراتوري جوړه کړه او کندهار یې د هغې لومړنۍ پلازمېنه وټاکله.",
        "زوړ ښار او تاریخي ودانۍ د کلتوري اغېزو بېلابېلې دورې څرګندوي. کندهار د افغانستان د سوېل د تاریخ او د افغان دولت د پرمختګ د پېژندلو لپاره مهم ځای دی."
      ]},
      { heading: "د ارغنداب دره", paragraphs: [
        "د ارغنداب سیند او دره یې د نسلونو راهیسې د کندهار شاوخوا مېشتېدنې او کرنې ته ژوند ورکړی دی. خړوبېدونکې ځمکې او بڼونه د سیمې د منظرې مهمه برخه ده. انار، انګور او نورې مېوې د دې ولایت له مشهورو کرنیزو محصولاتو څخه دي.",
        "په دې نسبتاً وچه سیمه کې اوبه د ژوند بنسټ دی. دودیزې ویالې او د اوبو د وېش ګډې لارې د کرنې په دوام کې مرسته کړې، خو وچکالي او د اوبو پر سرچینو فشار لا هم جدي ستونزې دي."
      ]},
      { heading: "کلتور او ورځنی ژوند", paragraphs: [
        "کندهار د پښتني کلتور او پښتو ژبې یو مهم مرکز دی. کورنۍ، مېلمه پالنه، شاعري، لاسي صنایع او ځايي بازارونه د خلکو په ورځني ژوند کې څرګند ځای لري. پښتو په پراخه کچه ویل کېږي او دري او نورې ژبې هم کارول کېږي.",
        "خواړه هم د سیمې د هویت برخه ده. ځايي خواړه، تازه مېوې او د مېلمنو د درناوي دودونه د سیمې کرنیزه شتمني او ټولنیز دودونه څرګندوي."
      ]},
      { heading: "مهم تاریخي ځایونه", paragraphs: [
        "د خرقې شریف زیارت د کندهار له مشهورو دیني او تاریخي نښو څخه دی. په ښار کې تاریخي جوماتونه، بازارونه او زاړه ګاونډونه هم شته چې د سوداګرۍ، دین او زده کړې د مرکز په توګه د کندهار پخوانی رول څرګندوي.",
        "د ښار تر څنګ د ارغنداب کلیوالي سیمې او شاوخوا ولسوالۍ د بڼونو، کلیو او بېلابېلو طبیعي منظرو لید وړاندې کوي. دا میراث د ساتنې او پاملرنې وړ دی."
      ]},
      { heading: "نننی کندهار", paragraphs: [
        "نن کندهار د افغانستان په سوېل کې یو لوی ښاري او اقتصادي مرکز دی. کرنه، سوداګري، ترانسپورټ او کوچني کاروبارونه د خلکو د ژوند مهمې سرچینې دي. خلک له ستونزو سره سره له خپلې خاورې، ژبې او دودونو سره پیاوړې اړیکې ساتي.",
        "د کندهار د ښه پېژندلو لپاره باید هم تاریخي ارزښت او هم د هغو خلکو ژوند وپېژنو چې دا سیمه جوړوي. د کلتوري میراث ساتنه، د اوبو دوامداره کارونه او د ځايي خلکو لپاره د فرصتونو رامنځته کول د ولایت د راتلونکي لپاره مهم دي."
      ]}
    ]
  },
  fa: {
    title: "قندهار",
    subtitle: "قلب تاریخی جنوب افغانستان",
    intro: "قندهار یکی از تاریخی‌ترین و از نظر فرهنگی مهم‌ترین شهرهای افغانستان است. این شهر در جنوب کشور قرار دارد و از دیرباز راه‌های بازرگانی، جوامع و سنت‌های منطقه را به هم پیوند داده است. ولایت قندهار به چشم‌اندازهای کشاورزی، مکان‌های تاریخی و هویت فرهنگی نیرومند خود شناخته می‌شود.",
    sections: [
      { heading: "تاریخ و میراث", paragraphs: [
        "قندهار تاریخی طولانی دارد که از امپراتوری‌های گوناگون، مهاجرت و تجارت تأثیر پذیرفته است. موقعیت راهبردی آن در دوره‌های مختلف تاریخ افغانستان و منطقه اهمیت ویژه‌ای به این شهر بخشیده است. تاریخ دولت افغانستان نوین نیز با قندهار پیوند دارد: احمدشاه درانی در سال ۱۷۴۷ امپراتوری درانی را بنیان گذاشت و قندهار را پایتخت نخست آن ساخت.",
        "بافت کهن شهر و بناهای تاریخی آن لایه‌های گوناگون تأثیرات فرهنگی را بازتاب می‌دهند. قندهار برای شناخت تاریخ جنوب افغانستان و شکل‌گیری دولت افغانستان جایگاهی مهم دارد."
      ]},
      { heading: "درهٔ ارغنداب", paragraphs: [
        "رود ارغنداب و درهٔ آن نسل‌ها از سکونت و کشاورزی در پیرامون قندهار پشتیبانی کرده‌اند. زمین‌های آبی و باغ‌ها بخش مهمی از چشم‌انداز منطقه‌اند. انار، انگور و دیگر میوه‌ها از محصولات شناخته‌شدهٔ کشاورزی این ولایت هستند.",
        "آب برای زندگی در این محیط نسبتاً خشک حیاتی است. روش‌های سنتی آبیاری، جویبارها و مدیریت جمعی آب به پایداری کشاورزی کمک کرده‌اند؛ با این حال خشکسالی و فشار بر منابع آبی همچنان چالش‌های جدی‌اند."
      ]},
      { heading: "فرهنگ و زندگی روزمره", paragraphs: [
        "قندهار یکی از مراکز مهم فرهنگ پشتون و زبان پشتو است. خانواده، مهمان‌نوازی، شعر، صنایع دستی و بازارهای محلی در زندگی اجتماعی جایگاه برجسته‌ای دارند. پشتو به‌طور گسترده صحبت می‌شود و دری و زبان‌های دیگر نیز در منطقه رواج دارند.",
        "خوراک نیز بخشی از هویت منطقه است. غذاهای محلی، میوه‌های تازه و سنت پذیرایی از مهمانان، ثروت کشاورزی و آداب اجتماعی مردم را بازتاب می‌دهند."
      ]},
      { heading: "مکان‌های برجسته", paragraphs: [
        "زیارت خرقهٔ شریف از شناخته‌شده‌ترین نشانه‌های مذهبی و تاریخی قندهار است. شهر همچنین مسجدها، بازارها و محله‌های تاریخی دارد که نقش دیرینهٔ آن را به‌عنوان مرکز ایمان، آموزش و بازرگانی نشان می‌دهند.",
        "در بیرون شهر، روستاهای درهٔ ارغنداب و ولسوالی‌های پیرامون، باغ‌ها، آبادی‌ها و چشم‌اندازهای گوناگون ولایت را نمایان می‌سازند. این میراث نیازمند حفاظت و توجه است."
      ]},
      { heading: "قندهار امروز", paragraphs: [
        "امروزه قندهار یکی از مراکز بزرگ شهری و اقتصادی جنوب افغانستان است. کشاورزی، تجارت، حمل‌ونقل و کسب‌وکارهای کوچک از منابع مهم معیشت مردم‌اند. مردم در کنار دشواری‌ها، پیوند نیرومند خود را با سرزمین، زبان و سنت‌هایشان حفظ کرده‌اند.",
        "شناخت ژرف‌تر قندهار هم به درک اهمیت تاریخی آن و هم به شناخت زندگی مردمی نیاز دارد که این سرزمین را شکل می‌دهند. حفاظت از میراث فرهنگی، استفادهٔ پایدار از آب و فراهم‌کردن فرصت برای مردم محل، برای آیندهٔ ولایت اهمیت دارد."
      ]}
    ]
  },
  no: {
    title: "Kandahar",
    subtitle: "Et historisk sentrum i Sør-Afghanistan",
    intro: "Kandahar er en av Afghanistans mest historiske og kulturelt betydningsfulle byer. Byen ligger sør i landet og har lenge knyttet sammen handelsruter, lokalsamfunn og tradisjoner i regionen. Provinsen er kjent for jordbrukslandskap, historiske steder og en sterk kulturell identitet.",
    sections: [
      { heading: "Historie og kulturarv", paragraphs: [
        "Kandahar har en lang historie preget av skiftende imperier, migrasjon og handel. Den strategiske beliggenheten gjorde byen viktig i flere perioder av Afghanistans og regionens historie. Den moderne afghanske staten er nært knyttet til byen: Ahmad Shah Durrani grunnla Durrani-riket i 1747 og gjorde Kandahar til dets første hovedstad.",
        "Den gamle byen og dens historiske monumenter viser spor etter mange kulturelle påvirkninger. Kandahar er fortsatt et viktig sted for å forstå Sør-Afghanistans historie og utviklingen av den afghanske staten."
      ]},
      { heading: "Arghandab-dalen", paragraphs: [
        "Arghandab-elven og dalen har i generasjoner gjort bosetting og jordbruk mulig rundt Kandahar. Vannede åkre og frukthager preger landskapet, og granatepler, druer og annen frukt er blant provinsens kjente jordbruksprodukter.",
        "Vann er avgjørende i dette relativt tørre området. Tradisjonelle vanningsmetoder, kanaler og lokalt samarbeid har bidratt til å opprettholde jordbruket, men tørke og press på vannressursene er fortsatt alvorlige utfordringer."
      ]},
      { heading: "Kultur og hverdagsliv", paragraphs: [
        "Kandahar er et viktig sentrum for pashtunsk kultur og pashto-språket. Familie, gjestfrihet, poesi, håndverk og lokale markeder har en tydelig plass i samfunnslivet. Pashto snakkes mye, sammen med dari og andre språk som brukes i Afghanistan.",
        "Mat er også en del av regionens identitet. Lokale retter, fersk frukt og tradisjoner for å ta imot gjester uttrykker områdets jordbruksrikdom og sosiale skikker."
      ]},
      { heading: "Viktige steder", paragraphs: [
        "Helligdommen Khirqa Sharif, kjent som Kappens helligdom, er et av Kandahars mest kjente religiøse og historiske landemerker. Byen har også historiske moskeer, basarer og bydeler som vitner om dens rolle som sentrum for tro, læring og handel.",
        "Utenfor byen viser Arghandabs landsbygd og de omkringliggende distriktene fram provinsens hager, landsbyer og varierte landskap. Denne kulturarven fortjener å bli tatt vare på."
      ]},
      { heading: "Kandahar i dag", paragraphs: [
        "I dag er Kandahar et viktig by- og økonomisk sentrum i Sør-Afghanistan. Jordbruk, handel, transport og småbedrifter er fortsatt viktige levebrød. Innbyggerne møter utfordringer, men opprettholder sterke bånd til landet, språket og tradisjonene sine.",
        "For å forstå Kandahar må man både kjenne byens historiske betydning og hverdagen til menneskene som former regionen. Vern av kulturarv, bærekraftig vannforvaltning og muligheter for lokalbefolkningen er viktig for provinsens framtid."
      ]}
    ]
  },
  zh: {
    title: "坎大哈",
    subtitle: "阿富汗南部的历史中心",
    intro: "坎大哈是阿富汗历史最悠久、文化意义最深远的城市之一。它位于阿富汗南部，长期以来连接着该地区的贸易路线、社区与传统。坎大哈省以农业景观、历史遗址和鲜明的文化认同而闻名。",
    sections: [
      { heading: "历史与文化遗产", paragraphs: [
        "坎大哈拥有悠久的历史，曾受到不同帝国、人口迁徙和贸易活动的影响。其战略位置使它在阿富汗及周边地区历史上的多个时期都十分重要。现代阿富汗国家的历史也与这座城市密切相关：艾哈迈德·沙阿·杜兰尼于1747年建立杜兰尼帝国，并将坎大哈定为早期首都。",
        "老城及其历史古迹展现了不同文化影响留下的层次。坎大哈仍是了解阿富汗南部历史和阿富汗国家发展历程的重要地方。"
      ]},
      { heading: "阿尔甘达卜河谷", paragraphs: [
        "阿尔甘达卜河及其河谷世世代代滋养着坎大哈周边的聚落与农业。灌溉农田和果园构成当地景观的重要部分，石榴、葡萄及其他水果是该省著名的农产品。",
        "在这个相对干旱的环境中，水是生命之本。传统灌溉方式、渠道和社区协作帮助维持农业生产，但干旱以及水资源承受的压力仍是严峻挑战。"
      ]},
      { heading: "文化与日常生活", paragraphs: [
        "坎大哈是普什图文化和普什图语的重要中心。家庭、待客之道、诗歌、手工艺和当地市场在社区生活中占有重要地位。当地广泛使用普什图语，也使用达里语及阿富汗其他语言。",
        "饮食也是当地文化认同的一部分。地方菜肴、新鲜水果以及热情款待客人的传统，体现了该地区的农业资源和社会习俗。"
      ]},
      { heading: "重要地标", paragraphs: [
        "圣袍圣陵（Khirqa Sharif）是坎大哈最著名的宗教和历史地标之一。城中还有历史悠久的清真寺、集市和街区，见证着它作为信仰、教育与商业中心的角色。",
        "在城市之外，阿尔甘达卜乡村和周边地区展现了该省的果园、村庄和多样的自然景观。这些文化遗产值得细心保护。"
      ]},
      { heading: "今日坎大哈", paragraphs: [
        "如今，坎大哈是阿富汗南部重要的城市和经济中心。农业、贸易、交通运输和小型企业仍是当地居民的重要生计来源。尽管面临诸多挑战，人们依然与自己的土地、语言和传统保持着深厚联系。",
        "深入了解坎大哈，既要认识它的历史意义，也要了解塑造这片土地的社区生活。保护文化遗产、可持续利用水资源并为当地居民创造机会，对该省的未来至关重要。"
      ]}
    ]
  }
};

const KandaharPage = () => {
  const { i18n } = useTranslation();
  const router = useRouter();
  const locale = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const article = articles[locale] || articles.en;
  const isRtl = locale === "fa" || locale === "ps";
  const currentSlug = typeof router.query.slug === "string" ? router.query.slug : "";
  const isTravelLanding = Object.values({ en: "travel", fa: "سفر", ps: "سفر", no: "reise", zh: "旅行" }).includes(currentSlug);
  if (isTravelLanding) {
    const categorySlugs = travelCategorySlugs[locale] || travelCategorySlugs.en;
    const copy = {
      en: { intro: "A personal collection of journeys, destinations and places worth visiting.", countries: "Countries", countriesText: "Countries visited and places still waiting to be explored.", places: "Places", placesText: "Cities, towns, villages and destinations." },
      fa: { intro: "مجموعه‌ای شخصی از سفرها، مقصدها و مکان‌های دیدنی.", countries: "کشورها", countriesText: "کشورهایی که دیده‌ام و مکان‌هایی که هنوز در انتظار کشف‌اند.", places: "مکان‌ها", placesText: "شهرها، شهرک‌ها، روستاها و مقصدهای گوناگون." },
      ps: { intro: "د سفرونو، موخو او د لیدلو وړ ځایونو یوه شخصي ټولګه.", countries: "هېوادونه", countriesText: "هغه هېوادونه چې لیدلي مې دي او هغه ځایونه چې لا هم د سپړلو په تمه دي.", places: "ځایونه", placesText: "ښارونه، ښارګوټي، کلي او نور د سفر ځایونه." },
      no: { intro: "En personlig samling av reiser, reisemål og steder verdt å besøke.", countries: "Land", countriesText: "Land jeg har besøkt, og steder som fortsatt venter på å bli utforsket.", places: "Steder", placesText: "Byer, tettsteder, landsbyer og reisemål." },
      zh: { intro: "一份关于旅程、目的地和值得探访之地的个人收藏。", countries: "国家", countriesText: "去过的国家，以及仍期待探索的地方。", places: "地点", placesText: "城市、小镇、村庄和其他目的地。" }
    }[locale] || { intro: "A personal collection of journeys, destinations and places worth visiting.", countries: "Countries", countriesText: "Countries visited and places still waiting to be explored.", places: "Places", placesText: "Cities, towns, villages and destinations." };
    return (
      <Layout>
        <Head><title>{locale === "fa" ? "سفر - پاسون خان" : locale === "ps" ? "سفر - پاڅون خان" : locale === "no" ? "Reise - Pason Khan" : locale === "zh" ? "旅行 - 帕森·汗" : "Travel - Pason Khan"}</title><meta name="description" content={copy.intro} /><meta property="og:site_name" content={locale === "fa" ? "پاسون خان" : locale === "ps" ? "پاڅون خان" : locale === "zh" ? "帕森·汗" : "Pason Khan"} /><meta property="og:title" content={locale === "fa" ? "سفر - پاسون خان" : locale === "ps" ? "سفر - پاڅون خان" : locale === "no" ? "Reise - Pason Khan" : locale === "zh" ? "旅行 - 帕森·汗" : "Travel - Pason Khan"} /><meta property="og:description" content={copy.intro} /></Head>
        <Container maxWidth="md">
          <Box component="main" dir={isRtl ? "rtl" : "ltr"} sx={{ py: { xs: 5, md: 9 } }}>
            <Typography component="h1" variant="h2" sx={{ fontWeight: 700, mb: 1 }}> {locale === "fa" || locale === "ps" ? "سفر" : locale === "no" ? "Reise" : locale === "zh" ? "旅行" : "Travel"} </Typography>
            <Typography color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>{copy.intro}</Typography>
            {[{ key: "countries", title: copy.countries, description: copy.countriesText, image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Flag_Map_of_The_World.png" }, { key: "places", title: copy.places, description: copy.placesText, image: "/Pason_Khan.svg" }].map((item) => (
              <Link key={item.key} href={`/${locale}/${currentSlug}/${categorySlugs[item.key as "countries" | "places"]}`} lang={locale} underline="none" sx={{ color: "inherit", display: "flex", alignItems: "center", gap: 2, py: 2, borderBottom: 1, borderColor: "divider", "&:hover h2": { textDecoration: "underline" } }}>
                <Box sx={{ flex: 1 }}>
                  <Typography component="h2" variant="h5" sx={{ fontWeight: 650, mb: 0.5 }}>{item.title}</Typography>
                  <Typography color="text.secondary">{item.description}</Typography>
                </Box>
                <Box component="img" src={item.image} alt="" sx={{ width: 104, height: 82, objectFit: "cover", borderRadius: 1 }} />
              </Link>
            ))}
          </Box>
        </Container>
      </Layout>
    );
  }

  const section = (["interests", "projects"] as const).find((key) => sections[locale]?.[key] === currentSlug);
  if (section) {
    return <SectionFeed title={sectionTitles[locale]?.[section] || sectionTitles.en[section]} lang={locale} slug={currentSlug} items={getFeed(locale, section)} rtl={isRtl} />;
  }

  return (
    <Layout>
      <Head>
        <title>{locale === "fa" ? `${article.title} - پاسون خان` : locale === "ps" ? `${article.title} - پاڅون خان` : locale === "no" ? `${article.title} - Pason Khan` : locale === "zh" ? `${article.title} - 帕森·汗` : `${article.title} - Pason Khan`}</title>
        <meta name="description" content={article.intro} />
        <meta property="og:site_name" content={locale === "fa" ? "پاسون خان" : locale === "ps" ? "پاڅون خان" : locale === "zh" ? "帕森·汗" : "Pason Khan"} />
        <meta property="og:title" content={locale === "fa" ? `${article.title} - پاسون خان` : locale === "ps" ? `${article.title} - پاڅون خان` : locale === "no" ? `${article.title} - Pason Khan` : locale === "zh" ? `${article.title} - 帕森·汗` : `${article.title} - Pason Khan`} />
        <meta property="og:description" content={article.intro} />
      </Head>
      <Container maxWidth="md">
        <Box component="article" dir={isRtl ? "rtl" : "ltr"} sx={{ py: { xs: 5, md: 9 } }}>
          <Typography component="h1" variant="h2" sx={{ fontWeight: 700, mb: 1 }}>
            {article.title}
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            {article.subtitle}
          </Typography>
          <Typography component="p" variant="body1" sx={{ fontSize: "1.12rem", lineHeight: 2, mb: 5 }}>
            {article.intro}
          </Typography>
          {article.sections.map((section) => (
            <Box component="section" key={section.heading} sx={{ mb: 4 }}>
              <Typography component="h2" variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
                {section.heading}
              </Typography>
              {section.paragraphs.map((paragraph, index) => (
                <Typography component="p" variant="body1" key={index} sx={{ lineHeight: 2, mb: 2 }}>
                  {paragraph}
                </Typography>
              ))}
            </Box>
          ))}
        </Box>
      </Container>
    </Layout>
  );
};


export default KandaharPage;

export async function getStaticProps({ params }: { params: { lang: string; slug: string } }) {
  return { props: { lang: params.lang } };
}

export function getStaticPaths() {
  const paths = Object.keys(sections).flatMap((lang) => [
    { params: { lang, slug: sections[lang].projects } },
    { params: { lang, slug: getTravelSlug(lang) } },
  ]);
  return { fallback: false, paths };
}
