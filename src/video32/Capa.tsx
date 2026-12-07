import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONTE } from "../marca";

// Capa do Reels (1080×1920) e thumbnail (1080×1350) do vídeo 32: clean, só branco.
export const Capa32: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const desloc = thumb ? -285 : 0;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video32/capa-fundo.png")} style={{ position: "absolute", top: desloc, width: 1080, height: 1920 }} />
      <AbsoluteFill style={{ top: desloc, height: 1920, background: "linear-gradient(180deg, rgba(0,0,0,0) 52%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.8) 100%)" }} />
      <div style={{ position: "absolute", left: 90, width: 900, bottom: thumb ? 70 : 340, textAlign: "center", color: "#FFFFFF", fontSize: 96, fontWeight: 600,
        letterSpacing: "-0.04em", lineHeight: 1.02, textShadow: "0 4px 30px rgba(0,0,0,0.5)" }}>
        Escolha bem quem está ao seu lado
      </div>
    </AbsoluteFill>
  );
};
