import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONTE } from "../marca";
import { LogoPromptado } from "../LogoPromptado";
import { Camera, FonteVideo } from "../video1/Camera";
import { Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { VERDE, vida } from "../video37/componentes";
import { CONDENSADA, EMENDA, gruposR8, Impacto, LegendaR8, MetadeCima, Sobe, tamanhoImpacto } from "../ref8/componentes";
import config from "../../edicao/video43/config.json";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 43 (Reels): "Quem criou a Promptado?". Estilo padrão "Promptado" com a Referência 8:
// gancho com título grande, tela dividida com a matéria da Band e com o artigo da PIPA (provas reais em cima),
// fechamento com "Sua empresa aparece na resposta da IA?".
const FONTE_VIDEO = { video: "editar/video43.mp4", mascaras: "", mascarasInv: "", zoom: false };
const SEGURA = 45; // 1,5 s a mais no fim com o texto final
const trechos = linha.trechos as [number, number][];
export const duracaoVideo43 = () => linha.duracaoQuadros + SEGURA;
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

const contorno: React.CSSProperties = { WebkitTextStroke: "8px rgba(12,12,14,0.9)", paintOrder: "stroke fill" };

// ---------- Título grande (gancho e fechamento) ----------
const TituloGrande: React.FC<{ de: number; ate: number; linhas: [string, string][]; top?: number }> = ({ de, ate, linhas, top = 150 }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top, textAlign: "center" }}>
      {linhas.map(([txt, cor], i) => {
        const p = Math.min(1, Math.max(0, (f - de - i * 4) / 5));
        return (
          <div key={i} style={{ fontFamily: CONDENSADA, fontSize: tamanhoImpacto(txt, 175), lineHeight: 1.04, color: cor, textTransform: "uppercase",
            textShadow: "0 6px 18px rgba(0,0,0,0.55)", ...contorno, opacity: p, transform: `scale(${0.82 + 0.18 * p})` }}>{txt}</div>
        );
      })}
    </div>
  );
};

// ---------- Metade de cima: matéria da Band ----------
// Começa na manchete (com contorno verde) e desce até a foto dos fundadores em "quem criou a Promptado".
const BAND_ALTURA = Math.round((2576 * 1080) / 1268);
const CartaoBand: React.FC<{ de: number; destaque: number; desce: number }> = ({ de, destaque, desce }) => {
  const f = useCurrentFrame();
  const y = interpolate(f, [desce, desce + 22], [0, BAND_ALTURA - EMENDA], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 3) });
  const zoomLento = interpolate(f, [de, desce], [1, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const d = vida(f, destaque);
  return (
    <MetadeCima fundo="#fff">
      <Sobe de={de}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: BAND_ALTURA, transform: `translateY(${-y}px) scale(${f < desce ? zoomLento : 1})`, transformOrigin: "50% 20%" }}>
          <Img src={staticFile("video43/band-promptado-capa.jpg")} style={{ width: 1080, height: BAND_ALTURA }} />
          {f >= destaque ? (
            <div style={{ position: "absolute", left: 22, top: 258, width: 1036, height: 290, borderRadius: 22, border: `9px solid ${VERDE}`,
              boxShadow: "0 0 0 4px rgba(34,197,94,0.18)", opacity: Math.min(1, d * 2), transform: `scale(${1.06 - 0.06 * d})` }} />
          ) : null}
        </div>
      </Sobe>
    </MetadeCima>
  );
};

// ---------- Metade de cima: artigo da PIPA ----------
const PIPA_ALTURA = Math.round((1726 * 1080) / 1320);
const CartaoPipa: React.FC<{ de: number; destaque: number }> = ({ de, destaque }) => {
  const f = useCurrentFrame();
  const zoomLento = interpolate(f, [de, de + 360], [1, 1.05], { extrapolateRight: "clamp" });
  const marca = (left: number, top: number, w: number, h: number, atraso = 0) => {
    const q = Math.min(1, Math.max(0, (f - destaque - atraso) / 8));
    return <div style={{ position: "absolute", left, top, height: h, width: w * q, background: "rgba(34,197,94,0.38)", borderRadius: 8, mixBlendMode: "multiply" }} />;
  };
  return (
    <MetadeCima fundo="#fff">
      <Sobe de={de}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: EMENDA, transform: `scale(${zoomLento})`, transformOrigin: "50% 10%" }}>
          <div style={{ position: "absolute", left: 0, top: 110, width: 1080, height: PIPA_ALTURA }}>
            <Img src={staticFile("video43/pipa-ferramentas-geo.jpg")} style={{ width: 1080, height: PIPA_ALTURA }} />
            {f >= destaque ? <>{marca(38, 26, 770, 78)}{marca(38, 140, 940, 64, 6)}{marca(38, 205, 400, 64, 12)}</> : null}
          </div>
          <div style={{ position: "absolute", left: 0, width: 1080, top: 26, textAlign: "center" }}>
            <span style={{ display: "inline-block", background: "#0C0C0E", color: "#fff", fontFamily: FONTE, fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em",
              padding: "12px 28px", borderRadius: 999 }}>pipamarketing.com.br · artigo citado pelo ChatGPT</span>
          </div>
        </div>
      </Sobe>
    </MetadeCima>
  );
};

// ---------- Logo da Promptado quando ele fala o nome da marca ----------
const SeloPromptado: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const p = vida(f, de, ate);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 70, display: "flex", justifyContent: "center", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - Math.min(1, p * 2)) * -20}px)` }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 18, background: "#fff", color: "#0C0C0E", fontFamily: FONTE, fontSize: 54, fontWeight: 800,
        letterSpacing: "-0.05em", padding: "16px 36px", borderRadius: 999, boxShadow: "0 18px 40px rgba(0,0,0,0.35)" }}>
        <LogoPromptado tamanho={58} cor="#0C0C0E" /> Promptado
      </span>
    </div>
  );
};

export const Video43: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + SEGURA;
  const z = zoomEm(f);
  const d = divididaEm(f);
  const grupos = gruposR8(palavras, fimFala);
  const [bandIni, bandFim] = janela(config.divididas[0].de, config.divididas[0].ate);
  const [pipaIni, pipaFim] = janela(config.divididas[1].de, config.divididas[1].ate);
  const ganchoFim = bandIni; // título do gancho até a matéria da Band aparecer
  const fechamento = s(57.0); // "Se você quer saber mais..."
  const impactos: Impacto[] = [
    { de: s(37.62), ate: s(39.3), antes: "e quem entra é", texto: "seu concorrente" },
    { de: s(39.3), ate: s(40.15), antes: "", texto: "Isso é GEO" },
  ];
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

        {f >= bandIni && f < bandFim ? <CartaoBand de={bandIni} destaque={s(7.1)} desce={s(12.4)} /> : null}
        {f >= pipaIni && f < pipaFim ? <CartaoPipa de={pipaIni} destaque={s(19.5)} /> : null}
        <SeloPromptado de={s(49.6)} ate={s(50.9)} />

        <TituloGrande de={0} ate={ganchoFim} linhas={[["Quem criou", "#fff"], ["a Promptado?", VERDE]]} />
        <TituloGrande de={fechamento} ate={fim} linhas={[["Sua empresa aparece", "#fff"], ["na resposta da IA?", VERDE]]} />
        <LegendaR8 grupos={grupos} impactos={impactos} dividida={(q) => !!divididaEm(q)} escondida={f < ganchoFim || f >= fechamento} y={1600} contorno />

        {modo === "previa" ? (
          <>
            <Sequence from={0} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.22} /></Sequence>
            <Sequence from={Math.max(0, bandIni - 3)} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.22} /></Sequence>
            <Sequence from={Math.max(0, pipaIni - 3)} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.22} /></Sequence>
            <Sequence from={s(37.6)} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.2} /></Sequence>
            <Sequence from={fechamento} durationInFrames={fim - fechamento}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.5} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};

