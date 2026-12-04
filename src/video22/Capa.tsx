import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";

// Capa do Reels (1080×1920) e thumbnail (1080×1350) do vídeo 22. O fundo é um quadro do próprio vídeo, sem mudança de cor.
const E = CORES.dark;
const L = CORES.light;

export const Capa22: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const desloc = thumb ? -285 : 0;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video22/capa-fundo.png")} style={{ position: "absolute", top: desloc, width: 1080, height: 1920 }} />
      <div style={{ position: "absolute", left: 70, width: 940, top: thumb ? 40 : 250, textAlign: "center" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 12, background: E.verde, color: CORES.textoSobreVerde, fontSize: 32,
          fontWeight: 800, textTransform: "uppercase", padding: "12px 26px", borderRadius: 999 }}>
          • 3 erros
        </span>
        <div style={{ marginTop: 28, color: L.texto, fontSize: 104, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0,
          textTransform: "uppercase", textShadow: "0 0 30px rgba(255,255,255,0.95), 0 0 8px rgba(255,255,255,0.9)" }}>
          O <span style={{ textTransform: "none" }}>ChatGPT</span> não cita{" "}
          <span style={{ background: E.verde, color: CORES.textoSobreVerde, padding: "0 14px", borderRadius: 14, textShadow: "none",
            boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>sua empresa?</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, width: 1080, bottom: thumb ? 60 : 330, textAlign: "center" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 14, color: E.texto, fontSize: 40, fontWeight: 700,
          letterSpacing: "-0.03em", textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>
          <LogoPromptado tamanho={50} cor={E.texto} /> Promptado
        </span>
      </div>
    </AbsoluteFill>
  );
};
