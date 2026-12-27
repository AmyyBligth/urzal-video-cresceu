import { continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const W = 1080;
export const H = 1920;
export const FPS = 30;
export const DURATION_S = 149.81;
export const TOTAL_FRAMES = Math.round(DURATION_S * FPS); // 4494 frames (~2:30)

export const brand = {
  plumDark: "#190726",
  plumMid: "#2A0F3E",
  outlinePlum: "#240A33",
  pink: "#E8A7D8",
  pinkBright: "#F29CD8",
  magenta: "#8E2866",
  magentaGlow: "rgba(196, 69, 146, 0.28)",
  gold: "#F5C469",
  goldGlow: "rgba(245, 196, 105, 0.26)",
  cream: "#FFF8F2",
  text: "#FFFFFF",
  textSoft: "rgba(255, 248, 242, 0.88)",
  sans: "'Noto Sans', sans-serif",
  serif: "'Noto Serif', serif",
};

export const springs = {
  snappy: { damping: 14, stiffness: 130 },
  settle: { damping: 200 },
  gentle: { damping: 26, stiffness: 80 },
};

export const msToFrame = (ms: number) => Math.round((ms / 1000) * FPS);
export const secToFrame = (s: number) => Math.round(s * FPS);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const ramp = (f: number, a: number, b: number) =>
  b <= a ? (f >= b ? 1 : 0) : interpolate(f, [a, b], [0, 1], clamp);

export const lerp = (t: number, a: number, b: number) => a + (b - a) * t;

export const useSpringAt = () => {
  const { fps } = useVideoConfig();
  return (f: number, at: number, cfg: object = springs.settle) =>
    spring({ frame: Math.max(0, f - at), fps, config: cfg });
};

export const useAbs = (start: number) => useCurrentFrame() + start;

const FACES: [string, string, string][] = [
  ["Noto Sans", "fonts/NotoSans-Regular.ttf", "400"],
  ["Noto Sans", "fonts/NotoSans-SemiBold.ttf", "600"],
  ["Noto Sans", "fonts/NotoSans-Bold.ttf", "700"],
  ["Noto Sans", "fonts/NotoSans-ExtraBold.ttf", "800"],
  ["Noto Serif", "fonts/NotoSerif-SemiBold.ttf", "600"],
  ["Noto Serif", "fonts/NotoSerif-Bold.ttf", "700"],
];

let fontsLoaded = false;
export const loadFonts = () => {
  if (fontsLoaded || typeof document === "undefined") return;
  fontsLoaded = true;
  const h = delayRender("urzal-fonts");
  Promise.all(
    FACES.map(([family, path, weight]) =>
      new FontFace(family, `url(${staticFile(path)})`, { weight })
        .load()
        .then((face) => document.fonts.add(face)),
    ),
  )
    .then(() => continueRender(h))
    .catch((err) => {
      console.error("Font load error:", err);
      continueRender(h);
    });
};
