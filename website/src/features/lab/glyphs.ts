export type GlyphCollection = {
  letters: Array<string>;
  numbers: Array<string>;
  signs: Array<string>;
};

export type GlyphCollections = {
  [key: string]: GlyphCollection;
};

const englishAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const glyphCollections: GlyphCollections = {
  persian: { letters: [...englishAlphabet], numbers: [], signs: [] },
  arabic: { letters: [...englishAlphabet], numbers: [], signs: [] },
  urdu: { letters: [...englishAlphabet], numbers: [], signs: [] },
  kurdish: { letters: [...englishAlphabet], numbers: [], signs: [] },
  gilak: { letters: [...englishAlphabet], numbers: [], signs: [] },
  pashtu: { letters: [...englishAlphabet], numbers: [], signs: [] },
  jawi: { letters: [...englishAlphabet], numbers: [], signs: [] },
} as const;

export const marks = "ّ َ ِ ُ ً ٍ ٌ ْ ٓ ٰ ‌ ٔ".split(" ");
