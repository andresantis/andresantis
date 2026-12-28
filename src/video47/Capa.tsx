import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { FONTE } from "../marca";
import { CAMINHO_CHATGPT } from "../video8/logoChatgpt";
import { VERDE } from "../video37/componentes";
import { CONDENSADA } from "../ref8/componentes";

// Capa do vídeo 47 (1080×1920) e thumbnail (1080×1350): cartão do ChatGPT "77% → 63,8%" no topo,
// o André no meio e "O ChatGPT está perdendo o trono" na fonte condensada (estilo Ref 8).
const contorno: React.CSSProperties = { WebkitTextStroke: "8px rgba(12,12,14,0.95)", paintOrder: "stroke fill" };

export const Capa47: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const k = thumb ? 0.62 : 0.8;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video47/capa-fundo.png")} style={{ position: "absolute", top: -200, left: -100, width: 1280, height: 2275, filter: "blur(28px) brightness(0.55)" }} />
      <div style={{ position: "absolute", top: thumb ? 30 : 60, left: (1080 - 1080 * k) / 2, width: 1080 * k, height: 1920 * k,
        WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%)" }}>
        <Img src={staticFile("video47/capa-fundo.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 58%, rgba(0,0,0,0.6) 72%, rgba(0,0,0,0.92) 100%)" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: thumb ? 40 : 110, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 30, background: "#fff", borderRadius: 30, padding: "26px 44px", border: `6px solid ${VERDE}`,
          boxShadow: "0 24px 60px rgba(0,0,0,0.55)", transform: `rotate(-2deg) scale(${thumb ? 0.85 : 1})` }}>
          <svg width={110} height={110} viewBox="0 0 24 24"><path d={CAMINHO_CHATGPT} fill="#0C0C0E" /></svg>
          <div style={{ display: "flex", alignItems: "center", gap: 22, fontFamily: CONDENSADA, fontSize: 120, lineHeight: 1 }}>
            <span style={{ color: "#8A8A94", textDecoration: "line-through", textDecorationThickness: 8 }}>77%</span>
            <span style={{ color: "#8A8A94", fontSize: 90 }}>→</span>
            <span style={{ color: "#DC2626" }}>63,8%</span>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, width: 1000, bottom: thumb ? 30 : 80, textAlign: "center", color: "#fff", lineHeight: 1.0,
        transform: thumb ? "scale(0.82)" : undefined, transformOrigin: "50% 100%" }}>
        <div style={{ fontFamily: CONDENSADA, fontSize: 98, color: "#fff", lineHeight: 1.0, whiteSpace: "nowrap", ...contorno }}>O CHATGPT ESTÁ PERDENDO</div>
        <div style={{ fontFamily: CONDENSADA, fontSize: 230, color: VERDE, lineHeight: 1.02, whiteSpace: "nowrap", ...contorno }}>O TRONO</div>
        <div style={{ marginTop: 14, fontSize: 52, fontWeight: 850, letterSpacing: "-0.04em", ...contorno, WebkitTextStroke: "7px rgba(12,12,14,0.95)" }}>e isso muda onde sua empresa aparece</div>
        <div style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor="#fff" /> Promptado
        </div>
      </div>
    </AbsoluteFill>
  );
};
