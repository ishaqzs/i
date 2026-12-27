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
const structuredDataByLanguage = {
  en: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://isakkhan.com/#person",
        "name": "Pason Khan",
        "alternateName": [
          "PasonKhan",
          "Khan Pason"
        ],
        "jobTitle": [
          "Explorer",
          "Entrepreneur"
        ],
        "nationality": [
          {
            "@type": "Country",
            "name": "Afghanistan"
          },
          {
            "@type": "Country",
            "name": "Norway"
          }
        ],
        "url": "https://www.isakkhan.com/",
        "image": {
          "@type": "ImageObject",
          "url": "https://isakkhan.com/Pason_Khan.svg",
          "height": 675,
          "width": 1200,
          "creditText": "Pason Khan",
          "copyrightNotice": "© 2026 Pason Khan",
          "creator": {
            "@id": "https://isakkhan.com/#person"
          }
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
        "name": "Pason Khan",
        "alternateName": [
          "PasonKhan",
          "Khan Pason"
        ],
        "inLanguage": "en",
        "datePublished": "2024-06-22",
        "publisher": {
          "@id": "https://isakkhan.com/#person"
        },
        "logo": {
          "@type": "ImageObject",
          "url": "https://isakkhan.com/Pason_Khan.svg",
          "height": 291,
          "width": 291,
          "creditText": "Pason Khan"
        }
      }
    ]
  },

 ps: {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://isakkhan.com/#person",
      "name": "پاسون خان",
      "alternateName": [
        "خان ټکۍاف",
        "خان.اف",
        "پاسون خان ټکۍکام",
        "پاسون خان کندهار"
      ],
"jobTitle": [
  "پلټونکی",
  "کارجوړ"
],
"nationality": [
        {
          "@type": "Country",
          "name": "افغانستان"
        },
        {
          "@type": "Country",
          "name": "ناروې"
        }
      ],
      "url": "https://www.isakkhan.com/",
      "image": {
        "@type": "ImageObject",
        "url": "https://isakkhan.com/Pason_Khan.svg",
        "height": 675,
        "width": 1200,
        "creditText": "پاسون خان",
        "copyrightNotice": "© 2026 Pason Khan",
        "creator": {
          "@id": "https://isakkhan.com/#person"
        }
      },
      "knowsAbout": [
        "Explorer",
        "Entrepreneur",
        "Afghan startups"
      ],
      "sameAs": [
        "https://fb.com/IsakKhan.af",
        "https://instagram.com/isak.khans"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.isakkhan.com/ps#website",
      "url": "https://www.isakkhan.com/ps",
      "name": "پاسون خان",
      "alternateName": [
        "خان ټکۍاف",
        "خان.اف",
        "پاسون خان ټکۍکام",
        "پاسون خان کندهار"
      ],
      "inLanguage": "ps",
      "datePublished": "2024-06-22",
      "publisher": {
        "@id": "https://isakkhan.com/#person"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://isakkhan.com/Pason_Khan.svg",
        "height": 291,
        "width": 291,
        "creditText": "پاسون خان"
      }
    }
  ]
},
fa: {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://isakkhan.com/#person",
      "name": "پاسون خان",
      "alternateName": [
        "پاسون خان",
        "Pason Khan"
      ],
     "jobTitle": [
       "کاوشگر",
      "کارآفرین"
    ],
      "nationality": [
        {
          "@type": "Country",
          "name": "افغانستان"
        },
        {
          "@type": "Country",
          "name": "نروژ"
        }
      ],
      "url": "https://www.isakkhan.com/",
      "image": {
        "@type": "ImageObject",
        "url": "https://isakkhan.com/Pason_Khan.svg",
        "height": 675,
        "width": 1200,
        "creditText": "پاسون خان",
        "copyrightNotice": "© 2026 Pason Khan",
        "creator": {
          "@id": "https://isakkhan.com/#person"
        }
      },
      "knowsAbout": [
        "سفرهای ماجراجویانه",
        "کارآفرینی",
        "استارتاپ‌های افغانستان",
        "دالان واخان",
        "میراث افغانستان"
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
      "@id": "https://www.isakkhan.com/fa#website",
      "url": "https://www.isakkhan.com/fa",
      "name": "پاسون خان",
      "alternateName": [
        "پاسون خان",
        "Pason Khan"
      ],
      "inLanguage": "fa",
      "datePublished": "2024-06-22",
      "publisher": {
        "@id": "https://isakkhan.com/#person"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://isakkhan.com/Pason_Khan.svg",
        "height": 291,
        "width": 291,
        "creditText": "پاسون خان"
      }
    }
  ]
},

no: {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://isakkhan.com/#person",
      "name": "Pason Khan",
      "alternateName": [
        "PasonKhan",
        "Khan Pason"
      ],
     "jobTitle": [
        "utforsker",
       "entreprenør"
     ],
      "nationality": [
        {
          "@type": "Country",
          "name": "Afghanistan"
        },
        {
          "@type": "Country",
          "name": "Norge"
        }
      ],
      "url": "https://www.isakkhan.com/",
      "image": {
        "@type": "ImageObject",
        "url": "https://isakkhan.com/Pason_Khan.svg",
        "height": 675,
        "width": 1200,
        "creditText": "Pason Khan",
        "copyrightNotice": "© 2026 Pason Khan",
        "creator": {
          "@id": "https://isakkhan.com/#person"
        }
      },
      "knowsAbout": [
        "Eventyrreiser",
        "Entreprenørskap",
        "Afghanske oppstartsbedrifter",
        "Wakhan-korridoren",
        "Afghansk kulturarv"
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
      "@id": "https://www.isakkhan.com/no#website",
      "url": "https://www.isakkhan.com/no",
      "name": "Pason Khan",
      "alternateName": [
        "PasonKhan",
        "Khan Pason"
      ],
      "inLanguage": "no",
      "datePublished": "2024-06-22",
      "publisher": {
        "@id": "https://isakkhan.com/#person"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://isakkhan.com/Pason_Khan.svg",
        "height": 291,
        "width": 291,
        "creditText": "Pason Khan"
      }
    }
  ]
},

zh: {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://isakkhan.com/#person",
      "name": "帕森·汗",
      "alternateName": [
        "帕森·汗",
        "Pason Khan"
      ],
 "jobTitle": [
 "探索者",
 "企业家"
 ],
      "nationality": [
        {
          "@type": "Country",
          "name": "阿富汗"
        },
        {
          "@type": "Country",
          "name": "挪威"
        }
      ],
      "url": "https://www.isakkhan.com/",
      "image": {
        "@type": "ImageObject",
        "url": "https://isakkhan.com/Pason_Khan.svg",
        "height": 675,
        "width": 1200,
        "creditText": "帕森·汗",
        "copyrightNotice": "© 2026 Pason Khan",
        "creator": {
          "@id": "https://isakkhan.com/#person"
        }
      },
      "knowsAbout": [
        "探索旅行",
        "创业",
        "阿富汗初创企业",
        "瓦罕走廊",
        "阿富汗文化遗产"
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
      "@id": "https://www.isakkhan.com/zh#website",
      "url": "https://www.isakkhan.com/zh",
      "name": "帕森·汗",
      "alternateName": [
        "帕森·汗",
        "Pason Khan"
      ],
      "inLanguage": "zh",
      "datePublished": "2024-06-22",
      "publisher": {
        "@id": "https://isakkhan.com/#person"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://isakkhan.com/Pason_Khan.svg",
        "height": 291,
        "width": 291,
        "creditText": "帕森·汗"
      }
    }
  ]
}
} as const;

const structuredData =
  structuredDataByLanguage[language as keyof typeof structuredDataByLanguage];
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
