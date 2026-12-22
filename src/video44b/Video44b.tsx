import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONTE } from "../marca";
import { LogoPromptado } from "../LogoPromptado";
import { Camera, FonteVideo } from "../video1/Camera";
import { Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { VERDE, vida } from "../video37/componentes";
import { EMENDA, gruposR8, Impacto, LegendaR8, MetadeCima } from "../ref8/componentes";
import config from "../../edicao/video44b/config.json";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 44b (Reels): nova versão gravada do vídeo 44, cliente indicando cliente. Estilo padrão "Promptado" com a Referência 8:
// prints reais do grupo de WhatsApp na metade de cima (tela dividida), com telefones, fotos e nomes de terceiros borrados.
const FONTE_VIDEO = { video: "editar/video44b.mp4", mascaras: "", mascarasInv: "", zoom: false };
const SEGURA = 30; // 1 s a mais no fim com o CTA
const trechos = linha.trechos as [number, number][];
export const duracaoVideo44b = () => linha.duracaoQuadros + SEGURA;
const s = (t: number) => Math.round(t * 30); // segundos do vídeo editado -> quadros

const trechoEm = (f: number) => {
  let acc = 0;
  for (const [a, b] of trechos) {
    if (f < acc + b - a) return a / 30;
    acc += b - a;
  }
  return Infinity;
};
const zoomEm = (f: number) => { const t = trechoEm(f); return config.zooms.find((z) => z.de <= t && t < z.ate); };
const divididaEm = (f: number) => { const t = trechoEm(f); return config.divididas.find((d) => d.de <= t && t < d.ate); };
const janela = (de: number, ate: number): [number, number] => {
  let acc = 0, ini = -1, fim = -1;
  for (const [a, b] of trechos) {
    if (a / 30 >= de && a / 30 < ate) { if (ini < 0) ini = acc; fim = acc + b - a; }
    acc += b - a;
  }
  return [ini, fim];
};

// Prints (1320 px de largura) já borrados em public/video44. hl = mensagem destacada, em pixels do print.
const K = 1080 / 1320;
const VISIVEL = EMENDA - 150; // altura útil entre a etiqueta e a faixa da legenda
type Print = { arq: string; h: number; hl: [number, number, number, number] };
const PRINTS: Record<string, Print> = {
  A: { arq: "A", h: 1020, hl: [60, 190, 1130, 390] },
  A2: { arq: "A", h: 1020, hl: [60, 190, 1130, 390] },
  F: { arq: "F", h: 800, hl: [60, 500, 960, 760] },
  B: { arq: "B", h: 1090, hl: [60, 700, 1150, 1075] },
  B2: { arq: "B", h: 1090, hl: [40, 0, 1150, 690] },
  C: { arq: "C", h: 930, hl: [60, 330, 1150, 575] },
  D: { arq: "D", h: 1200, hl: [270, 1000, 1285, 1195] },
  E: { arq: "E", h: 1060, hl: [60, 20, 1150, 250] },
};
const MONTAGEM = ["A", "C", "D", "E", "B"];

const Etiqueta: React.FC = () => (
  <div style={{ position: "absolute", left: 0, width: 1080, top: 24, textAlign: "center", zIndex: 2 }}>
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "#fff", color: "#0C0C0E", fontFamily: FONTE, fontSize: 34, fontWeight: 700,
      letterSpacing: "-0.02em", padding: "10px 26px", borderRadius: 999, boxShadow: "0 8px 24px rgba(0,0,0,0.35)" }}>
      <svg width={30} height={30} viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" fill="#25D366" /></svg>
      grupo do cliente · dados pessoais borrados
    </span>
  </div>
);

const CartaoPrint: React.FC<{ id: string; de: number; destaque: number }> = ({ id, de, destaque }) => {
  const f = useCurrentFrame();
  const p = PRINTS[id];
  const alt = p.h * K;
  const alvo = Math.max(0, Math.min(alt - VISIVEL, p.hl[3] * K - VISIVEL + 20));
  const off = interpolate(f, [destaque - 8, destaque + 8], [0, alvo], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ent = vida(f, de);
  const d = vida(f, destaque);
  // zoom lento na mensagem destacada
  const zoom = interpolate(f, [destaque, destaque + 60], [1, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ox = ((p.hl[0] + p.hl[2]) / 2) * K, oy = ((p.hl[1] + p.hl[3]) / 2) * K;
  return (
    <MetadeCima fundo="#0B141A">
      <Etiqueta />
      <div style={{ position: "absolute", left: 0, top: 100, width: 1080, height: alt, opacity: Math.min(1, ent * 1.6),
        transform: `translateY(${(1 - ent) * 40 - off}px) scale(${zoom})`, transformOrigin: `${ox}px ${oy}px` }}>
        <Img src={staticFile(`video44/print-${p.arq}.png`)} style={{ width: 1080, height: alt }} />
        {f >= destaque ? (
          <div style={{ position: "absolute", left: p.hl[0] * K, top: p.hl[1] * K, width: (p.hl[2] - p.hl[0]) * K, height: (p.hl[3] - p.hl[1]) * K,
            borderRadius: 26, border: `8px solid ${VERDE}`, boxShadow: "0 0 0 6px rgba(34,197,94,0.2), 0 0 40px rgba(34,197,94,0.35)",
            opacity: Math.min(1, d * 2), transform: `scale(${1.05 - 0.05 * d})` }} />
        ) : null}
      </div>
    </MetadeCima>
  );
};

// "Estou deixando todos os prints aqui": os prints passam rápido, um por cima do outro.
const Montagem: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  const passo = Math.max(8, Math.floor((ate - de) / MONTAGEM.length));
  const i = Math.min(MONTAGEM.length - 1, Math.floor((f - de) / passo));
  const p = PRINTS[MONTAGEM[i]];
  const q = Math.min(1, (f - de - i * passo) / 5);
  return (
    <MetadeCima fundo="#0B141A">
      <Etiqueta />
      <div style={{ position: "absolute", left: 0, top: 100, width: 1080, transform: `scale(${1.06 - 0.06 * q}) rotate(${(i % 2 ? 1 : -1) * 1.2 * (1 - q)}deg)`, opacity: 0.6 + 0.4 * q }}>
        <Img src={staticFile(`video44/print-${p.arq}.png`)} style={{ width: 1080, height: p.h * K }} />
      </div>
    </MetadeCima>
  );
};

const SeloPromptado: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const p = Math.min(1, vida(f, de) * 2);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 120, display: "flex", justifyContent: "center", opacity: p, transform: `translateY(${(1 - p) * -20}px)` }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 18, background: "#fff", color: "#0C0C0E", fontFamily: FONTE, fontSize: 58, fontWeight: 800,
        letterSpacing: "-0.05em", padding: "18px 40px", borderRadius: 999, boxShadow: "0 18px 40px rgba(0,0,0,0.35)" }}>
        <LogoPromptado tamanho={62} cor="#0C0C0E" /> Promptado
      </span>
    </div>
  );
};

// CTA de anúncio: botão de agendar com seta para o link aqui embaixo.
const CtaLink: React.FC<{ de: number }> = ({ de }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = Math.min(1, vida(f, de) * 1.6);
  const pulso = 1 + 0.035 * Math.abs(Math.sin((f - de) / 7));
  const seta = 8 * Math.abs(Math.sin((f - de) / 6));
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 260, textAlign: "center", fontFamily: FONTE, opacity: p, transform: `translateY(${(1 - p) * -24}px)` }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 16, background: VERDE, color: "#0C0C0E", fontSize: 54, fontWeight: 800, letterSpacing: "-0.04em",
        padding: "22px 40px", borderRadius: 24, boxShadow: "0 18px 40px rgba(0,0,0,0.35)", transform: `scale(${pulso})` }}>
        Agende seu diagnóstico gratuito
      </span>
      <div style={{ marginTop: 14, fontSize: 40, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em", textShadow: "0 2px 10px rgba(0,0,0,0.6)",
        WebkitTextStroke: "6px rgba(12,12,14,0.85)", paintOrder: "stroke fill" }}>
        clique no link aqui embaixo <span style={{ display: "inline-block", transform: `translateY(${seta}px)` }}>↓</span>
      </div>
    </div>
  );
};

export const Video44b: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + SEGURA;
  const z = zoomEm(f);
  const d = divididaEm(f);
  const grupos = gruposR8(palavras, fimFala);
  const janelas = config.divididas.map((x) => ({ id: x.print, j: janela(x.de, x.ate) }));
  const destaques: Record<string, number> = { A: 2, C: s(23.1), F: 0, D: s(28.1), B: 0, A2: 0, E: 0 };
  const impactos: Impacto[] = [
    { de: s(14.1), ate: s(15.5), antes: "a IA responde com", texto: "dois ou três" },
    { de: s(33.6), ate: s(34.7), antes: "os resultados", texto: "não mentem" },
    { de: s(50.1), ate: s(50.9), antes: "", texto: "o momento é agora" },
  ];
  const contato = s(52.55); // "É aqui"
  const cta = s(53.0); // "entra nesse link aqui embaixo"
  const camEstilo: React.CSSProperties | undefined = d ? { transform: `translateY(${EMENDA - d.y}px)` }
    : z ? { transform: `scale(${z.escala})`, transformOrigin: `${z.origem[0]}px ${z.origem[1]}px` } : undefined;
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <AbsoluteFill style={camEstilo}>
            <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
          </AbsoluteFill>
        ) : null}

        {janelas.map(({ id, j: [ini, fimJ] }) => (f >= ini && f < fimJ
          ? (id === "todos" ? <Montagem key={id} de={ini} ate={fimJ} /> : <CartaoPrint key={id} id={id} de={ini} destaque={Math.max(ini + 8, destaques[id])} />)
          : null))}
        <SeloPromptado de={contato} ate={fim} />
        <CtaLink de={cta} />

        <LegendaR8 grupos={grupos} impactos={impactos} dividida={(q) => !!divididaEm(q)} escondida={f >= fimFala} y={1620} contorno />

        {modo === "previa" ? (
          <>
            {janelas.map(({ id, j: [ini] }) => <Sequence key={id} from={Math.max(0, ini - 3)} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.2} /></Sequence>)}
            <Sequence from={cta} durationInFrames={fim - cta}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.45} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
