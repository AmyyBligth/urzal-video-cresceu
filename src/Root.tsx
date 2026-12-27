import React from "react";
import { Composition } from "remotion";
import { UrzalCresceu } from "./UrzalCresceu";
import { FPS, H, TOTAL_FRAMES, W } from "./brand";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="UrzalCresceu"
      component={UrzalCresceu}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={W}
      height={H}
    />
  );
};
