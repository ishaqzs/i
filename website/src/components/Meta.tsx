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
        "@id": "https://pasonkhan.com/#person",
        "name": "Pason Khan",
        "alternateName": [
          "PasonKhan",
          "Khan Pason",
          "پاڅون خان",
          "帕森·汗",
          "پاسون خان"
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
        "url": "https://pasonkhan.com/",
        "image": {
          "@type": "ImageObject",
          "url": "https://pasonkhan.com/Pason_Khan.svg",
          "height": 675,
          "width": 1200,
          "creditText": "Pason Khan",
          "copyrightNotice": "© 2026 Pason Khan",
          "creator": {
            "@id": "https://pasonkhan.com/#person"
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
          "https://fb.com/thepasonkhan",
          "https://instagram.com/thepasonkhan",
          "https://tawpac.com",
          "https://zarghuna.com",
          "https://visitwakhan.com",
          "https://loykandahar.com"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://pasonkhan.com/#website",
        "url": "https://pasonkhan.com/",
        "name": "Pason Khan",
        "alternateName": [
          "PasonKhan",
          "Khan Pason",
          "پاڅون خان",
          "帕森·汗",
          "پاسون خان"
        ],
        "inLanguage": "en",
        "datePublished": "2024-06-22",
        "publisher": {
          "@id": "https://pasonkhan.com/#person"
        },
        "logo": {
          "@type": "ImageObject",
          "url": "https://pasonkhan.com/Pason_Khan.svg",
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
      "@id": "https://pasonkhan.com/#person",
      "name": "پاڅون خان",
      "alternateName": [
        "خان ټکۍاف",
        "خان.اف",
        "پاڅون خان ټکۍکام",
        "پاڅون خان کندهار"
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
      "url": "https://pasonkhan.com/",
      "image": {
        "@type": "ImageObject",
        "url": "https://pasonkhan.com/Pason_Khan.svg",
        "height": 675,
        "width": 1200,
        "creditText": "پاڅون خان",
        "copyrightNotice": "© 2026 Pason Khan",
        "creator": {
          "@id": "https://pasonkhan.com/#person"
        }
      },
      "knowsAbout": [
        "Explorer",
        "Entrepreneur",
        "Afghan startups"
      ],
      "sameAs": [
        "https://fb.com/thepasonkhan",
        "https://instagram.com/thepasonkhan"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://pasonkhan.com/ps#website",
      "url": "https://pasonkhan.com/ps",
      "name": "پاڅون خان",
      "alternateName": [
        "خان ټکۍاف",
        "خان.اف",
        "پاڅون خان ټکۍکام",
        "پاڅون خان کندهار"
      ],
      "inLanguage": "ps",
      "datePublished": "2024-06-22",
      "publisher": {
        "@id": "https://pasonkhan.com/#person"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://pasonkhan.com/Pason_Khan.svg",
        "height": 291,
        "width": 291,
        "creditText": "پاڅون خان"
      }
    }
  ]
},
fa: {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://pasonkhan.com/#person",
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
      "url": "https://pasonkhan.com/",
      "image": {
        "@type": "ImageObject",
        "url": "https://pasonkhan.com/Pason_Khan.svg",
        "height": 675,
        "width": 1200,
        "creditText": "پاسون خان",
        "copyrightNotice": "© 2026 Pason Khan",
        "creator": {
          "@id": "https://pasonkhan.com/#person"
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
        "https://fb.com/thepasonkhan",
        "https://instagram.com/thepasonkhan",
        "https://tawpac.com",
        "https://zarghuna.com",
        "https://visitwakhan.com",
        "https://loykandahar.com"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://pasonkhan.com/fa#website",
      "url": "https://pasonkhan.com/fa",
      "name": "پاسون خان",
      "alternateName": [
        "پاسون خان",
        "Pason Khan"
      ],
      "inLanguage": "fa",
      "datePublished": "2024-06-22",
      "publisher": {
        "@id": "https://pasonkhan.com/#person"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://pasonkhan.com/Pason_Khan.svg",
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
      "@id": "https://pasonkhan.com/#person",
      "name": "Pason Khan",
      "alternateName": [
        "PasonKhan",
        "Khan Pason",
        "پاڅون خان",
        "帕森·汗",
        "پاسون خان"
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
      "url": "https://pasonkhan.com/",
      "image": {
        "@type": "ImageObject",
        "url": "https://pasonkhan.com/Pason_Khan.svg",
        "height": 675,
        "width": 1200,
        "creditText": "Pason Khan",
        "copyrightNotice": "© 2026 Pason Khan",
        "creator": {
          "@id": "https://pasonkhan.com/#person"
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
        "https://fb.com/thepasonkhan",
        "https://instagram.com/thepasonkhan",
        "https://tawpac.com",
        "https://zarghuna.com",
        "https://visitwakhan.com",
        "https://loykandahar.com"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://pasonkhan.com/no#website",
      "url": "https://pasonkhan.com/no",
      "name": "Pason Khan",
      "alternateName": [
        "PasonKhan",
        "Khan Pason",
        "پاڅون خان",
        "帕森·汗",
        "پاسون خان"
      ],
      "inLanguage": "no",
      "datePublished": "2024-06-22",
      "publisher": {
        "@id": "https://pasonkhan.com/#person"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://pasonkhan.com/Pason_Khan.svg",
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
      "@id": "https://pasonkhan.com/#person",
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
      "url": "https://pasonkhan.com/",
      "image": {
        "@type": "ImageObject",
        "url": "https://pasonkhan.com/Pason_Khan.svg",
        "height": 675,
        "width": 1200,
        "creditText": "帕森·汗",
        "copyrightNotice": "© 2026 Pason Khan",
        "creator": {
          "@id": "https://pasonkhan.com/#person"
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
        "https://fb.com/thepasonkhan",
        "https://instagram.com/thepasonkhan",
        "https://tawpac.com",
        "https://zarghuna.com",
        "https://visitwakhan.com",
        "https://loykandahar.com"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://pasonkhan.com/zh#website",
      "url": "https://pasonkhan.com/zh",
      "name": "帕森·汗",
      "alternateName": [
        "帕森·汗",
        "Pason Khan"
      ],
      "inLanguage": "zh",
      "datePublished": "2024-06-22",
      "publisher": {
        "@id": "https://pasonkhan.com/#person"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://pasonkhan.com/Pason_Khan.svg",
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
      <meta property="og:site_name" content={language === "fa" ? "پاسون خان" : language === "ps" ? "پاڅون خان" : language === "zh" ? "帕森·汗" : "Pason Khan"} />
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
