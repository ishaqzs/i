import Head from "next/head";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/router";
import { Layout } from "../../../components/Layout";
import { getEntry, sections } from "../../../lib/sectionData";
import { travelCountries } from "../../../lib/travelCountries";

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
const detailCopy: Record<string, { about: string; back: string; visit: string; countries: string; travelIntro: string }> = {
  en: { about: "About this", back: "Back to", visit: "Visit website", countries: "Countries", travelIntro: "A country-by-country collection of places, landscapes and cultures to explore." },
  fa: { about: "دربارهٔ این موضوع", back: "بازگشت به", visit: "بازدید از وب‌سایت", countries: "کشورها", travelIntro: "مجموعه‌ای از کشورها، چشم‌اندازها و فرهنگ‌ها برای شناخت و کاوش." },
  ps: { about: "د دې په اړه", back: "بېرته ور وګرځه", visit: "وېب‌پاڼې ته ورشه", countries: "هېوادونه", travelIntro: "د هغو هېوادونو، طبیعي منظرو او کلتورونو ټولګه چې د پېژندلو او سپړلو وړ دي." },
  no: { about: "Om dette", back: "Tilbake til", visit: "Besøk nettstedet", countries: "Land", travelIntro: "En land-for-land-samling av steder, landskap og kulturer å utforske." },
  zh: { about: "关于此内容", back: "返回", visit: "访问网站", countries: "国家", travelIntro: "按国家整理的地点、自然景观与文化探索合集。" },
};

export default function FeedEntryPage({ lang, section, entryId }: { lang: string; section: "interests" | "projects"; entryId: string }) {
  const router = useRouter();
  const item = getEntry(lang, section, entryId);
  const rtl = lang === "fa" || lang === "ps";
  if (!item) return null;
  const names = sectionNames[lang] || sectionNames.en;
  const copy = detailCopy[lang] || detailCopy.en;
  const sectionSlug = sections[lang][section];
  const isTravel = section === "interests" && entryId === "travel";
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
          {isTravel ? (
            <>
              <Typography variant="caption" color="text.secondary">{copy.about} {names.interests} · {isakNames[lang] || isakNames.en}</Typography>
              <Typography component="h1" variant="h2" sx={{ fontWeight: 700, mt: 1, mb: 1 }}>{item.title}</Typography>
              <Typography component="p" color="text.secondary" sx={{ mb: 4, maxWidth: 760, lineHeight: 1.8 }}>{copy.travelIntro}</Typography>
              <Box component="section" aria-label={copy.countries}>
                {travelCountries.map((country) => (
                  <Box key={country.code} component="article" sx={{ display: "flex", alignItems: "center", gap: 2, py: 2, borderBottom: 1, borderColor: "divider" }}>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
                        <Box component="img" src="/Isak_Khan.svg" alt="Isak Khan" sx={{ width: 20, height: 20, objectFit: "contain", borderRadius: "50%" }} />
                        <Typography variant="caption" color="text.secondary">{isakNames[lang] || isakNames.en}</Typography>
                      </Box>
                      <Typography component="h2" variant="h6" sx={{ fontWeight: 650 }}>
                        <Box component="a" href={`https://${lang}.wikipedia.org/wiki/${encodeURIComponent(localCountryName(country.code, lang).replace(/ /g, "_"))}`} target="_blank" rel="noopener noreferrer" sx={{ color: "inherit", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                          {localCountryName(country.code, lang)}
                        </Box>
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.4, lineHeight: 1.5 }}>
                        {countryNote(country.code, lang)}
                      </Typography>
                    </Box>
                    <Box component="img" src={`https://flagcdn.com/w320/${country.code}.png`} alt={`${localCountryName(country.code, lang)} flag`} loading="lazy" sx={{ width: { xs: 104, sm: 148 }, height: { xs: 70, sm: 96 }, objectFit: "contain", borderRadius: 1, flexShrink: 0, backgroundColor: "action.hover" }} />
                  </Box>
                ))}
              </Box>
            </>
          ) : (
            <>
              <Typography variant="caption" color="text.secondary">{copy.about} {names[section]} · {isakNames[lang] || isakNames.en}</Typography>
              <Typography component="h1" variant="h2" sx={{ fontWeight: 700, mt: 1, mb: 3 }}>{item.title}</Typography>
              <Box component="img" src={item.image} alt={item.title} sx={{ display: "block", width: "100%", maxHeight: 420, objectFit: "cover", borderRadius: 1, mb: 4 }} />
              <Typography component="p" variant="body1" sx={{ fontSize: "1.1rem", lineHeight: 2, maxWidth: 760 }}>{item.summary}</Typography>
              {item.external && (
                <Button component="a" href={item.external} target="_blank" rel="noopener noreferrer" variant="outlined" sx={{ mt: 3 }}>
                  {copy.visit}
                </Button>
              )}
            </>
          )}
          <Box sx={{ mt: 6 }}>
            <Button onClick={() => router.push("/" + lang + "/" + sectionSlug)} variant="text">
              {copy.back} {names[section]}
            </Button>
          </Box>
        </Box>
      </Container>
    </Layout>
  );
}

export async function getStaticProps({ params }: { params: { lang: string; slug: string; entry: string } }) {
  const lang = params.lang;
  const section = (["interests", "projects"] as const).find((key) => sections[lang]?.[key] === params.slug);
  return { props: { lang, section, entryId: params.entry } };
}

export function getStaticPaths() {
  const ids = ["travel", "adventure", "culture", "photography", "kantop", "loykandahar", "visitwakhan", "zarghuna", "tawpac", "yakdam", "nami-afghanistan", "itek"];
  const paths = Object.keys(sections).flatMap((lang) =>
    (["interests", "projects"] as const).flatMap((section) => {
      const valid = section === "interests" ? ids.slice(0, 4) : ids.slice(4);
      return valid.map((entry) => ({ params: { lang, slug: sections[lang][section], entry } }));
    }),
  );
  return { fallback: false, paths };
}
