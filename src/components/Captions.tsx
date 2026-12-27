import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { brand, ramp } from "../brand";
import { CAPTION_PAGES } from "../data/scriptData";

// Smooth rounded dark plum outline around Noto Sans Bold letters (no stroke-miter spikes)
const OUTLINE_SHADOW = [
  "0 -4px 0 #240A33",
  "3px -3px 0 #240A33",
  "4px 0 0 #240A33",
  "3px 3px 0 #240A33",
  "0 4px 0 #240A33",
  "-3px 3px 0 #240A33",
  "-4px 0 0 #240A33",
  "-3px -3px 0 #240A33",
  "0 -2px 0 #240A33",
  "2px 0 0 #240A33",
  "0 2px 0 #240A33",
  "-2px 0 0 #240A33",
  "0 8px 22px rgba(14, 3, 24, 0.88)",
].join(", ");

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;

  const page = CAPTION_PAGES.find((p) => ms >= p.startMs && ms < p.endMs);
  if (!page) return null;

  const pageStartF = Math.round((page.startMs / 1000) * fps);
  const pageEndF = Math.round((page.endMs / 1000) * fps);
  const fadeIn = ramp(frame, pageStartF, pageStartF + 3);
  const fadeOut = page.phraseIndex >= 45 ? 1 - ramp(frame, pageEndF - 8, pageEndF) : 1;

  // Keep final two captions neatly inside the open starry top sky of cartao-final.png (y < 290)
  const topPx = page.phraseIndex >= 45 ? 105 : 122;

  // Cumulative word-by-word: render words already reached (ms >= w.startMs)
  const visibleWords = page.words.filter((w) => ms >= w.startMs);
  if (visibleWords.length === 0) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 68,
          top: topPx,
          display: "flex",
          justifyContent: "center",
          opacity: fadeIn * fadeOut,
        }}
      >
        <div
          style={{
            maxWidth: 944,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "baseline",
            columnGap: 15,
            rowGap: 6,
            textAlign: "center",
            fontFamily: brand.sans,
            fontWeight: 700,
            fontSize: 54,
            lineHeight: 1.24,
            letterSpacing: "-0.01em",
          }}
        >
          {visibleWords.map((w, i) => {
            const active = ms >= w.startMs && ms < w.endMs;
            const wStartF = Math.round((w.startMs / 1000) * fps);
            const wPop = ramp(frame, wStartF, wStartF + 3);
            const wScale = active
              ? interpolate(wPop, [0, 1], [0.94, 1.04])
              : 1;
            const wY = interpolate(wPop, [0, 1], [8, 0]);
            return (
              <span
                key={`${page.startMs}-${i}`}
                style={{
                  display: "inline-block",
                  color: active ? brand.pink : brand.text,
                  opacity: wPop,
                  transform: `translateY(${wY}px) scale(${wScale})`,
                  textShadow: active
                    ? `${OUTLINE_SHADOW}, 0 0 22px rgba(232, 167, 216, 0.45)`
                    : OUTLINE_SHADOW,
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
