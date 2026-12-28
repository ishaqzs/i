import Head from "next/head";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "../Link";
import { Layout } from "./Layout";
import { getEntrySlug } from "../lib/sectionData";

const pasonNames: Record<string, string> = { en: "Pason Khan", fa: "پاسون خان", ps: "پاڅون خان", no: "Pason Khan", zh: "帕森·汗" };
type Item = { id: string; title: string; summary: string; image: string; date?: string };
type Props = { title: string; lang: string; slug: string; items: Item[]; rtl?: boolean };

export const SectionFeed = ({ title, lang, slug, items, rtl = false }: Props) => (
  <Layout>
    <Head>
      <title>{lang === "fa" ? `${title} - پاسون خان` : lang === "ps" ? `${title} - پاڅون خان` : `${title} - Pason Khan`}</title>
      <meta name="description" content={lang === "fa" ? `${title} از پاسون خان` : lang === "ps" ? title : `${title} of Pason Khan`} />
      <meta property="og:site_name" content={lang === "fa" ? "پاسون خان" : lang === "ps" ? "پاڅون خان" : "Pason Khan"} />
      <meta property="og:title" content={lang === "fa" ? `${title} - پاسون خان` : lang === "ps" ? `${title} - پاڅون خان` : `${title} - Pason Khan`} />
    </Head>
    <Container maxWidth="md">
      <Box component="main" dir={rtl ? "rtl" : "ltr"} sx={{ py: { xs: 4, md: 7 } }}>
        <Typography component="h1" variant="h3" sx={{ fontWeight: 700, mb: 3 }}>{title}</Typography>
        {items.map((item) => (
          <Link key={item.id} href={`/${slug}/${getEntrySlug(lang, item.id)}`} lang={lang} underline="none" sx={{ color: "inherit", display: "flex", flexDirection: rtl ? "row-reverse" : "row", alignItems: "center", gap: 2, py: 2, borderBottom: 1, borderColor: "divider", "&:hover h2": { textDecoration: "underline" } }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                <Box component="img" src="/Pason_Khan.svg" alt="Pason Khan" sx={{ width: 20, height: 20, objectFit: "contain", borderRadius: "50%" }} />
                <Typography variant="caption" color="text.secondary">{pasonNames[lang] || pasonNames.en}</Typography>
              </Box>
              <Typography component="h2" variant="h6" sx={{ fontWeight: 650, mb: 0.5 }}>{item.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>{item.summary}</Typography>
              {item.date && <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>{item.date}</Typography>}
            </Box>
            <Box component="img" src={item.image} alt="" sx={{ width: { xs: 104, sm: 148 }, height: { xs: 82, sm: 108 }, objectFit: "cover", borderRadius: 1, flexShrink: 0, backgroundColor: "action.hover" }} />
          </Link>
        ))}
      </Box>
    </Container>
  </Layout>
);
