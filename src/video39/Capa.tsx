import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { SERIFA, VERDE } from "../video37/componentes";

// Capa do vídeo 39 (1080×1920) e thumbnail (1080×1350), estilo E: o calendário no topo e a frase com a palavra-chave em itálico verde.
const L = CORES.light;
const contorno: React.CSSProperties = { WebkitTextStroke: "10px rgba(12,12,14,0.92)", paintOrder: "stroke fill" };
const MESES: [string, string, boolean][] = [["DEZ", "🥂", true], ["JAN", "🏖️", true], ["FEV", "🎉", true], ["MAR", "🚀", false]];

export const Capa39: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const desloc = thumb ? -285 : 0;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video39/capa-fundo.png")} style={{ position: "absolute", top: desloc, width: 1080, height: 1920 }} />
      <AbsoluteFill style={{ top: desloc, height: 1920, background: "linear-gradient(180deg, rgba(0,0,0,0) 52%, rgba(0,0,0,0.6) 66%, rgba(0,0,0,0.88) 100%)" }} />
      <div style={{ position: "absolute", left: 90, top: thumb ? 60 : 250, width: 860, borderRadius: 30, overflow: "hidden", background: "rgba(250,250,252,0.94)",
        boxShadow: "0 22px 50px rgba(0,0,0,0.4)", transform: "rotate(-2deg)" }}>
        <div style={{ height: 50, display: "flex", alignItems: "center", gap: 9, padding: "0 20px", borderBottom: `1px solid ${L.linha}` }}>
          {[0, 1, 2].map((k) => <span key={k} style={{ width: 13, height: 13, borderRadius: 7, background: "#D2D2D7" }} />)}
          <span style={{ marginLeft: 12, fontSize: 24, fontWeight: 600, color: L.textoApoio }}>calendário · 🇧🇷 Brasil</span>
        </div>
        <div style={{ padding: "18px", display: "flex", gap: 14 }}>
          {MESES.map(([m, e, x]) => (
            <div key={m} style={{ position: "relative", flex: 1, height: 190, borderRadius: 22, background: x ? "#F3F3F5" : "#DCFCE7", border: `3px solid ${x ? L.linha : VERDE}`,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <span style={{ fontSize: 40, fontWeight: 900, color: L.texto }}>{m}</span>
              <span style={{ fontSize: 64 }}>{e}</span>
              {x ? <svg style={{ position: "absolute", inset: 0 }} width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1={12} y1={88} x2={88} y2={12} stroke="#1D1D1F" strokeWidth={4} strokeLinecap="round" /></svg> : null}
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, width: 1000, bottom: thumb ? 24 : 170, textAlign: "center", color: "#fff", lineHeight: 1.0, transform: thumb ? "scale(0.78)" : undefined, transformOrigin: "50% 100%" }}>
        <div style={{ fontSize: 86, fontWeight: 850, letterSpacing: "-0.045em", textTransform: "uppercase", ...contorno }}>No Brasil o ano só começa depois do</div>
        <div style={{ fontSize: 190, fontFamily: SERIFA, fontStyle: "italic", color: VERDE, letterSpacing: "-0.02em", ...contorno, WebkitTextStroke: "6px rgba(12,12,14,0.95)" }}>carnaval</div>
        <div style={{ marginTop: 18, display: "inline-flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor="#fff" /> Promptado
        </div>
      </div>
    </AbsoluteFill>
  );
};
