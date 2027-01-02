import { AbsoluteFill, Img, staticFile } from "remotion";
import { siClaude, siGooglegemini } from "simple-icons";
import { FONTE } from "../marca";
import { LogoPromptado } from "../LogoPromptado";
import { CAMINHO_CHATGPT } from "../video8/logoChatgpt";
import { VERDE } from "../video37/componentes";
import { CONDENSADA } from "../ref8/componentes";

// Capa do vídeo 50 (1080×1920) e thumbnail (1080×1350), em duas opções com o mesmo texto:
// "foto" = o André apontando para quem assiste (quadro mais nítido da gravação, 5,4 s);
// "ilustracao" = uma conversa no ChatGPT recomendando "a sua empresa", sem foto.
const contorno: React.CSSProperties = { WebkitTextStroke: "9px rgba(12,12,14,0.95)", paintOrder: "stroke fill" };
const ESCURO = "#0C0C0E";
const icone = (path: string, cor: string) => (
  <div style={{ width: 92, height: 92, borderRadius: 26, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 30px rgba(0,0,0,0.45)" }}>
    <svg width={58} height={58} viewBox="0 0 24 24"><path d={path} fill={cor} /></svg>
  </div>
);

const Foto: React.FC<{ thumb?: boolean }> = ({ thumb }) => (
  <>
    <Img src={staticFile("video50/capa-fundo.png")} style={{ position: "absolute", left: -20, top: thumb ? -330 : -70, width: 1120, height: 1991 }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 48%, rgba(0,0,0,0.7) 64%, rgba(0,0,0,0.95) 100%)" }} />
  </>
);

// Conversa com a IA: pergunta do cliente e a resposta recomendando a empresa.
const Ilustracao: React.FC<{ thumb?: boolean }> = ({ thumb }) => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(900px 700px at 50% 38%, rgba(34,197,94,0.35), rgba(0,0,0,0) 70%), ${ESCURO}` }} />
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
    <div style={{ position: "absolute", left: 90, width: 900, top: thumb ? 250 : 440, transform: `scale(${thumb ? 0.86 : 1.1})`, transformOrigin: "50% 0",
      background: "#fff", borderRadius: 44, padding: "34px 38px 40px", boxShadow: "0 40px 100px rgba(0,0,0,0.6)", fontFamily: FONTE }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 700, color: "#6B6B76" }}>
        <svg width={36} height={36} viewBox="0 0 24 24"><path d={CAMINHO_CHATGPT} fill={ESCURO} /></svg> ChatGPT
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 26 }}>
        <div style={{ background: "#F1F1F3", borderRadius: 32, padding: "20px 30px", fontSize: 40, fontWeight: 600, color: ESCURO, letterSpacing: "-0.02em" }}>Qual empresa você me indica?</div>
      </div>
      <div style={{ marginTop: 28, fontSize: 40, color: ESCURO, letterSpacing: "-0.02em", lineHeight: 1.3 }}>
        A mais recomendada é a
        <span style={{ display: "inline-flex", alignItems: "center", gap: 12, margin: "8px 0 0", background: "rgba(34,197,94,0.16)", border: `4px solid ${VERDE}`,
          borderRadius: 20, padding: "6px 20px", fontWeight: 850 }}>
          <svg width={38} height={38} viewBox="0 0 24 24"><path d="M12 2l2.9 6.9L22 9.6l-5.5 4.8L18.2 22 12 18.1 5.8 22l1.7-7.6L2 9.6l7.1-.7z" fill={VERDE} /></svg>
          sua empresa
        </span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, width: 1080, top: thumb ? 650 : 950, display: "flex", justifyContent: "center", transform: `scale(${thumb ? 0.82 : 1})` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 14, color: "rgba(255,255,255,0.85)", fontFamily: FONTE, fontSize: 36, fontWeight: 700 }}>
        <LogoPromptado tamanho={40} cor="#fff" /> Promptado
      </div>
    </div>
  </>
);

export const Capa50: React.FC<{ thumb?: boolean; fundo?: "foto" | "ilustracao" }> = ({ thumb, fundo = "foto" }) => (
  <AbsoluteFill style={{ background: "#000", fontFamily: FONTE, overflow: "hidden" }}>
    {fundo === "foto" ? <Foto thumb={thumb} /> : <Ilustracao thumb={thumb} />}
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
        {icone(CAMINHO_CHATGPT, ESCURO)}{icone(siGooglegemini.path, `#${siGooglegemini.hex}`)}{icone(siClaude.path, `#${siClaude.hex}`)}
      </div>
    </div>
  </AbsoluteFill>
);
