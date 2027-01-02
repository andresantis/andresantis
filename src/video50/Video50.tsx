import { AbsoluteFill, Audio, Freeze, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { siClaude, siGooglegemini, siInstagram } from "simple-icons";
import { FONTE } from "../marca";
import { LogoPromptado } from "../LogoPromptado";
import { Camera, FonteVideo } from "../video1/Camera";
import { Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { CAMINHO_CHATGPT } from "../video8/logoChatgpt";
import { PRETO, VERDE, vida } from "../video37/componentes";
import { CONDENSADA, CtaPalavra, EMENDA, gruposR8, Impacto, LegendaR8, MetadeCima } from "../ref8/componentes";
import config1 from "../../edicao/video50/config.json";
import config2 from "../../edicao/video50b/config.json";
import legendas1 from "./legendas-completa.json";
import legendas2 from "../video50b/legendas-completa.json";
import linha1 from "./linha-completa.json";
import linha2 from "../video50b/linha-completa.json";

// Vídeo 50 (Promptado): "2027 vai premiar quem a IA cita". Duas versões da mesma gravação (só o CTA muda):
// v1 = "link aqui embaixo"; v2 = "comenta IA" (relatório grátis).
// Estilo padrão "Promptado" + Ref 8, bem interativo: na metade de cima, prints reais de matérias (Canaltech,
// Forbes Brasil, Central do Varejo) e do site promptado.com; no meio, o depoimento do Dr. Fernando Versiani
// (vídeo do site da Promptado) em tela cheia.
type Versao = "v1" | "v2";
const DADOS = {
  v1: { config: config1, legendas: legendas1, linha: linha1, video: "editar/video50.mp4" },
  v2: { config: config2, legendas: legendas2, linha: linha2, video: "editar/video50b.mp4" },
};
const SEGURA = 36;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ESCURO = "#0C0C0E";

type Dividida = { de: number; ate: number; y: number; print: string };
type Zoom = { de: number; ate: number; escala: number; origem: number[] };
type Trecho = [number, number];

const durDep = (c: typeof config1) => (c.depoimento.trechos as Trecho[]).reduce((s, [a, b]) => s + Math.round((b - a) * 30), 0);
export const duracaoVideo50 = (v: Versao) => DADOS[v].linha.duracaoQuadros + durDep(DADOS[v].config) + SEGURA;

// Monta a linha do tempo da versão: parte A (até a inserção), depoimento, parte C.
const monta = (v: Versao) => {
  const dd = DADOS[v];
  const trechos = dd.linha.trechos as Trecho[];
  const ins = dd.config.insercao * 30;
  const A = trechos.filter(([a]) => a < ins);
  const C = trechos.filter(([a]) => a >= ins);
  const lenA = A.reduce((s, [a, b]) => s + b - a, 0);
  const D = durDep(dd.config);
  // quadro do vídeo final -> segundo da gravação original (Infinity no depoimento)
  const origem = (f: number) => {
    let g = f < lenA ? f : f < lenA + D ? -1 : f - D;
    if (g < 0) return -1;
    for (const [a, b] of trechos) { if (g < b - a) return (a + g) / 30; g -= b - a; }
    return Infinity;
  };
  // segundo da gravação original -> quadro do vídeo final
  const ed = (t: number) => {
    let acc = 0;
    for (const [a, b] of trechos) {
      if (t * 30 < b) { const q = acc + Math.max(0, t * 30 - a); return Math.round(q + (a >= ins ? D : 0)); }
      acc += b - a;
    }
    return acc + D;
  };
  return { A, C, lenA, D, origem, ed, total: lenA + D + C.reduce((s, [a, b]) => s + b - a, 0) };
};

// ---------- Prints (1075 px de largura = 430 px de tela x 2,5). hl = trecho destacado, em px do print ----------
type Print = { src: string; h: number; hl?: [number, number, number, number]; fundo: string; site: string };
const PRINTS: Record<string, Print> = {
  topo: { src: "video50/print-topo.png", h: 2330, hl: [40, 290, 1035, 570], fundo: "#fff", site: "promptado.com" },
  canaltech: { src: "video50/print-canaltech.png", h: 2050, hl: [20, 700, 1055, 1100], fundo: "#fff", site: "canaltech.com.br" },
  forbes: { src: "video50/print-forbes.png", h: 2050, hl: [20, 130, 1055, 665], fundo: "#fff", site: "forbes.com.br" },
  varejo: { src: "video50/print-varejo.png", h: 2050, hl: [25, 130, 1060, 475], fundo: "#fff", site: "centraldovarejo.com.br" },
  marcas: { src: "video50/print-marcas.png", h: 973, fundo: "#fff", site: "promptado.com" },
  solucao: { src: "video50/print-solucao.png", h: 3500, hl: [50, 90, 1025, 580], fundo: "#fff", site: "promptado.com" },
  caso: { src: "video50/print-caso.png", h: 3098, hl: [40, 900, 1040, 1380], fundo: "#fff", site: "promptado.com · caso real" },
  relatorio: { src: "video50/print-relatorio.png", h: 1065, hl: [20, 520, 1060, 810], fundo: "#fff", site: "promptado.com" },
};
const K = 1080 / 1075;
const TOPO_PRINT = 110;
const VISIVEL = EMENDA - TOPO_PRINT - 70;

const Etiqueta: React.FC<{ site: string }> = ({ site }) => (
  <div style={{ position: "absolute", left: 0, width: 1080, top: 26, textAlign: "center", zIndex: 2 }}>
    <span style={{ display: "inline-flex", alignItems: "center", gap: 12, background: ESCURO, color: "#fff", fontFamily: FONTE, fontSize: 34, fontWeight: 700,
      letterSpacing: "-0.02em", padding: "10px 26px", borderRadius: 999, boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}>
      <svg width={28} height={28} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#fff" strokeWidth="2" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" fill="none" stroke="#fff" strokeWidth="1.6" /></svg>
      {site}
    </span>
  </div>
);

const CartaoPrint: React.FC<{ id: string; de: number; destaque: number }> = ({ id, de, destaque }) => {
  const f = useCurrentFrame();
  const p = PRINTS[id];
  const alt = p.h * K;
  const alvo = p.hl ? Math.max(0, Math.min(alt - VISIVEL, p.hl[3] * K - VISIVEL + 30)) : 0;
  const off = interpolate(f, [destaque - 8, destaque + 8], [0, alvo], clamp);
  const ent = vida(f, de);
  const d = vida(f, destaque);
  const zoom = p.hl ? interpolate(f, [destaque, destaque + 60], [1, 1.08], clamp) : 1;
  const hl = p.hl;
  const ox = hl ? ((hl[0] + hl[2]) / 2) * K : 540, oy = hl ? ((hl[1] + hl[3]) / 2) * K : 0;
  return (
    <MetadeCima fundo={p.fundo}>
      <Etiqueta site={p.site} />
      <div style={{ position: "absolute", left: 0, top: TOPO_PRINT, width: 1080, height: alt, opacity: Math.min(1, ent * 1.6),
        transform: `translateY(${(1 - ent) * 40 - off}px) scale(${zoom})`, transformOrigin: `${ox}px ${oy}px` }}>
        <Img src={staticFile(p.src)} style={{ width: 1080, height: alt }} />
        {hl && f >= destaque ? (
          <div style={{ position: "absolute", left: hl[0] * K, top: hl[1] * K, width: (hl[2] - hl[0]) * K, height: (hl[3] - hl[1]) * K,
            borderRadius: 24, border: `7px solid ${VERDE}`, boxShadow: "0 0 0 6px rgba(34,197,94,0.18), 0 0 40px rgba(34,197,94,0.3)",
            opacity: Math.min(1, d * 2), transform: `scale(${1.05 - 0.05 * d})` }} />
        ) : null}
      </div>
    </MetadeCima>
  );
};

// ---------- Gancho: "2027 não vai premiar quem posta mais, vai premiar quem a IA cita" ----------
const icone = (path: string, cor: string, t: number) => <svg width={t} height={t} viewBox="0 0 24 24"><path d={path} fill={cor} /></svg>;
const Gancho: React.FC<{ posta: number; cita: number }> = ({ posta, cita }) => {
  const f = useCurrentFrame();
  const a = vida(f, 0), b = vida(f, posta), c = vida(f, cita);
  const risco = interpolate(f, [posta + 10, posta + 18], [0, 1], clamp);
  return (
    <MetadeCima>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 90, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONTE }}>
        <div style={{ fontFamily: CONDENSADA, fontSize: 250, lineHeight: 1, color: ESCURO, opacity: Math.min(1, a * 2), transform: `scale(${0.85 + 0.15 * a})` }}>2027</div>
        <div style={{ position: "relative", marginTop: 20, fontSize: 66, fontWeight: 700, letterSpacing: "-0.04em", color: "#8A8A94", opacity: f >= posta ? Math.min(1, b * 2) : 0 }}>
          quem posta mais
          <div style={{ position: "absolute", left: -10, top: "52%", height: 8, width: `${(100 + 4) * risco}%`, background: "#EF4444", borderRadius: 4 }} />
        </div>
        <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 22, opacity: f >= cita ? Math.min(1, c * 2) : 0, transform: `translateY(${(1 - c) * 20}px)` }}>
          <span style={{ fontSize: 82, fontWeight: 850, letterSpacing: "-0.05em", color: ESCURO }}>quem a</span>
          <span style={{ fontFamily: CONDENSADA, fontSize: 110, color: "#16A34A", lineHeight: 1 }}>IA CITA</span>
        </div>
        <div style={{ marginTop: 22, display: "flex", gap: 34, opacity: f >= cita ? Math.min(1, c * 2) : 0 }}>
          {icone(CAMINHO_CHATGPT, ESCURO, 64)}{icone(siGooglegemini.path, `#${siGooglegemini.hex}`, 64)}{icone(siClaude.path, `#${siClaude.hex}`, 64)}
        </div>
      </div>
    </MetadeCima>
  );
};

// ---------- Depoimento do Dr. Fernando em tela cheia ----------
// O vídeo do site já traz legenda, nome e gráficos próprios: entra sem nada por cima.
const Depoimento: React.FC<{ trechos: Trecho[] }> = ({ trechos }) => {
  const f = useCurrentFrame();
  let ini = 0;
  const partes = trechos.map(([a, b]) => { const s = ini; ini += Math.round((b - a) * 30); return { s, a, b }; });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {partes.map(({ s, a, b }) => (
        <Sequence key={s} from={s} durationInFrames={Math.round((b - a) * 30)}>
          <OffthreadVideo src={staticFile("video50/dep-fernando-1080.mp4")} startFrom={Math.round(a * 30)} endAt={Math.round(b * 30)} volume={0.8} toneMapped={false}
            style={{ width: 1080, height: 1920, transform: `scale(${1 + 0.03 * (f - s) / 90})` }} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};


// ---------- Ícone flutuante do Instagram ----------
const IconeInsta: React.FC<{ de: number }> = ({ de }) => {
  const f = useCurrentFrame();
  if (f < de || f >= de + 60) return null;
  const p = vida(f, de);
  const sai = interpolate(f, [de + 52, de + 60], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1280, display: "flex", justifyContent: "center", opacity: Math.min(1, p * 2) * sai, transform: `scale(${0.7 + 0.3 * p})` }}>
      <div style={{ width: 150, height: 150, borderRadius: 40, background: "linear-gradient(45deg,#F58529,#DD2A7B,#8134AF,#515BD4)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 40px rgba(0,0,0,0.4)" }}>
        {icone(siInstagram.path, "#fff", 96)}
      </div>
    </div>
  );
};

const PilulaRecife: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const p = vida(f, de);
  const sai = interpolate(f, [ate - 6, ate], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 250, textAlign: "center", opacity: Math.min(1, p * 2) * sai, transform: `translateY(${(1 - p) * -20}px)` }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,0.95)", color: ESCURO, fontFamily: FONTE, fontSize: 40, fontWeight: 800,
        letterSpacing: "-0.02em", padding: "12px 30px", borderRadius: 999, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
        <svg width={30} height={30} viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="#EF4444" /></svg>
        Recife · começo de 2027
      </span>
    </div>
  );
};

// CTA v1: "link aqui embaixo" (seta descendo).
const SetaLink: React.FC<{ de: number }> = ({ de }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = vida(f, de);
  const pulo = Math.abs(Math.sin((f - de) / 6)) * 24;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1420, display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, p * 2) }}>
      <span style={{ background: VERDE, color: PRETO, fontFamily: CONDENSADA, fontSize: 84, textTransform: "uppercase", padding: "6px 36px", borderRadius: 18, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>Link aqui embaixo</span>
      <svg width={120} height={120} viewBox="0 0 24 24" style={{ marginTop: 10 + pulo, filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.5))" }}><path d="M12 4v13m0 0-6-6m6 6 6-6" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
};

const CartaoMarca: React.FC = () => (
  <MetadeCima fundo={ESCURO}>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 250, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONTE, color: "#fff" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 22, fontSize: 110, fontWeight: 850, letterSpacing: "-0.05em" }}>
        <LogoPromptado tamanho={120} cor="#fff" /> Promptado
      </div>
      <div style={{ marginTop: 20, fontSize: 46, fontWeight: 600, color: "rgba(255,255,255,0.8)", letterSpacing: "-0.02em" }}>a plataforma brasileira de GEO e AEO</div>
    </div>
  </MetadeCima>
);

export const Video50: React.FC<{ modo?: Modo; versao?: Versao }> = ({ modo = "previa", versao = "v1" }) => {
  const f = useCurrentFrame();
  const dd = DADOS[versao];
  const { A, C, lenA, D, origem, ed, total } = monta(versao);
  const fim = total + SEGURA;
  const divs = dd.config.divididas as Dividida[];
  const t = origem(f);
  const naDep = t < 0;
  const emFim = f >= total;
  const div = naDep ? undefined : emFim ? divs.find((x) => x.print === "cta") : divs.find((x) => x.de <= t && t < x.ate);
  const z = naDep || div ? undefined : (dd.config.zooms as Zoom[]).find((x) => x.de <= t && t < x.ate);
  // palavras do André (tempos do vídeo sem o depoimento) -> tempos do vídeo final
  const palavras = (dd.legendas as Palavra[]).map(([s, w]) => [s * 30 >= lenA ? s + D / 30 : s, w] as Palavra);
  const grupos = gruposR8(palavras, total).filter((g) => !(g.de >= lenA && g.de < lenA + D)).map((g) => (g.de < lenA && g.ate > lenA ? { ...g, ate: lenA } : g));
  const janelas = divs.map((x) => {
    if (x.print === "cta") return { id: x.print, ini: ed(x.de), fim: fim };
    return { id: x.print, ini: ed(x.de), fim: ed(x.ate) };
  });
  const destaques: Record<string, number> = { topo: ed(18.5), canaltech: ed(24.0), forbes: ed(27.2), varejo: ed(36.3), solucao: ed(42.6), caso: ed(45.2), relatorio: ed(49.2) };
  const impactos: Impacto[] = [{ de: ed(7.9), ate: ed(9.3), antes: "é exatamente essa", texto: "a jogada de 2027" }];
  const cta = versao === "v1" ? ed(57.2) : ed(57.44);
  const camEstilo: React.CSSProperties | undefined = div ? { transform: `translateY(${EMENDA - div.y}px)` }
    : z ? { transform: `scale(${z.escala})`, transformOrigin: `${z.origem[0]}px ${z.origem[1]}px` } : undefined;
  const pecas = (id: string, ini: number): React.ReactNode => {
    if (id === "gancho") return <Gancho posta={ed(2.9)} cita={ed(5.0)} />;
    if (id === "marcas") return <CartaoMarca />;
    if (id === "cta") return <CartaoPrint id="relatorio" de={ini} destaque={Math.max(ini + 8, destaques.relatorio)} />;
    return <CartaoPrint id={id} de={ini} destaque={Math.max(ini + 8, destaques[id] ?? ini + 8)} />;
  };
  return (
    <FonteVideo.Provider value={{ video: dd.video, mascaras: "", mascarasInv: "", zoom: false }}>
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        {modo === "previa" ? (
          <AbsoluteFill style={camEstilo}>
            <Sequence from={0} durationInFrames={lenA}><Camera trechos={A} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} /></Sequence>
            <Sequence from={lenA + D} durationInFrames={total - lenA - D}><Camera trechos={C} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} /></Sequence>
            {emFim ? (
              <Sequence from={total} durationInFrames={SEGURA}><Freeze frame={total - lenA - D - 1}><Camera trechos={C} volume={0} glitch={[]} palavraAtiva={() => false} palavra={null} /></Freeze></Sequence>
            ) : null}
          </AbsoluteFill>
        ) : null}

        {janelas.map(({ id, ini, fim: fj }) => (f >= ini && f < fj && !naDep ? <AbsoluteFill key={id}>{pecas(id, ini)}</AbsoluteFill> : null))}

        <Sequence from={lenA} durationInFrames={D}><Depoimento trechos={dd.config.depoimento.trechos as Trecho[]} /></Sequence>

        <PilulaRecife de={ed(9.9)} ate={ed(13.4)} />
        <IconeInsta de={ed(32.2)} />

        <LegendaR8 grupos={grupos} impactos={impactos} dividida={() => !!div} escondida={naDep || emFim || (versao === "v2" && f >= cta)} y={1560} contorno />
        {versao === "v1" ? <SetaLink de={cta} /> : <CtaPalavra de={cta} palavra="IA" linha="comenta aqui embaixo" detalhe="que eu te mando o relatório grátis" />}

        {modo === "previa" ? (
          <>
            {janelas.filter((j) => j.ini > 0).map(({ id, ini }) => <Sequence key={id} from={Math.max(0, ini - 3)} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.2} /></Sequence>)}
            <Sequence from={lenA - 3} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.25} /></Sequence>
            <Sequence from={cta} durationInFrames={fim - cta}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.4} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
