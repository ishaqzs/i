import { useTheme } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import { useTranslation } from "react-i18next";
import NightIcon from "@mui/icons-material/DarkModeOutlined";
import DayIcon from "@mui/icons-material/LightModeOutlined";
import HomeIcon from "@mui/icons-material/HomeOutlined";
import DocIcon from "@mui/icons-material/MenuBookOutlined";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";

import Link from "../Link";
import { LanguageMenu } from "./LanguageMenu";
import { useToggleTheme } from "../ToggleThemeContext";

export const Header = () => {
  const { t, i18n } = useTranslation(undefined, {keyPrefix: ''});
  const theme = useTheme();
  const toggleTheme = useToggleTheme();
  const slugs: Record<string, string> = { en: 'kandahar', fa: 'قندهار', ps: 'کندهار', no: 'kandahar', zh: '坎大哈' };
  const currentLanguage = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
  const kandaharPath = `/${slugs[currentLanguage] || slugs.en}`;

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
          <IconButton
            size="large"
            sx={{ color: theme.palette.text.primary }}
            title={t("home")}
          >
            <HomeIcon fontSize="small" />
          </IconButton>
        </Link>
        <Link href="/docs">
          <IconButton
            size="large"
            sx={{ color: theme.palette.text.primary }}
            title={t("docs")}
          >
            <DocIcon fontSize="small" />
          </IconButton>
        </Link>
        <Link href={kandaharPath}>
          <IconButton
            size="large"
            sx={{ color: theme.palette.text.primary }}
            title={t("header.kandahar")}
          >
            <svg
              width="20"
              height="20"
              viewBox="161 64 73 75"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M1960 1511c0-4-26-14-57-20-75-15-132-47-156-89-11-18-17-35-14-38 3-3 22-1 44 5 21 6 126 11 236 11 108 0 197 4 197 9 0 38-94 93-182 105-27 4-48 11-48 17 0 5-4 9-10 9-5 0-10-4-10-9zm-70-152c-67-3-133-14-182-29-68-20-78-26-78-47 0-12 2-23 4-23 3 0 47 11 98 25 87 23 108 25 336 25l242 0 0 31 0 31-157-4c-87-2-205-6-263-9zm101-66l-154-4 5-249c4-144 2-250-3-250-5 0-9 12-9 28 0 58-13 467-15 469-1 2-26-4-56-12-30-8-70-20-89-25l-36-10 4-225c4-202 3-225-12-225-9 0-16-6-16-12 0-10 76-12 362-7 200 3 365 6 367 7 2 1-1 8-7 15-5 7-13 118-17 260l-7 247-82-2c-44-1-150-4-235-5zm-13-236c6-7 12-66 13-137l1-125-43 0-44 0-3 124c-1 69 0 131 2 138 7 17 60 17 74 0zm136 5c3-5 6-67 7-138l1-129-46-3-46-3 0 134c0 73 3 137 7 140 9 10 71 9 77-1zm139-120c5-68 6-130 3-138-3-9-20-14-44-14l-39 0-7 77c-9 115-7 178 6 191 7 7 26 12 43 10l30-3 8-123zm-459 96c3-13 6-74 6-135 0-104-2-113-19-113-17 0-19 12-26 120-5 89-4 125 5 135 17 21 27 19 34-7zm-54-135c0-94-3-113-15-113-12 0-15 20-15 118 0 65 3 122 7 125 16 16 23-25 23-130zm-48-3c2-83 0-110-9-110-9 0-13 17-14 48-1 26-3 67-4 92-2 53 3 80 15 80 5 0 10-50 12-110z"
                transform="translate(0,216) scale(0.1,-0.1)"
              />
            </svg>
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
