import Head from "next/head";
import { useTranslation } from "react-i18next";

import { Layout } from "../../../components/Layout";
import { Lab } from "../../../features/lab/Lab";
import { getLanguages, getLocalizedRoute } from "../../../i18n";

const LabPage = () => {
  const { t } = useTranslation(undefined, { keyPrefix: "lab" });
  return (
    <Layout disableFooter>
      <Head>
        <title>{t("vazirmatn_font_labratory")}</title>
      </Head>
      <Lab />
    </Layout>
  );
};

export default LabPage;

export async function getStaticProps({ params }: { params: { lang: string; slug: string } }) {
  const expectedSlug = getLocalizedRoute(params.lang, "projects");
  if (params.slug !== expectedSlug) {
    return { notFound: true };
  }

  return {
    props: { lang: params.lang, slug: params.slug },
  };
}

export function getStaticPaths() {
  return {
    fallback: false,
    paths: getLanguages().map((lang) => ({
      params: {
        lang,
        slug: getLocalizedRoute(lang, "projects"),
      },
    })),
  };
}
