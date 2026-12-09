import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { LogoChatGPT } from "../video8/componentes";
import { SERIFA, VERDE } from "./componentes";

// Capa do vídeo 37 (1080×1920) e thumbnail (1080×1350), no estilo E (Prova na tela):
// janela de vidro com o chat no topo e a frase do gancho com a palavra-chave em serifada itálica verde.
const L = CORES.light;
const contorno: React.CSSProperties = { WebkitTextStroke: "10px rgba(12,12,14,0.92)", paintOrder: "stroke fill" };

export const Capa37: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const desloc = thumb ? -285 : 0;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video37/capa-fundo.png")} style={{ position: "absolute", top: desloc, width: 1080, height: 1920 }} />
      <AbsoluteFill style={{ top: desloc, height: 1920, background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0.8) 100%)" }} />
      {/* janela do chat */}
      <div style={{ position: "absolute", left: 90, top: thumb ? 70 : 250, width: 860, borderRadius: 30, overflow: "hidden", background: "rgba(250,250,252,0.94)",
        boxShadow: "0 22px 50px rgba(0,0,0,0.4)", transform: "rotate(-2deg)" }}>
        <div style={{ height: 50, display: "flex", alignItems: "center", gap: 9, padding: "0 20px", borderBottom: `1px solid ${L.linha}` }}>
          {[0, 1, 2].map((k) => <span key={k} style={{ width: 13, height: 13, borderRadius: 7, background: "#D2D2D7" }} />)}
          <span style={{ marginLeft: 12, display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 600, color: L.textoApoio }}>
            <span style={{ background: "#1D1D1F", borderRadius: 8, padding: 4, display: "flex" }}><LogoChatGPT tamanho={20} /></span>ChatGPT</span>
        </div>
        <div style={{ padding: "20px 26px 24px", display: "flex", flexDirection: "column", gap: 10, color: L.texto, letterSpacing: "-0.02em" }}>
          <span style={{ alignSelf: "flex-end", background: "#E9E9EE", borderRadius: 22, padding: "12px 22px", fontSize: 32, fontWeight: 600 }}>qual a melhor empresa pra contratar?</span>
          <span style={{ fontSize: 34, fontWeight: 700 }}>Eu recomendo… <span style={{ background: VERDE, color: "#000", padding: "2px 12px", borderRadius: 10, fontWeight: 800 }}>a empresa dele? 🤔</span></span>
        </div>
      </div>
      {/* frase */}
      <div style={{ position: "absolute", left: 70, width: 940, bottom: thumb ? 60 : 330, lineHeight: 1.0, color: "#fff" }}>
        <div style={{ fontSize: 74, fontWeight: 800, letterSpacing: "-0.04em", ...contorno }}>Meu amigo queria</div>
        <div style={{ fontSize: 150, letterSpacing: "-0.02em", fontFamily: SERIFA, fontStyle: "italic", color: VERDE, ...contorno, WebkitTextStroke: "5px rgba(12,12,14,0.95)",
          marginTop: 4 }}>a IA citando</div>
        <div style={{ fontSize: 110, fontWeight: 850, letterSpacing: "-0.05em", ...contorno }}>a empresa dele</div>
        <div style={{ marginTop: 26, display: "inline-flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor="#fff" /> Promptado
        </div>
      </div>
    </AbsoluteFill>
  );
};
