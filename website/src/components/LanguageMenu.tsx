import React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import PopupState, { bindMenu, bindTrigger } from "material-ui-popup-state";
import Button from "@mui/material/Button";
import LanguageIcon from "@mui/icons-material/Translate";
import { useTranslation } from "react-i18next";
import i18n, { getLanguages, getLocalCaption } from "../i18n";
import { useTheme } from "@mui/material/styles";
import { useRouter } from "next/router";
import Link from "../Link";
import { getTravelSlug, travelSlugs, travelCategorySlugs, getCanonicalEntryId, getEntrySlug } from "../lib/sectionData";

export function LanguageMenu() {
  const { t } = useTranslation(undefined, { keyPrefix: "header" });
  const theme = useTheme();
  const router = useRouter();
  const { pathname, query, asPath } = router;
  const localizedSlugs: Record<string, Record<string, string>> = {
    en: { interests: "interests", projects: "projects" },
    fa: { interests: "علاقه‌مندی‌ها", projects: "پروژه‌ها" },
    ps: { interests: "لېوالتیاوې", projects: "پروژې" },
    no: { interests: "interesser", projects: "prosjekter" },
    zh: { interests: "兴趣", projects: "项目" },
  };
  const currentSlug = typeof query.slug === "string" ? query.slug : "";
  const routeType = Object.keys(localizedSlugs).map((language) => Object.keys(localizedSlugs[language]).find((key) => localizedSlugs[language][key] === currentSlug)).find(Boolean);
  const entrySlug = typeof query.entry === "string" ? query.entry : "";
  const isSectionDetail = Boolean(routeType && entrySlug);
  const isTravelEntry = Object.values(travelSlugs).includes(entrySlug);
  const isTravelRoute = Object.values(travelSlugs).includes(currentSlug);
  const categoryKey = Object.keys(travelCategorySlugs.en).find((key) => Object.values(travelCategorySlugs).some((map) => map[key as "countries" | "places"] === entrySlug));
  const travelDestination = (language: string) => getTravelSlug(language);
  const categoryDestination = (language: string) => categoryKey ? travelCategorySlugs[language]?.[categoryKey as "countries" | "places"] || travelCategorySlugs.en[categoryKey as "countries" | "places"] : entrySlug;
  const destination = (language: string) => routeType ? localizedSlugs[language][routeType] : currentSlug;
  const canonicalEntry = routeType && entrySlug ? getCanonicalEntryId(typeof query.lang === "string" ? query.lang : "en", entrySlug) : entrySlug;
  const destinationEntry = (language: string) => isTravelEntry ? getTravelSlug(language) : categoryKey ? categoryDestination(language) : routeType === "projects" ? getEntrySlug(language, canonicalEntry) : entrySlug;
  const placeSlugs: Record<string, string> = {
    en: "kandahar",
    fa: "قندهار",
    ps: "کندهار",
    no: "kandahar",
    zh: "坎大哈",
  };
  const placeSlug = typeof query.place === "string" ? query.place : "";
  const isPlaceArticle = isTravelRoute && categoryKey === "places" && Boolean(placeSlug);
  const destinationPlace = (language: string) => placeSlug ? (placeSlugs[language] || placeSlug) : "";
  const travelPath = (language: string) =>
    "/" + language + "/" + travelDestination(language) +
    (entrySlug ? "/" + categoryDestination(language) : "") +
    (isPlaceArticle ? "/" + destinationPlace(language) : "");

  return (
    <PopupState variant="popover">
      {(popupState) => (
        <React.Fragment>
          <Button
            {...bindTrigger(popupState)}
            variant="text"
            startIcon={<LanguageIcon fontSize="small" />}
            sx={{ color: theme.palette.text.primary, ml: 1 }}
            title={t("select_language")}
          >
            {getLocalCaption(i18n.language)}
          </Button>
          <Menu
            elevation={0}
            {...bindMenu(popupState)}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "center",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "center",
            }}
          >
            {getLanguages().map((lang: string) => (
              <Link
                key={lang}
                sx={{
                  textDecoration: "none",
                  color: theme.palette.text.primary,
                }}
                href={
                  routeType ? { pathname, query: { ...query, slug: destination(lang), ...(isSectionDetail ? { entry: destinationEntry(lang) } : {}) } } : isTravelRoute ? { pathname, query: { ...query, slug: travelDestination(lang), ...(entrySlug ? { entry: categoryDestination(lang) } : {}), ...(isPlaceArticle ? { place: destinationPlace(lang) } : {}) } } : { pathname, query }
                }
                as={routeType ? "/" + lang + "/" + destination(lang) + (isSectionDetail ? "/" + destinationEntry(lang) : "") : isTravelRoute ? travelPath(lang) : asPath}
                lang={lang}
                onClick={() => {
                  popupState.close();
                }}
              >
                <MenuItem selected={i18n.language === lang}>
                  {getLocalCaption(lang)}
                </MenuItem>
              </Link>
            ))}
          </Menu>
        </React.Fragment>
      )}
    </PopupState>
  );
}
