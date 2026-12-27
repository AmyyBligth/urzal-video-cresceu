import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { brand, ramp } from "../brand";

type TapHint = {
  /** Fraction of inner screen width (0..1) */
  xPct: number;
  /** Fraction of inner screen height (0..1) */
  yPct: number;
  /** Film frame when tap ring pulses */
  atFrame: number;
};

export const PhoneFrame: React.FC<{
  screenSrc: string;
  /** Width of the phone mockup on the 1080px stage (default 590) */
  width?: number;
  /** Inner screenshot scale over base fit (default 1.0) */
  screenScale?: number;
  /** Vertical pixel pan inside the cropped screen (negative scrolls content up/down) */
  screenPanY?: number;
  /** Horizontal pixel pan inside screen */
  screenPanX?: number;
  /** Optional tap ripple inside screen coordinates */
  tapHint?: TapHint;
  style?: React.CSSProperties;
}> = ({
  screenSrc,
  width = 590,
  screenScale = 1,
  screenPanY = 0,
  screenPanX = 0,
  tapHint,
  style,
}) => {
  const frame = useCurrentFrame();
  const s = width / 700;
  const height = Math.round(1440 * s);
  const innerLeft = Math.round(16 * s);
  const innerTop = Math.round(16 * s);
  const innerW = Math.round(668 * s);
  const innerH = Math.round(1408 * s);
  const innerRadius = Math.round(42 * s);
  const outerRadius = Math.round(56 * s);
  // Screenshot natural ratio is 780x1688 -> height at innerW is innerW * 1688 / 780
  const imgBaseH = Math.round((innerW * 1688) / 780);

  let tapRing: React.ReactNode = null;
  if (tapHint) {
    const p = ramp(frame, tapHint.atFrame, tapHint.atFrame + 24);
    if (p > 0 && p < 1) {
      const ringSize = interpolate(p, [0, 1], [34, 150]);
      const ringAlpha = interpolate(p, [0, 0.25, 1], [0, 0.95, 0]);
      tapRing = (
        <div
          style={{
            position: "absolute",
            left: innerW * tapHint.xPct - ringSize / 2,
            top: innerH * tapHint.yPct - ringSize / 2,
            width: ringSize,
            height: ringSize,
            borderRadius: "50%",
            border: `4px solid ${brand.gold}`,
            background: "rgba(232, 167, 216, 0.24)",
            boxShadow: `0 0 24px ${brand.gold}`,
            opacity: ringAlpha,
            pointerEvents: "none",
          }}
        />
      );
    }
  }

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: outerRadius,
        boxShadow:
          "0 44px 90px rgba(10, 2, 18, 0.72), 0 12px 30px rgba(10, 2, 18, 0.45), 0 0 50px rgba(232, 167, 216, 0.16)",
        ...style,
      }}
    >
      {/* Screen viewport clipped cleanly behind bezel */}
      <div
        style={{
          position: "absolute",
          left: innerLeft,
          top: innerTop,
          width: innerW,
          height: innerH,
          borderRadius: innerRadius,
          overflow: "hidden",
          backgroundColor: "#1B0B24",
        }}
      >
        <Img
          src={staticFile(screenSrc)}
          style={{
            width: innerW,
            height: imgBaseH,
            display: "block",
            transformOrigin: "50% 25%",
            transform: `translate(${screenPanX}px, ${screenPanY}px) scale(${screenScale})`,
          }}
        />
        {tapRing}
      </div>

      {/* Transparent cutout phone bezel on top */}
      <Img
        src={staticFile("moldura-celular.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
