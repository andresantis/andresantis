import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONTE } from "../marca";
import { LogoPromptado } from "../LogoPromptado";
import { Camera, FonteVideo } from "../video1/Camera";
import { Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { VERDE, vida } from "../video37/componentes";
import { CONDENSADA, CtaPalavra, EMENDA, gruposR8, Impacto, LegendaR8, MetadeCima } from "../ref8/componentes";
import config1 from "../../edicao/video45/config.json";
import config2 from "../../edicao/video45b/config.json";
import legendas1 from "./legendas-completa.json";
import legendas2 from "../video45b/legendas-completa.json";
import linha1 from "./linha-completa.json";
import linha2 from "../video45b/linha-completa.json";

// Vídeo 45 (Reels), duas versões da mesma gravação (só o CTA muda). Estilo padrão "Promptado" com a Referência 8:
// prints do grupo de WhatsApp (public/video44, dados pessoais borrados) e o case público do Dr. Vitor no site
// (public/video45) na metade de cima, tela dividida; CTA de palavra-chave "IA" nos comentários.
type Versao = "v1" | "v2" | "v3";
const DADOS = {
  v1: { config: config1, legendas: legendas1, linha: linha1, video: "editar/video45.mp4", cta: 67.06, antesCta: 60.3, detalhe: "que a minha equipe vai te chamar", final: "escuro", segura: 30 },
  v2: { config: config2, legendas: legendas2, linha: linha2, video: "editar/video45b.mp4", cta: 66.88, antesCta: 60.1, detalhe: "que eu te envio o link do diagnóstico gratuito", final: "escuro", segura: 30 },
  // Vídeo 46: mesma gravação da v2 (edicao/video46 é cópia de edicao/video45b); só o final muda: tela final da Promptado.
  v3: { config: config2, legendas: legendas2, linha: linha2, video: "editar/video46.mp4", cta: 66.88, antesCta: 60.1, detalhe: "", final: "promptado", segura: 45 },
};
const s = (t: number) => Math.round(t * 30); // segundos do vídeo editado -> quadros
export const duracaoVideo45 = (v: Versao) => DADOS[v].linha.duracaoQuadros + DADOS[v].segura; // segura = tempo a mais no fim com o CTA

type Dividida = { de: number; ate: number; y: number; print: string };
type Zoom = { de: number; ate: number; escala: number; origem: number[] };
const ferramentas = (trechos: [number, number][], zooms: Zoom[], divididas: Dividida[]) => {
  const trechoEm = (f: number) => {
    let acc = 0;
    for (const [a, b] of trechos) {
      if (f < acc + b - a) return a / 30;
      acc += b - a;
    }
    return Infinity;
  };
  const janela = (de: number, ate: number): [number, number] => {
    let acc = 0, ini = -1, fim = -1;
    for (const [a, b] of trechos) {
      if (a / 30 >= de && a / 30 < ate) { if (ini < 0) ini = acc; fim = acc + b - a; }
      acc += b - a;
    }
    return [ini, fim];
  };
  return {
    zoomEm: (f: number) => { const t = trechoEm(f); return zooms.find((z) => z.de <= t && t < z.ate); },
    divididaEm: (f: number) => { const t = trechoEm(f); return divididas.find((d) => d.de <= t && t < d.ate); },
    janela,
  };
};

// Prints (1320 px de largura). hl = trecho destacado, em pixels do print.
const K = 1080 / 1320;
const VISIVEL = EMENDA - 150; // altura útil entre a etiqueta e a faixa da legenda
type Print = { src: string; h: number; hl: [number, number, number, number]; fundo: string; etiqueta: "whats" | "site"; ateFim?: boolean };
const w = (arq: string, h: number, hl: [number, number, number, number]): Print => ({ src: `video44/print-${arq}.png`, h, hl, fundo: "#0B141A", etiqueta: "whats" });
const PRINTS: Record<string, Print> = {
  A: w("A", 1020, [60, 190, 1130, 390]),
  F: w("F", 800, [60, 500, 960, 760]),
  B: w("B", 1090, [60, 700, 1150, 1075]),
  C: w("C", 930, [60, 330, 1150, 575]),
  D: w("D", 1200, [270, 1000, 1285, 1195]),
  E: w("E", 1060, [60, 20, 1150, 250]),
  CASE: { src: "video45/print-CASE.png", h: 1130, hl: [55, 570, 610, 765], fundo: "#fff", etiqueta: "site", ateFim: true },
};
const MONTAGEM = ["A", "F", "D", "E", "B", "C"];

const Etiqueta: React.FC<{ tipo: "whats" | "site" }> = ({ tipo }) => (
  <div style={{ position: "absolute", left: 0, width: 1080, top: 24, textAlign: "center", zIndex: 2 }}>
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12, background: tipo === "site" ? "#0C0C0E" : "#fff", color: tipo === "site" ? "#fff" : "#0C0C0E",
      fontFamily: FONTE, fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em", padding: "10px 26px", borderRadius: 999, boxShadow: "0 8px 24px rgba(0,0,0,0.35)" }}>
      {tipo === "whats" ? (
        <><svg width={30} height={30} viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" fill="#25D366" /></svg>
          grupo do cliente · dados pessoais borrados</>
      ) : (
        <><LogoPromptado tamanho={30} cor="#fff" /> case no site da Promptado</>
      )}
    </span>
  </div>
);

const CartaoPrint: React.FC<{ id: string; de: number; destaque: number }> = ({ id, de, destaque }) => {
  const f = useCurrentFrame();
  const p = PRINTS[id];
  const alt = p.h * K;
  const alvo = p.ateFim ? Math.max(0, alt - VISIVEL) : Math.max(0, Math.min(alt - VISIVEL, p.hl[3] * K - VISIVEL + 20));
  const off = interpolate(f, [destaque - 8, destaque + 8], [0, alvo], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ent = vida(f, de);
  const d = vida(f, destaque);
  // zoom lento no trecho destacado
  const zoom = interpolate(f, [destaque, destaque + 60], [1, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ox = ((p.hl[0] + p.hl[2]) / 2) * K, oy = ((p.hl[1] + p.hl[3]) / 2) * K;
  return (
    <MetadeCima fundo={p.fundo}>
      <Etiqueta tipo={p.etiqueta} />
      <div style={{ position: "absolute", left: 0, top: 100, width: 1080, height: alt, opacity: Math.min(1, ent * 1.6),
        transform: `translateY(${(1 - ent) * 40 - off}px) scale(${zoom})`, transformOrigin: `${ox}px ${oy}px` }}>
        <Img src={staticFile(p.src)} style={{ width: 1080, height: alt }} />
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
      <Etiqueta tipo="whats" />
      <div style={{ position: "absolute", left: 0, top: 100, width: 1080, transform: `scale(${1.06 - 0.06 * q}) rotate(${(i % 2 ? 1 : -1) * 1.2 * (1 - q)}deg)`, opacity: 0.6 + 0.4 * q }}>
        <Img src={staticFile(p.src)} style={{ width: 1080, height: p.h * K }} />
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

// Tela final da Promptado (vídeo 46): cartão no topo, com o André aparecendo embaixo.
const TelaFinal: React.FC<{ de: number }> = ({ de }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = Math.min(1, vida(f, de) * 1.6);
  const pulso = 1 + 0.05 * Math.abs(Math.sin((f - de) / 7));
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 90, display: "flex", justifyContent: "center", opacity: p, transform: `translateY(${(1 - p) * -30}px) scale(${0.94 + 0.06 * p})` }}>
      <div style={{ width: 900, background: "#fff", borderRadius: 40, padding: "34px 30px 40px", textAlign: "center", fontFamily: FONTE, color: "#0C0C0E",
        boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 16, fontSize: 56, fontWeight: 800, letterSpacing: "-0.05em" }}>
          <LogoPromptado tamanho={60} cor="#0C0C0E" /> Promptado
        </div>
        <div style={{ marginTop: 10, fontFamily: CONDENSADA, fontSize: 120, lineHeight: 1.02, color: VERDE, textTransform: "uppercase" }}>Diagnóstico gratuito</div>
        <div style={{ marginTop: 14, fontSize: 48, fontWeight: 700, letterSpacing: "-0.03em", display: "inline-flex", alignItems: "center", gap: 14 }}>
          comenta
          <span style={{ display: "inline-block", background: VERDE, color: "#0C0C0E", fontFamily: CONDENSADA, fontSize: 64, padding: "2px 22px", borderRadius: 14, transform: `scale(${pulso})` }}>IA</span>
          aqui embaixo
        </div>
      </div>
    </div>
  );
};

export const Video45: React.FC<{ modo?: Modo; versao?: Versao }> = ({ modo = "previa", versao = "v1" }) => {
  const f = useCurrentFrame();
  const dd = DADOS[versao];
  const trechos = dd.linha.trechos as [number, number][];
  const { zoomEm, divididaEm, janela } = ferramentas(trechos, dd.config.zooms, dd.config.divididas);
  const palavras = dd.legendas as Palavra[];
  const fimFala = dd.linha.duracaoQuadros;
  const fim = fimFala + dd.segura;
  const telaFinal = dd.final === "promptado";
  const z = zoomEm(f);
  const d = divididaEm(f);
  const grupos = gruposR8(palavras, fimFala);
  const janelas = dd.config.divididas.map((x) => ({ id: x.print, j: janela(x.de, x.ate) }));
  const destaques: Record<string, number> = { A: 2, CASE: s(28.0), F: 0, D: s(39.35), B: s(54.6), C: s(57.8) };
  const impactos: Impacto[] = [
    { de: s(14.85), ate: s(16.0), antes: "a IA responde com", texto: "dois, três nomes" },
    { de: s(49.4), ate: s(51.4), antes: "um cliente satisfeito", texto: "indica outro" },
  ];
  const cta = s(dd.cta); // "comenta IA aqui..."
  const camEstilo: React.CSSProperties | undefined = d ? { transform: `translateY(${EMENDA - d.y}px)` }
    : z ? { transform: `scale(${z.escala})`, transformOrigin: `${z.origem[0]}px ${z.origem[1]}px` } : undefined;
  return (
    <FonteVideo.Provider value={{ video: dd.video, mascaras: "", mascarasInv: "", zoom: false }}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <AbsoluteFill style={camEstilo}>
            <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
          </AbsoluteFill>
        ) : null}

        {janelas.map(({ id, j: [ini, fimJ] }) => (f >= ini && f < fimJ
          ? (id === "todos" ? <Montagem key={id} de={ini} ate={fimJ} /> : <CartaoPrint key={id} id={id} de={ini} destaque={Math.max(ini + 8, destaques[id])} />)
          : null))}
        <SeloPromptado de={s(dd.antesCta)} ate={cta} />
        {telaFinal ? <TelaFinal de={cta} /> : null}

        <LegendaR8 grupos={grupos} impactos={impactos} dividida={(q) => !!divididaEm(q)} escondida={telaFinal ? f >= fimFala : f >= cta} y={1620} contorno />
        {telaFinal ? null : <CtaPalavra de={cta} palavra="IA" linha="comenta aqui embaixo" detalhe={dd.detalhe} />}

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
