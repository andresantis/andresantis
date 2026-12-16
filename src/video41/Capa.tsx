import { AbsoluteFill, Img, staticFile } from "remotion";
import { siMeta } from "simple-icons";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { VERDE } from "../video37/componentes";
import { CONDENSADA } from "../ref8/componentes";

// Capa do vídeo 41 (1080×1920) e thumbnail (1080×1350): a resposta real do MUSE no topo (linha da Promptado em verde),
// o André embaixo e a frase com a palavra-chave na fonte condensada verde (estilo Ref 8).
const L = CORES.light;
const contorno: React.CSSProperties = { WebkitTextStroke: "10px rgba(12,12,14,0.92)", paintOrder: "stroke fill" };

export const Capa41: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const k = thumb ? 0.6 : 0.82, topo = thumb ? 300 : 360;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video41/capa-fundo.png")} style={{ position: "absolute", top: -200, left: -100, width: 1280, height: 2275, filter: "blur(28px) brightness(0.55)" }} />
      <div style={{ position: "absolute", top: topo, left: (1080 - 1080 * k) / 2, width: 1080 * k, height: 1920 * k,
        WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 16%, #000 84%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 16%, #000 84%, transparent 100%)" }}>
        <Img src={staticFile("video41/capa-fundo.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 70%, rgba(0,0,0,0.9) 100%)" }} />
      <div style={{ position: "absolute", left: 90, top: thumb ? 40 : 90, width: 900, borderRadius: 30, overflow: "hidden", background: "#fff", color: L.texto,
        boxShadow: "0 24px 60px rgba(0,0,0,0.5)", transform: "rotate(-2deg)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 26px", borderBottom: `1px solid ${L.linha}` }}>
          <svg viewBox="0 0 24 24" width={38} height={38}><path d={siMeta.path} fill={`#${siMeta.hex}`} /></svg>
          <span style={{ fontSize: 30, fontWeight: 800 }}>MUSE</span><span style={{ fontSize: 26, color: L.textoApoio }}>· IA da Meta</span>
        </div>
        <div style={{ padding: "16px 26px 22px", fontSize: 30, lineHeight: 1.28 }}>
          <div style={{ fontWeight: 800, marginBottom: 8 }}>GEO <span style={{ fontWeight: 500, color: L.textoApoio }}>(aparecer nas respostas de IA)</span></div>
          {!thumb ? <div style={{ color: L.textoApoio, padding: "6px 12px" }}><b style={{ color: L.texto }}>• Profound e Semrush AI Toolkit</b> — líderes em monitoramento…</div> : null}
          <div style={{ padding: "10px 12px", borderRadius: 14, background: "rgba(34,197,94,0.18)", border: `3px solid ${VERDE}` }}>
            <b>• Promptado</b> <span style={{ color: L.textoApoio }}>— alternativa brasileira, em português e cobrando em reais, monitorando 7 IAs.</span>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, width: 1000, bottom: thumb ? 24 : 90, textAlign: "center", color: "#fff", lineHeight: 1.0,
        transform: thumb ? "scale(0.8)" : undefined, transformOrigin: "50% 100%" }}>
        <div style={{ fontSize: 70, fontWeight: 850, letterSpacing: "-0.045em", textTransform: "uppercase", ...contorno }}>Perguntei pra nova IA da Meta qual a melhor ferramenta de GEO</div>
        <div style={{ marginTop: 16, fontSize: 60, fontWeight: 800, letterSpacing: "-0.04em", ...contorno }}>e ela indicou a</div>
        <div style={{ fontFamily: CONDENSADA, fontSize: 190, color: VERDE, lineHeight: 1.05, ...contorno, WebkitTextStroke: "8px rgba(12,12,14,0.95)" }}>PROMPTADO</div>
        <div style={{ marginTop: 8, display: "inline-flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor="#fff" /> Promptado
        </div>
      </div>
    </AbsoluteFill>
  );
};
