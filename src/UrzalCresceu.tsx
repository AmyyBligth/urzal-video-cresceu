import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Stage } from "./components/Stage";
import { Captions } from "./components/Captions";
import { PhoneFrame } from "./components/PhoneFrame";
import { CardView } from "./components/CardView";
import { StickerView } from "./components/StickerView";
import { loadFonts, msToFrame, ramp } from "./brand";
import { PHRASES } from "./data/scriptData";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const F = (phraseId: number) => msToFrame(PHRASES[phraseId - 1].startMs);
const FEND = (phraseId: number) => msToFrame(PHRASES[phraseId - 1].endMs);

/** Crossfade window: visible from start, fades out over the last frames into the next scene. */
const Gate: React.FC<{
  from: number;
  to: number;
  fadeOut?: number;
  children: React.ReactNode;
}> = ({ from, to, fadeOut = 7, children }) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= to + fadeOut) return null;
  const opacity = 1 - ramp(frame, to - 1, to + fadeOut - 1);
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const PhoneScene: React.FC<{
  from: number;
  to: number;
  screen: string;
  panFrom?: number;
  panTo?: number;
  tapAtPhrase?: number;
}> = ({ from, to, screen, panFrom = 0, panTo = -120, tapAtPhrase }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [from, from + 11], [54, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const panY = interpolate(frame, [from, to], [panFrom, panTo], clamp);
  const tap = tapAtPhrase
    ? { xPct: 0.5, yPct: 0.34, atFrame: F(tapAtPhrase) + 26 }
    : undefined;
  return (
    <Gate from={from} to={to}>
      <div
        style={{
          position: "absolute",
          left: 220,
          top: 415,
          transform: `translateY(${enter}px)`,
        }}
      >
        <PhoneFrame screenSrc={screen} width={640} screenPanY={panY} tapHint={tap} />
      </div>
    </Gate>
  );
};

const CardScene: React.FC<{
  from: number;
  to: number;
  src: string;
  width: number;
  centerY?: number;
  tiltDeg?: number;
}> = ({ from, to, src, width, centerY = 1010, tiltDeg }) => (
  <Gate from={from} to={to}>
    <CardView src={src} width={width} enterAt={from + 2} centerY={centerY} tiltDeg={tiltDeg} />
  </Gate>
);

const StickerScene: React.FC<{
  from: number;
  to: number;
  src: string;
  width: number;
  centerX?: number;
  centerY?: number;
}> = ({ from, to, src, width, centerX = 540, centerY = 1030 }) => (
  <Gate from={from} to={to}>
    <StickerView src={src} width={width} enterAt={from + 2} centerX={centerX} centerY={centerY} />
  </Gate>
);

export const UrzalCresceu: React.FC = () => {
  loadFonts();
  const frame = useCurrentFrame();
  const finalFrom = F(46);
  const finalIn = ramp(frame, finalFrom, finalFrom + 14);
  const finalScale = interpolate(frame, [finalFrom, finalFrom + 40], [1.045, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#190726" }}>
      <Stage />
      <Audio src={staticFile("narracao-urzal-cresceu-v4.mp3")} />
      <Audio src={staticFile("study-and-relax-freepd.mp3")} volume={0.12} />

      {/* Ato I — abertura */}
      <CardScene from={F(1)} to={FEND(2)} src="cartoes/duo.png" width={690} centerY={1000} tiltDeg={-1.2} />
      <PhoneScene from={F(3)} to={FEND(4)} screen="01-inicial.png" panFrom={0} panTo={-70} />
      <Gate from={F(4)} to={FEND(4)}>
        <StickerView src="adesivos/giesta-suplica.png" width={235} enterAt={F(4) + 3} centerX={150} centerY={1560} />
      </Gate>
      <CardScene from={F(5)} to={FEND(5)} src="cartoes/taro.png" width={910} tiltDeg={1.2} />

      {/* O campo cresce */}
      <PhoneScene from={F(6)} to={FEND(8)} screen="06-roda.png" panFrom={0} panTo={-170} />
      <StickerScene from={F(9)} to={FEND(9)} src="adesivos/giesta-comemora.png" width={470} />

      {/* Novidades */}
      <PhoneScene from={F(10)} to={FEND(10)} screen="02-ervas.png" panFrom={0} panTo={-60} />
      <PhoneScene from={F(11)} to={FEND(11)} screen="03-alecrim.png" panFrom={-30} panTo={-130} />
      <PhoneScene from={F(12)} to={FEND(13)} screen="04-pedras.png" panFrom={0} panTo={-150} />
      <PhoneScene from={F(14)} to={FEND(16)} screen="05-cigano.png" panFrom={0} panTo={-160} tapAtPhrase={16} />
      <PhoneScene from={F(17)} to={FEND(18)} screen="06-roda.png" panFrom={-170} panTo={-330} />
      <PhoneScene from={F(19)} to={FEND(19)} screen="09-benzedeira.png" panFrom={0} panTo={-110} />
      <CardScene from={F(20)} to={FEND(20)} src="cartoes/roda-ano.png" width={910} tiltDeg={-1.2} />
      <CardScene from={F(21)} to={FEND(21)} src="cartoes/tres-pixel.png" width={930} centerY={990} />
      <PhoneScene from={F(22)} to={FEND(22)} screen="01-inicial.png" panFrom={-40} panTo={-120} />
      <CardScene from={F(23)} to={FEND(23)} src="cartoes/icone.png" width={620} centerY={1000} />

      {/* Mural */}
      <StickerScene from={F(24)} to={FEND(24)} src="adesivos/giesta-suplica.png" width={520} />
      <PhoneScene from={F(25)} to={FEND(26)} screen="07-mural.png" panFrom={0} panTo={-150} />
      <CardScene from={F(27)} to={FEND(27)} src="cartoes/defumacao.png" width={910} tiltDeg={1.2} />
      <CardScene from={F(28)} to={FEND(28)} src="cartoes/espada.png" width={600} centerY={1000} />
      <CardScene from={F(29)} to={FEND(30)} src="cartoes/livro.png" width={600} centerY={1010} tiltDeg={-1.2} />

      {/* Apoio e números */}
      <PhoneScene from={F(31)} to={FEND(32)} screen="08-apoiar.png" panFrom={0} panTo={-120} />
      <StickerScene from={F(33)} to={FEND(33)} src="adesivos/giesta-comemora.png" width={500} />
      <CardScene from={F(34)} to={FEND(34)} src="cartoes/ceu.png" width={910} tiltDeg={1.2} />
      <StickerScene from={F(35)} to={FEND(35)} src="adesivos/giesta-coracao.png" width={520} />

      {/* Agradecimentos */}
      <CardScene from={F(36)} to={FEND(36)} src="cartoes/ler-outra.png" width={910} tiltDeg={-1.2} />
      <CardScene from={F(37)} to={FEND(37)} src="cartoes/velas.png" width={910} tiltDeg={1.2} />
      <CardScene from={F(38)} to={FEND(38)} src="cartoes/etica.png" width={910} tiltDeg={-1.2} />
      <CardScene from={F(39)} to={FEND(40)} src="cartoes/erica-solo.png" width={560} centerY={990} />
      <CardScene from={F(41)} to={FEND(41)} src="cartoes/urze.png" width={600} centerY={1000} />
      <CardScene from={F(42)} to={FEND(42)} src="cartoes/cantinho.png" width={930} centerY={990} />
      <CardScene from={F(43)} to={FEND(43)} src="cartoes/planta.png" width={910} tiltDeg={1.2} />
      <CardScene from={F(44)} to={FEND(44)} src="cartoes/flor.png" width={600} centerY={1000} />
      <CardScene from={F(45)} to={FEND(45)} src="cartoes/buque.png" width={600} centerY={1010} tiltDeg={-1.2} />

      {/* Cartão final */}
      {frame >= finalFrom - 2 && (
        <AbsoluteFill style={{ opacity: finalIn }}>
          <Img
            src={staticFile("cartao-final.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${finalScale})`,
            }}
          />
        </AbsoluteFill>
      )}

      <Captions />
    </AbsoluteFill>
  );
};
