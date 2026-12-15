import Head from "next/head";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { remark } from "remark";
import remarkRehype from "remark-rehype";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";

import { getDocBySlug, getDocSlugs } from "../../../lib/api";
import { getLanguages } from "../../../i18n";
import { Layout } from "../../../components/Layout";

type PageProps = {
  lang: string;
  title: string;
  contentHtml: string;
};

const DocPage = ({ title, contentHtml }: PageProps) => (
  <Layout>
    <Head>
      <title>{title}</title>
    </Head>
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        px: 2,
        py: 3,
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 900 }}>
        <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
          {title}
        </Typography>
        <Box
          component="article"
          sx={{
            "& img": { maxWidth: "100%", height: "auto" },
            "& pre": { overflowX: "auto", p: 2 },
            "& table": { display: "block", overflowX: "auto", maxWidth: "100%" },
          }}
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </Box>
    </Box>
  </Layout>
);

export default DocPage;

export async function getStaticProps({
  params,
}: {
  params: { lang: string; slug: string };
}) {
  const doc = getDocBySlug(params.slug, ["title", "content"]);
  const processedContent = await remark()
    .use(remarkRehype)
    .use(rehypeSanitize)
    .use(rehypeStringify)
    .process(doc.content);

  return {
    props: {
      lang: params.lang,
      title: doc.title,
      contentHtml: processedContent.toString(),
    },
  };
}

export function getStaticPaths() {
  const slugs = getDocSlugs().map((fileName) =>
    fileName.replace(/\\.md$/, ""),
  );

  return {
    fallback: false,
    paths: getLanguages().flatMap((lang) =>
      slugs.map((slug) => ({ params: { lang, slug } })),
    ),
  };
}
