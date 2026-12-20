import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { FONTE } from "../marca";
import { VERDE } from "../video37/componentes";
import { CONDENSADA } from "../ref8/componentes";

// Capa do vídeo 43 (1080×1920) e thumbnail (1080×1350): a manchete da Band no topo (inclinada),
// o André no meio e "Quem criou a Promptado?" na fonte condensada (estilo Ref 8).
const contorno: React.CSSProperties = { WebkitTextStroke: "8px rgba(12,12,14,0.95)", paintOrder: "stroke fill" };
const LARG = 780, ESC = LARG / 1268, CORTE = 675; // mostra o topo da matéria: Band + manchete

export const Capa43: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const k = thumb ? 0.6 : 0.78, topo = -60;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video43/capa-fundo.png")} style={{ position: "absolute", top: -200, left: -100, width: 1280, height: 2275, filter: "blur(28px) brightness(0.55)" }} />
      <div style={{ position: "absolute", top: topo, left: (1080 - 1080 * k) / 2, width: 1080 * k, height: 1920 * k,
        WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)" }}>
        <Img src={staticFile("video43/capa-fundo.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,0.55) 76%, rgba(0,0,0,0.9) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - LARG) / 2, top: thumb ? 36 : 90, width: LARG, height: CORTE * ESC, borderRadius: 26, overflow: "hidden",
        boxShadow: "0 24px 60px rgba(0,0,0,0.55)", transform: `rotate(-2deg) scale(${thumb ? 0.78 : 1})`, transformOrigin: "50% 0", border: `6px solid ${VERDE}` }}>
        <Img src={staticFile("video43/band-promptado-capa.jpg")} style={{ width: LARG, height: 2576 * ESC }} />
      </div>
      <div style={{ position: "absolute", left: 40, width: 1000, bottom: thumb ? 30 : 80, textAlign: "center", color: "#fff", lineHeight: 1.0,
        transform: thumb ? "scale(0.82)" : undefined, transformOrigin: "50% 100%" }}>
        <div style={{ fontFamily: CONDENSADA, fontSize: 190, color: "#fff", lineHeight: 1.0, ...contorno }}>QUEM CRIOU</div>
        <div style={{ fontFamily: CONDENSADA, fontSize: 168, color: VERDE, lineHeight: 1.02, ...contorno }}>A PROMPTADO?</div>
        <div style={{ marginTop: 14, fontSize: 52, fontWeight: 850, letterSpacing: "-0.04em", ...contorno, WebkitTextStroke: "7px rgba(12,12,14,0.95)" }}>a IA foi buscar a resposta na Band</div>
        <div style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor="#fff" /> Promptado
        </div>
      </div>
    </AbsoluteFill>
  );
};
