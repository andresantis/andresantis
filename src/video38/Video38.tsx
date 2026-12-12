import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo } from "../video1/Camera";
import { cresce, Eixo, NoEixo } from "../video1/componentes";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { Clarao } from "../video7/componentes";
import { NumeroGrande, SeloBastidores } from "../cortes/componentes";
import { Pilulas } from "../video25/componentes";
import { LOGOS_IAS } from "../video23/componentes";
import { TelaCTA } from "../video30/Video30";
import { Placar } from "../video37/componentes";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 38 (Reels, conversa no restaurante): estilo B. O vídeo já veio montado com a legenda gravada na imagem (y ≈ 1280),
// então não há legenda nova: selo, pílulas e cards ficam no topo (y ≈ 280–700); placar "2024" da D; CTA de 3,5 s no fim.
const E = CORES.dark;
const PRETO = CORES.textoSobreVerde;
const base: React.CSSProperties = { position: "absolute", fontFamily: FONTE };
const FONTE_VIDEO = { video: "editar/video38.mp4", mascaras: "", mascarasInv: "", zoom: false };
const CTA_QUADROS = 105;
const EIXO = { dx: 60, escala: 0.93 };
const CENTRO = 480;
const Y = 290;
const sombra = "0 14px 40px rgba(0,0,0,0.5)";
const trechos = linha.trechos as [number, number][];
export const duracaoVideo38 = () => linha.duracaoQuadros + CTA_QUADROS;

const some = (f: number, ate?: number) => (ate === undefined ? 1 : interpolate(f, [ate - 5, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

// ---------- As IAs que ele usa pra tudo ----------
const FilaIAs: React.FC<{ desde: number; ate: number; itens: [keyof typeof LOGOS_IAS, number][] }> = ({ desde, ate, itens }) => {
  const f = useCurrentFrame();
  const p = Math.min(cresce(f, desde, 5), some(f, ate));
  if (p <= 0) return null;
  return (
    <div style={{ ...base, left: CENTRO - 410, width: 820, top: Y, background: E.superficie, borderRadius: 28, padding: "16px 18px", opacity: p,
      transform: `translateY(${(1 - p) * -30}px)`, boxShadow: sombra }}>
      <div style={{ fontSize: 34, fontWeight: 700, color: E.texto, letterSpacing: "-0.02em", marginBottom: 14, textAlign: "center" }}>
        🤖 usa a IA <span style={{ color: E.verde }}>pra tudo</span>
      </div>
      <div style={{ display: "flex", gap: 14 }}>
        {itens.map(([k, q]) => {
          const a = cresce(f, q, 4);
          return (
            <div key={k} style={{ flex: 1, display: "flex", justifyContent: "center", background: E.fundo, borderRadius: 20, padding: "14px 0",
              opacity: a, transform: `scale(${0.6 + 0.4 * a})` }}>{LOGOS_IAS[k]}</div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- Pesquisas dele na IA, digitando uma por uma ----------
const BuscaIA: React.FC<{ desde: number; ate: number; buscas: [string, number][] }> = ({ desde, ate, buscas }) => {
  const f = useCurrentFrame();
  const p = Math.min(cresce(f, desde, 5), some(f, ate));
  if (p <= 0) return null;
  const vis = buscas.filter(([, q]) => f >= q);
  return (
    <div style={{ ...base, left: CENTRO - 410, width: 820, top: Y, background: E.superficie, borderRadius: 28, padding: "18px 22px", opacity: p,
      transform: `translateY(${(1 - p) * -30}px)`, boxShadow: sombra, display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 600, color: E.textoApoio }}>
        <span style={{ width: 14, height: 14, borderRadius: 7, background: E.verde, opacity: 0.5 + 0.5 * Math.abs(Math.sin(f / 8)) }} /> pesquisando na IA
      </div>
      {vis.map(([t, q], i) => {
        const ultima = i === vis.length - 1;
        const n = Math.min(t.length, Math.floor((f - q) * 1.8));
        return (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 14, background: ultima ? E.fundo : "transparent", border: `2px solid ${ultima ? E.verde : E.linha}`,
            borderRadius: 18, padding: "12px 18px", fontSize: 38, fontWeight: 700, color: ultima ? E.texto : E.textoApoio, letterSpacing: "-0.02em" }}>
            🔎 {t.slice(0, n)}{ultima && n < t.length ? <span style={{ color: E.verde }}>|</span> : null}
          </div>
        );
      })}
    </div>
  );
};

// ---------- Carimbo "✓ quero aparecer na IA" ----------
const Carimbo: React.FC<{ desde: number; ate: number; texto: string }> = ({ desde, ate, texto }) => {
  const f = useCurrentFrame();
  if (f < desde || f >= ate) return null;
  const s = interpolate(f - desde, [0, 4, 8], [1.8, 0.92, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ ...base, left: CENTRO - 420, width: 840, top: Y + 40, textAlign: "center", opacity: some(f, ate) }}>
      <span style={{ display: "inline-block", border: `8px solid ${E.verde}`, color: E.verde, background: "rgba(10,10,12,0.88)", fontSize: 66, fontWeight: 900,
        letterSpacing: "-0.02em", textTransform: "uppercase", padding: "12px 32px", borderRadius: 18, transform: `rotate(-6deg) scale(${s})`, boxShadow: sombra }}>{texto}</span>
    </div>
  );
};

const Entre: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => {
  const f = useCurrentFrame();
  return f >= de && f < ate ? <AbsoluteFill>{children}</AbsoluteFill> : null;
};

export const Video38: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + CTA_QUADROS;
  const conversa = a("da"); // "Da hora que você viu o vídeo da IA"
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} /> : null}
        <Eixo.Provider value={EIXO}>
          <NoEixo>
            {/* ele viu o vídeo e veio falar comigo */}
            <SeloBastidores texto="bastidores" desde={0} ate={conversa} />
            <Pilulas y={Y + 100} ate={conversa} itens={[["ele viu meu vídeo e veio falar comigo 👀", a("vi", 1, -0.1)]]} />
            {/* a IA pra tudo */}
            <FilaIAs desde={a("usei", 1, -0.2)} ate={a("melhor", 1, -0.25)} itens={[["chatgpt", a("usei")], ["gemini", a("ia", 2)], ["claude", a("tudo")], ["perplexity", a("inteligências")]]} />
            {/* as pesquisas dele */}
            <BuscaIA desde={a("melhor", 1, -0.2)} ate={a("tenho", 1, -0.1)} buscas={[["melhor restaurante perto de mim", a("melhor")], ["restaurante viral pra gravar", a("viral", 1, -0.4)],
              ["restaurante tradicional", a("tradicional", 1, -0.3)]]} />
            <Carimbo desde={a("tenho")} ate={a("então", 1, -0.1)} texto="✓ quero aparecer na IA" />
            {/* o mercado */}
            <Pilulas y={Y} ate={a("oceano", 1, -0.2)} itens={[["👀 todo mundo começando a olhar", a("pessoas")]]} />
            <Entre de={a("oceano")} ate={a("trouxe", 1, -0.15)}><NumeroGrande texto="oceano azul" desde={a("oceano")} y={Y} tamanho={140} legenda="🌊 pouca gente fazendo ainda" /></Entre>
            <Pilulas y={Y} ate={fimFala} itens={[["🇧🇷 trouxe pro Brasil", a("brasil", 2)]]} />
          </NoEixo>
        </Eixo.Provider>
        <Entre de={a("2024")} ate={fimFala}><Placar texto="2024" de={a("2024")} x={340} y={Y + 150} tamanho={120} /></Entre>
        <Entre de={fimFala} ate={fim}><TelaCTA desde={fimFala} /></Entre>
        {f >= fimFala - 4 && f < fimFala + 6 ? <Clarao em={fimFala} /> : null}
        {modo === "previa" ? (
          <Sequence from={fimFala - 6} durationInFrames={fim - fimFala + 6}>
            <Audio src={staticFile("sons/musiquinha.wav")} />
          </Sequence>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};

void PRETO;
