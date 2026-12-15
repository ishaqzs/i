import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Box from "@mui/material/Box";

import { createCombinationsText, getGlyphCollection, getGlyphCollections } from "./glyphsLib";
import { setText, setContentEditable, setSelectedCollection } from "./labSlice";
import { RootState } from "./reducers";
import { LabState } from "./labSlice";

// A short example word is shown beneath every letter. Less common letters use
// a clearly marked discovery prompt so the alphabet remains complete.
const letterWords: Record<string, string> = {
  "آ": "آسمان", "ا": "امید", "أ": "أمل", "إ": "إبداع", "ٱ": "ٱسم",
  "ب": "باب", "پ": "پروانه", "ت": "تفاح", "ٹ": "ٹماٹر", "ث": "ثوب",
  "ج": "جبل", "چ": "چتر", "ح": "حب", "خ": "خبز", "د": "درخت",
  "ڈ": "ڈبہ", "ذ": "ذهب", "ر": "ربيع", "ڑ": "ڑول", "ز": "زهرة",
  "ژ": "ژاله", "س": "سلام", "ش": "شمس", "ص": "صبر", "ض": "ضوء",
  "ط": "طريق", "ظ": "ظل", "ع": "عالم", "غ": "غيمة", "ف": "فراشة",
  "ڤ": "ڤيلا", "ق": "قمر", "ک": "کتاب", "ك": "كتاب", "گ": "گل",
  "ګ": "ګل", "ل": "ليل", "ڵ": "ڵەیلا", "م": "ماء", "ن": "نور",
  "ں": "نغمہ", "ڼ": "ڼښه", "و": "ورد", "ۆ": "ۆرد", "ۊ": "ۊ",
  "وو": "ووشە", "ه": "هلال", "ھ": "ھوا", "هـ": "هەور",
  "ة": "مدرسة", "ؤ": "ؤلّف", "ئ": "ئازادی", "ء": "سماء",
  "ي": "يد", "ى": "هدى", "ی": "یار", "ے": "یاد", "ێ": "ێوارە",
  "ڠ": "ڠاڠ", "ڽ": "ڽاڽي", "ݢ": "ݢاجه", "ڢ": "ڢ",
  "څ": "څراغ", "ځ": "ځنګل", "ړ": "ړنګ", "ږ": "ږلۍ",
  "ښ": "ښکلی", "ڼ": "ڼ", "ڪ": "ڪتاب", "لا": "لاعب",
};

export function GlyphPanel() {
  const theme = useTheme();
  const { t } = useTranslation(undefined, { keyPrefix: "lab" });
  const dispatch = useDispatch();
  const labState: LabState = useSelector(
    (state: RootState) => state.labReducer,
    (prev, next) => prev.selectedCollection === next.selectedCollection,
  );
  const { selectedCollection } = labState;
  const letters = getGlyphCollection(selectedCollection).letters;

  const handleGlyphClick = (g: string) => {
    dispatch(setText(createCombinationsText(getGlyphCollection(selectedCollection), g)));
    dispatch(setContentEditable(true));
  };

  return (
    <Box
      sx={{
        display: "inline-flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        overflowX: "auto",
        maxWidth: "100%",
        flexWrap: "wrap",
        mt: -0.5,
      }}
    >
      <Tabs
        value={selectedCollection}
        onChange={(event: React.SyntheticEvent, newValue: string) =>
          dispatch(setSelectedCollection(newValue))
        }
        variant="scrollable"
        textColor="inherit"
        indicatorColor="primary"
        scrollButtons="auto"
        sx={{ minHeight: "unset" }}
      >
        {Object.keys(getGlyphCollections()).map((collectionName: string) => (
          <Tab
            key={collectionName}
            label={t(collectionName)}
            value={collectionName}
            sx={{ minWidth: "unset", px: 2, minHeight: "unset" }}
          />
        ))}
      </Tabs>
      <Box
        sx={{
          overflowY: "auto",
          maxHeight: "220px",
          textAlign: "center",
          backgroundColor:
            theme.palette.mode === "light"
              ? "rgba(0, 0, 0, 0.04)"
              : "rgba(255, 255, 255, 0.08)",
          p: 1,
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            maxWidth: "lg",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 0.5,
          }}
        >
          {letters.map((g: string, index: number) => (
            <Box
              key={index}
              component="button"
              onClick={() => handleGlyphClick(g)}
              sx={{
                width: "64px",
                minHeight: "58px",
                p: 0.5,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.25,
                backgroundColor: "transparent",
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 1,
                color: theme.palette.text.primary,
                cursor: "pointer",
                "&:hover": { backgroundColor: theme.palette.action.selected },
              }}
            >
              <Box component="span" sx={{ fontSize: "21px", lineHeight: 1.2 }}>
                {g}
              </Box>
              <Box component="span" sx={{ fontSize: "11px", lineHeight: 1.2 }}>
                {letterWords[g] || "اكتشف"}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
