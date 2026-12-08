import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONTE } from "../marca";

// Capa alternativa do vídeo 32 (1080×1920) e thumbnail (1080×1350): o beijo ao pôr do sol, clean, só branco.
export const Capa32b: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const desloc = thumb ? -285 : 0;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video32/capa2-fundo.png")} style={{ position: "absolute", top: desloc, width: 1080, height: 1920 }} />
      <AbsoluteFill style={{ top: desloc, height: 1920, background: "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.6) 70%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", left: 90, width: 900, bottom: thumb ? 80 : 340, textAlign: "center", color: "#FFFFFF", fontFamily: FONTE,
        textShadow: "0 4px 30px rgba(0,0,0,0.5)" }}>
        <div style={{ fontSize: 46, fontWeight: 500, letterSpacing: "-0.02em", opacity: 0.85, marginBottom: 18 }}>quem está ao seu lado</div>
        <div style={{ fontSize: 104, fontWeight: 600, letterSpacing: "-0.045em", lineHeight: 1 }}>molda o seu futuro</div>
      </div>
    </AbsoluteFill>
  );
};
