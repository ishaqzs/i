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

const exampleWords: Record<string, Record<string, string>> = {
  arabic: {
    A: "Afghan Pamir", B: "Baharak", C: "Chah Ab", D: "Darwaz", E: "Eshkashim",
    F: "Faizabad", G: "Gorno-Badakhshan", H: "Hindu Kush", I: "Ishkashim",
    J: "Jurm", K: "Kuran wa Munjan", L: "Lapis Lazuli", M: "Maimay",
    N: "Nusai", O: "Oxus", P: "Pamir", Q: "Qala Panja", R: "Ragh",
    S: "Shighnan", T: "Tagab", U: "Upper Wakhan", V: "Varduj", W: "Wakhan",
    X: "X is rare in local place names", Y: "Yamgan", Z: "Zebak",
  },
  gilak: {
    A: "A blessing in disguise", B: "Beat around the bush", C: "Call it a day",
    D: "Don't judge a book by its cover", E: "Every cloud has a silver lining",
    F: "Feel under the weather", G: "Get out of hand", H: "Hit the nail on the head",
    I: "In hot water", J: "Jump the gun", K: "Keep an eye on",
    L: "Let the cat out of the bag", M: "Make a long story short", N: "No pain, no gain",
    O: "On the same page", P: "Piece of cake", Q: "Quick as a flash",
    R: "Rain cats and dogs", S: "Spill the beans", T: "The best of both worlds",
    U: "Up in the air", V: "Variety is the spice of life", W: "When pigs fly",
    X: "X marks the spot", Y: "You can say that again", Z: "Zero in on",
  },
  jawi: {
    A: "Akershus", B: "Bergen", C: "Christiania", D: "Drammen", E: "Eidsvoll",
    F: "Flåm", G: "Geiranger", H: "Hardanger", I: "Innlandet", J: "Jotunheimen",
    K: "Kristiansand", L: "Lofoten", M: "Molde", N: "Nærøyfjord", O: "Oslo",
    P: "Preikestolen", Q: "Q is rare in Norwegian place names", R: "Røros",
    S: "Stavanger", T: "Tromsø", U: "Ulvik", V: "Voss", W: "Western Fjords",
    X: "X is rare in Norwegian place names", Y: "Ytre Oslofjord",
    Z: "Z is rare in Norwegian place names",
  },
  kurdish: {
    A: "Apple pie", B: "Biryani", C: "Chapli kebab", D: "Dumplings",
    E: "Eggplant stew", F: "Falafel", G: "Grilled fish", H: "Hummus",
    I: "Ice cream", J: "Jalebi", K: "Kabuli pulao", L: "Lamb kebab",
    M: "Mantu", N: "Naan", O: "Omelette", P: "Pasta", Q: "Qabili palaw",
    R: "Roast chicken", S: "Samosa", T: "Tikka masala", U: "Udon",
    V: "Vegetable soup", W: "Waffles", X: "Xiaolongbao", Y: "Yogurt",
    Z: "Zereshk polo",
  },
  pashtu: {
    A: "Arabic", B: "Bengali", C: "Chinese", D: "Dari", E: "English",
    F: "French", G: "German", H: "Hindi", I: "Italian", J: "Japanese",
    K: "Korean", L: "Latin", M: "Mandarin", N: "Norwegian", O: "Oromo",
    P: "Punjabi", Q: "Quechua", R: "Russian", S: "Spanish", T: "Turkish",
    U: "Urdu", V: "Vietnamese", W: "Welsh", X: "Xhosa", Y: "Yoruba", Z: "Zulu",
  },
  persian: {
    A: "Arghandab", B: "Baba Sahib", C: "Chilzina", D: "Dand", E: "Eidgah",
    F: "Fazalabad", G: "Ghorak", H: "Herat Gate", I: "Ibrahim Khalifa",
    J: "Jaldak", K: "Kandahar City", L: "Loya Wiala", M: "Maimana Road",
    N: "Nawabad", O: "Old City", P: "Panjwayi", Q: "Qala-e-Bost", R: "Reg",
    S: "Spin Boldak", T: "Takht-e-Pul", U: "Uruzgan Road", V: "Village of Vino",
    W: "Wesh", X: "X-ray Hospital", Y: "Yak Ling", Z: "Zarghun",
  },
  urdu: {
    A: "Amsterdam", B: "Barcelona", C: "Cappadocia", D: "Dubai", E: "Edinburgh",
    F: "Florence", G: "Granada", H: "Herat", I: "Istanbul", J: "Jaipur",
    K: "Kyoto", L: "London", M: "Mazar-i-Sharif", N: "New York", O: "Oslo",
    P: "Paris", Q: "Queenstown", R: "Rome", S: "Samarkand", T: "Tokyo",
    U: "Ubud", V: "Venice", W: "Wakhan", X: "Xi'an", Y: "Yogyakarta", Z: "Zurich",
  },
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
          maxHeight: "260px",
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
                width: "96px",
                minHeight: "72px",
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
              <Box component="span" sx={{ fontSize: "10px", lineHeight: 1.2, overflowWrap: "anywhere" }}>
                {exampleWords[selectedCollection]?.[g] || "Explore"}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
