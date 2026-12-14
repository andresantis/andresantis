import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { FPS, normaliza, Palavra } from "../video1/tempo";

// Peças dos estilos E (Prova na tela, Ref 7) e D (Jornada, Ref 6), na marca Promptado.
// Serifada itálica (palavra-chave) e letra de mão (anotações): fontes livres (OFL) guardadas em public/fontes.
export const SERIFA = "Instrument Serif";
export const MAO = "Caveat";
loadFont({ family: SERIFA, url: staticFile("fontes/InstrumentSerif-Italic.woff2"), style: "italic", weight: "400" });
loadFont({ family: MAO, url: staticFile("fontes/Caveat-Bold.woff2"), weight: "700" });

const L = CORES.light;
export const VERDE = CORES.dark.verde;
export const VERDE_ESCURO = L.verdeTexto; // verde para texto sobre fundo claro
export const PRETO = CORES.textoSobreVerde;
const base: React.CSSProperties = { position: "absolute", fontFamily: FONTE };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const sombra = "0 22px 50px rgba(0,0,0,0.38)";

// Entrada com mola (0 → 1) e saída suave nos últimos 6 quadros.
export const vida = (f: number, de: number, ate = Infinity) =>
  Math.min(spring({ frame: f - de, fps: FPS, config: { damping: 15, stiffness: 170 } }), ate === Infinity ? 1 : interpolate(f, [ate - 6, ate], [1, 0], clamp));
export const traco = (f: number, de: number, dur: number) => interpolate(f, [de, de + dur], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 2 });

export const Entre: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => {
  const f = useCurrentFrame();
  return f >= de && f < ate ? <AbsoluteFill>{children}</AbsoluteFill> : null;
};

// ---------- Janela de vidro fosco (Ref 7), no topo, sobre a parede escura ----------
export const Janela: React.FC<{ de: number; ate: number; y: number; titulo: string; x?: number; w?: number; children: React.ReactNode; icone?: React.ReactNode }> = ({
  de, ate, y, titulo, x = 80, w = 860, children, icone,
}) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const p = vida(f, de, ate);
  return (
    <div style={{ ...base, left: x, top: y, width: w, borderRadius: 30, overflow: "hidden", background: "rgba(250,250,252,0.93)", border: "2px solid rgba(255,255,255,0.95)",
      boxShadow: sombra, opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * -50}px) scale(${0.92 + 0.08 * p})`, transformOrigin: "50% 0%" }}>
      <div style={{ height: 50, display: "flex", alignItems: "center", gap: 9, padding: "0 20px", borderBottom: `1px solid ${L.linha}` }}>
        {[0, 1, 2].map((k) => <span key={k} style={{ width: 13, height: 13, borderRadius: 7, background: "#D2D2D7" }} />)}
        <span style={{ marginLeft: 12, display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 600, color: L.textoApoio, letterSpacing: "-0.01em" }}>{icone}{titulo}</span>
      </div>
      {children}
    </div>
  );
};

// ---------- Pílula inclinada (Ref 7: "✦ nobody did it like this"), verde com texto preto ----------
export const Pilula: React.FC<{ texto: string; de: number; ate: number; x: number; y: number; rot?: number; tamanho?: number }> = ({ texto, de, ate, x, y, rot = -3, tamanho = 38 }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const p = vida(f, de, ate);
  return (
    <div style={{ ...base, left: x, top: y, transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 1.5), transformOrigin: "0% 50%" }}>
      <span style={{ display: "inline-block", whiteSpace: "nowrap", background: VERDE, color: PRETO, fontSize: tamanho, fontWeight: 800, letterSpacing: "-0.02em",
        padding: "12px 26px", borderRadius: 999, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>{texto}</span>
    </div>
  );
};

// ---------- Emoji solto que entra com pulo ----------
export const Emoji: React.FC<{ e: string; de: number; ate: number; x: number; y: number; tamanho?: number }> = ({ e, de, ate, x, y, tamanho = 110 }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const p = vida(f, de, ate);
  const flutua = Math.sin((f - de) / 9) * 6;
  return <div style={{ ...base, left: x, top: y + flutua, fontSize: tamanho, transform: `scale(${p}) rotate(${(1 - p) * -25 + Math.sin((f - de) / 13) * 5}deg)`,
    filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.35))" }}>{e}</div>;
};

// ---------- Notificações que empilham (Ref 7: "New order") ----------
export const Notificacoes: React.FC<{ itens: [string, string, number][]; ate: number; x: number; y: number; w: number; icone: React.ReactNode }> = ({ itens, ate, x, y, w, icone }) => {
  const f = useCurrentFrame();
  if (f >= ate) return null;
  const vis = itens.filter(([, , q]) => f >= q);
  return (
    <>
      {vis.map(([titulo, sub, q], i) => {
        const p = vida(f, q, ate);
        const nivel = vis.length - 1 - i; // a mais nova fica em cima
        return (
          <div key={titulo + sub} style={{ ...base, left: x, top: y + nivel * 112, width: w, display: "flex", alignItems: "center", gap: 18, padding: "16px 20px",
            borderRadius: 26, background: "rgba(250,250,252,0.94)", boxShadow: "0 14px 34px rgba(0,0,0,0.32)", opacity: Math.min(1, p * 1.5),
            transform: `translateY(${(1 - p) * -40}px) scale(${0.9 + 0.1 * p})` }}>
            <span style={{ flex: "none", width: 60, height: 60, borderRadius: 16, background: "#1D1D1F", display: "flex", alignItems: "center", justifyContent: "center" }}>{icone}</span>
            <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: L.texto, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>{titulo}</span>
              <span style={{ fontSize: 24, fontWeight: 500, color: L.textoApoio, whiteSpace: "nowrap" }}>{sub}</span>
            </span>
          </div>
        );
      })}
    </>
  );
};

// ---------- Legenda do estilo E: 2 linhas à esquerda, palavra-chave em serifada itálica verde ----------
type Grupo = { palavras: [number, string][]; de: number; ate: number };
export const montaGrupos = (palavras: Palavra[], total: number): Grupo[] => {
  const gs: [number, string][][] = [];
  let cur: [number, string][] = [];
  for (const [t, w] of palavras) {
    cur.push([Math.round(t * FPS), w]);
    const letras = cur.reduce((s, [, x]) => s + x.length, 0);
    if (cur.length === 3 || letras >= 14 || /[.,?!]$/.test(w)) { gs.push(cur); cur = []; }
  }
  if (cur.length) gs.push(cur);
  return gs.map((g, i) => {
    const prox = i + 1 < gs.length ? gs[i + 1][0][0] : total;
    const ultimo = g[g.length - 1][0];
    return { palavras: g, de: g[0][0] - 1, ate: Math.min(prox - 1, ultimo + 36) };
  });
};

const contorno: React.CSSProperties = { WebkitTextStroke: "9px rgba(12,12,14,0.92)", paintOrder: "stroke fill", textShadow: "0 6px 22px rgba(0,0,0,0.45)" };
export const LegendaE: React.FC<{ grupos: Grupo[]; chaves: Set<string>; escondida?: boolean; y?: number; corChave?: string }> = ({ grupos, chaves, escondida, y = 1370, corChave = VERDE }) => {
  const f = useCurrentFrame();
  if (escondida) return null;
  const g = grupos.find((x) => f >= x.de && f < x.ate);
  if (!g) return null;
  const n = g.palavras.length;
  const cima = n > 1 ? g.palavras.slice(0, n - 1) : [];
  const grande = g.palavras[n - 1];
  const palavra = ([q, w]: [number, string], tamanho: number, peso: number) => {
    const chave = chaves.has(normaliza(w));
    const p = f >= q - 1 ? spring({ frame: f - q + 1, fps: FPS, config: { damping: 14, stiffness: 220 } }) : 0;
    const texto = w.replace(/[.,!]$/, "");
    return (
      <span key={q + w} style={{ display: "inline-block", margin: "0 0.12em", opacity: p > 0 ? 1 : 0, transform: `scale(${0.75 + 0.25 * p})`, transformOrigin: "50% 80%",
        ...(chave ? { fontFamily: SERIFA, fontStyle: "italic", fontWeight: 400, color: corChave, fontSize: tamanho * 1.22, letterSpacing: "-0.01em", WebkitTextStroke: "3.5px rgba(12,12,14,0.95)" }
          : { fontWeight: peso, color: "#FFFFFF", fontSize: tamanho, letterSpacing: "-0.035em" }), ...contorno, ...(chave ? { WebkitTextStroke: "3.5px rgba(12,12,14,0.95)" } : {}) }}>{texto}</span>
    );
  };
  const letrasG = grande[1].length;
  const tam = Math.min(100, Math.round(600 / (letrasG * 0.56)));
  return (
    <div style={{ ...base, left: 0, top: y, width: 1080, textAlign: "center", lineHeight: 1.0 }}>
      <div style={{ height: 58, whiteSpace: "nowrap" }}>{cima.map((x) => palavra(x, 46, 750))}</div>
      <div style={{ whiteSpace: "nowrap" }}>{palavra(grande, tam, 850)}</div>
    </div>
  );
};

// ---------- Estilo D: legenda pequena de 1 palavra, escura, sobre o papel ----------
export const LegendaD: React.FC<{ palavras: Palavra[] }> = ({ palavras }) => {
  const f = useCurrentFrame();
  let atual = "";
  for (const [t, w] of palavras) if (f >= Math.round(t * FPS) - 1) atual = w; else break;
  return <div style={{ ...base, left: 0, right: 0, top: 1478, textAlign: "center", fontSize: 46, fontWeight: 500, color: L.texto, letterSpacing: "-0.02em" }}>
    {atual.replace(/[.,!?]$/, "").toLowerCase()}</div>;
};

// ---------- Estilo D: papel quadriculado com vinheta ----------
export const Papel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#EFEFEC" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.07) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(0,0,0,0.07) 1.5px, transparent 1.5px)",
      backgroundSize: "54px 54px", backgroundPosition: "-2px 10px" }} />
    {children}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.30) 100%)" }} />
  </AbsoluteFill>
);

// Escrita à mão que vai aparecendo da esquerda para a direita.
export const Mao: React.FC<{ texto: string; de: number; x: number; y: number; tamanho?: number; cor?: string; rot?: number; dur?: number }> = ({
  texto, de, x, y, tamanho = 84, cor = VERDE_ESCURO, rot = -3, dur,
}) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = traco(f, de, dur ?? Math.max(8, texto.length * 0.9));
  return <div style={{ ...base, left: x, top: y, fontFamily: MAO, fontWeight: 700, fontSize: tamanho, color: cor, whiteSpace: "nowrap", transform: `rotate(${rot}deg)`,
    clipPath: `inset(-20% ${100 - p * 100}% -20% -5%)`, lineHeight: 1 }}>{texto}</div>;
};

// Traço à mão (seta, círculo, sublinhado) que se desenha sozinho.
export const Traco: React.FC<{ d: string; de: number; x: number; y: number; w: number; h: number; cor?: string; largura?: number; dur?: number; ponta?: boolean }> = ({
  d, de, x, y, w, h, cor = VERDE_ESCURO, largura = 6, dur = 10, ponta,
}) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = traco(f, de, dur);
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <path d={d} fill="none" stroke={cor} strokeWidth={largura} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      {ponta && p >= 1 ? null : null}
    </svg>
  );
};

// Placar de aeroporto (Ref 6: "SETEMBRO 2026"): as letras giram até formar a palavra.
const LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
export const Placar: React.FC<{ texto: string; de: number; x: number; y: number; tamanho?: number }> = ({ texto, de, x, y, tamanho = 120 }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = vida(f, de);
  return (
    <div style={{ ...base, left: x, top: y, display: "flex", gap: tamanho * 0.08, transform: `scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p * 1.5) }}>
      {texto.split("").map((c, i) => {
        const para = de + 6 + i * 3;
        const ch = f >= para ? c : LETRAS[(f * 7 + i * 13) % LETRAS.length];
        return (
          <span key={i} style={{ position: "relative", width: tamanho * 0.8, height: tamanho * 1.05, borderRadius: tamanho * 0.09, background: "#1D1D1F", color: "#F5F5F7",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: tamanho * 0.82, fontWeight: 800, boxShadow: "0 10px 22px rgba(0,0,0,0.35)" }}>
            {ch}
            <span style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 3, background: "rgba(0,0,0,0.65)" }} />
          </span>
        );
      })}
    </div>
  );
};

// Site desenhado à mão (contorno que se desenha sozinho).
export const SiteRabisco: React.FC<{ de: number; x: number; y: number }> = ({ de, x, y }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = traco(f, de, 22);
  const linha = (d: string, k: number) => (
    <path key={k} d={d} fill="none" stroke="#1D1D1F" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1}
      strokeDashoffset={1 - Math.min(1, Math.max(0, p * 1.6 - k * 0.08))} />
  );
  const ds = [
    "M12 18 Q10 10 20 9 L744 12 Q754 13 752 24 L749 452 Q748 462 738 461 L22 458 Q12 457 13 447 Z",
    "M14 76 L750 79",
    "M42 44 a10 10 0 1 0 0.1 0 M78 44 a10 10 0 1 0 0.1 0 M114 44 a10 10 0 1 0 0.1 0",
    "M56 120 L300 118 M520 120 L700 121",
  ];
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", filter: "drop-shadow(0 6px 0 rgba(0,0,0,0.04))" }} width={760} height={470}>
      <rect x={14} y={14} width={736} height={444} rx={14} fill="rgba(255,255,255,0.75)" opacity={p} />
      {ds.map(linha)}
      <text x={200} y={54} opacity={p} fontFamily={FONTE} fontSize={30} fontWeight={600} fill="#6E6E73">site padrão</text>
    </svg>
  );
};

// Cartão polaroid com o vídeo do André dentro (Ref 6: "eu").
export const Polaroid: React.FC<{ de: number; x: number; y: number; rot?: number; children: React.ReactNode }> = ({ de, x, y, rot = 4, children }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = vida(f, de);
  return (
    <div style={{ position: "absolute", left: x, top: y, padding: "16px 16px 54px", background: "#FFFFFF", borderRadius: 8, boxShadow: "0 24px 50px rgba(0,0,0,0.35)",
      transform: `translateY(${(1 - p) * 300}px) rotate(${rot + (1 - p) * 12}deg)` }}>
      <div style={{ position: "relative", width: 240, height: 300, overflow: "hidden", background: "#000" }}>{children}</div>
    </div>
  );
};

// Gravação da plataforma dentro de uma janela. partes: [de (quadro), segundo da gravação, velocidade, zoom, origem]
export type Parte = [number, number, number, number, string];
export const JanelaPlataforma: React.FC<{ de: number; ate: number; y: number; partes: Parte[]; rotulos: [string, number][] }> = ({ de, ate, y, partes, rotulos }) => {
  const f = useCurrentFrame();
  const W = 840, H = Math.round((W * 1000) / 1916);
  const k = partes.reduce((acc, p, i) => (f >= p[0] ? i : acc), 0);
  const [ini, seg, vel, zoom, origem] = partes[k];
  const fimParte = k + 1 < partes.length ? partes[k + 1][0] : ate;
  const z = interpolate(f, [ini, ini + 18], [1, zoom], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  const rot = [...rotulos].reverse().find(([, q]) => f >= q);
  return (
    <Janela de={de} ate={ate} y={y} x={90} w={W} titulo="app.promptado.com" icone={<LogoPromptado tamanho={24} cor={L.textoApoio} />}>
      <div style={{ position: "relative", width: W, height: H, overflow: "hidden", background: "#fff" }}>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: origem }}>
          <Sequence key={k} from={ini} durationInFrames={Math.max(1, fimParte - ini)} layout="none">
            <OffthreadVideo src={staticFile("editar/video33-plataforma.mp4")} startFrom={Math.round(seg * 30)} playbackRate={vel} muted style={{ width: W, height: H }} />
          </Sequence>
        </div>
        {rot ? (
          <span key={rot[0]} style={{ position: "absolute", left: 18, bottom: 18, background: VERDE, color: PRETO, fontSize: 34, fontWeight: 800, letterSpacing: "-0.02em",
            padding: "10px 24px", borderRadius: 999, boxShadow: "0 10px 26px rgba(0,0,0,0.3)", transform: `scale(${0.7 + 0.3 * vida(f, rot[1])})`, transformOrigin: "0% 100%" }}>{rot[0]}</span>
        ) : null}
      </div>
    </Janela>
  );
};

// Cartão 3D verde com o logo (no lugar do cartão rosa "Sorting lesson" da Ref 7).
export const CartaoPromptado: React.FC<{ de: number; ate: number; y: number }> = ({ de, ate, y }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const p = vida(f, de, ate);
  const brilho = (x: number, yy: number, k: number) => (
    <span style={{ position: "absolute", left: x, top: yy, fontSize: 64, transform: `scale(${0.7 + 0.3 * Math.abs(Math.sin((f - de) / 7 + k))})` }}>✨</span>
  );
  return (
    <div style={{ ...base, left: 150, top: y, width: 720, height: 300, opacity: Math.min(1, p * 1.5), transform: `scale(${0.7 + 0.3 * p}) rotate(${-3 + (1 - p) * -8}deg)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: VERDE, boxShadow: "0 16px 0 #15803D, 0 34px 60px rgba(0,0,0,0.45)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <span style={{ fontSize: 34, fontWeight: 600, color: PRETO, letterSpacing: "-0.02em" }}>a plataforma</span>
        <span style={{ display: "flex", alignItems: "center", gap: 22, fontSize: 104, fontWeight: 800, color: PRETO, letterSpacing: "-0.05em" }}>
          <LogoPromptado tamanho={104} cor={PRETO} /> Promptado
        </span>
      </div>
      {brilho(-50, -40, 0)}
      {brilho(670, -50, 1.3)}
      {brilho(680, 230, 2.1)}
    </div>
  );
};
