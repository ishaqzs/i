import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Box from "@mui/material/Box";

import { getGlyphCollection, getGlyphCollections } from "./glyphsLib";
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


const articleIntroductions: Record<string, (title: string) => string> = {
  arabic: (title) =>
    `${title} is a place name connected with the Badakhshan region. Badakhshan is known for its high mountain landscapes, valleys, rivers, and communities with rich local traditions. Exploring places such as ${title} is one way to learn about the region's geography and cultural diversity.`,
  gilak: (title) =>
    `“${title}” is an English idiom: a phrase whose meaning is different from the literal meaning of its individual words. Idioms are an important part of everyday conversation because they make language expressive and memorable. Learning when and how to use “${title}” can help you understand natural English.`,
  jawi: (title) =>
    `${title} is one of the Norwegian place names and destinations in this collection. Norway is known for its fjords, mountains, coastal communities, and distinctive northern landscapes. Learning about ${title} offers a starting point for exploring Norwegian geography and culture.`,
  kurdish: (title) =>
    `${title} is a food or dish in this collection of favourite foods. Food carries stories about family, hospitality, local ingredients, and traditions. Discovering how ${title} is prepared and enjoyed is a delicious way to learn about culinary cultures.`,
  pashtu: (title) =>
    `${title} is a language in this collection. Languages help people share knowledge, stories, identity, and culture. Learning where ${title} is spoken and how it relates to other languages is a useful first step toward understanding the world's linguistic diversity.`,
  persian: (title) =>
    `${title} is included in this collection about Kandahar and its surrounding region. Kandahar is one of Afghanistan's historic centres, with a long history, important trade routes, and a distinctive cultural life. This article is a starting point for learning about ${title} and its connection to the wider Kandahar area.`,
  urdu: (title) =>
    `${title} is a destination in this collection of favourite places. Every place has its own landscapes, people, history, and traditions. Exploring ${title} can inspire further learning about the region and the experiences that make it memorable.`,
};

const kandaharArticles: Record<string, string> = {
  Arghandab: "Arghandab is a district in Kandahar Province, northwest of Kandahar city. The Arghandab River flows through the area, supporting agriculture and well-known orchards. The district is an important part of the wider Kandahar region, whose history and everyday life are closely connected with farming, trade, and the surrounding landscape.",
  Dand: "Dand is a district in Kandahar Province, close to Kandahar city. Its communities and settlements form part of the wider urban and agricultural area around the provincial capital. Learning about Dand helps build a fuller picture of Kandahar beyond the city centre, including its neighbouring districts and local communities.",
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

  const handleGlyphClick = (g: string, index: number) => {
    const title = exampleWords[selectedCollection]?.[g] || g;
    const article =
      selectedCollection === "persian" && kandaharArticles[title]
        ? kandaharArticles[title]
        : articleIntroductions[selectedCollection]?.(title) ||
          `${title} is the subject of this article. Explore its background, meaning, and connection to the topic.`;
    dispatch(setText(`${title}\\n\\n${article}`));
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
              onClick={() => handleGlyphClick(g, index)}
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
