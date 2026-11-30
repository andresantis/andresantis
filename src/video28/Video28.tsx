import { AbsoluteFill, Audio, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { siGooglegemini, siPerplexity } from "simple-icons";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo, QuadrosGlitch } from "../video1/Camera";
import { cresce, Eixo, NoEixo } from "../video1/componentes";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { blocosKaraoke, LegendaKaraoke } from "../video6/componentes";
import { Clarao } from "../video7/componentes";
import { LogoChatGPT } from "../video8/componentes";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 28 (Reels): estilo C (demonstração) com o preço no estilo A.
// 0–7 s você de frente (preço); 7–40 s de costas no monitor, com a GRAVAÇÃO DA PLATAFORMA numa janela de navegador no alto
// (sobre a parede escura); 40–43 s você de frente na CTA. Legenda karaokê embaixo (y ≈ 1400).
const E = CORES.dark;
const PRETO = CORES.textoSobreVerde;
const base: React.CSSProperties = { position: "absolute", fontFamily: FONTE };
const FONTE_VIDEO = { video: "editar/video28.mp4", mascaras: "", mascarasInv: "", zoom: false };
const SEGURA_NO_FIM = 15;
const EIXO = { dx: 60, escala: 0.93 };
const sombra = "0 16px 44px rgba(0,0,0,0.55)";

export const duracaoVideo28 = () => linha.duracaoQuadros + SEGURA_NO_FIM;
const trechos = linha.trechos as [number, number][];

const Entre: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => {
  const f = useCurrentFrame();
  return f >= de && f < ate ? <AbsoluteFill>{children}</AbsoluteFill> : null;
};

// ---------- Preço: dígitos rolando como caça-níquel, pulo e brilho; depois vira um selo no topo ----------
const Digito: React.FC<{ d: string; para: number }> = ({ d, para }) => {
  const f = useCurrentFrame();
  if (!/\d/.test(d)) return <span>{d}</span>;
  const rolando = f < para;
  const n = rolando ? (Math.floor(f * 1.7) + Number(d) * 3) % 10 : Number(d);
  const pulo = interpolate(f - para, [0, 3, 6], [1.25, 0.95, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <span style={{ display: "inline-block", filter: rolando ? "blur(4px)" : undefined, transform: `translateY(${rolando ? ((f * 37) % 30) - 15 : 0}px) scale(${pulo})` }}>
      {n}
    </span>
  );
};
const Preco: React.FC<{ desde: number; vira: number; ate: number }> = ({ desde, vira, ate }) => {
  const f = useCurrentFrame();
  const texto = "13,30";
  if (f < vira) {
    const p = cresce(f, desde, 4);
    const brilho = 0.5 + 0.5 * Math.abs(Math.sin((f - desde) / 6));
    return (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.78) 58%, rgba(0,0,0,0.78) 78%, rgba(0,0,0,0) 92%)", opacity: p }} />
        <div style={{ ...base, left: 0, width: 1080, top: 1010, textAlign: "center", opacity: p }}>
          <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: "-0.02em", color: "#FFFFFF", textTransform: "uppercase" }}>por apenas</div>
          <div style={{ display: "inline-flex", alignItems: "baseline", fontSize: 230, fontWeight: 800, letterSpacing: "-0.06em", lineHeight: 1, color: E.verde,
            textShadow: `0 0 ${40 * brilho}px rgba(34,197,94,0.75), 0 10px 40px rgba(0,0,0,0.6)` }}>
            <span style={{ fontSize: 110, marginRight: 10 }}>R$</span>
            {texto.split("").map((d, i) => <Digito key={i} d={d} para={desde + 8 + i * 3} />)}
            <span style={{ fontSize: 80, color: "#FFFFFF", marginLeft: 8, opacity: cresce(f, desde + 24, 5) }}>/dia</span>
          </div>
        </div>
      </>
    );
  }
  const s = cresce(f, vira, 8);
  const sai = interpolate(f, [ate - 6, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ ...base, left: 0, width: 1080, top: interpolate(s, [0, 1], [1060, 270]), textAlign: "center", opacity: sai }}>
      <span style={{ display: "inline-block", background: E.verde, color: PRETO, fontWeight: 800, letterSpacing: "-0.04em",
        fontSize: interpolate(s, [0, 1], [150, 64]), padding: `${interpolate(s, [0, 1], [0, 14])}px ${interpolate(s, [0, 1], [0, 34])}px`, borderRadius: 999,
        boxShadow: sombra, transform: "rotate(-3deg)" }}>
        R$ 13,30<span style={{ fontSize: "0.6em" }}>/dia</span>
      </span>
    </div>
  );
};

// ---------- Janela de navegador com a gravação da plataforma ----------
// inicio: segundo da gravação; zoom: [x%, y%, escala final]
const W = 1000, H = Math.round((W * 1080) / 1920);
const Janela: React.FC<{ desde: number; ate: number; inicio: number; zoom?: [number, number, number]; rotulo?: string; entra?: boolean; top?: number }> = ({
  desde, ate, inicio, zoom, rotulo, entra, top = 250,
}) => {
  const f = useCurrentFrame();
  if (f < desde || f >= ate) return null;
  const p = entra ? cresce(f, desde, 8) : 1;
  const z = zoom ? interpolate(f, [desde + 4, desde + 20], [1, zoom[2]], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - (1 - t) ** 3 }) : 1;
  const r = rotulo ? cresce(f, desde + 6, 5) : 0;
  return (
    <div style={{ ...base, left: 40, top, width: W, opacity: p, transform: `translateY(${(1 - p) * -60}px) scale(${0.9 + 0.1 * p})` }}>
      <div style={{ borderRadius: 22, overflow: "hidden", background: "#1C1C1E", boxShadow: sombra, border: "2px solid #2C2C2E" }}>
        <div style={{ height: 46, display: "flex", alignItems: "center", gap: 10, padding: "0 18px", background: "#1C1C1E" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
          <span style={{ flex: 1, marginLeft: 16, height: 28, borderRadius: 8, background: "#2C2C2E", display: "flex", alignItems: "center", gap: 8,
            padding: "0 12px", fontSize: 18, color: E.textoApoio }}>
            <LogoPromptado tamanho={18} cor={E.textoApoio} /> app.promptado.com
          </span>
        </div>
        <div style={{ position: "relative", width: W, height: H, overflow: "hidden", background: "#fff" }}>
          <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: zoom ? `${zoom[0]}% ${zoom[1]}%` : "50% 50%" }}>
            <Sequence from={desde} layout="none">
              <OffthreadVideo src={staticFile("editar/video28-plataforma.mp4")} startFrom={Math.round(inicio * 30)} muted style={{ width: W, height: H }} />
            </Sequence>
          </div>
        </div>
      </div>
      {r > 0 ? (
        <div style={{ marginTop: -26, textAlign: "center", opacity: r, transform: `translateY(${(1 - r) * 20}px)` }}>
          <span style={{ display: "inline-block", background: E.verde, color: PRETO, fontSize: 46, fontWeight: 800, letterSpacing: "-0.02em", padding: "14px 32px",
            borderRadius: 999, boxShadow: sombra }}>{rotulo}</span>
        </div>
      ) : null}
    </div>
  );
};

// ---------- Logos das IAs que saltam quando você fala cada nome ----------
const ico = (path: string, cor: string) => <svg viewBox="0 0 24 24" width={58} height={58}><path d={path} fill={cor} /></svg>;
const LogosIAs: React.FC<{ itens: [string, React.ReactNode, number][]; ate: number }> = ({ itens, ate }) => {
  const f = useCurrentFrame();
  const sai = interpolate(f, [ate - 5, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ ...base, left: 0, width: 1080, top: 880, display: "flex", justifyContent: "center", gap: 16, opacity: sai }}>
      {itens.map(([nome, logo, q]) => {
        const c = cresce(f, q, 5);
        const pulo = interpolate(f - q, [0, 4, 8], [0.6, 1.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return c > 0 ? (
          <span key={nome} style={{ display: "inline-flex", alignItems: "center", gap: 12, background: E.superficie, color: E.texto, fontSize: 38, fontWeight: 700,
            padding: "12px 22px 12px 14px", borderRadius: 999, boxShadow: sombra, transform: `scale(${pulo})`, opacity: c }}>{logo}{nome}</span>
        ) : null;
      })}
    </div>
  );
};

// ---------- Enquete (como a figurinha do Instagram) com o dedo tocando em "NÃO SEI" ----------
const Enquete: React.FC<{ desde: number; ate: number; toque: number }> = ({ desde, ate, toque }) => {
  const f = useCurrentFrame();
  const sai = interpolate(f, [ate - 6, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p = Math.min(cresce(f, desde, 6), sai);
  if (p <= 0) return null;
  const t = cresce(f, toque + 3, 12);
  const dedo = interpolate(f, [desde + 6, toque], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const apertado = f >= toque && f < toque + 4;
  const opc = (texto: string, pct: number, escolhida: boolean) => (
    <div style={{ position: "relative", height: 96, borderRadius: 20, background: "#F2F2F7", overflow: "hidden", marginTop: 16 }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${pct * t}%`, background: escolhida ? E.verde : "#D2D2D7" }} />
      <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", height: "100%", padding: "0 28px",
        fontSize: 44, fontWeight: 800, color: "#1D1D1F" }}>
        <span>{texto}</span>{escolhida && t > 0.5 ? <span>✓</span> : null}
      </div>
    </div>
  );
  return (
    <div style={{ ...base, left: 140, width: 800, top: 300, opacity: p, transform: `scale(${0.85 + 0.15 * p}) rotate(-2deg)` }}>
      <div style={{ background: "#FFFFFF", borderRadius: 34, padding: "32px 34px 36px", boxShadow: sombra }}>
        <div style={{ fontSize: 50, fontWeight: 800, letterSpacing: "-0.04em", color: "#1D1D1F", textAlign: "center", lineHeight: 1.1 }}>
          Sua empresa aparece<br />no ChatGPT?
        </div>
        {opc("SIM", 0, false)}
        {opc("NÃO SEI 🤔", 100, true)}
      </div>
      <span style={{ position: "absolute", left: interpolate(dedo, [0, 1], [700, 520]), top: interpolate(dedo, [0, 1], [560, 330]), fontSize: 110,
        transform: `scale(${apertado ? 0.85 : 1}) rotate(-15deg)` }}>👆</span>
    </div>
  );
};

// ---------- CTA: botão "Agendar minha reunião ↓" com seta pulando para baixo, dedo tocando e card de diagnóstico ----------
const CTA: React.FC<{ desde: number; toque: number; diagnostico: number }> = ({ desde, toque, diagnostico }) => {
  const f = useCurrentFrame();
  const p = cresce(f, desde, 6);
  if (p <= 0) return null;
  const pulso = f >= toque ? 1 + 0.06 * Math.abs(Math.sin((f - toque) / 4)) : 1;
  const apertado = f >= toque && f < toque + 5;
  const seta = Math.abs(Math.sin((f - desde) / 5)) * 26;
  const d = cresce(f, diagnostico, 6);
  const dedo = interpolate(f, [desde + 8, toque], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      {d > 0 ? (
        <div style={{ ...base, left: 140, width: 800, top: 280, opacity: d, transform: `translateY(${(1 - d) * -30}px)` }}>
          <div style={{ background: E.superficie, borderRadius: 30, padding: "24px 30px", display: "flex", alignItems: "center", gap: 22, boxShadow: sombra }}>
            <span style={{ fontSize: 70 }}>📋</span>
            <div>
              <div style={{ fontSize: 30, fontWeight: 600, color: E.textoApoio }}>na reunião você recebe</div>
              <div style={{ fontSize: 50, fontWeight: 800, letterSpacing: "-0.04em", color: E.texto }}>o diagnóstico da sua marca</div>
            </div>
          </div>
        </div>
      ) : null}
      <div style={{ ...base, left: 0, width: 1080, top: 1215, textAlign: "center", opacity: p, transform: `scale(${0.85 + 0.15 * p})` }}>
        <span style={{ position: "relative", display: "inline-block", background: E.verde, color: PRETO, fontSize: 60, fontWeight: 800, letterSpacing: "-0.03em",
          padding: "30px 50px", borderRadius: 26, boxShadow: `0 0 ${f >= toque ? 50 : 0}px rgba(34,197,94,0.7), ${sombra}`,
          transform: `scale(${pulso * (apertado ? 0.93 : 1)})` }}>
          Agendar minha reunião
          <span style={{ position: "absolute", left: interpolate(dedo, [0, 1], [640, 470]), top: interpolate(dedo, [0, 1], [190, 60]), fontSize: 100,
            transform: "rotate(-15deg)" }}>👆</span>
        </span>
        <div style={{ marginTop: 6 + seta * 0.6, fontSize: 70, lineHeight: 1, color: E.verde, fontWeight: 800, textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>↓</div>
        <div style={{ fontSize: 36, fontWeight: 700, color: "#FFFFFF", textShadow: "0 4px 18px rgba(0,0,0,0.8)" }}>toque no botão abaixo</div>
      </div>
    </>
  );
};

export const Video28: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const blocos = blocosKaraoke(palavras, linha.duracaoQuadros);
  const fim = linha.duracaoQuadros + SEGURA_NO_FIM;
  const preco = a("r1330");
  const plat = a("com");
  const cta = a("entre", 2);
  const enquete = a("quer");
  const telas: [number, number, number, [number, number, number] | undefined, string | undefined][] = [
    [plat, a("acompanha"), 6, undefined, undefined],
    [a("acompanha"), a("descobre"), 12, [34, 63, 1.9], "👀 seus concorrentes"],
    [a("descobre"), a("melhorar"), 24.6, [55, 45, 1.2], "📰 fontes que influenciam a IA"],
    [a("melhorar"), a("aparecer"), 36.2, [60, 55, 1.15], "✍️ conteúdos para o seu blog"],
    [a("aparecer"), enquete, 46.5, [35, 45, 1.3], "💬 o que as pessoas perguntam"],
  ];
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
        ) : (
          <QuadrosGlitch trechos={trechos} glitch={[]} />
        )}
        {f < 8 ? <Clarao em={preco} /> : null}
        <Preco desde={preco} vira={a("sua")} ate={plat} />
        {telas.map(([de, ate, ini, zoom, rotulo], i) => (
          <Janela key={i} desde={de} ate={ate} inicio={ini} zoom={zoom} rotulo={rotulo} entra={i === 0} />
        ))}
        <LogosIAs ate={a("acompanha")} itens={[
          ["ChatGPT", <LogoChatGPT key="c" tamanho={58} />, a("chatgpt")],
          ["Gemini", ico(siGooglegemini.path, `#${siGooglegemini.hex}`), a("gemini")],
          ["Perplexity", ico(siPerplexity.path, "#FFFFFF"), a("perplexity")],
        ]} />
        <Enquete desde={enquete} ate={cta} toque={a("destacar")} />
        <Entre de={cta} ate={fim}><CTA desde={cta} toque={a("clica")} diagnostico={a("diagnóstico")} /></Entre>
        {[enquete, cta].map((q) => (f >= q - 4 && f < q + 6 ? <Clarao key={q} em={q} /> : null))}
        <Eixo.Provider value={EIXO}>
          <NoEixo>
            <LegendaKaraoke blocos={blocos} centroY={1420} escondida={f < a("sua") || f >= cta} />
          </NoEixo>
        </Eixo.Provider>
        {modo === "previa" ? (
          <>
            <Sequence from={Math.max(0, preco - 4)} durationInFrames={20}>
              <Audio src={staticFile("sons/subida.wav")} />
            </Sequence>
            <Sequence from={a("clica")} durationInFrames={fim - a("clica")}>
              <Audio src={staticFile("sons/musiquinha.wav")} />
            </Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
