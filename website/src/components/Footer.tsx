import Box from "@mui/material/Box";
import { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const instagramLink = document.querySelector(
      'a[href="https://instagram.com/thepasonkhan"]',
    );
    const instagramContainer = instagramLink?.parentElement;
    const footer = footerRef.current;

    if (instagramContainer && footer && instagramContainer.parentElement !== footer) {
      footer.prepend(instagramContainer);
    }
  }, []);

  return (
    <Box
      ref={footerRef}
      sx={(theme: Theme) => ({
        px: 1,
        pt: 1.7,
        pb: 1,
        mt: 2,
        borderTop: `1px solid ${theme.palette.divider}`, 
        width: "80%", 
        mx: "auto",
        backgroundColor: theme.palette.background.paper,
      })}
    >
      <Typography variant="body2" color="textSecondary" align="center">
        {t("footer.copyright")}
      </Typography>
    </Box>
  );
}
