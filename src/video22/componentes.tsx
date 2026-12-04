import { Fragment } from "react";
import { AbsoluteFill, Img, interpolate, interpolateColors, random, staticFile, useCurrentFrame } from "remotion";
import { siGoogle, siGooglegemini, siInstagram, siPerplexity } from "simple-icons";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { Alcas, cresce, TelaCheia } from "../video1/componentes";
import { FPS, Palavra } from "../video1/tempo";
import { LogoChatGPT } from "../video8/componentes";

// Ilustrações do vídeo 22 (plano em edicao/video22/plano.md), estilo A.
// Você grava andando, com o CÉU CLARO atrás: legenda e palavra grande ficam escuras (#1D1D1F) sobre o céu;
// cards por cima de você usam a Superfície escura. Área segura: x 60–900, y 250–1470 (centro x = 480,
// o Eixo do vídeo leva tudo para o centro da tela).
const E = CORES.dark;
const L = CORES.light;
const PRETO = CORES.textoSobreVerde;
const CX = 480;
const LARG = 840;
const base: React.CSSProperties = { position: "absolute", fontFamily: FONTE };
const sombra = "0 18px 50px rgba(0,0,0,0.40)";
const brilho = "0 0 22px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.9)";

const someEm = (f: number, ate: number, dur = 4) =>
  interpolate(f, [ate - dur, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const pulo = (f: number, desde: number) =>
  interpolate(f - desde, [0, 4, 8], [0.6, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const icone = (path: string, cor: string, t: number) => (
  <svg viewBox="0 0 24 24" width={t} height={t}><path d={path} fill={cor} /></svg>
);

// ---------- Legenda pequena no topo, escura sobre o céu (estilo.md, formato 1) ----------
type Linha = { inicio: number; fim: number; palavras: { q: number; texto: string }[] };
export const montaLinhas = (palavras: Palavra[], duracao: number, maxLetras = 26): Linha[] => {
  const linhas: Linha[] = [];
  let atual: Linha["palavras"] = [];
  palavras.forEach(([t, w], i) => {
    atual.push({ q: Math.round(t * FPS), texto: w });
    const fimDeFrase = /[.?!]$/.test(w) || (/,$/.test(w) && atual.length >= 3);
    const proxima = palavras[i + 1]?.[1] ?? "";
    const letras = atual.reduce((n, p) => n + p.texto.length + 1, 0) + proxima.length;
    if (fimDeFrase || atual.length >= 6 || letras > maxLetras || i === palavras.length - 1) {
      linhas.push({ inicio: atual[0].q, fim: 0, palavras: atual });
      atual = [];
    }
  });
  linhas.forEach((l, i) => { l.fim = i + 1 < linhas.length ? linhas[i + 1].inicio : duracao; });
  return linhas;
};
const NOMES: [RegExp, string][] = [[/\bias\b/g, "IAs"], [/\bia\b/g, "IA"], [/chatgpt/g, "ChatGPT"], [/google/g, "Google"],
  [/instagram/g, "Instagram"]];
const minusculas = (t: string) => NOMES.reduce((s, [re, nome]) => s.replace(re, nome), t.toLowerCase());

export const LegendaCeu: React.FC<{ linhas: Linha[]; escondida: boolean }> = ({ linhas, escondida }) => {
  const f = useCurrentFrame();
  if (escondida) return null;
  const linha = linhas.find((l) => f >= l.inicio && f < l.fim);
  if (!linha) return null;
  return (
    <div style={{ ...base, top: 259 - 13, left: 60, width: 840, textAlign: "center", fontWeight: 600, fontSize: 66,
      letterSpacing: "-0.03em", lineHeight: 1.15, textShadow: brilho }}>
      {linha.palavras.filter((p) => f >= p.q).map((p, i) => (
        <span key={i} style={{ color: interpolateColors(f - p.q, [0, 3], [L.textoApoio, L.texto]) }}>
          {(i ? " " : "") + minusculas(p.texto)}
        </span>
      ))}
    </div>
  );
};

// ---------- Palavra grande ATRÁS da cabeça, escura sobre o céu ----------
// frente: quando a cabeça está muito perto da câmera e cobriria a palavra, ela vai NA FRENTE, sobre o peito, em branco.
export const PalavraCeu: React.FC<{ texto: string; desde: number; sublinhado?: number; frente?: boolean }> = ({ texto, desde, sublinhado, frente }) => {
  const f = useCurrentFrame();
  const tamanho = Math.min(frente ? 300 : 250, 960 / (texto.length * 0.55));
  return (
    <div style={{ ...base, left: 0, width: 1080, top: frente ? 1290 : 430, textAlign: "center" }}>
      <div style={{ display: "inline-block", position: "relative", fontWeight: 700, fontSize: tamanho, letterSpacing: "-0.06em",
        lineHeight: 1, textShadow: frente ? "0 8px 40px rgba(0,0,0,0.45)" : undefined,
        transform: frente ? `scale(${interpolate(f - desde, [0, 3, 6], [1.25, 0.97, 1], { extrapolateRight: "clamp" })})` : undefined,
        color: frente ? interpolateColors(f - desde, [0, 2], [E.textoApoio, E.texto]) : interpolateColors(f - desde, [0, 2], [L.textoApoio, L.texto]) }}>
        {texto}
        {sublinhado !== undefined && f >= sublinhado ? (
          <div style={{ position: "absolute", left: 0, top: tamanho * 0.98, height: 16, borderRadius: 8,
            width: `${cresce(f, sublinhado, 7) * 100}%`, background: E.verde }} />
        ) : null}
      </div>
    </div>
  );
};

// ---------- Card escuro por cima da pessoa (sobe inclinado e se acomoda) ----------
const Card: React.FC<{ desde: number; ate: number; y: number; largura?: number; x?: number; children: React.ReactNode;
  estilo?: React.CSSProperties }> = ({ desde, ate, y, largura = 760, x, children, estilo }) => {
  const f = useCurrentFrame();
  const p = cresce(f, desde, 6);
  const o = Math.min(p, someEm(f, ate));
  return (
    <div style={{ ...base, left: x ?? CX - largura / 2, width: largura, top: y, background: E.superficie, borderRadius: 32,
      padding: "28px 34px", color: E.texto, opacity: o, boxShadow: sombra,
      transform: `translateY(${(1 - p) * 140}px) rotate(${(1 - p) * -5}deg)`, ...estilo }}>
      {children}
    </div>
  );
};

// ---------- "vende bem": chip com vendas subindo ----------
export const ChipVendas: React.FC<{ desde: number; ate: number }> = ({ desde, ate }) => {
  const f = useCurrentFrame();
  const linha = cresce(f, desde + 2, 10);
  const pts = [[0, 70], [40, 58], [80, 62], [120, 40], [160, 30], [200, 8]];
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <Card desde={desde} ate={ate} y={1330} largura={560}>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 30, fontWeight: 500, color: E.textoApoio }}><span style={{ color: E.verde }}>•</span> vendas</div>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: "-0.04em" }}>vende bem ↑</div>
        </div>
        <svg width={200} height={80} style={{ overflow: "visible" }}>
          <path d={d} fill="none" stroke={E.verde} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray={320} strokeDashoffset={320 * (1 - linha)} />
        </svg>
      </div>
    </Card>
  );
};

// ---------- Tela cheia: o ChatGPT cita os outros e não você ----------
export const TelaNuncaCita: React.FC<{ desde: number; nunca: number }> = ({ desde, nunca }) => {
  const f = useCurrentFrame();
  const nomes = ["empresa A", "empresa B", "empresa C"];
  const tremor = f >= nunca && f < nunca + 6 ? (random(`t${f}`) - 0.5) * 18 : 0;
  return (
    <TelaCheia>
      <div style={{ ...base, left: 90, width: 780, top: 330, display: "flex", alignItems: "center", gap: 18, opacity: cresce(f, desde, 3) }}>
        <LogoChatGPT tamanho={64} />
        <span style={{ fontSize: 48, fontWeight: 700, letterSpacing: "-0.035em", color: E.texto }}>ChatGPT</span>
        <span style={{ fontSize: 30, fontWeight: 500, color: E.textoApoio, marginLeft: 8 }}>recomenda:</span>
      </div>
      {nomes.map((n, i) => {
        const p = cresce(f, desde + 3 + i * 3, 4);
        return (
          <div key={n} style={{ ...base, left: 90, width: 780, top: 450 + i * 132, height: 108, borderRadius: 26,
            background: E.superficie, display: "flex", alignItems: "center", padding: "0 34px", gap: 24, opacity: p,
            transform: `translateX(${(1 - p) * -60}px)` }}>
            <span style={{ fontSize: 40, fontWeight: 700, color: E.textoApoio, width: 40 }}>{i + 1}</span>
            <span style={{ flex: 1, fontSize: 50, fontWeight: 600, letterSpacing: "-0.03em", color: E.texto }}>{n}</span>
            <span style={{ fontSize: 30, fontWeight: 500, color: E.textoApoio }}>citada ✓</span>
          </div>
        );
      })}
      {f >= nunca ? (
        <div style={{ ...base, left: 90, width: 780, top: 900, height: 170, borderRadius: 30, border: `4px dashed ${E.linha}`,
          display: "flex", alignItems: "center", padding: "0 34px", gap: 24, transform: `translateX(${tremor}px) scale(${pulo(f, nunca)})` }}>
          <span style={{ flex: 1, fontSize: 62, fontWeight: 700, letterSpacing: "-0.04em", color: E.textoApoio }}>sua empresa</span>
          <span style={{ background: E.verde, color: PRETO, fontSize: 40, fontWeight: 700, padding: "12px 24px", borderRadius: 18,
            transform: `scale(${pulo(f, nunca + 4)})` }}>✕ 0 menções</span>
        </div>
      ) : null}
    </TelaCheia>
  );
};

// ---------- "não é por falta de anúncio": pílula riscada ----------
export const AnuncioRiscado: React.FC<{ desde: number; risco: number; ate: number }> = ({ desde, risco, ate }) => {
  const f = useCurrentFrame();
  return (
    <Card desde={desde} ate={ate} y={1330} largura={560} estilo={{ padding: "26px 34px", overflow: "visible" }}>
      <div style={{ position: "relative", textAlign: "center", fontSize: 76, fontWeight: 700, letterSpacing: "-0.045em" }}>
        <span style={{ fontSize: 34, fontWeight: 600, color: E.textoApoio, marginRight: 18, verticalAlign: "middle" }}>AD</span>
        anúncio
        {f >= risco ? (
          <span style={{ position: "absolute", left: -20, top: "50%", height: 22, borderRadius: 11, background: E.verde,
            width: 540 * cresce(f, risco, 5), transform: "rotate(-6deg)", transformOrigin: "left center" }} />
        ) : null}
      </div>
    </Card>
  );
};

// ---------- Tela cheia: a IA cita quem ela já viu em outros lugares ----------
export const TelaCitacoes: React.FC<{ desde: number; fontes: number[]; lugares: number }> = ({ desde, fontes, lugares }) => {
  const f = useCurrentFrame();
  const sites = [["portal de notícias", "📰"], ["lista: melhores empresas", "≡"], ["comparativo", "⇄"]];
  const linhas = [0.95, 0.8, 0.6];
  return (
    <TelaCheia>
      <div style={{ ...base, left: 90, width: 780, top: 320, background: E.superficie, borderRadius: 32, padding: "30px 34px",
        opacity: cresce(f, desde, 3), transform: `scale(${0.94 + 0.06 * cresce(f, desde, 5)})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
          <LogoChatGPT tamanho={50} />
          <span style={{ fontSize: 34, fontWeight: 600, color: E.textoApoio }}>resposta</span>
        </div>
        {linhas.map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
            <div style={{ height: 22, borderRadius: 11, background: E.linha, width: `${w * 100 * cresce(f, desde + 2 + i * 2, 5)}%` }} />
            {f >= fontes[i] ? (
              <span style={{ flex: "none", width: 44, height: 44, borderRadius: 22, background: i === 2 ? E.verde : E.texto, color: PRETO,
                fontSize: 28, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center",
                transform: `scale(${pulo(f, fontes[i])})` }}>{i + 1}</span>
            ) : null}
          </div>
        ))}
      </div>
      {sites.map(([nome, ic], i) => {
        const p = cresce(f, fontes[i] + 2, 5);
        return (
          <div key={nome} style={{ ...base, left: 90 + i * 270, width: 240, top: 820, opacity: p,
            transform: `translateY(${(1 - p) * 50}px)` }}>
            <svg width={240} height={120} style={{ position: "absolute", top: -120, left: 0 }}>
              <line x1={120} y1={0} x2={120} y2={120 * p} stroke={E.linha} strokeWidth={4} strokeDasharray="10 10" />
            </svg>
            <div style={{ background: E.superficie, borderRadius: 26, padding: "26px 18px", height: 230, textAlign: "center",
              border: `2px solid ${E.linha}` }}>
              <div style={{ fontSize: 64, color: E.texto }}>{ic}</div>
              <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em", color: E.texto, marginTop: 10, lineHeight: 1.15 }}>{nome}</div>
            </div>
          </div>
        );
      })}
      {f >= lugares ? (
        <div style={{ ...base, left: 60, width: LARG, top: 1150, textAlign: "center", fontSize: 72, fontWeight: 700,
          letterSpacing: "-0.04em", color: E.texto, transform: `scale(${pulo(f, lugares)})` }}>
          <span style={{ color: E.verde }}>↑</span> outros lugares
        </div>
      ) : null}
    </TelaCheia>
  );
};

// ---------- "estrutura": blocos se montando, um faltando ----------
export const Blocos: React.FC<{ desde: number; ate: number }> = ({ desde, ate }) => {
  const f = useCurrentFrame();
  const o = someEm(f, ate);
  return (
    <div style={{ ...base, left: CX - 330, width: 660, top: 1260, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, opacity: o }}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const falta = i === 4;
        const p = cresce(f, desde + i * 3, 5);
        return (
          <div key={i} style={{ height: 120, borderRadius: 22, background: falta ? "rgba(0,0,0,0.25)" : E.superficie,
            border: falta ? `4px dashed ${E.verde}` : `2px solid ${E.linha}`, boxShadow: falta ? undefined : sombra,
            transform: `translateY(${(1 - p) * -200}px)`, opacity: p, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 60, fontWeight: 700, color: E.verde }}>{falta && f >= desde + 20 ? "?" : ""}</div>
        );
      })}
    </div>
  );
};

// ---------- Tela cheia clara: a IA procura você e não encontra ----------
export const TelaNaoEncontrado: React.FC<{ desde: number; busca: number; resultado: number }> = ({ desde, busca, resultado }) => {
  const f = useCurrentFrame();
  const texto = "sua empresa";
  const n = Math.floor(Math.min(texto.length, Math.max(0, (f - busca) * 1.2)));
  const varre = f >= busca && f < resultado ? ((f - busca) % 12) / 12 : -1;
  return (
    <TelaCheia claro>
      <div style={{ ...base, left: 90, width: 780, top: 330, height: 120, borderRadius: 60, background: L.superficie,
        border: `2px solid ${L.linha}`, display: "flex", alignItems: "center", padding: "0 40px", gap: 20, fontSize: 50, fontWeight: 500,
        color: L.texto, opacity: cresce(f, desde, 3) }}>
        <span style={{ fontSize: 46 }}>⌕</span>
        <span>{texto.slice(0, n)}{f < resultado && Math.floor(f / 6) % 2 === 0 ? <span style={{ color: L.verde }}>|</span> : null}</span>
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ ...base, left: 90, width: 780, top: 510 + i * 140, height: 116, borderRadius: 26, background: L.superficie,
          border: `2px solid ${L.linha}`, display: "flex", alignItems: "center", padding: "0 34px", gap: 24,
          opacity: cresce(f, desde + 2 + i * 2, 4),
          outline: varre >= 0 && Math.floor(varre * 3) === i ? `4px solid ${L.texto}` : undefined }}>
          <span style={{ fontSize: 40, fontWeight: 700, color: L.textoApoio }}>{i + 1}</span>
          <span style={{ fontSize: 48, fontWeight: 600, letterSpacing: "-0.03em", color: L.texto }}>empresa {"ABC"[i]}</span>
        </div>
      ))}
      {f >= resultado ? (
        <div style={{ ...base, left: 60, width: LARG, top: 1000, textAlign: "center", transform: `scale(${pulo(f, resultado)})` }}>
          <span style={{ display: "inline-block", background: E.verde, color: PRETO, fontSize: 64, fontWeight: 700,
            letterSpacing: "-0.04em", padding: "20px 40px", borderRadius: 24 }}>✕ não encontrado</span>
        </div>
      ) : null}
    </TelaCheia>
  );
};

// ---------- "só tem Instagram ou até mesmo um site" ----------
export const InstaESite: React.FC<{ insta: number; site: number; ate: number }> = ({ insta, site, ate }) => {
  const f = useCurrentFrame();
  const o = someEm(f, ate);
  const pi = cresce(f, insta, 5);
  const ps = cresce(f, site, 5);
  return (
    <>
      <div style={{ ...base, left: 70, top: 1140, width: 300, height: 300, borderRadius: 64, background: E.superficie, boxShadow: sombra,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, opacity: pi * o,
        transform: `scale(${pulo(f, insta)}) rotate(${-6 + (1 - pi) * -10}deg)` }}>
        {icone(siInstagram.path, `#${siInstagram.hex}`, 150)}
        <span style={{ fontSize: 34, fontWeight: 600, color: E.texto }}>Instagram</span>
      </div>
      {f >= site ? (
        <div style={{ ...base, left: 420, top: 1120, width: 470, borderRadius: 26, background: E.superficie, boxShadow: sombra, overflow: "hidden",
          opacity: ps * o, transform: `scale(${pulo(f, site)}) rotate(${5 + (1 - ps) * 10}deg)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 20px", borderBottom: `2px solid ${E.linha}` }}>
            {[0, 1, 2].map((k) => <span key={k} style={{ width: 16, height: 16, borderRadius: 8, background: E.linha }} />)}
            <span style={{ flex: 1, marginLeft: 10, background: E.linha, borderRadius: 14, padding: "6px 16px", fontSize: 26,
              color: E.textoApoio }}>seusite.com.br</span>
          </div>
          <div style={{ padding: 22 }}>
            <div style={{ height: 90, borderRadius: 14, background: E.linha, marginBottom: 16 }} />
            {[0.9, 0.7, 0.8].map((w, k) => <div key={k} style={{ height: 16, borderRadius: 8, background: E.linha, width: `${w * 100}%`, marginBottom: 12 }} />)}
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------- Tela cheia: "você nem existe" (o card some pixel a pixel) ----------
export const TelaNemExiste: React.FC<{ desde: number; some: number; palavras: [string, number][] }> = ({ desde, some, palavras }) => {
  const f = useCurrentFrame();
  const cols = 12;
  const rows = 4;
  const visiveis = palavras.filter(([, q]) => f >= q);
  return (
    <TelaCheia>
      <div style={{ ...base, left: 120, width: 720, top: 440, height: 280 }}>
        {Array.from({ length: cols * rows }).map((_, i) => {
          const c = i % cols;
          const r = Math.floor(i / cols);
          const atraso = random(`p${i}`) * 14;
          const p = interpolate(f, [some + atraso, some + atraso + 6], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ position: "absolute", left: c * 60, top: r * 70, width: 60, height: 70, overflow: "hidden", opacity: p,
              transform: `translateY(${(1 - p) * -40}px)` }}>
              <div style={{ position: "absolute", left: -c * 60, top: -r * 70, width: 720, height: 280, background: E.superficie, borderRadius: 32 }}>
                <div style={{ position: "absolute", left: 40, top: 50, width: 120, height: 120, borderRadius: 60, background: E.linha }} />
                <div style={{ position: "absolute", left: 200, top: 62, fontFamily: FONTE, fontSize: 58, fontWeight: 700, letterSpacing: "-0.04em",
                  color: E.texto }}>sua empresa</div>
                <div style={{ position: "absolute", left: 200, top: 140, width: 420, height: 20, borderRadius: 10, background: E.linha }} />
                <div style={{ position: "absolute", left: 200, top: 180, width: 300, height: 20, borderRadius: 10, background: E.linha }} />
              </div>
            </div>
          );
        })}
      </div>
      {visiveis.length ? (
        <div style={{ ...base, left: 30, width: 900, top: 900, textAlign: "center", fontSize: 92, fontWeight: 700, letterSpacing: "-0.045em",
          color: E.texto, whiteSpace: "nowrap", opacity: cresce(f, desde, 3) }}>
          <span style={{ color: E.verde, fontWeight: 500 }}>{"{ "}</span>
          {visiveis.map(([w, q], i) => (
            <span key={i} style={{ color: interpolateColors(f - q, [0, 2], [E.textoApoio, E.texto]) }}>{(i ? " " : "") + w}</span>
          ))}
          <span style={{ color: E.verde, fontWeight: 500 }}>{" }"}</span>
        </div>
      ) : null}
    </TelaCheia>
  );
};

// ---------- Tela cheia: "3 erros básicos" ----------
export const TelaTresErros: React.FC<{ desde: number; tres: number; erros: number; lista: number }> = ({ desde, tres, erros, lista }) => {
  const f = useCurrentFrame();
  const n = f < tres ? 0 : Math.min(3, 1 + Math.floor((f - tres) / 3));
  const p = cresce(f, lista, 8);
  const escala = interpolate(p, [0, 1], [1, 0.42]);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #12261A 0%, #000 62%)" }}>
      <AbsoluteFill style={{ transform: "translateX(60px) scale(0.93)", transformOrigin: "480px 960px" }}>
        {/* o contador já está na tela, apagado, antes do "três"; aí rola 1, 2, 3 */}
        <div style={{ ...base, left: 60, width: LARG, top: interpolate(p, [0, 1], [420, 300]), textAlign: "center", fontSize: 560,
          fontWeight: 700, letterSpacing: "-0.06em", lineHeight: 1, color: f >= tres ? E.texto : E.linha, transform: `scale(${escala})`,
          transformOrigin: "50% 0%", opacity: cresce(f, desde, 3),
          filter: f >= tres && f < tres + 8 ? "blur(6px)" : undefined }}>{n}</div>
        {f >= erros ? (
          <div style={{ ...base, left: 60, width: LARG, top: interpolate(p, [0, 1], [1000, 560]), textAlign: "center", fontSize: 76,
            fontWeight: 700, letterSpacing: "-0.04em", color: interpolateColors(f - erros, [0, 2], [E.textoApoio, E.texto]) }}>
            <span style={{ color: E.verde }}>•</span> erros básicos
          </div>
        ) : null}
        {f >= lista ? [1, 2, 3].map((k) => {
          const pk = cresce(f, lista + 4 + k * 3, 5);
          return (
            <div key={k} style={{ ...base, left: 120, width: 720, top: 720 + (k - 1) * 170, height: 140, borderRadius: 28,
              border: `3px dashed ${E.linha}`, display: "flex", alignItems: "center", padding: "0 36px", gap: 30, opacity: pk,
              transform: `translateX(${(1 - pk) * -60}px)` }}>
              <span style={{ fontSize: 70, fontWeight: 700, color: k === 1 ? E.verde : E.textoApoio }}>{k}</span>
              <div style={{ flex: 1, height: 24, borderRadius: 12, background: E.linha }} />
              <span style={{ fontSize: 56, color: E.textoApoio }}>?</span>
            </div>
          );
        }) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Placar dos 3 erros (fica abaixo da legenda enquanto os erros são falados) ----------
export const Placar: React.FC<{ inicios: number[]; desde: number; ate: number; y?: number }> = ({ inicios, desde, ate, y = 362 }) => {
  const f = useCurrentFrame();
  const atual = inicios.filter((q) => f >= q).length; // 1, 2 ou 3
  const o = Math.min(cresce(f, desde, 4), someEm(f, ate));
  return (
    <div style={{ ...base, left: 60, width: LARG, top: y, display: "flex", justifyContent: "center", gap: 14, opacity: o }}>
      {[1, 2, 3].map((k) => {
        const ativo = k === atual;
        const feito = k < atual;
        return (
          <span key={k} style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.02em", padding: "10px 22px", borderRadius: 999,
            background: ativo ? E.verde : feito ? E.superficie : "rgba(22,22,24,0.55)", color: ativo ? PRETO : feito ? E.texto : E.textoApoio,
            transform: `scale(${ativo ? pulo(f, inicios[k - 1]) : 1})` }}>
            {feito ? "✓ " : ""}erro {k}
          </span>
        );
      })}
    </div>
  );
};

// ---------- Erro 1: site que só fala de si mesmo ----------
export const SiteEuEu: React.FC<{ desde: number; selecao: number; ate: number }> = ({ desde, selecao, ate }) => {
  const f = useCurrentFrame();
  const frases = ["nós somos líderes", "nossa história", "nossos produtos", "nós, nós, nós…"];
  const sel = cresce(f, selecao, 5);
  return (
    <Card desde={desde} ate={ate} y={1170} largura={720} estilo={{ padding: 0, overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 24px", borderBottom: `2px solid ${E.linha}` }}>
        {[0, 1, 2].map((k) => <span key={k} style={{ width: 16, height: 16, borderRadius: 8, background: E.linha }} />)}
        <span style={{ flex: 1, marginLeft: 10, background: E.linha, borderRadius: 14, padding: "6px 16px", fontSize: 26,
          color: E.textoApoio }}>seusite.com.br/sobre</span>
      </div>
      <div style={{ padding: "22px 34px 30px" }}>
        {frases.map((t, i) => {
          const q = desde + 3 + i * 4;
          return f >= q ? (
            <div key={t} style={{ fontSize: 46, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.35 }}>
              <span style={{ position: "relative", color: sel > 0.5 ? PRETO : E.texto }}>
                <span style={{ position: "absolute", left: -6, right: -6, top: 4, bottom: 0, background: E.verde,
                  transform: `scaleX(${sel})`, transformOrigin: "left" }} />
                <span style={{ position: "relative" }}>{t.split(" ")[0]}</span>
              </span>
              {" " + t.split(" ").slice(1).join(" ")}
            </div>
          ) : null;
        })}
      </div>
    </Card>
  );
};

// ---------- Erro 2 (tela cheia clara): listas, comparativos, notícias ----------
export const TelaFontes: React.FC<{ desde: number; listas: number; comparativos: number; noticia: number }> = ({
  desde, listas, comparativos, noticia,
}) => {
  const f = useCurrentFrame();
  const cartao = (q: number, y: number, rot: number, filho: React.ReactNode) => {
    if (f < q) return null;
    const p = cresce(f, q, 6);
    return (
      <div style={{ ...base, left: 110, width: 740, top: y, background: L.superficie, borderRadius: 30, border: `2px solid ${L.linha}`,
        padding: "26px 32px", color: L.texto, boxShadow: "0 14px 40px rgba(0,0,0,0.10)", opacity: p,
        transform: `translateY(${(1 - p) * 120}px) rotate(${rot * (1 - p) + rot * 0.25}deg)` }}>{filho}</div>
    );
  };
  const rotulo = (t: string) => <div style={{ fontSize: 28, fontWeight: 600, color: L.textoApoio, marginBottom: 10 }}>{t}</div>;
  return (
    <TelaCheia claro>
      <div style={{ ...base, left: 60, width: LARG, top: 290, textAlign: "center", fontSize: 54, fontWeight: 700, letterSpacing: "-0.035em",
        color: L.texto, opacity: cresce(f, desde, 3) }}>
        <span style={{ background: E.verde, color: PRETO, padding: "6px 18px", borderRadius: 14, marginRight: 14 }}>erro 2</span>
        não investir em:
      </div>
      {cartao(listas, 420, -3, (
        <>
          {rotulo("≡ LISTA")}
          <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: "-0.035em", marginBottom: 12 }}>top 10 empresas do seu setor</div>
          {[1, 2, 3].map((k) => (
            <div key={k} style={{ display: "flex", gap: 14, alignItems: "center", marginTop: 8 }}>
              <span style={{ fontSize: 30, fontWeight: 700, color: L.textoApoio }}>{k}.</span>
              <div style={{ height: 16, borderRadius: 8, background: L.linha, width: `${70 - k * 10}%` }} />
            </div>
          ))}
        </>
      ))}
      {cartao(comparativos, 790, 3, (
        <>
          {rotulo("⇄ COMPARATIVO")}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", fontSize: 40, fontWeight: 600, rowGap: 8 }}>
            <span />
            <span style={{ textAlign: "center" }}>A</span>
            <span style={{ textAlign: "center" }}>B</span>
            {["preço", "suporte"].map((t, k) => (
              <Fragment key={t}>
                <span style={{ color: L.textoApoio }}>{t}</span>
                <span style={{ textAlign: "center", color: L.verdeTexto }}>✓</span>
                <span style={{ textAlign: "center", color: L.textoApoio }}>{k ? "✓" : "✕"}</span>
              </Fragment>
            ))}
          </div>
        </>
      ))}
      {cartao(noticia, 1130, -2, (
        <>
          {rotulo("📰 NOTÍCIA")}
          <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.1 }}>“empresa cresce e vira referência no setor”</div>
        </>
      ))}
    </TelaCheia>
  );
};

// ---------- Erro 3: o Google entende ----------
export const GoogleEntende: React.FC<{ desde: number; ok: number; ate: number }> = ({ desde, ok, ate }) => {
  const f = useCurrentFrame();
  return (
    <Card desde={desde} ate={ate} y={1170} largura={680}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        {icone(siGoogle.path, "#FFFFFF", 84)}
        <div style={{ flex: 1, fontSize: 56, fontWeight: 700, letterSpacing: "-0.04em" }}>Google</div>
        {f >= ok ? (
          <span style={{ background: E.verde, color: PRETO, fontSize: 40, fontWeight: 700, padding: "12px 24px", borderRadius: 18,
            transform: `scale(${pulo(f, ok)})` }}>✓ entende</span>
        ) : null}
      </div>
    </Card>
  );
};

// ---------- Tela cheia: conteúdo muito extenso (paredão de texto rolando) ----------
const LOREM = "seu conteúdo continua aqui com mais um parágrafo enorme sobre a empresa e mais detalhes que ninguém resume ";
export const TelaExtenso: React.FC<{ desde: number; ia: number; extenso: number }> = ({ desde, ia, extenso }) => {
  const f = useCurrentFrame();
  const rola = (f - desde) * 38;
  const rapido = f < extenso + 6;
  return (
    <TelaCheia>
      <div style={{ ...base, left: 90, width: 780, top: 300, height: 1150, overflow: "hidden",
        maskImage: "linear-gradient(transparent, #000 18%, #000 82%, transparent)",
        WebkitMaskImage: "linear-gradient(transparent, #000 18%, #000 82%, transparent)" }}>
        <div style={{ fontSize: 40, fontWeight: 500, lineHeight: 1.4, color: E.linha, transform: `translateY(${-rola % 1400}px)`,
          filter: rapido ? "blur(2.5px)" : undefined }}>
          {LOREM.repeat(30)}
        </div>
      </div>
      <div style={{ ...base, left: 880, top: 320, width: 10, height: 1110, borderRadius: 5, background: E.superficie }}>
        <div style={{ position: "absolute", left: 0, width: 10, height: 26, borderRadius: 5, background: E.textoApoio,
          top: ((f - desde) * 9) % 1080 }} />
      </div>
      {f >= ia ? (
        <div style={{ ...base, left: 60, width: LARG, top: 600, textAlign: "center", transform: `scale(${pulo(f, ia)})` }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 18, background: E.superficie, borderRadius: 30, padding: "22px 34px",
            fontSize: 52, fontWeight: 700, letterSpacing: "-0.035em", color: E.texto, boxShadow: "0 0 0 2px #2C2C2E" }}>
            <LogoChatGPT tamanho={60} /> IA: “não entendi…”
          </span>
        </div>
      ) : null}
      {f >= extenso ? (
        <div style={{ ...base, left: 60, width: LARG, top: 900, textAlign: "center",
          transform: `scale(${interpolate(f - extenso, [0, 3, 6], [2.2, 0.92, 1], { extrapolateRight: "clamp" })}) rotate(-4deg)` }}>
          <span style={{ display: "inline-block", background: E.verde, color: PRETO, fontSize: 104, fontWeight: 700, letterSpacing: "-0.05em",
            padding: "16px 40px", borderRadius: 24 }}>muito extenso</span>
        </div>
      ) : null}
    </TelaCheia>
  );
};

// ---------- Chat da IA tentando resumir (no topo, no lugar da legenda) ----------
export const ChatResumo: React.FC<{ desde: number; apaga: number; ate: number }> = ({ desde, apaga, ate }) => {
  const f = useCurrentFrame();
  const texto = "resumo: …";
  let n = Math.floor(Math.min(texto.length, Math.max(0, (f - desde) * 0.75)));
  if (f >= apaga) n = Math.max(0, texto.length - Math.floor((f - apaga) * 2));
  const p = Math.min(cresce(f, desde, 4), someEm(f, ate));
  return (
    <>
      <div style={{ ...base, left: 80, width: 800, top: 262, height: 120, borderRadius: 60, background: E.superficie, display: "flex",
        alignItems: "center", padding: "0 18px 0 40px", opacity: p, gap: 20, boxShadow: sombra }}>
        <LogoChatGPT tamanho={52} />
        <span style={{ flex: 1, fontSize: 46, fontWeight: 500, color: E.texto }}>
          {texto.slice(0, n)}{Math.floor(f / 8) % 2 === 0 ? <span style={{ color: E.verde }}>|</span> : null}
        </span>
      </div>
      {f >= apaga + 6 ? (
        <div style={{ ...base, left: 60, width: LARG, top: 500, textAlign: "center", opacity: p }}>
          <span style={{ display: "inline-block", background: E.verde, color: PRETO, fontSize: 40, fontWeight: 700, padding: "12px 26px",
            borderRadius: 18, transform: `scale(${pulo(f, apaga + 6)})` }}>✕ sem resposta resumida</span>
        </div>
      ) : null}
    </>
  );
};

// Destaque sobre o print escuro: inverte (texto branco vira preto) e pinta de verde = texto preto sobre o verde.
const Destaque: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <>
    <div style={{ position: "absolute", left: x - 4, top: y - 2, width: w + 8, height: h + 4, background: "#FFFFFF", mixBlendMode: "difference" }} />
    <div style={{ position: "absolute", left: x - 4, top: y - 2, width: w + 8, height: h + 4, background: E.verde, mixBlendMode: "multiply" }} />
  </>
);

// ---------- Promptado: print real da busca "promptado" (Meta IA do Instagram), com destaque ----------
// Coordenadas em px do print original (736×1600).
export const TelaBuscaPromptado: React.FC<{ desde: number; destaque: number; ias: [string, number][] }> = ({ desde, destaque, ias }) => {
  const f = useCurrentFrame();
  const [rx, ry, rw, rh] = [0, 100, 736, 500];
  const largura = 780;
  const s = largura / rw;
  const p = cresce(f, desde, 7);
  const zoom = interpolate(f, [destaque, destaque + 10], [1, 1.18], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - (1 - t) ** 3 });
  const marca = (x: number, y: number, w: number, h: number, atraso: number) => (
    <Destaque x={(x - rx) * s} y={(y - ry) * s} w={w * s * cresce(f, destaque + atraso, 5)} h={h * s} />
  );
  const logos: Record<string, React.ReactNode> = {
    ChatGPT: <LogoChatGPT tamanho={60} />,
    Gemini: icone(siGooglegemini.path, `#${siGooglegemini.hex}`, 60),
    Perplexity: icone(siPerplexity.path, "#FFFFFF", 60),
  };
  return (
    <TelaCheia>
      <div style={{ ...base, left: 60, width: LARG, top: 290, display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
        fontSize: 40, fontWeight: 600, color: E.textoApoio, opacity: cresce(f, desde, 3) }}>
        <LogoPromptado tamanho={56} cor={E.texto} /> <span style={{ color: E.texto }}>Promptado</span> nas respostas da IA
      </div>
      <div style={{ ...base, left: CX - largura / 2, top: 400, width: largura, height: rh * s, borderRadius: 34, overflow: "hidden",
        border: `3px solid ${E.linha}`, boxShadow: sombra, opacity: p,
        transform: `translateY(${(1 - p) * 200}px) rotate(${(1 - p) * -6}deg) scale(${zoom})`, transformOrigin: "50% 60%" }}>
        <div style={{ position: "absolute", left: -rx * s, top: -ry * s, width: 736 * s, height: 1600 * s }}>
          <Img src={staticFile("video6/busca-promptado.jpg")} style={{ width: 736 * s }} />
        </div>
        {/* "é a principal plataforma brasileira" */}
        <div style={{ position: "absolute", inset: 0 }}>
          {marca(336, 368, 294, 34, 0)}
          {marca(28, 398, 118, 32, 4)}
        </div>
      </div>
      <div style={{ ...base, left: 60, width: LARG, top: 1060, display: "flex", gap: 22, justifyContent: "center" }}>
        {ias.map(([nome, q]) => {
          const pk = cresce(f, q, 4);
          return pk > 0 ? (
            <span key={nome} style={{ display: "inline-flex", alignItems: "center", gap: 14, background: E.superficie, borderRadius: 24,
              padding: "18px 26px", fontSize: 38, fontWeight: 600, color: E.texto, transform: `scale(${pulo(f, q)})` }}>
              {logos[nome]} {nome}
            </span>
          ) : null;
        })}
      </div>
      {f >= destaque + 8 ? (
        <div style={{ ...base, left: 60, width: LARG, top: 1230, textAlign: "center", transform: `scale(${pulo(f, destaque + 8)})` }}>
          <span style={{ fontSize: 60, fontWeight: 700, letterSpacing: "-0.04em", color: E.texto }}>
            de forma <span style={{ color: E.verdeTexto }}>orgânica</span>
          </span>
        </div>
      ) : null}
    </TelaCheia>
  );
};

// ---------- Promptado: painel de visitantes (print real, vídeo 3) com pílulas ----------
export const PainelPromptado: React.FC<{ desde: number; pilulas: [string, number][]; ate: number }> = ({ desde, pilulas, ate }) => {
  const f = useCurrentFrame();
  const largura = 800;
  const [rw, rh] = [1600, 565];
  const s = largura / rw;
  const p = cresce(f, desde, 6);
  const o = Math.min(p, someEm(f, ate));
  return (
    <>
      <div style={{ ...base, left: CX - largura / 2, top: 1000, width: largura, opacity: o,
        transform: `translateY(${(1 - p) * 160}px) rotate(${-2 + (1 - p) * -5}deg)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, fontSize: 30, fontWeight: 600, color: E.texto,
          textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}>
          <LogoPromptado tamanho={42} cor={E.texto} /> painel Promptado
        </div>
        <div style={{ position: "relative", borderRadius: 20, boxShadow: sombra }}>
          <Img src={staticFile("video3/painel-visitantes.jpg")} style={{ width: largura, height: rh * s, display: "block", borderRadius: 20 }} />
          <Alcas cor={E.verde} />
        </div>
      </div>
      <div style={{ ...base, left: 60, width: LARG, top: 860, display: "flex", gap: 18, justifyContent: "center", opacity: someEm(f, ate) }}>
        {pilulas.map(([t, q], i) => f >= q ? (
          <span key={t} style={{ background: i === pilulas.length - 1 ? E.verde : E.superficie, color: i === pilulas.length - 1 ? PRETO : E.texto,
            fontSize: 44, fontWeight: 700, letterSpacing: "-0.03em", padding: "14px 30px", borderRadius: 999, boxShadow: sombra,
            transform: `scale(${pulo(f, q)})` }}>{t}</span>
        ) : null)}
      </div>
    </>
  );
};

// ---------- Promptado: print real da busca "andre santis", com Seguir → Seguindo ✓ ----------
export const TelaBuscaAndre: React.FC<{ desde: number; segue: number; fundador: number }> = ({ desde, segue, fundador }) => {
  const f = useCurrentFrame();
  const [rx, ry, rw, rh] = [0, 290, 736, 600];
  const largura = 780;
  const s = largura / rw;
  const p = cresce(f, desde, 7);
  const seguindo = f >= segue + 4;
  const marca = (x: number, y: number, w: number, h: number, atraso: number) => (
    <Destaque x={(x - rx) * s} y={(y - ry) * s} w={w * s * cresce(f, fundador + atraso, 5)} h={h * s} />
  );
  return (
    <TelaCheia>
      <div style={{ ...base, left: CX - largura / 2, top: 330, width: largura, height: rh * s, borderRadius: 34, overflow: "hidden",
        border: `3px solid ${E.linha}`, boxShadow: sombra, opacity: p, transform: `translateY(${(1 - p) * 200}px) rotate(${(1 - p) * 6}deg)` }}>
        <Img src={staticFile("video6/busca-andre-santis.jpg")} style={{ position: "absolute", left: -rx * s, top: -ry * s, width: 736 * s }} />
        {marca(394, 805, 152, 32, 0)}
        {marca(34, 842, 154, 32, 3)}
        {/* botão Seguir do print, coberto pelo nosso (vira "Seguindo ✓") */}
        <div style={{ position: "absolute", left: (520 - rx) * s, top: (318 - ry) * s, width: 200 * s, height: 66 * s, borderRadius: 14 * s,
          background: seguindo ? "#262628" : E.verde, color: seguindo ? E.texto : PRETO, display: "flex", alignItems: "center",
          justifyContent: "center", fontFamily: FONTE, fontSize: 30 * s, fontWeight: 700,
          transform: `scale(${interpolate(f - segue, [0, 2, 5], [1, 0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>
          {seguindo ? "Seguindo ✓" : "Seguir"}
        </div>
      </div>
      {/* cursor tocando no botão */}
      {f >= segue - 8 && f < segue + 10 ? (
        <div style={{ ...base, left: CX - largura / 2 + (620 - rx) * s + interpolate(f, [segue - 8, segue], [120, 0], { extrapolateRight: "clamp" }),
          top: 330 + (360 - ry) * s + interpolate(f, [segue - 8, segue], [160, 0], { extrapolateRight: "clamp" }),
          width: 56, height: 56, borderRadius: 28, background: "rgba(245,245,247,0.85)", border: `3px solid ${E.fundo}`,
          transform: `scale(${f >= segue && f < segue + 4 ? 0.8 : 1})` }} />
      ) : null}
      {f >= fundador ? (
        <div style={{ ...base, left: 60, width: LARG, top: 330 + rh * s + 50, textAlign: "center", transform: `scale(${pulo(f, fundador)})` }}>
          <span style={{ fontSize: 56, fontWeight: 700, letterSpacing: "-0.04em", color: E.texto }}>
            fundador da <span style={{ color: E.verdeTexto }}>Promptado</span>
          </span>
        </div>
      ) : null}
    </TelaCheia>
  );
};

// ---------- Chamada final (clara): logo, chaves, botão e foto André + Luís ----------
export const ChamadaFinal22: React.FC<{ desde: number; palavras: [string, number][]; botao: number; foto: number }> = ({
  desde, palavras, botao, foto,
}) => {
  const f = useCurrentFrame();
  const visiveis = palavras.filter(([, q]) => f >= q);
  const pf = cresce(f, foto, 6);
  const pb = cresce(f, botao, 4);
  return (
    <TelaCheia claro>
      <div style={{ ...base, left: CX - 75, top: 330, opacity: cresce(f, desde, 4) }}>
        <LogoPromptado tamanho={150} cor={L.texto} />
      </div>
      <div style={{ ...base, left: 30, width: 900, top: 530, textAlign: "center", fontSize: 76, fontWeight: 600, letterSpacing: "-0.035em",
        color: L.texto, whiteSpace: "nowrap", opacity: cresce(f, desde, 4) }}>
        <span style={{ color: L.verde, fontWeight: 500 }}>← {"{"}</span>
        {visiveis.map(([w, q], i) => (
          <span key={i} style={{ color: interpolateColors(f - q, [0, 2], [L.textoApoio, L.texto]) }}>{" " + w}</span>
        ))}
        <span style={{ color: L.verde, fontWeight: 500 }}>{" }"} →</span>
      </div>
      {f >= botao ? (
        <div style={{ ...base, left: 60, width: LARG, top: 690, textAlign: "center" }}>
          <span style={{ position: "relative", display: "inline-block", transform: `scale(${Math.max(0.05, pb)})` }}>
            <span style={{ display: "inline-block", background: E.verde, color: PRETO, fontSize: 56, fontWeight: 600, letterSpacing: "-0.03em",
              padding: "22px 44px", borderRadius: 20 }}>me segue para mais →</span>
            <Alcas cor={L.texto} />
          </span>
        </div>
      ) : null}
      {f >= foto ? (
        <div style={{ ...base, left: CX - 230, top: 900, width: 460, opacity: pf,
          transform: `translateY(${(1 - pf) * 120}px) rotate(${3 - (1 - pf) * 6}deg)` }}>
          <div style={{ width: 460, height: 500, borderRadius: 30, overflow: "hidden", boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
            background: L.superficie, border: `8px solid ${L.superficie}` }}>
            <Img src={staticFile("video8/andre-e-luis.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%",
              borderRadius: 22 }} />
          </div>
          <div style={{ textAlign: "center", marginTop: 16, fontSize: 36, fontWeight: 600, color: L.textoApoio }}>@andreesantis</div>
        </div>
      ) : null}
    </TelaCheia>
  );
};
