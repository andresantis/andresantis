import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { FONTE } from "../marca";
import { VERDE } from "../video37/componentes";
import { CONDENSADA } from "../ref8/componentes";

// Capa do vídeo 44 (1080×1920) e thumbnail (1080×1350): a mensagem do cliente no topo (print borrado),
// o André no meio e "Cliente indicando cliente" na fonte condensada (estilo Ref 8).
const contorno: React.CSSProperties = { WebkitTextStroke: "8px rgba(12,12,14,0.95)", paintOrder: "stroke fill" };
const LARG = 900, ESC = LARG / 1320, Y0 = 170, Y1 = 400; // recorte do print A: "Me perguntou como chega em primeiro lugar..."

export const Capa44: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const k = thumb ? 0.6 : 0.78, topo = thumb ? -40 : -40;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video44/capa-fundo.png")} style={{ position: "absolute", top: -200, left: -100, width: 1280, height: 2275, filter: "blur(28px) brightness(0.55)" }} />
      <div style={{ position: "absolute", top: topo, left: (1080 - 1080 * k) / 2, width: 1080 * k, height: 1920 * k,
        WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)" }}>
        <Img src={staticFile("video44/capa-fundo.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.55) 74%, rgba(0,0,0,0.9) 100%)" }} />
      <div style={{ position: "absolute", left: (1080 - LARG) / 2, top: thumb ? 40 : 110, width: LARG, height: (Y1 - Y0) * ESC, borderRadius: 26, overflow: "hidden",
        boxShadow: "0 24px 60px rgba(0,0,0,0.55)", transform: `rotate(-2deg) scale(${thumb ? 0.85 : 1})`, transformOrigin: "50% 0", border: `6px solid ${VERDE}`, background: "#0B141A" }}>
        <Img src={staticFile("video44/print-A.png")} style={{ width: LARG, height: 1020 * ESC, marginTop: -Y0 * ESC }} />
      </div>
      <div style={{ position: "absolute", left: 40, width: 1000, bottom: thumb ? 30 : 80, textAlign: "center", color: "#fff", lineHeight: 1.0,
        transform: thumb ? "scale(0.82)" : undefined, transformOrigin: "50% 100%" }}>
        <div style={{ fontFamily: CONDENSADA, fontSize: 128, color: "#fff", lineHeight: 1.0, whiteSpace: "nowrap", ...contorno }}>CLIENTE INDICANDO</div>
        <div style={{ fontFamily: CONDENSADA, fontSize: 200, color: VERDE, lineHeight: 1.02, ...contorno }}>CLIENTE</div>
        <div style={{ marginTop: 14, fontSize: 54, fontWeight: 850, letterSpacing: "-0.04em", ...contorno, WebkitTextStroke: "7px rgba(12,12,14,0.95)" }}>não é anúncio: é resultado na IA</div>
        <div style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor="#fff" /> Promptado
        </div>
      </div>
    </AbsoluteFill>
  );
};
