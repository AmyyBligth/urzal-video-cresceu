import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { brand, lerp, ramp, springs, useSpringAt } from "../brand";

// Natural dimensions (px) of every card in assets/cartoes/
export const CARD_DIMS: Record<string, [number, number]> = {
  "cartoes/buque.png": [1096, 1608],
  "cartoes/cantinho.png": [938, 622],
  "cartoes/ceu.png": [1744, 1013],
  "cartoes/defumacao.png": [1743, 1013],
  "cartoes/duo.png": [759, 1086],
  "cartoes/erica-solo.png": [605, 1091],
  "cartoes/espada.png": [584, 584],
  "cartoes/etica.png": [1744, 1013],
  "cartoes/flor.png": [1096, 1096],
  "cartoes/icone.png": [1096, 1096],
  "cartoes/ler-outra.png": [1744, 1013],
  "cartoes/livro.png": [1096, 1608],
  "cartoes/planta.png": [1744, 1013],
  "cartoes/roda-ano.png": [1744, 1013],
  "cartoes/taro.png": [1743, 1013],
  "cartoes/tres-pixel.png": [1052, 542],
  "cartoes/urze.png": [584, 584],
  "cartoes/velas.png": [1744, 1013],
};

export const CardView: React.FC<{
  src: string;
  /** Target display width on the 1080px canvas */
  width: number;
  /** Film frame when card enters */
  enterAt: number;
  /** Optional film frame duration for breathing zoom */
  holdFrames?: number;
  /** Final tilt angle in degrees (default -1.2 or 1.2) */
  tiltDeg?: number;
  /** Vertical float amplitude in px */
  floatPx?: number;
  /** Spring config */
  springCfg?: object;
  /** Center Y position on the 1080x1920 canvas */
  centerY?: number;
  /** Center X position (default 540) */
  centerX?: number;
  /** Optional warm aura behind card */
  auraColor?: string;
  /** Optional extra zoom end (default 1.035) */
  breatheTo?: number;
  /** Optional entrance travel in px */
  enterFromY?: number;
  style?: React.CSSProperties;
}> = ({
  src,
  width,
  enterAt,
  holdFrames = 120,
  tiltDeg = 0,
  floatPx = 10,
  springCfg = springs.settle,
  centerY = 1000,
  centerX = 540,
  auraColor = brand.magentaGlow,
  breatheTo = 1.035,
  enterFromY = 90,
  style,
}) => {
  const f = useCurrentFrame();
  const sp = useSpringAt();
  const [nw, nh] = CARD_DIMS[src] ?? [1000, 1000];
  const height = Math.round((width * nh) / nw);

  const p = sp(f, enterAt, springCfg);
  const op = ramp(f, enterAt, enterAt + 10);
  const breathe = lerp(ramp(f, enterAt, enterAt + holdFrames), 1, breatheTo);
  const floatY = Math.sin(((f - enterAt) / 30) * 1.45) * floatPx * p;
  const floatRot = Math.cos(((f - enterAt) / 30) * 1.05) * 0.9 * p;
  const rot = lerp(p, tiltDeg + 5, tiltDeg) + floatRot;
  const ty = (1 - p) * enterFromY + floatY;
  const sc = lerp(p, 0.88, 1) * breathe;

  return (
    <div
      style={{
        position: "absolute",
        left: centerX - width / 2,
        top: centerY - height / 2,
        width,
        height,
        opacity: op,
        transform: `translateY(${ty}px) rotate(${rot}deg) scale(${sc})`,
        transformOrigin: "50% 50%",
        ...style,
      }}
    >
      {/* Ambient soft radial aura */}
      <div
        style={{
          position: "absolute",
          inset: -65,
          borderRadius: 60,
          background: `radial-gradient(circle, ${auraColor} 0%, rgba(25,7,38,0) 70%)`,
          pointerEvents: "none",
        }}
      />
      <Img
        src={staticFile(src)}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "block",
          objectFit: "contain",
          filter: "drop-shadow(0 28px 46px rgba(10, 2, 18, 0.68))",
        }}
      />
    </div>
  );
};
