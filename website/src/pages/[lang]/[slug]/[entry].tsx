import Head from "next/head";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { Layout } from "../../../components/Layout";
import { getEntry, sections, getTravelSlug, getCanonicalEntryId, travelCategorySlugs } from "../../../lib/sectionData";
import { TravelMap } from "../../../components/TravelMap";
import Link from "../../../Link";

const isakNames: Record<string, string> = { en: "Isak Khan", fa: "اسحاق خان", ps: "اسحاق خان", no: "Isak Khan", zh: "伊萨克·汗" };
const nativeLocales: Record<string, string> = {
  af:"ps", al:"sq", dz:"ar", ad:"ca", ao:"pt", ag:"en", ar:"es", am:"hy", au:"en", at:"de", az:"az", bs:"en", bh:"ar", bd:"bn", bb:"en", by:"be", be:"nl", bz:"en", bj:"fr", bt:"dz", bo:"es", ba:"bs", bw:"en", br:"pt", bn:"ms", bg:"bg", bf:"fr", bi:"rn", cv:"pt", kh:"km", cm:"fr", ca:"en", cf:"fr", td:"fr", cl:"es", cn:"zh", co:"es", km:"ar", cg:"fr", cr:"es", ci:"fr", hr:"hr", cu:"es", cy:"el", cz:"cs", cd:"fr", dk:"da", dj:"fr", dm:"en", do:"es", ec:"es", eg:"ar", sv:"es", gq:"es", er:"ti", ee:"et", sz:"en", et:"am", fj:"en", fi:"fi", fr:"fr", ga:"fr", gm:"en", ge:"ka", de:"de", gh:"en", gr:"el", gd:"en", gt:"es", gn:"fr", gw:"pt", gy:"en", ht:"fr", hn:"es", hu:"hu", is:"is", in:"hi", id:"id", ir:"fa", iq:"ar", ie:"ga", it:"it", jm:"en", jp:"ja", jo:"ar", kz:"kk", ke:"sw", ki:"en", kw:"ar", kg:"ky", la:"lo", lv:"lv", lb:"ar", ls:"en", lr:"en", ly:"ar", li:"de", lt:"lt", lu:"lb", mg:"mg", mw:"ny", my:"ms", mv:"dv", ml:"fr", mt:"mt", mh:"en", mr:"ar", mu:"en", mx:"es", fm:"en", md:"ro", mc:"fr", mn:"mn", me:"sr", ma:"ar", mz:"pt", mm:"my", na:"en", nr:"en", np:"ne", nl:"nl", nz:"en", ni:"es", ne:"fr", ng:"en", kp:"ko", mk:"mk", no:"no", om:"ar", pk:"ur", pw:"en", pa:"es", pg:"en", py:"es", pe:"es", ph:"fil", pl:"pl", pt:"pt", qa:"ar", ro:"ro", ru:"ru", rw:"rw", kn:"en", lc:"en", vc:"en", ws:"sm", sm:"it", st:"pt", sa:"ar", sn:"fr", rs:"sr", sc:"en", sl:"en", sg:"en", sk:"sk", si:"sl", sb:"en", so:"so", za:"zu", kr:"ko", ss:"en", es:"es", lk:"si", sd:"ar", sr:"nl", se:"sv", ch:"de", sy:"ar", tj:"tg", tz:"sw", th:"th", tl:"pt", tg:"fr", to:"to", tt:"en", tn:"ar", tr:"tr", tm:"tk", tv:"en", ug:"sw", ua:"uk", ae:"ar", gb:"en", us:"en", uy:"es", uz:"uz", vu:"bi", va:"it", ve:"es", vn:"vi", ye:"ar", zm:"en", zw:"sn", ps:"ar", xk:"sq"
};
const europeanCountryCodes = new Set(["al","ad","at","by","be","ba","bg","hr","cy","cz","dk","ee","fi","fr","de","gr","hu","is","ie","it","xk","lv","li","lt","lu","mt","md","mc","me","nl","mk","no","pl","pt","ro","ru","sm","rs","sk","si","es","se","ch","ua","gb","va"]);
const countryNote = (code: string, lang: string) => {
  if (europeanCountryCodes.has(code)) {
    return ({ en: "I have been there", fa: "من به اینجا سفر کرده‌ام", ps: "زه هلته تللی یم", no: "Jeg har vært der", zh: "我去过那里" } as Record<string, string>)[lang] || "I have been there";
  }
  return ({ en: "Example text", fa: "متن نمونه", ps: "د بېلګې متن", no: "Eksempeltekst", zh: "示例文本" } as Record<string, string>)[lang] || "Example text";
};
const localCountryName = (code: string, lang: string) => {
  const locale = ({ en: "en", fa: "fa", ps: "ps", no: "no", zh: "zh" } as Record<string, string>)[lang] || "en";
  const special: Record<string, Record<string, string>> = {
    xk: { en: "Kosovo", fa: "کوزوو", ps: "کوسوو", no: "Kosovo", zh: "科索沃" },
  };
  return special[code]?.[lang] || new Intl.DisplayNames([locale], { type: "region" }).of(code.toUpperCase()) || code.toUpperCase();
};
const sectionNames: Record<string, { interests: string; projects: string }> = {
  en: { interests: "Interests", projects: "Projects" },
  fa: { interests: "علاقه‌مندی‌ها", projects: "پروژه‌ها" },
  ps: { interests: "لېوالتیاوې", projects: "پروژې" },
  no: { interests: "Interesser", projects: "Prosjekter" },
  zh: { interests: "兴趣", projects: "项目" },
};
const tawpacBackground: Record<string, { heading: string; text: string }> = {
  en: { heading: "Background", text: "In 2026, Isak Khan travelled through Afghanistan’s Badakhshan province, from Faizabad to Ishkashim and into the Wakhan Corridor. The journey brought attention to the region’s mountains, rivers and natural environment, and helped shape the idea for TawPac." },
  fa: { heading: "پیشینه", text: "اسحاق خان در سال ۲۰۲۶ در ولایت بدخشان افغانستان سفر کرد؛ از فیض‌آباد تا اشکاشم و دهلیز واخان. این سفر توجه او را به کوه‌ها، رودخانه‌ها و محیط طبیعی منطقه جلب کرد و در شکل‌گیری ایدهٔ تاوپک نقش داشت." },
  ps: { heading: "شاليد", text: "اسحاق خان په ۲۰۲۶ کال کې د افغانستان د بدخشان ولایت له فیض‌آباد څخه تر اشکاشم او د واخان تر دهلېزه سفر وکړ. دې سفر د سیمې غرونو، سیندونو او طبیعي چاپېریال ته د هغه پام واړاوه او د تاوپک د مفکورې په رامنځته کېدو کې یې ونډه درلوده." },
  no: { heading: "Bakgrunn", text: "I 2026 reiste Isak Khan gjennom Badakhshan-provinsen i Afghanistan, fra Faizabad til Ishkashim og inn i Wakhan-korridoren. Reisen rettet oppmerksomheten mot regionens fjell, elver og naturmiljø, og bidro til å forme ideen bak TawPac." },
  zh: { heading: "背景", text: "2026年，Isak Khan 穿越阿富汗巴达赫尚省，从费扎巴德前往伊什卡希姆，并进入瓦罕走廊。这段旅程让他更加关注当地的山脉、河流和自然环境，也促成了 TawPac 理念的形成。" },
};
const detailCopy: Record<string, { about: string; visit: string; countries: string; travelIntro: string }> = {
  en: { about: "About this", visit: "Visit website", countries: "Countries", travelIntro: "A country-by-country collection of places, landscapes and cultures to explore." },
  fa: { about: "دربارهٔ این موضوع", visit: "بازدید از وب‌سایت", countries: "کشورها", travelIntro: "مجموعه‌ای از کشورها، چشم‌اندازها و فرهنگ‌ها برای شناخت و کاوش." },
  ps: { about: "ليکوال", visit: "وېب‌پاڼې ته ورشه", countries: "هېوادونه", travelIntro: "د هېوادو د طبیعي منظرو او کلتورو يوه کوشنۍ ټولګه د اسحاق خان د نظره" },
  no: { about: "Om dette", visit: "Besøk nettstedet", countries: "Land", travelIntro: "En land-for-land-samling av steder, landskap og kulturer å utforske." },
  zh: { about: "关于此内容", visit: "访问网站", countries: "国家", travelIntro: "按国家整理的地点、自然景观与文化探索合集。" },
};

export default function FeedEntryPage({ lang, section, entryId, isCountries, isPlaces }: { lang: string; section: "interests" | "projects"; entryId: string; isCountries?: boolean; isPlaces?: boolean }) {
  const item = getEntry(lang, section, entryId);
  const rtl = lang === "fa" || lang === "ps";
  if (!item) return null;
  const names = sectionNames[lang] || sectionNames.en;
  const copy = detailCopy[lang] || detailCopy.en;
  const isTravel = isCountries || (section === "interests" && entryId === "travel");
  return (
    <Layout>
      <Head>
        <title>{item.title} | Isak Khan</title>
        <meta name="description" content={isTravel ? copy.travelIntro : item.summary} />
        <meta property="og:site_name" content="Isak Khan" />
        <meta property="og:title" content={item.title + " | Isak Khan"} />
        <meta property="og:description" content={isTravel ? copy.travelIntro : item.summary} />
        <meta property="og:image" content={item.image.startsWith("http") ? item.image : "https://isakkhan.com" + item.image} />
      </Head>
      <Container maxWidth="md">
        <Box component="main" dir={rtl ? "rtl" : "ltr"} sx={{ py: { xs: 5, md: 9 } }}>
          {isCountries ? (
            <>
              <Typography variant="caption" color="text.secondary">{copy.countries} · {isakNames[lang] || isakNames.en}</Typography>
              <Typography component="h1" variant="h2" sx={{ fontWeight: 700, mt: 1, mb: 1 }}>{item.title}</Typography>
              <Typography component="p" color="text.secondary" sx={{ mb: 4, maxWidth: 760, lineHeight: 1.8 }}>{copy.travelIntro}</Typography>
              <TravelMap lang={lang} />
            </>
          ) : isPlaces ? (
            <>
              <Typography component="h1" variant="h2" sx={{ fontWeight: 700, mb: 1 }}>{lang === "fa" ? "مکان‌ها" : lang === "ps" ? "ځایونه" : lang === "no" ? "Steder" : lang === "zh" ? "地点" : "Places"}</Typography>
              <Typography color="text.secondary" sx={{ mb: 4 }}>{lang === "fa" ? "شهرها، شهرک‌ها، روستاها و مقصدهای سفر." : lang === "ps" ? "ښارونه، کلي او نور  انتيکه انتيکه ځایونه." : lang === "no" ? "Byer, tettsteder, landsbyer og reisemål." : lang === "zh" ? "城市、小镇、村庄和旅行目的地。" : "Cities, towns, villages and destinations."}</Typography>
              <Box sx={{ borderTop: 1, borderBottom: 1, borderColor: "divider", py: 2.5 }}>
                <Link href={`/${lang}/${getTravelSlugMap()[lang as keyof ReturnType<typeof getTravelSlugMap>]}/${(travelCategorySlugs[lang] || travelCategorySlugs.en).places}/${({ en: "kandahar", fa: "قندهار", ps: "کندهار", no: "kandahar", zh: "坎大哈" } as Record<string, string>)[lang]}`} lang={lang} underline="none" sx={{ color: "inherit", "&:hover h2": { textDecoration: "underline" } }}>
                  <Typography component="h2" variant="h5" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {lang === "fa" ? "قندهار" : lang === "ps" ? "کندهار" : lang === "no" ? "Kandahar" : lang === "zh" ? "坎大哈" : "Kandahar"}
                  </Typography>
                </Link>
                <Typography variant="body2" color="text.secondary">
                  {lang === "fa" ? "دومین شهر بزرگ افغانستان و پایتخت دوفاکتو." : lang === "ps" ? "د افغانستان دوهم لوی ښار او ډي‌فيکټو پلازمېنه." : lang === "no" ? "Afghanistans nest største by og de facto-hovedstad." : lang === "zh" ? "阿富汗第二大城市，也是事实上的首都。" : "The second-largest city and de facto capital of Afghanistan."}
                </Typography>
              </Box>
            </>
          ) : (
            <>
              <Typography variant="caption" color="text.secondary">{copy.about} {names[section]} · {isakNames[lang] || isakNames.en}</Typography>
              <Typography component="h1" variant="h2" sx={{ fontWeight: 700, mt: 1, mb: 3 }}>{item.title}</Typography>
              <Box component="img" src={item.image} alt={item.title} sx={{ display: "block", width: "100%", maxHeight: 420, objectFit: "cover", borderRadius: 1, mb: 4 }} />
              <Typography component="p" variant="body1" sx={{ fontSize: "1.1rem", lineHeight: 2, maxWidth: 760 }}>{item.summary}</Typography>
              {entryId === "tawpac" && (
                <Box sx={{ mt: 5, pt: 3, borderTop: 1, borderColor: "divider", maxWidth: 760 }}>
                  <Typography component="h2" variant="h5" sx={{ fontWeight: 600, mb: 1.5 }}>
                    {(tawpacBackground[lang] || tawpacBackground.en).heading}
                  </Typography>
                  <Typography component="p" color="text.secondary" sx={{ lineHeight: 1.9 }}>
                    {(tawpacBackground[lang] || tawpacBackground.en).text}
                  </Typography>
                </Box>
              )}
              {item.external && (
                <Button component="a" href={item.external} target="_blank" rel="noopener noreferrer" variant="outlined" sx={{ mt: 3 }}>
                  {copy.visit}
                </Button>
              )}
            </>
          )}
        </Box>
      </Container>
    </Layout>
  );
}

const getTravelSlugMap = () => ({ en: "travel", fa: "سفر", ps: "سفر", no: "reise", zh: "旅行" });

export async function getStaticProps({ params }: { params: { lang: string; slug: string; entry: string } }) {
  const lang = params.lang;
  const isTravelRoute = Object.values(getTravelSlugMap()).includes(params.slug);
  const category = Object.entries(travelCategorySlugs[lang] || travelCategorySlugs.en).find(([, value]) => value === params.entry)?.[0];
  const section = isTravelRoute ? "interests" : (["interests", "projects"] as const).find((key) => sections[lang]?.[key] === params.slug);
  return {
    props: {
      lang,
      section,
      entryId: isTravelRoute ? "travel" : getCanonicalEntryId(lang, params.entry),
      isCountries: isTravelRoute && category === "countries",
      isPlaces: isTravelRoute && category === "places",

    },
  };
}

export function getStaticPaths() {
  const ids = ["travel", "adventure", "culture", "photography", "kantop", "loykandahar", "visitwakhan", "zarghuna", "tawpac", "yakdam", "nami-afghanistan", "itek"];
  const paths = Object.keys(sections).flatMap((lang) => {
    const legacyPaths = (["interests", "projects"] as const).flatMap((section) => {
      const valid = section === "interests" ? ids.slice(0, 4) : ids.slice(4);
      return valid.flatMap((entry) => {
        const entrySlugs = entry === "travel" ? Array.from(new Set([getTravelSlug(lang), "travel"])) : [entry];
        return entrySlugs.map((entrySlug) => ({ params: { lang, slug: sections[lang][section], entry: entrySlug } }));
      });
    });
    const categoryPaths = Object.values(travelCategorySlugs[lang] || travelCategorySlugs.en).map((entry) => ({
      params: { lang, slug: getTravelSlug(lang), entry },
    }));
    return [...legacyPaths, ...categoryPaths];
  });
  return { fallback: false, paths };
}
