import Head from "next/head";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useTranslation } from "react-i18next";
import Button from "@mui/material/Button";

import { Layout } from "../../components/Layout";
import { HeroTitle } from "../../components/HeroTitle";

export function IndexLayout() {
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
          role="separator"
          sx={{
            width: "100%",
            maxWidth: "md",
            height: "1px",
            bgcolor: "#000",
            my: 2,
          }}
        />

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
          >
            Instagram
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
          <a href="https://rastikerdar.github.io/sahel-font/" target="_blank">ساحل</a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/parastoo-font/" target="_blank">پرستو</a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/samim-font/" target="_blank">صمیم</a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/tanha-font/" target="_blank">تنها</a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/gandom-font/" target="_blank">گندم</a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/shabnam-font/" target="_blank">شبنم</a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/nahid-font/" target="_blank">ناهید</a>
          ،&nbsp;
          <a href="https://rastikerdar.github.io/vazir-code-font/" target="_blank">وزیرکد</a>
          <br />
          {t("from_other_designers")}:&nbsp;
          <a href="http://libre.font-store.ir/NikaFont/" target="_blank">نیکا</a>
          ،&nbsp;
          <a href="https://aminabedi68.github.io/Estedad/" target="_blank">استعداد</a>
          ،&nbsp;
          <a href="https://pfont.github.io/" target="_blank">پی‌فونت</a>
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
