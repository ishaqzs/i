import Head from "next/head";
import { useTheme } from "@mui/material/styles";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";
import DocIcon from "@mui/icons-material/MenuBookOutlined";
import LabIcon from "@mui/icons-material/ScienceOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";

import { Layout } from "../../components/Layout";
import Link from "../../Link";
import { HeroTitle } from "../../components/HeroTitle";

export function IndexLayout() {
  const theme = useTheme();
  const { t } = useTranslation(undefined, { keyPrefix: "index" });

  return (
    <>
      <Box
        sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        <Grid
          container
          mt={1}
          mb={0}
          px={2}
          wrap="wrap"
          maxWidth="md"
          alignItems="center"
          rowGap={2}
        >
          <Grid item lg={6} md={6} xs={12}>
            <Box
              my={0}
              sx={{
                mb: 0,
                "@media (max-width: 480px)": { mb: 0 },
                textAlign: "center",
              }}
            >
              <HeroTitle />
              <Typography
                variant="h5"
                component="h2"
                gutterBottom
                sx={{ fontWeight: "200" }}
              >
                {t("hero_tail")}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth="md" px={2}>
          {t("font_description")}
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: 1,
            flexWrap: "wrap",
            justifyContent: "center",
            my: 2,
          }}
        >
          <Link href="/docs">
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<DocIcon fontSize="small" />}
              size="large"
              sx={{ color: theme.palette.text.primary }}
            >
              {t("docs")}
            </Button>
          </Link>
          <Link href="/lab">
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<LabIcon fontSize="small" />}
              size="large"
              sx={{ color: theme.palette.text.primary }}
            >
              {t("lab")}
            </Button>
          </Link>
          <Link href="https://github.com/rastikerdar/vazirmatn" noLinkStyle>
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<GitHubIcon fontSize="small" />}
              size="large"
              sx={{ color: theme.palette.text.primary }}
            >
              {t("github")}
            </Button>
          </Link>
        </Box>
        <Box sx={{ mt: 0, mb: 2 }}>
          <Button
            component="a"
            href="https://instagram.com/isak.khans"
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            size="large"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              px: 2,
              py: 0.75,
              minWidth: "auto",
              backgroundColor: "#fff",
              borderColor: "#000",
              color: "#000",
              "&:hover": {
                backgroundColor: "#f5f5f5",
                borderColor: "#000",
              },
            }}
            startIcon={
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ display: "block", flexShrink: 0 }}
              >
                <defs>
                  <linearGradient
                    id="ig-gradient"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#fced77" />
                    <stop offset="30%" stopColor="#f58529" />
                    <stop offset="60%" stopColor="#dd2a7b" />
                    <stop offset="85%" stopColor="#8134af" />
                    <stop offset="100%" stopColor="#515bd4" />
                  </linearGradient>
                </defs>
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="5"
                  ry="5"
                  stroke="url(#ig-gradient)"
                />
                <path
                  d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                  stroke="url(#ig-gradient)"
                />
                <line
                  x1="17.5"
                  y1="6.5"
                  x2="17.51"
                  y2="6.5"
                  stroke="url(#ig-gradient)"
                />
              </svg>
            }
          >
            <svg
              height="18"
              viewBox="0 0 148.35786 32.804337"
              fill="currentColor"
              version="1.1"
              role="img"
              aria-label="Instagram"
              style={{ display: "block", flexShrink: 0, color: "#000" }}
            >
              <g transform="translate(-31.473932,-131.96664)">
                <path d="m 35.129522,131.96664 -3.65559,0.82734 v 23.26938 h 3.65559 z m 42.220162,1.48673 -0.08992,0.0191 -3.353283,0.73639 v 4.34754 H 70.2912 v 3.18585 h 3.615284 v 10.20093 c [...]" />
              </g>
            </svg>
          </Button>
        </Box>
        <Box
          maxWidth="md"
          sx={{
            width: "100%",
            p: 2,
            textAlign: "center",
            wordWrap: "break-word",
            fontSize: "0.8rem",
          }}
        >
          {t("other_free_fonts")}:&nbsp;
          <a href="https://rastikerdar.github.io/sahel-font/" target="_blank">
            ساحل
          </a>
          ،&nbsp;
          <a
            href="https://rastikerdar.github.io/parastoo-font/"
            target="_blank"
          >
            پرستو
          </a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/samim-font/" target="_blank">
            صمیم
          </a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/tanha-font/" target="_blank">
            تنها
          </a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/gandom-font/" target="_blank">
            گندم
          </a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/shabnam-font/" target="_blank">
            شبنم
          </a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/nahid-font/" target="_blank">
            ناهید
          </a>
          ،&nbsp;
          <a
            href="https://rastikerdar.github.io/vazir-code-font/"
            target="_blank"
          >
            وزیرکد
          </a>
          <br />
          {t("from_other_designers")}:&nbsp;
          <a href="http://libre.font-store.ir/NikaFont/" target="_blank">
            نیکا
          </a>
          ،&nbsp;
          <a href="https://aminabedi68.github.io/Estedad/" target="_blank">
            استعداد
          </a>
          ،&nbsp;
          <a href="https://pfont.github.io/" target="_blank">
            پی‌فونت
          </a>
        </Box>
      </Box>
    </>
  );
}

const Index = () => {
  const { t } = useTranslation(undefined, { keyPrefix: "index" });

  return (
    <Layout>
      <Head>
        <title>{t("site_title")}</title>
      </Head>
      <IndexLayout />
    </Layout>
  );
};

export default Index;

export { getStaticProps, getStaticPaths } from "../../lib/getStatic";
