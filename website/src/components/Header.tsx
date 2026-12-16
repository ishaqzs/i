import { useTheme } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import { useTranslation } from "react-i18next";
import NightIcon from "@mui/icons-material/DarkModeOutlined";
import DayIcon from "@mui/icons-material/LightModeOutlined";
import HomeIcon from "@mui/icons-material/HomeOutlined";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import WorkIcon from "@mui/icons-material/WorkOutline";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";

import Link from "../Link";
import { LanguageMenu } from "./LanguageMenu";
import { useToggleTheme } from "../ToggleThemeContext";

export const Header = () => {
  const { t, i18n } = useTranslation(undefined, {keyPrefix: ''});
  const theme = useTheme();
  const toggleTheme = useToggleTheme();
  const lang = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const sectionSlugs: Record<string, { travel: string; projects: string }> = {
    en: { travel: "travel", projects: "projects" },
    fa: { travel: "سفر", projects: "پروژه‌ها" },
    ps: { travel: "سفر", projects: "پروژې" },
    no: { travel: "reise", projects: "prosjekter" },
    zh: { travel: "旅行", projects: "项目" },
  };


  return (
    <AppBar
      sx={{
        backgroundColor: theme.palette.background.default,
        backgroundImage: "none",
        boxShadow: "none",
        borderBottomColor: theme.palette.divider,
        top: "0 !important",
      }}
      position="sticky"
      elevation={0}
    >
      <Toolbar
        sx={{
          justifyContent: "center",
          gap: 1,
        }}
      >
        <Link href={"/"}>
          <IconButton size="large" sx={{ color: theme.palette.text.primary }} title={t("header.home")}>
            <HomeIcon fontSize="small" />
          </IconButton>
        </Link>
        <Link href={"/" + (sectionSlugs[lang] || sectionSlugs.en).travel}>
          <IconButton size="large" sx={{ color: theme.palette.text.primary }} title="Travel">
            <FlightTakeoffIcon fontSize="small" />
          </IconButton>
        </Link>
        <Link href={"/" + (sectionSlugs[lang] || sectionSlugs.en).projects}>
          <IconButton size="large" sx={{ color: theme.palette.text.primary }} title={t("header.projects")}>
            <WorkIcon fontSize="small" />
          </IconButton>
        </Link>
        <IconButton
          onClick={() => toggleTheme()}
          size="large"
          sx={{ color: theme.palette.text.primary }}
          title={
            theme.palette.mode === "light" ? t("night_mode") : t("day_mode")
          }
        >
          {theme.palette.mode === "light" && <NightIcon fontSize="small" />}
          {theme.palette.mode === "dark" && <DayIcon fontSize="small" />}
        </IconButton>
        <LanguageMenu />
      </Toolbar>
    </AppBar>
  );
};
