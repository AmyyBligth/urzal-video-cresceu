import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { brand, lerp, ramp, springs, useSpringAt } from "../brand";

export const STICKER_DIMS: Record<string, [number, number]> = {
  "adesivos/amity-rindo.png": [138, 128],
  "adesivos/giesta-comemora.png": [200, 237],
  "adesivos/giesta-coracao.png": [201, 247],
  "adesivos/giesta-neutra.png": [174, 251],
  "adesivos/giesta-suplica.png": [191, 255],
};

export const StickerView: React.FC<{
  src: string;
  width: number;
  enterAt: number;
  centerX: number;
  centerY: number;
  pixelated?: boolean;
  tiltDeg?: number;
  aura?: boolean;
  style?: React.CSSProperties;
}> = ({
  src,
  width,
  enterAt,
  centerX,
  centerY,
  pixelated = false,
  tiltDeg = 0,
  aura = false,
  style,
}) => {
  const f = useCurrentFrame();
  const sp = useSpringAt();
  const [nw, nh] = STICKER_DIMS[src] ?? [200, 240];
  const height = Math.round((width * nh) / nw);

  const p = sp(f, enterAt, springs.snappy);
  const op = ramp(f, enterAt, enterAt + 7);
  const bob = Math.sin(((f - enterAt) / 30) * 2.4) * 8 * p;
  const sway = Math.cos(((f - enterAt) / 30) * 1.6) * 2.2 * p;
  const scale = lerp(p, 0.55, 1);

  return (
    <div
      style={{
        position: "absolute",
        left: centerX - width / 2,
        top: centerY - height / 2,
        width,
        height,
        opacity: op,
        transform: `translateY(${(1 - p) * 50 + bob}px) rotate(${tiltDeg + sway}deg) scale(${scale})`,
        transformOrigin: "50% 60%",
        ...style,
      }}
    >
      {aura ? (
        <div
          style={{
            position: "absolute",
            inset: -90,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${brand.goldGlow} 0%, ${brand.magentaGlow} 42%, rgba(25,7,38,0) 72%)`,
            pointerEvents: "none",
          }}
        />
      ) : null}
      <Img
        src={staticFile(src)}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "block",
          objectFit: "contain",
          imageRendering: pixelated ? "pixelated" : "auto",
          filter: "drop-shadow(0 18px 34px rgba(10, 2, 18, 0.72))",
        }}
      />
    </div>
  );
};

export const FloatingBadge: React.FC<{
  text: string;
  subtext?: string;
  enterAt: number;
  x: number;
  y: number;
  accent?: string;
  align?: "left" | "center" | "right";
}> = ({ text, subtext, enterAt, x, y, accent = brand.pink, align = "center" }) => {
  const f = useCurrentFrame();
  const sp = useSpringAt();
  const p = sp(f, enterAt, springs.snappy);
  const op = ramp(f, enterAt, enterAt + 6);
  const bob = Math.sin(((f - enterAt) / 30) * 1.9) * 4 * p;

  const translateX = align === "center" ? "-50%" : align === "right" ? "-100%" : "0%";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity: op,
        transform: `translate(${translateX}, ${(1 - p) * 28 + bob}px) scale(${lerp(p, 0.85, 1)})`,
        padding: "14px 26px",
        borderRadius: 999,
        background: "rgba(31, 11, 46, 0.86)",
        border: `2px solid ${accent}`,
        boxShadow: `0 12px 28px rgba(10, 2, 18, 0.55), 0 0 24px ${accent}44`,
        display: "flex",
        alignItems: "baseline",
        gap: 10,
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          fontFamily: brand.sans,
          fontWeight: 800,
          fontSize: 34,
          color: accent,
          letterSpacing: "-0.02em",
        }}
      >
        {text}
      </span>
      {subtext ? (
        <span
          style={{
            fontFamily: brand.sans,
            fontWeight: 600,
            fontSize: 28,
            color: brand.cream,
          }}
        >
          {subtext}
        </span>
      ) : null}
    </div>
  );
};
