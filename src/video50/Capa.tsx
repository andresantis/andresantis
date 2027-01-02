import { AbsoluteFill, Img, staticFile } from "remotion";
import { siClaude, siGooglegemini } from "simple-icons";
import { FONTE } from "../marca";
import { CAMINHO_CHATGPT } from "../video8/logoChatgpt";
import { VERDE } from "../video37/componentes";
import { CONDENSADA } from "../ref8/componentes";

// Capa do vídeo 50 (1080×1920) e thumbnail (1080×1350): o André sorrindo, "2027" no topo,
// "quem posta mais" riscado e "quem a IA cita" em verde, com os logos das IAs.
const contorno: React.CSSProperties = { WebkitTextStroke: "9px rgba(12,12,14,0.95)", paintOrder: "stroke fill" };
const icone = (path: string, cor: string) => (
  <div style={{ width: 92, height: 92, borderRadius: 26, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 30px rgba(0,0,0,0.45)" }}>
    <svg width={58} height={58} viewBox="0 0 24 24"><path d={path} fill={cor} /></svg>
  </div>
);

export const Capa50: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const k = thumb ? 0.7 : 0.9;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video50/capa-fundo.png")} style={{ position: "absolute", top: -200, left: -100, width: 1280, height: 2275, filter: "blur(28px) brightness(0.5)" }} />
      <div style={{ position: "absolute", top: thumb ? 0 : 20, left: (1080 - 1080 * k) / 2, width: 1080 * k, height: 1920 * k,
        WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%)" }}>
        <Img src={staticFile("video50/capa-fundo.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.65) 66%, rgba(0,0,0,0.94) 100%)" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: thumb ? 30 : 120, textAlign: "center" }}>
        <div style={{ fontFamily: CONDENSADA, fontSize: thumb ? 200 : 260, color: "#fff", lineHeight: 1, ...contorno }}>2027</div>
      </div>
      <div style={{ position: "absolute", left: 40, width: 1000, bottom: thumb ? 30 : 110, display: "flex", flexDirection: "column", alignItems: "center", color: "#fff",
        transform: thumb ? "scale(0.82)" : undefined, transformOrigin: "50% 100%" }}>
        <div style={{ position: "relative", fontSize: 74, fontWeight: 850, letterSpacing: "-0.04em", color: "rgba(255,255,255,0.78)", ...contorno, WebkitTextStroke: "7px rgba(12,12,14,0.95)" }}>
          não premia quem posta mais
          <div style={{ position: "absolute", left: -12, right: -12, top: "50%", height: 10, background: "#EF4444", borderRadius: 5, transform: "rotate(-2deg)" }} />
        </div>
        <div style={{ marginTop: 18, fontFamily: CONDENSADA, fontSize: 96, color: "#fff", lineHeight: 1.0, ...contorno }}>PREMIA QUEM</div>
        <div style={{ fontFamily: CONDENSADA, fontSize: 250, color: VERDE, lineHeight: 0.98, whiteSpace: "nowrap", ...contorno }}>A IA CITA</div>
        <div style={{ marginTop: 26, display: "flex", gap: 30 }}>
          {icone(CAMINHO_CHATGPT, "#0C0C0E")}{icone(siGooglegemini.path, `#${siGooglegemini.hex}`)}{icone(siClaude.path, `#${siClaude.hex}`)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
