import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";

// Capa do vídeo 38 (1080×1920) e thumbnail (1080×1350): a conversa na mesa e a frase do convidado.
// A faixa escura de baixo cobre a legenda que já vem gravada no vídeo.
const E = CORES.dark;

export const Capa38: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const desloc = thumb ? -285 : 0;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video38/capa-fundo.png")} style={{ position: "absolute", top: desloc, width: 1080, height: 1920 }} />
      <AbsoluteFill style={{ top: desloc, height: 1920, background: "linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.8) 62%, rgba(0,0,0,0.95) 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: desloc + 1170, height: 240, backdropFilter: "blur(22px)", background: "rgba(0,0,0,0.55)", maskImage: "linear-gradient(transparent, black 22%, black 78%, transparent)", WebkitMaskImage: "linear-gradient(transparent, black 22%, black 78%, transparent)" }} />
      <div style={{ position: "absolute", left: 70, width: 940, top: thumb ? 760 : 1130, textAlign: "center" }}>
        <span style={{ display: "inline-block", background: E.verde, color: "#000", fontSize: 36, fontWeight: 800, textTransform: "none", padding: "10px 28px",
          borderRadius: 999 }}>🔎 “melhor restaurante perto de mim”</span>
        <div style={{ marginTop: 26, color: "#fff", fontSize: 62, fontWeight: 800, letterSpacing: "-0.04em", textTransform: "uppercase", lineHeight: 1.0 }}>
          Seu cliente pergunta pra IA:
        </div>
        <div style={{ marginTop: 14, color: E.verde, fontSize: 104, fontWeight: 900, letterSpacing: "-0.05em", textTransform: "uppercase", lineHeight: 0.95 }}>
          ele indica você ou o seu concorrente?
        </div>
        <div style={{ marginTop: 28, display: "inline-flex", alignItems: "center", gap: 14, color: E.texto, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor={E.texto} /> Promptado
        </div>
      </div>
    </AbsoluteFill>
  );
};
