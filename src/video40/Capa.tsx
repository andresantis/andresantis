import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { FONTE } from "../marca";
import { MAO, SERIFA, VERDE } from "../video37/componentes";

// Capa do vídeo 40 (1080×1920) e thumbnail (1080×1350), estilo Promptado:
// a resposta real do ChatGPT no topo, ele na loja embaixo e a frase com a palavra-chave em itálico verde.
const contorno: React.CSSProperties = { WebkitTextStroke: "10px rgba(12,12,14,0.92)", paintOrder: "stroke fill" };

export const Capa40: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  // a selfie é bem fechada: a foto entra menor, com o fundo desfocado em volta, para o print e a frase não cobrirem o rosto
  const k = thumb ? 0.55 : 0.8, topo = thumb ? 280 : 330;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video40/capa-fundo.png")} style={{ position: "absolute", top: -200, left: -100, width: 1280, height: 2275, filter: "blur(28px) brightness(0.6)" }} />
      <div style={{ position: "absolute", top: topo, left: (1080 - 1080 * k) / 2, width: 1080 * k, height: 1920 * k,
        WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 18%, #000 82%, transparent 100%)", maskImage: "linear-gradient(90deg, transparent 0, #000 18%, #000 82%, transparent 100%)" }}>
        <Img src={staticFile("video40/capa-fundo.png")} style={{ width: "100%", height: "100%" }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 70%, rgba(0,0,0,0.9) 100%)" }} />
      <div style={{ position: "absolute", left: 110, top: thumb ? 40 : 90, width: 860, borderRadius: 30, overflow: "hidden", background: "#000",
        boxShadow: "0 24px 60px rgba(0,0,0,0.55)", transform: "rotate(-2deg)", border: "2px solid rgba(255,255,255,0.18)" }}>
        <div style={{ height: 52, display: "flex", alignItems: "center", gap: 9, padding: "0 20px", background: "#1C1C1E" }}>
          {[0, 1, 2].map((k) => <span key={k} style={{ width: 13, height: 13, borderRadius: 7, background: "#48484A" }} />)}
          <span style={{ marginLeft: 12, fontSize: 24, fontWeight: 600, color: "#AEAEB2" }}>ChatGPT · “qual concessionária BMW você me indica?”</span>
        </div>
        <Img src={staticFile("video40/chatgpt-lista.png")} style={{ display: "block", width: 860, height: thumb ? 420 : 605, objectFit: "cover", objectPosition: "top" }} />
      </div>
      <div style={{ position: "absolute", left: 590, top: thumb ? 470 : 690, fontFamily: MAO, fontWeight: 700, fontSize: 64, color: VERDE, transform: "rotate(-5deg)",
        textShadow: "0 3px 12px rgba(0,0,0,0.8)" }}>cadê a Gran Brasil?</div>
      <div style={{ position: "absolute", left: 40, width: 1000, bottom: thumb ? 24 : 90, textAlign: "center", color: "#fff", lineHeight: 1.0,
        transform: thumb ? "scale(0.8)" : undefined, transformOrigin: "50% 100%" }}>
        <div style={{ fontSize: 78, fontWeight: 850, letterSpacing: "-0.045em", textTransform: "uppercase", ...contorno }}>Perguntei pra IA onde comprar uma BMW</div>
        <div style={{ marginTop: 14, fontSize: 60, fontWeight: 800, letterSpacing: "-0.04em", ...contorno }}>e a loja onde eu estava</div>
        <div style={{ fontSize: 150, fontFamily: SERIFA, fontStyle: "italic", color: VERDE, letterSpacing: "-0.02em", ...contorno, WebkitTextStroke: "6px rgba(12,12,14,0.95)" }}>não apareceu</div>
        <div style={{ marginTop: 14, display: "inline-flex", alignItems: "center", gap: 14, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor="#fff" /> Promptado
        </div>
      </div>
    </AbsoluteFill>
  );
};
