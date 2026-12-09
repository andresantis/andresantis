import { AbsoluteFill, Img, staticFile } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { LogoChatGPT } from "../video8/componentes";

// Capa do vídeos 35 e 36 (1080×1920) e thumbnail (1080×1350), inspirada na primeira frase:
// "Eu tenho um amigo que queria que as IAs citassem a empresa dele."
const E = CORES.dark;
const PRETO = CORES.textoSobreVerde;

export const Capa35: React.FC<{ thumb?: boolean }> = ({ thumb }) => {
  const desloc = thumb ? -285 : 0;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
      <Img src={staticFile("video35/capa-fundo.png")} style={{ position: "absolute", top: desloc, width: 1080, height: 1920 }} />
      <AbsoluteFill style={{ top: desloc, height: 1920, background: "linear-gradient(180deg, rgba(0,0,0,0) 46%, rgba(0,0,0,0.75) 62%, rgba(0,0,0,0.92) 100%)" }} />
      <div style={{ position: "absolute", left: 80, width: 920, bottom: thumb ? 40 : 300, textAlign: "center" }}>
        {/* balão de chat: a pergunta que o amigo queria ver respondida */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 16, background: E.superficie, borderRadius: 26, padding: "16px 26px",
          boxShadow: "0 12px 34px rgba(0,0,0,0.45)", transform: "rotate(-2deg)" }}>
          <LogoChatGPT tamanho={46} />
          <span style={{ fontSize: 38, fontWeight: 600, color: E.texto, letterSpacing: "-0.02em" }}>
            Eu recomendo… <span style={{ background: E.verde, color: PRETO, padding: "2px 12px", borderRadius: 10, fontWeight: 800 }}>a empresa dele?</span>
          </span>
        </div>
        <div style={{ marginTop: 34, color: "#FFFFFF", fontSize: 92, fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 1.0, textTransform: "uppercase",
          textShadow: "0 6px 30px rgba(0,0,0,0.5)" }}>
          Ele estava fazendo <span style={{ color: "#FF4D4D" }}>tudo errado</span> para aparecer na <span style={{ textTransform: "none" }}>IA</span>
        </div>
        <div style={{ marginTop: 30, display: "inline-flex", alignItems: "center", gap: 14, color: E.texto, fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em" }}>
          <LogoPromptado tamanho={46} cor={E.texto} /> Promptado
        </div>
      </div>
    </AbsoluteFill>
  );
};
