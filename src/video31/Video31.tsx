import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo, QuadrosGlitch } from "../video1/Camera";
import { cresce, Eixo, NoEixo } from "../video1/componentes";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { Clarao, LegendaUmaPalavra } from "../video7/componentes";
import { SeloBastidores } from "../cortes/componentes";
import { Pilulas } from "../video25/componentes";
import { TelaCTA } from "../video30/Video30";
import { LogoChatGPT } from "../video8/componentes";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 31 (Reels, mesma reunião do vídeo 30): estilo B. Selo, pílulas e cards no topo (y ≈ 280), legenda de 1 palavra
// no peito (y ≈ 1350) e a mesma CTA de 3,5 s do vídeo 30 no fim (sem fala).
const E = CORES.dark;
const PRETO = CORES.textoSobreVerde;
const base: React.CSSProperties = { position: "absolute", fontFamily: FONTE };
const FONTE_VIDEO = { video: "editar/video31.mp4", mascaras: "", mascarasInv: "", zoom: false };
const CTA_QUADROS = 105;
const EIXO = { dx: 60, escala: 0.93 };
const CENTRO = 480;
const Y = 280;
const sombra = "0 14px 40px rgba(0,0,0,0.5)";
const VERDES = ["40%", "40", "visibilidade", "reputação", "reputacao", "360", "pecado", "aparecer"];

export const duracaoVideo31 = () => linha.duracaoQuadros + CTA_QUADROS;
const trechos = linha.trechos as [number, number][];

const useFade = (desde: number, ate: number) => {
  const f = useCurrentFrame();
  const sai = interpolate(f, [ate - 5, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return { f, p: Math.min(cresce(f, desde, 5), sai) };
};
const Entre: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => {
  const f = useCurrentFrame();
  return f >= de && f < ate ? <AbsoluteFill>{children}</AbsoluteFill> : null;
};

// ---------- "+40%" (contador) com "de visibilidade" ----------
const Mais40: React.FC<{ desde: number; ate: number; y: number }> = ({ desde, ate, y }) => {
  const { f, p } = useFade(desde, ate);
  if (p <= 0) return null;
  const n = Math.round(interpolate(f, [desde, desde + 16], [0, 40], { extrapolateRight: "clamp", easing: (t) => 1 - (1 - t) ** 3 }));
  const pulo = interpolate(f - desde - 16, [0, 4, 8], [1.2, 0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ ...base, left: CENTRO - 380, width: 760, top: y, textAlign: "center", background: "rgba(10,10,12,0.88)", borderRadius: 34, padding: "14px 0 24px",
      opacity: p, boxShadow: sombra }}>
      <div style={{ fontSize: 190, fontWeight: 800, letterSpacing: "-0.07em", lineHeight: 1, color: E.verde, transform: `scale(${pulo})` }}>+{n}%</div>
      <div style={{ fontSize: 44, fontWeight: 800, color: E.texto, textTransform: "uppercase", letterSpacing: "-0.02em" }}>de visibilidade nas <span style={{ textTransform: "none" }}>IAs</span></div>
    </div>
  );
};

// ---------- Onde a IA busca informação: chips entrando ----------
const OndeBusca: React.FC<{ desde: number; ate: number; itens: [string, number][] }> = ({ desde, ate, itens }) => {
  const { f, p } = useFade(desde, ate);
  if (p <= 0) return null;
  return (
    <div style={{ ...base, left: CENTRO - 410, width: 820, top: Y, background: E.superficie, borderRadius: 30, padding: "20px 26px 24px", opacity: p, boxShadow: sombra }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 32, fontWeight: 600, color: E.textoApoio }}>
        <LogoChatGPT tamanho={36} /> onde a IA busca informação
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
        {itens.map(([t, q]) => {
          const c = cresce(f, q, 4);
          return c > 0 ? <span key={t} style={{ background: E.linha, color: E.texto, fontSize: 36, fontWeight: 700, padding: "12px 20px", borderRadius: 16,
            transform: `scale(${0.8 + 0.2 * c})`, opacity: c }}>{t}</span> : null;
        })}
      </div>
    </div>
  );
};

// ---------- Trabalho 360°: sua marca no centro e os canais em volta, acendendo ----------
const Circulo360: React.FC<{ desde: number; ate: number }> = ({ desde, ate }) => {
  const { f, p } = useFade(desde, ate);
  if (p <= 0) return null;
  const canais = ["🌐 site", "📱 redes", "📰 notícias", "✍️ blog"];
  const R = 150, cx = 410, cy = 190;
  const giro = interpolate(f, [desde, desde + 30], [0, 360], { extrapolateRight: "clamp" });
  return (
    <div style={{ ...base, left: CENTRO - 410, width: 820, top: Y - 20, height: 400, opacity: p }}>
      <svg width={820} height={400} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={E.linha} strokeWidth={6} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={E.verde} strokeWidth={8} strokeDasharray={2 * Math.PI * R}
          strokeDashoffset={2 * Math.PI * R * (1 - giro / 360)} transform={`rotate(-90 ${cx} ${cy})`} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: cx - 90, top: cy - 90, width: 180, height: 180, borderRadius: 90, background: E.superficie, display: "flex",
        flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: sombra }}>
        <div style={{ fontSize: 58, fontWeight: 800, color: E.verde, letterSpacing: "-0.04em" }}>360°</div>
        <div style={{ fontSize: 24, fontWeight: 700, color: E.texto }}>sua marca</div>
      </div>
      {canais.map((c, i) => {
        const ang = (-90 + i * 90) * (Math.PI / 180);
        const q = cresce(f, desde + 6 + i * 6, 5);
        return (
          <span key={c} style={{ position: "absolute", left: cx + Math.cos(ang) * (R + 40) - 100, top: cy + Math.sin(ang) * (R + 20) - 28, width: 200, textAlign: "center" }}>
            <span style={{ display: "inline-block", background: E.verde, color: PRETO, fontSize: 32, fontWeight: 800, padding: "8px 18px", borderRadius: 999,
              opacity: q, transform: `scale(${0.7 + 0.3 * q})`, boxShadow: sombra }}>{c}</span>
          </span>
        );
      })}
    </div>
  );
};

// ---------- Chat da IA: duas perguntas e a resposta "Pecado ✓" ----------
const ChatPecado: React.FC<{ desde: number; ate: number; r1: number; p2: number; r2: number }> = ({ desde, ate, r1, p2, r2 }) => {
  const { f, p } = useFade(desde, ate);
  if (p <= 0) return null;
  const digita = (t: string, de: number) => t.slice(0, Math.floor(Math.min(t.length, Math.max(0, f - de) * 1.8)));
  const per = (t: string, de: number) => (
    <div style={{ textAlign: "right", marginTop: 12 }}>
      <span style={{ display: "inline-block", background: E.linha, fontSize: 34, fontWeight: 600, padding: "10px 18px", borderRadius: "20px 20px 6px 20px" }}>{digita(t, de)}</span>
    </div>
  );
  const res = (de: number) => {
    const c = cresce(f, de, 5);
    return c > 0 ? (
      <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 12, opacity: c, transform: `translateY(${(1 - c) * 12}px)` }}>
        <LogoChatGPT tamanho={34} />
        <span style={{ fontSize: 36, fontWeight: 700 }}>Recomendo o <span style={{ background: E.verde, color: PRETO, padding: "2px 12px", borderRadius: 10 }}>Pecado ✓</span></span>
      </div>
    ) : null;
  };
  return (
    <div style={{ ...base, left: CENTRO - 410, width: 820, top: Y - 10, background: E.superficie, borderRadius: 30, padding: "14px 24px 20px", color: E.texto,
      opacity: p, boxShadow: sombra }}>
      {per("Qual o melhor restaurante do Tatuapé?", desde)}
      {res(r1)}
      {f >= p2 ? per("Melhor parmegiana do Brasil?", p2) : null}
      {f >= p2 ? res(r2) : null}
    </div>
  );
};

export const Video31: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + CTA_QUADROS;
  const volta = a("metrópoles");
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
        ) : (
          <QuadrosGlitch trechos={trechos} glitch={[]} />
        )}
        <Eixo.Provider value={EIXO}>
          <NoEixo>
            {/* gancho */}
            <SeloBastidores texto="bastidores" desde={0} ate={volta} />
            <Mais40 desde={a("visibilidade")} ate={volta} y={Y + 90} />
            {/* onde a IA busca */}
            <OndeBusca desde={volta} ate={a("trabalho")} itens={[["📰 portais de notícia", volta], ["💼 LinkedIn", a("linkedin")], ["📸 Instagram", a("instagram")]]} />
            <Circulo360 desde={a("trabalho")} ate={a("isso", 2)} />
            <Mais40 desde={a("isso", 2)} ate={a("então")} y={Y} />
            <ChatPecado desde={a("pesquisar")} ate={a("então", 2)} r1={a("pecado")} p2={a("quero")} r2={a("pecado", 2)} />
            <Pilulas y={Y} ate={a("hoje")} itens={[["trouxe isso para o Brasil", a("trazer"), true]]} />
            <Pilulas y={Y} ate={a("então", 3)} itens={[["🏢 grandes empresas", a("empresas")]]} />
            <Pilulas y={Y} ate={fimFala} itens={[["⭐ reputação", a("reputação")], ["👁️ visibilidade", a("visibilidade", 3), true]]} />
            <LegendaUmaPalavra palavras={palavras} verdes={VERDES} y={1350} escondida={f >= fimFala} />
          </NoEixo>
        </Eixo.Provider>
        {f >= volta - 4 && f < volta + 6 ? <Clarao em={volta} /> : null}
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
void LogoPromptado;
