import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONTE } from "../marca";
import { CONDENSADA } from "../ref8/componentes";

// Capa do vídeo 48 (1080×1920) e thumbnail (1080×1350): botão do Modo Avião ligado no topo,
// o André e a Mariely no avião, e "Airplane Mode Club" na fonte condensada, com o amarelo do vídeo.
const AMARELO = "#FFD60A";
const contorno: React.CSSProperties = { WebkitTextStroke: "9px rgba(12,12,14,0.95)", paintOrder: "stroke fill" };

export const Capa48: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const k = thumb ? 0.66 : 0.84;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video48/capa-fundo.png")} style={{ position: "absolute", top: -200, left: -100, width: 1280, height: 2275, filter: "blur(28px) brightness(0.55)" }} />
      <div style={{ position: "absolute", top: thumb ? 20 : 40, left: (1080 - 1080 * k) / 2, width: 1080 * k, height: 1920 * k,
        WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%)" }}>
        <Img src={staticFile("video48/capa-fundo.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 58%, rgba(0,0,0,0.6) 72%, rgba(0,0,0,0.92) 100%)" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: thumb ? 40 : 110, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 28, background: "rgba(28,28,30,0.95)", borderRadius: 40, padding: "26px 36px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.55)", transform: `rotate(-2deg) scale(${thumb ? 0.9 : 1.1})` }}>
          <div style={{ width: 86, height: 86, borderRadius: 22, background: "#FF9F0A", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={58} height={58} viewBox="0 0 24 24"><path fill="#fff" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" /></svg>
          </div>
          <div style={{ fontSize: 56, fontWeight: 600, color: "#fff", letterSpacing: "-0.02em" }}>Modo Avião</div>
          <div style={{ width: 132, height: 78, borderRadius: 999, background: "#34C759", position: "relative", marginLeft: 10 }}>
            <div style={{ position: "absolute", top: 6, left: 60, width: 66, height: 66, borderRadius: 999, background: "#fff" }} />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, width: 1000, bottom: thumb ? 30 : 90, textAlign: "center", color: "#fff", lineHeight: 1.0,
        transform: thumb ? "scale(0.82)" : undefined, transformOrigin: "50% 100%" }}>
        <div style={{ fontFamily: CONDENSADA, fontSize: 150, color: "#fff", lineHeight: 1.0, whiteSpace: "nowrap", ...contorno }}>AIRPLANE MODE</div>
        <div style={{ fontFamily: CONDENSADA, fontSize: 250, color: AMARELO, lineHeight: 1.0, ...contorno }}>CLUB</div>
        <div style={{ marginTop: 14, fontSize: 54, fontWeight: 850, letterSpacing: "-0.04em", ...contorno, WebkitTextStroke: "7px rgba(12,12,14,0.95)" }}>lançamento oficial. Fui.</div>
      </div>
    </AbsoluteFill>
  );
};
