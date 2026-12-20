import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { FONTE } from "../marca";
import { FPS, Palavra } from "../video1/tempo";
import { PRETO, VERDE, vida } from "../video37/componentes";

// Peças do estilo padrão "Promptado" com a Referência 8 (tela dividida). Ver estilo-referencia-8.md.
export const CONDENSADA = "Anton";
loadFont({ family: CONDENSADA, url: staticFile("fontes/Anton-Regular.woff2"), weight: "400" });

export const EMENDA = 960; // a tela dividida corta no meio
const sombraTexto = "0 2px 4px rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.35)";

// ---------- Legenda (Ref 8) ----------
// Rosto em tela cheia: 1 linha branca de até 4 palavras no queixo/peito.
// Tela dividida: faixa verde com texto preto em cima da emenda.
// Linha de impacto: na frase-chave, a 2ª linha em caixa alta condensada verde, ~2x maior.
type Grupo = { de: number; ate: number; texto: string };
export const gruposR8 = (palavras: Palavra[], total: number, maxPalavras = 4): Grupo[] => {
  const g: { de: number; ws: string[]; fimSeg: number }[] = [];
  palavras.forEach(([t, w], i) => {
    const ult = g[g.length - 1];
    const anterior = i > 0 ? palavras[i - 1][1] : "";
    const quebra = !ult || ult.ws.length >= maxPalavras || /[.,?!;:]$/.test(anterior) || t - ult.fimSeg > 0.6;
    if (quebra) g.push({ de: t, ws: [w], fimSeg: t });
    else { ult.ws.push(w); ult.fimSeg = t; }
  });
  return g.map((x, i) => ({
    de: Math.round(x.de * FPS),
    ate: i + 1 < g.length ? Math.round(g[i + 1].de * FPS) : Math.min(total, Math.round((x.fimSeg + 0.8) * FPS)),
    texto: x.ws.join(" "),
  }));
};

export type Impacto = { de: number; ate: number; antes: string; texto: string };
export const tamanhoImpacto = (texto: string, max = 130) => Math.min(max, Math.round(960 / (0.43 * texto.length)));

export const LegendaR8: React.FC<{ grupos: Grupo[]; impactos?: Impacto[]; dividida: (f: number) => boolean; escondida?: boolean; y?: number; corImpacto?: string; contorno?: boolean }> = ({
  grupos, impactos = [], dividida, escondida, y = 1210, corImpacto = VERDE, contorno = false,
}) => {
  // contorno: borda escura nas letras, para legenda em cima de roupa clara
  const borda: React.CSSProperties = contorno ? { WebkitTextStroke: "7px rgba(12,12,14,0.92)", paintOrder: "stroke fill" } : {};
  const f = useCurrentFrame();
  if (escondida) return null;
  const imp = impactos.find((i) => f >= i.de && f < i.ate);
  if (imp) {
    const p = Math.min(1, (f - imp.de) / 4);
    const tam = tamanhoImpacto(imp.texto);
    return (
      <div style={{ position: "absolute", left: 0, width: 1080, top: y - 40, textAlign: "center", fontFamily: FONTE }}>
        <div style={{ fontSize: 50, fontWeight: 700, color: "#fff", letterSpacing: "-0.02em", textShadow: sombraTexto, ...borda }}>{imp.antes}</div>
        <div style={{ fontFamily: CONDENSADA, fontSize: tam, lineHeight: 1.02, color: corImpacto, textTransform: "uppercase", letterSpacing: "-0.005em",
          textShadow: "0 4px 12px rgba(0,0,0,0.6)", ...borda, transform: `scale(${0.85 + 0.15 * p})`, opacity: p }}>{imp.texto}</div>
      </div>
    );
  }
  const g = grupos.find((x) => f >= x.de && f < x.ate);
  if (!g) return null;
  if (dividida(f)) {
    return (
      <div style={{ position: "absolute", left: 0, width: 1080, top: EMENDA - 38, textAlign: "center" }}>
        <span style={{ display: "inline-block", background: VERDE, color: PRETO, fontFamily: FONTE, fontSize: 48, fontWeight: 800, letterSpacing: "-0.03em",
          padding: "8px 22px 10px", borderRadius: 6, boxShadow: "0 6px 18px rgba(0,0,0,0.3)" }}>{g.texto}</span>
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", left: 60, width: 960, top: y, textAlign: "center", fontFamily: FONTE, fontSize: 52, fontWeight: 700, color: "#fff",
      letterSpacing: "-0.02em", textShadow: sombraTexto, ...borda }}>{g.texto}</div>
  );
};

// ---------- Metade de cima da tela dividida ----------
export const MetadeCima: React.FC<{ fundo?: string; children: React.ReactNode }> = ({ fundo = "#F4F4F6", children }) => (
  <AbsoluteFill style={{ height: EMENDA, background: fundo, overflow: "hidden" }}>
    {children}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 40, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.12))" }} />
  </AbsoluteFill>
);

// Entrada curta (sobe e aparece) para o conteúdo da metade de cima.
export const Sobe: React.FC<{ de: number; children: React.ReactNode; atraso?: number }> = ({ de, children, atraso = 0 }) => {
  const f = useCurrentFrame();
  const p = vida(f, de + atraso);
  return <div style={{ opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 40}px)` }}>{children}</div>;
};

// ---------- CTA de palavra-chave nos comentários ----------
export const CtaPalavra: React.FC<{ de: number; palavra: string; linha: string; detalhe?: string }> = ({ de, palavra, linha, detalhe }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = vida(f, de);
  const pulso = 1 + 0.04 * Math.abs(Math.sin((f - de) / 6));
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.72 * Math.min(1, p * 1.5)})`, alignItems: "center", justifyContent: "center", fontFamily: FONTE, textAlign: "center" }}>
      <div style={{ opacity: Math.min(1, p * 1.5), transform: `scale(${0.85 + 0.15 * p})` }}>
        <div style={{ fontFamily: CONDENSADA, fontSize: 230, color: VERDE, lineHeight: 1, transform: `scale(${pulso})`, textShadow: "0 6px 30px rgba(34,197,94,0.35)" }}>[{palavra}]</div>
        <div style={{ marginTop: 18, fontSize: 68, fontWeight: 800, color: "#fff", letterSpacing: "-0.04em" }}>{linha}</div>
        {detalhe ? <div style={{ marginTop: 18, fontSize: 40, fontWeight: 600, color: "rgba(255,255,255,0.8)", letterSpacing: "-0.02em", padding: "0 110px", lineHeight: 1.2 }}>{detalhe}</div> : null}
      </div>
    </AbsoluteFill>
  );
};
