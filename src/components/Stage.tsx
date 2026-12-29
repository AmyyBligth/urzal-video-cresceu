import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { brand, msToFrame } from "../brand";
import { PHRASES } from "../data/scriptData";

type Particle = {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotSpeed: number;
  kind: "petal" | "firefly";
};

// Deterministic seeded particles — silky smooth, zero randomness between frames
const PARTICLES: Particle[] = Array.from({ length: 34 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898 + 1.23) * 43758.5453;
  const s2 = Math.sin(i * 78.233 + 4.56) * 43758.5453;
  const s3 = Math.sin(i * 45.164 + 7.89) * 43758.5453;
  const r1 = s1 - Math.floor(s1);
  const r2 = s2 - Math.floor(s2);
  const r3 = s3 - Math.floor(s3);
  return {
    x: 50 + r1 * 980,
    y: r2 * 1920,
    size: i < 20 ? 10 + r3 * 12 : 6 + r3 * 8,
    speedY: i < 20 ? 1.15 + r3 * 1.1 : -0.45 - r1 * 0.55,
    swayAmp: 18 + r2 * 30,
    swayFreq: 0.018 + r3 * 0.018,
    phase: r1 * Math.PI * 2,
    rotSpeed: (r2 - 0.5) * 2.2,
    kind: i < 20 ? "petal" : "firefly",
  };
});

export const Sunburst: React.FC<{
  opacity?: number;
  color?: string;
  centerY?: number;
}> = ({ opacity = 0.25, color = "rgba(232,167,216,0.22)", centerY = 980 }) => {
  const frame = useCurrentFrame();
  const angle = frame * 0.22;
  return (
    <div
      style={{
        position: "absolute",
        left: 540 - 1100,
        top: centerY - 1100,
        width: 2200,
        height: 2200,
        opacity,
        pointerEvents: "none",
        transform: `rotate(${angle}deg)`,
        background: `repeating-conic-gradient(from 0deg, ${color} 0deg 8deg, transparent 8deg 20deg)`,
        maskImage: "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 35%, rgba(0,0,0,0) 70%)",
        WebkitMaskImage:
          "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 35%, rgba(0,0,0,0) 70%)",
      }}
    />
  );
};

export const Stage: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  // Emotional arc aura:
  // Act I: warm dreamy purple/rose; Act II: bright magenta-violet; Act III: warm gold-rose.
  // All transitions derive from the v4 phrase map, not hard-coded v3 timestamps.
  const finalStartMs = PHRASES[45].startMs;
  const endFade = interpolate(frame, [msToFrame(finalStartMs - 400), msToFrame(finalStartMs + 200)], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const warmBlend = interpolate(
    frame,
    [msToFrame(PHRASES[32].startMs), msToFrame(PHRASES[34].startMs), msToFrame(finalStartMs)],
    [0, 1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Subtle living drift on fundo.png
  const bgScale = 1.03 + 0.015 * Math.sin(t * 0.14);
  const bgX = Math.sin(t * 0.11) * 10;
  const bgY = Math.cos(t * 0.09) * 8;

  return (
    <AbsoluteFill style={{ backgroundColor: brand.plumDark, overflow: "hidden" }}>
      <Img
        src={staticFile("fundo.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `translate(${bgX}px, ${bgY}px) scale(${bgScale})`,
        }}
      />

      {/* Ambient radial spotlight */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(75% 44% at 50% 48%, rgba(168, 72, 165, 0.20), rgba(25, 7, 38, 0.15) 65%, rgba(16, 4, 24, 0.55) 100%)",
        }}
      />

      {/* Emotional Act III warm rose-gold aura */}
      <AbsoluteFill
        style={{
          opacity: warmBlend * 0.9,
          background:
            "radial-gradient(72% 46% at 50% 50%, rgba(245, 196, 105, 0.16), rgba(232, 167, 216, 0.12) 48%, rgba(25, 7, 38, 0) 78%)",
        }}
      />

      {/* Floating petals & warm golden fireflies */}
      <AbsoluteFill style={{ pointerEvents: "none", opacity: endFade }}>
        {PARTICLES.map((p, i) => {
          const rawY = (p.y + frame * p.speedY) % 2040;
          const yy = (rawY < 0 ? rawY + 2040 : rawY) - 60;
          const xx = p.x + Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp;
          const pulse = 0.45 + 0.45 * Math.sin(frame * 0.06 + p.phase);

          if (p.kind === "petal") {
            const rot = (frame * p.rotSpeed + i * 33) % 360;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: xx,
                  top: yy,
                  width: p.size,
                  height: p.size * 0.64,
                  borderRadius: "75% 25% 75% 25%",
                  background: i % 2 === 0 ? "rgba(232, 167, 216, 0.72)" : "rgba(242, 140, 200, 0.62)",
                  opacity: 0.42 + 0.3 * pulse,
                  transform: `rotate(${rot}deg)`,
                  boxShadow: "0 0 8px rgba(232, 167, 216, 0.35)",
                }}
              />
            );
          }

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: xx,
                top: yy,
                width: p.size,
                height: p.size,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(255,232,165,0.95) 0%, rgba(245,196,105,0.35) 55%, rgba(245,196,105,0) 75%)",
                opacity: 0.35 + 0.55 * pulse,
              }}
            />
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
