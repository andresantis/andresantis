import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { LogoChatGPT } from "../video8/componentes";
import { PRETO, VERDE } from "../video37/componentes";
import { CONDENSADA } from "../ref8/componentes";

// Capa do vídeo 42 (1080×1920) e thumbnail (1080×1350): a lista dos códigos no topo (3 visíveis, o resto borrado),
// o André no meio e a frase na fonte condensada verde (estilo Ref 8).
const L = CORES.light;
const contorno: React.CSSProperties = { WebkitTextStroke: "10px rgba(12,12,14,0.92)", paintOrder: "stroke fill" };
const VISIVEIS = ["Truth Mode", "ELI10", "Red Team"];

export const Capa42: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const k = thumb ? 0.62 : 0.84, topo = thumb ? 330 : 420;
  const linhasBorradas = thumb ? 2 : 4;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video42/capa-fundo.png")} style={{ position: "absolute", top: -200, left: -100, width: 1280, height: 2275, filter: "blur(28px) brightness(0.55)" }} />
      <div style={{ position: "absolute", top: topo, left: (1080 - 1080 * k) / 2, width: 1080 * k, height: 1920 * k,
        WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 16%, #000 84%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 16%, #000 84%, transparent 100%)" }}>
        <Img src={staticFile("video42/capa-fundo.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 70%, rgba(0,0,0,0.9) 100%)" }} />
      <div style={{ position: "absolute", left: 150, top: thumb ? 40 : 80, width: 780, borderRadius: 30, overflow: "hidden", background: "#fff", color: L.texto,
        boxShadow: "0 24px 60px rgba(0,0,0,0.5)", transform: "rotate(-2deg)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 26px", borderBottom: `1px solid ${L.linha}` }}>
          <span style={{ display: "inline-flex", width: 46, height: 46, borderRadius: 23, background: "#0C0C0E", alignItems: "center", justifyContent: "center" }}><LogoChatGPT tamanho={30} /></span>
          <span style={{ fontSize: 32, fontWeight: 800 }}>ChatGPT</span>
          <span style={{ marginLeft: "auto", fontSize: 26, fontWeight: 700, color: L.textoApoio }}>códigos secretos</span>
        </div>
        <div style={{ padding: "14px 30px 22px", fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.45 }}>
          {VISIVEIS.map((n, i) => (
            <div key={n}><span style={{ display: "inline-block", width: 58, color: VERDE }}>{i + 1}.</span>{n}</div>
          ))}
          <div style={{ filter: "blur(9px)", opacity: 0.85 }}>
            {["Hormozi", "/Human", "Future You", "Unlearn"].slice(0, linhasBorradas).map((n, i) => (
              <div key={n}><span style={{ display: "inline-block", width: 58, color: VERDE }}>{i + 4}.</span>{n}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, width: 1000, bottom: thumb ? 24 : 90, textAlign: "center", color: "#fff", lineHeight: 1.0,
        transform: thumb ? "scale(0.8)" : undefined, transformOrigin: "50% 100%" }}>
        <div style={{ fontFamily: CONDENSADA, fontSize: 200, color: VERDE, lineHeight: 1.0, ...contorno, WebkitTextStroke: "8px rgba(12,12,14,0.95)" }}>10 CÓDIGOS</div>
        <div style={{ fontFamily: CONDENSADA, fontSize: 130, color: "#fff", lineHeight: 1.05, ...contorno, WebkitTextStroke: "8px rgba(12,12,14,0.95)" }}>SECRETOS</div>
        <div style={{ marginTop: 10, fontSize: 64, fontWeight: 850, letterSpacing: "-0.04em", textTransform: "uppercase", ...contorno }}>pro seu ChatGPT</div>
        <div style={{ marginTop: 16, display: "inline-flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor="#fff" /> Promptado
        </div>
      </div>
      <span style={{ display: "none", color: PRETO }} />
    </AbsoluteFill>
  );
};
