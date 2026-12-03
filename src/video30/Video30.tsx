import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo, QuadrosGlitch } from "../video1/Camera";
import { cresce, Eixo, NoEixo } from "../video1/componentes";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { Clarao, LegendaUmaPalavra } from "../video7/componentes";
import { NumeroGrande, SeloBastidores } from "../cortes/componentes";
import { Pilulas, Traducao } from "../video25/componentes";
import { LogoChatGPT } from "../video8/componentes";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 30 (Reels, reunião no restaurante): estilo B. Câmera na mão alternando entre você e o dono do restaurante;
// selo e pílulas no topo (y ≈ 280), legenda de 1 palavra no peito (y ≈ 1350) e uma CTA de 3,5 s no fim (sem fala).
const E = CORES.dark;
const PRETO = CORES.textoSobreVerde;
const base: React.CSSProperties = { position: "absolute", fontFamily: FONTE };
const FONTE_VIDEO = { video: "editar/video30.mp4", mascaras: "", mascarasInv: "", zoom: false };
const CTA_QUADROS = 105; // 3,5 s de tela de chamada depois da última fala
const EIXO = { dx: 60, escala: 0.93 };
const CENTRO = 480;
const Y = 280;
const sombra = "0 14px 40px rgba(0,0,0,0.5)";
const VERDES = ["chatgpt", "clientes", "brand", "branding", "boom", "agora", "posicionamento", "canal"];

export const duracaoVideo30 = () => linha.duracaoQuadros + CTA_QUADROS;
const trechos = linha.trechos as [number, number][];

const useFade = (desde: number, ate: number) => {
  const f = useCurrentFrame();
  const sai = interpolate(f, [ate - 5, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return { f, p: Math.min(cresce(f, desde, 5), sai) };
};

// ---------- Card do ChatGPT: "novo canal de aquisição de clientes" ----------
const CardCanal: React.FC<{ desde: number; ate: number; y: number; novo?: number }> = ({ desde, ate, y, novo }) => {
  const { f, p } = useFade(desde, ate);
  if (p <= 0) return null;
  const n = novo === undefined ? 0 : cresce(f, novo, 5);
  return (
    <div style={{ ...base, left: CENTRO - 400, width: 800, top: y, background: E.superficie, borderRadius: 30, padding: "22px 28px", display: "flex",
      alignItems: "center", gap: 22, opacity: p, transform: `translateY(${(1 - p) * -30}px)`, boxShadow: sombra }}>
      <span style={{ flex: "none", width: 100, height: 100, borderRadius: 26, background: "#000", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <LogoChatGPT tamanho={66} />
      </span>
      <div>
        <div style={{ fontSize: 30, fontWeight: 600, color: E.textoApoio }}>ChatGPT</div>
        <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: "-0.04em", color: E.texto, lineHeight: 1.05 }}>
          novo canal de <span style={{ color: E.verde }}>aquisição de clientes</span>
        </div>
      </div>
      {n > 0 ? <span style={{ position: "absolute", right: -16, top: -22, background: E.verde, color: PRETO, fontSize: 30, fontWeight: 800,
        padding: "8px 18px", borderRadius: 999, transform: `scale(${0.7 + 0.3 * n}) rotate(6deg)`, opacity: n }}>+ novo canal</span> : null}
    </div>
  );
};

// ---------- Linha do tempo HOJE → 1 ANO → 2 ANOS, com a curva disparando no "boom" ----------
const LinhaTempo: React.FC<{ desde: number; ate: number; ano1: number; ano2: number; agora: number; boom: number }> = ({ desde, ate, ano1, ano2, agora, boom }) => {
  const { f, p } = useFade(desde, ate);
  if (p <= 0) return null;
  const W = 760, H = 230;
  const marcos: [string, number, number][] = [["HOJE", 0.08, desde], ["1 ANO", 0.5, ano1], ["2 ANOS", 0.92, ano2]];
  const subida = cresce(f, desde + 4, Math.max(8, boom - desde - 4));
  const dispara = cresce(f, boom, 10);
  // curva: devagar até 1 ano e dispara depois
  const pts = Array.from({ length: 41 }, (_, i) => {
    const x = i / 40;
    const y = 0.08 + 0.18 * x + (x > 0.5 ? (x - 0.5) ** 2 * 2.6 * dispara : 0);
    return [x, Math.min(0.95, y)];
  }).filter(([x]) => x <= subida + 0.001);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x * W} ${H - y * H}`).join(" ");
  const ag = cresce(f, agora, 5);
  return (
    <div style={{ ...base, left: CENTRO - 410, width: 820, top: Y - 10, background: E.superficie, borderRadius: 30, padding: "18px 30px 22px", opacity: p, boxShadow: sombra }}>
      <div style={{ fontSize: 30, fontWeight: 600, color: E.textoApoio }}>quem aparece na IA</div>
      <svg width={W} height={H} style={{ display: "block", marginTop: 6 }}>
        <line x1={0} y1={H - 2} x2={W} y2={H - 2} stroke={E.linha} strokeWidth={3} />
        <path d={d} fill="none" stroke={E.verde} strokeWidth={9} strokeLinecap="round" />
      </svg>
      <div style={{ position: "relative", height: 44 }}>
        {marcos.map(([t, x, q]) => (
          <span key={t} style={{ position: "absolute", left: x * W - 60, width: 120, textAlign: "center", fontSize: 30, fontWeight: 800,
            color: f >= q ? E.texto : E.linha }}>{t}</span>
        ))}
      </div>
      {ag > 0 ? <span style={{ position: "absolute", left: 30, top: 70, background: E.verde, color: PRETO, fontSize: 30, fontWeight: 800, padding: "6px 16px",
        borderRadius: 999, opacity: ag }}>comece agora</span> : null}
      {dispara > 0 ? <span style={{ position: "absolute", right: 20, top: 40, fontSize: 56, fontWeight: 800, color: E.verde,
        transform: `scale(${interpolate(f - boom, [0, 4, 8], [1.5, 0.95, 1], { extrapolateRight: "clamp" })})` }}>🚀 boom</span> : null}
    </div>
  );
};

// ---------- CTA final: logo, frase e botão "clique no link abaixo ↓" com seta e dedo ----------
export const TelaCTA: React.FC<{ desde: number }> = ({ desde }) => {
  const f = useCurrentFrame();
  const p = cresce(f, desde, 6);
  const toque = desde + 40;
  const dedo = interpolate(f, [desde + 14, toque], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const apertado = f >= toque && f < toque + 5;
  const pulso = f >= toque ? 1 + 0.05 * Math.abs(Math.sin((f - toque) / 4)) : 1;
  const seta = Math.abs(Math.sin((f - desde) / 5)) * 24;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #12261A 0%, #000 65%)", fontFamily: FONTE, opacity: p }}>
      <div style={{ ...base, left: 0, width: 1080, top: 420, textAlign: "center" }}>
        <LogoPromptado tamanho={150} cor={E.texto} />
        <div style={{ marginTop: 34, fontSize: 84, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1.02, color: E.texto }}>
          sua marca<br /><span style={{ color: E.verde }}>recomendada</span><br />pelo ChatGPT
        </div>
      </div>
      <div style={{ ...base, left: 0, width: 1080, top: 1080, textAlign: "center" }}>
        <span style={{ position: "relative", display: "inline-block", background: E.verde, color: PRETO, fontSize: 58, fontWeight: 800, letterSpacing: "-0.03em",
          padding: "28px 48px", borderRadius: 26, boxShadow: `0 0 ${f >= toque ? 50 : 0}px rgba(34,197,94,0.7), ${sombra}`,
          transform: `scale(${pulso * (apertado ? 0.93 : 1) * (0.85 + 0.15 * cresce(f, desde + 6, 6))})` }}>
          clique no link abaixo
          <span style={{ position: "absolute", left: interpolate(dedo, [0, 1], [640, 470]), top: interpolate(dedo, [0, 1], [190, 60]), fontSize: 96,
            transform: "rotate(-15deg)" }}>👆</span>
        </span>
        <div style={{ marginTop: 8 + seta, fontSize: 96, fontWeight: 800, color: E.verde, lineHeight: 1 }}>↓</div>
      </div>
    </AbsoluteFill>
  );
};

const Entre: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => {
  const f = useCurrentFrame();
  return f >= de && f < ate ? <AbsoluteFill>{children}</AbsoluteFill> : null;
};

export const Video30: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + CTA_QUADROS;
  const voltaInicio = a("você"); // fim do gancho: a conversa volta ao começo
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
            <SeloBastidores texto="bastidores" desde={0} ate={voltaInicio} />
            <CardCanal desde={a("chatgpt")} ate={voltaInicio} y={Y + 100} />
            {/* promoções e redes sociais */}
            <Pilulas y={Y} ate={a("chatgpt", 2, -0.3)} itens={[["📝 cadastro", a("cadastro")], ["🎟️ cupom de desconto", a("cupom")], ["📱 rede social", a("rede")]]} />
            <CardCanal desde={a("chatgpt", 2, -0.3)} ate={a("crescendo")} y={Y} novo={a("canal", 2)} />
            {/* daqui a 1, 2 anos */}
            <LinhaTempo desde={a("crescendo")} ate={a("legal", 1, -0.3)} ano1={a("ano")} ano2={a("dois")} agora={a("agora")} boom={a("boom")} />
            {/* aquisição + brand */}
            <Pilulas y={Y} ate={a("tráfego")} itens={[["aquisição de clientes", a("aquisição", 3)], ["+ brand", a("brand"), true]]} />
            <Entre de={a("brand")} ate={a("tráfego")}><Traducao termo="brand" texto="a força da sua marca" desde={a("brand")} y={Y + 100} /></Entre>
            <Pilulas y={Y} ate={a("validar", 1, 0)} itens={[["💸 tráfego pago → marca e posicionamento", a("tráfego", 2)]]} />
            <Pilulas y={Y} ate={a("famoso", 1, -0.3)} itens={[["📅 ano que vem", a("ano", 2)], ["🏙️ outra cidade", a("cidade")]]} />
            <Entre de={a("difícil", 2)} ate={a("famoso", 1, -0.3)}>
              <Pilulas y={Y + 100} itens={[["= difícil de medir", a("difícil", 2), true]]} />
            </Entre>
            <Entre de={a("branding")} ate={fimFala}><NumeroGrande texto="branding" desde={a("branding")} y={Y + 20} tamanho={150} /></Entre>
            <LegendaUmaPalavra palavras={palavras} verdes={VERDES} y={1350} escondida={f >= fimFala} />
          </NoEixo>
        </Eixo.Provider>
        {f >= voltaInicio - 4 && f < voltaInicio + 6 ? <Clarao em={voltaInicio} /> : null}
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
