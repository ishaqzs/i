import Head from "next/head";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/router";
import { Layout } from "../../../components/Layout";
import { getEntry, sections } from "../../../lib/sectionData";

const sectionNames: Record<string, { interests: string; projects: string }> = {
  en: { interests: "Interests", projects: "Projects" },
  fa: { interests: "علاقه‌مندی‌ها", projects: "پروژه‌ها" },
  ps: { interests: "لېوالتیاوې", projects: "پروژې" },
  no: { interests: "Interesser", projects: "Prosjekter" },
  zh: { interests: "兴趣", projects: "项目" },
};
const detailCopy: Record<string, { about: string; back: string; visit: string }> = {
  en: { about: "About this", back: "Back to", visit: "Visit website" },
  fa: { about: "دربارهٔ این موضوع", back: "بازگشت به", visit: "بازدید از وب‌سایت" },
  ps: { about: "د دې په اړه", back: "بېرته ور وګرځه", visit: "وېب‌پاڼې ته ورشه" },
  no: { about: "Om dette", back: "Tilbake til", visit: "Besøk nettstedet" },
  zh: { about: "关于此内容", back: "返回", visit: "访问网站" },
};

export default function FeedEntryPage({ lang, section, entryId }: { lang: string; section: "interests" | "projects"; entryId: string }) {
  const router = useRouter();
  const item = getEntry(lang, section, entryId);
  const rtl = lang === "fa" || lang === "ps";
  if (!item) return null;
  const names = sectionNames[lang] || sectionNames.en;
  const copy = detailCopy[lang] || detailCopy.en;
  const sectionSlug = sections[lang][section];
  return (
    <Layout>
      <Head>
        <title>{item.title} | Isak Khan</title>
        <meta name="description" content={item.summary} />
        <meta property="og:site_name" content="Isak Khan" />
        <meta property="og:title" content={item.title + " | Isak Khan"} />
        <meta property="og:description" content={item.summary} />
        <meta property="og:image" content={item.image.startsWith("http") ? item.image : "https://isakkhan.com" + item.image} />
      </Head>
      <Container maxWidth="md">
        <Box component="article" dir={rtl ? "rtl" : "ltr"} sx={{ py: { xs: 5, md: 9 } }}>
          <Typography variant="caption" color="text.secondary">{copy.about} {names[section]} · Isak Khan</Typography>
          <Typography component="h1" variant="h2" sx={{ fontWeight: 700, mt: 1, mb: 3 }}>{item.title}</Typography>
          <Box component="img" src={item.image} alt={item.title} sx={{ display: "block", width: "100%", maxHeight: 420, objectFit: "cover", borderRadius: 1, mb: 4 }} />
          <Typography component="p" variant="body1" sx={{ fontSize: "1.1rem", lineHeight: 2, maxWidth: 760 }}>{item.summary}</Typography>
          {item.external && (
            <Button component="a" href={item.external} target="_blank" rel="noopener noreferrer" variant="outlined" sx={{ mt: 3 }}>
              {copy.visit}
            </Button>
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
