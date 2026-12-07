import Box from "@mui/material/Box";
import { Theme } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();

  return (
    <Box
      sx={(theme: Theme) => ({
        px: 1,
        width: "80%",
        mx: "auto",
        py: 1,
        mt: 2,
        backgroundColor: theme.palette.background.paper,
      })}
    >
      <Typography variant="body2" color="textSecondary" align="center">
        {t("footer.copyright")}
      </Typography>
    </Box>
  );
}
