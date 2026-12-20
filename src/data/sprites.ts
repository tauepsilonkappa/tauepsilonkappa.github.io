// Pixel art for the rush page. Each character is one pixel; see `palette`.
export const palette: Record<string, string> = {
  k: "#0d0d18",
  w: "#ffffff",
  c: "#8fd3f5",
  g: "#2f7d5b",
  h: "#5a3a2a",
  o: "#f28a1c",
  y: "#ffd500",
  l: "#fff3a0",
};

export const sprites = {
  coin: [
    "...kkkk...",
    "..kyyyyk..",
    ".kylyyyok.",
    ".kylkkyok.",
    ".kylkkyok.",
    ".kylkkyok.",
    ".kylkkyok.",
    ".kyyyyyok.",
    "..kyyook..",
    "...kkkk...",
  ],
  // A pine tree with snow on it
  tree: [
    "......kk......",
    ".....kwwk.....",
    "....kwwwwk....",
    "...kwwggwwk...",
    "..kkggggggkk..",
    "...kwwwwwwk...",
    "..kwwwggwwwk..",
    ".kkggggggggkk.",
    "..kwwwwwwwwk..",
    ".kwwwwggwwwwk.",
    "kggggggggggggk",
    "kkkkkkhhkkkkkk",
    ".....khhk.....",
    ".....kkkk.....",
  ],
};

export type Sprite = keyof typeof sprites;
