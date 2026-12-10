import { useTheme } from "@mui/material/styles";
import Head from "next/head";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

export const Meta = () => {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useTranslation(undefined, { keyPrefix: "index" });
  const pathParts = router.asPath.split("?")[0].split("/").filter(Boolean);
  const firstPart = pathParts[0];
  const language = ["en", "no", "ps", "fa", "zh"].includes(firstPart)
    ? firstPart
    : "en";
  const isDefaultRoute = !firstPart;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://isakkhan.com/#person",
      "name": "Isak Khan",
      "alternateName": ["Isakkhan", "Khan Isak"],
      "jobTitle": ["Adventurer", "Entrepreneur"],
      "nationality": [
        { "@type": "Country", "name": "Afghanistan" },
        { "@type": "Country", "name": "Norway" }
      ],
      "url": "https://www.isakkhan.com/",
      "image": {
        "@type": "ImageObject",
        "url": "https://isakkhan.com/Isak_Khan.svg",
        "height": 675,
        "width": 1200,
        "creditText": "Isak Khan",
        "copyrightNotice": "© 2026 Isak Khan",
        "creator": { "@id": "https://isakkhan.com/#person" }
      },
      "knowsAbout": [
        "Adventure Travel",
        "Entrepreneurship",
        "Afghan Startups",
        "Wakhan Corridor",
        "Afghan Heritage"
      ],
      "sameAs": [
        "https://fb.com/IsakKhan.AF",
        "https://instagram.com/isak.khans",
        "https://tawpac.com",
        "https://zarghuna.com",
        "https://visitwakhan.com",
        "https://loykandahar.com"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://isakkhan.com/#website",
      "url": "https://www.isakkhan.com/",
      "name": "Isak Khan",
      "alternateName": ["Isakkhan", "Khan Isak"],
      "datePublished": "2024-06-22",
      "publisher": { "@id": "https://isakkhan.com/#person" }
    }
  ]
};
  return (
    <Head>
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
/>
      <meta name="theme-color" content={theme.palette.background.default} />
      <meta
        name="description"
        content={isDefaultRoute ? t("description") : t("description")}
      />
      <meta property="og:site_name" content={t("site_name")} />
      <meta
        property="og:locale"
        content={
          language === "zh"
            ? "zh_CN"
            : language === "ps"
            ? "ps"
            : language === "fa"
            ? "fa_IR"
            : language === "no"
            ? "nb_NO"
            : "en_US"
        }
      />
    </Head>
  );
};
