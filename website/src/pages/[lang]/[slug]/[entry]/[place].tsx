import Head from "next/head";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { Layout } from "../../../../components/Layout";
import { getTravelSlug, travelCategorySlugs } from "../../../../lib/sectionData";

const placeSlugs: Record<string, string> = {
  en: "kandahar",
  fa: "قندهار",
  ps: "کندهار",
  no: "kandahar",
  zh: "坎大哈",
};

const copy: Record<string, { title: string; description: string; alt: string }> = {
  en: {
    title: "Kandahar",
    description: "Kandahar is Afghanistan’s second-largest city and its de facto capital, with a deep place in the country’s history and culture.",
    alt: "Pason Khan logo",
  },
  fa: {
    title: "قندهار",
    description: "قندهار دومین شهر بزرگ افغانستان و پایتخت دوفاکتوی آن است؛ شهری با جایگاهی ژرف در تاریخ و فرهنگ کشور.",
    alt: "نشان پاسون خان",
  },
  ps: {
    title: "کندهار",
    description: "کندهار د افغانستان دوهم لوی ښار او ډي‌فيکټو پلازمېنه ده، چې د هېواد په تاریخ او کلتور کې ځانګړی ځای لري.",
    alt: "د پاڅون خان نښان",
  },
  no: {
    title: "Kandahar",
    description: "Kandahar er Afghanistans nest største by og de facto-hovedstad, med en sentral plass i landets historie og kultur.",
    alt: "Pason Khans logo",
  },
  zh: {
    title: "坎大哈",
    description: "坎大哈是阿富汗第二大城市，也是事实上的首都，在阿富汗的历史与文化中占有重要地位。",
    alt: "帕森·汗标志",
  },
};

export default function KandaharArticle({ lang }: { lang: string }) {
  const text = copy[lang] || copy.en;
  const rtl = lang === "fa" || lang === "ps";

  return (
    <Layout>
      <Head>
        <title>{lang === "ps" ? `${text.title} - پاڅون خان` : lang === "fa" ? `${text.title} - پاسون خان` : `${text.title} - Pason Khan`}</title>
        <meta name="description" content={text.description} />
        <meta property="og:site_name" content={lang === "ps" ? "پاڅون خان" : lang === "fa" ? "پاسون خان" : "Pason Khan"} />
        <meta property="og:title" content={lang === "ps" ? `${text.title} - پاڅون خان` : lang === "fa" ? `${text.title} - پاسون خان` : `${text.title} - Pason Khan`} />
        <meta property="og:description" content={text.description} />
        <meta property="og:image" content="https://pasonkhan.com/Pason_Khan.svg" />
      </Head>
      <Container maxWidth="md">
        <Box component="main" dir={rtl ? "rtl" : "ltr"} sx={{ py: { xs: 5, md: 9 } }}>
          <Typography component="h1" variant="h2" sx={{ fontWeight: 700, mb: 2 }}>
            {text.title}
          </Typography>
          <Typography component="p" color="text.secondary" sx={{ maxWidth: 720, lineHeight: 1.9, mb: 4 }}>
            {text.description}
          </Typography>
          <Box
            component="img"
            src="/Pason_Khan.svg"
            alt={text.alt}
            sx={{ display: "block", width: "100%", maxWidth: 360, maxHeight: 260, objectFit: "contain", objectPosition: "left center" }}
          />
        </Box>
      </Container>
    </Layout>
  );
}

export function getStaticProps({ params }: { params: { lang: string } }) {
  return { props: { lang: params.lang } };
}

export function getStaticPaths() {
  const paths = Object.keys(travelCategorySlugs).map((lang) => ({
    params: {
      lang,
      slug: getTravelSlug(lang),
      entry: travelCategorySlugs[lang].places,
      place: placeSlugs[lang],
    },
  }));
  return { fallback: false, paths };
}
