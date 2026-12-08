import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { FONTE } from "../marca";
import { Camera, FonteVideo, QuadrosGlitch } from "../video1/Camera";
import { criaAncora, FPS, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 32, versão 2: montado sobre a edição do André (cortes e marcações dele). Estilo clean, só branco.
// As inserções cobrem EXATAMENTE as telas pretas de marcação, com cortes secos: nenhum quadro solto entre um clipe e outro.
const FONTE_VIDEO = { video: "editar/video32b.mp4", mascaras: "", mascarasInv: "", zoom: false };

export const duracaoVideo32b = () => linha.duracaoQuadros;
const trechos = linha.trechos as [number, number][];

// ---------- Legenda: sempre em UMA linha, menor e mais rápida (2–3 palavras) ----------
type Bloco = { de: number; ate: number; texto: string };
const MAX_LETRAS = 18;
const blocos = (p: Palavra[], fim: number): Bloco[] => {
  const out: Bloco[] = [];
  let atual: Palavra[] = [];
  const fecha = () => {
    if (!atual.length) return;
    out.push({ de: Math.round(atual[0][0] * FPS), ate: 0, texto: atual.map(([, x]) => x).join(" ").replace(/[,.]$/, "") });
    atual = [];
  };
  p.forEach(([t, w]) => {
    const letras = atual.reduce((n, [, x]) => n + x.length + 1, 0) + w.length;
    if (atual.length && (letras > MAX_LETRAS || atual.length >= 3)) fecha();
    atual.push([t, w]);
    if (/[.?!,]$/.test(w)) fecha();
  });
  fecha();
  out.forEach((b, i) => (b.ate = i + 1 < out.length ? out[i + 1].de : fim));
  return out;
};

const Legenda: React.FC<{ bl: Bloco[] }> = ({ bl }) => {
  const f = useCurrentFrame();
  const b = bl.find((x) => f >= x.de && f < x.ate);
  if (!b) return null;
  const p = interpolate(f - b.de, [0, 3], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 40, width: 1000, top: 1360, textAlign: "center", fontFamily: FONTE, fontSize: 54, fontWeight: 600,
      letterSpacing: "-0.03em", lineHeight: 1, whiteSpace: "nowrap", color: "#FFFFFF", opacity: p, transform: `translateY(${(1 - p) * 8}px)`,
      textShadow: "0 2px 6px rgba(0,0,0,0.6), 0 8px 28px rgba(0,0,0,0.45)" }}>
      {b.texto}
    </div>
  );
};

// ---------- Clipe de apoio (corte seco), com zoom lento ----------
const Clipe: React.FC<{ de: number; ate: number; src: string; inicio?: number; horizontal?: boolean }> = ({ de, ate, src, inicio = 0, horizontal }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const z = interpolate(f, [de, ate], [1, 1.05]);
  const video = (style: React.CSSProperties) => (
    <Sequence from={de} layout="none">
      <OffthreadVideo src={staticFile(`editar/broll32/${src}.mp4`)} startFrom={inicio} muted style={style} />
    </Sequence>
  );
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      {horizontal ? (
        <>
          {video({ position: "absolute", left: -1165, top: 0, width: 3410, height: 1920, filter: "blur(40px) brightness(0.55)" })}
          {video({ position: "absolute", left: 0, top: 657, width: 1080, height: 606, transform: `scale(${z})` })}
        </>
      ) : (
        video({ width: 1080, height: 1920, transform: `scale(${z})` })
      )}
    </AbsoluteFill>
  );
};

// ---------- Foto da época de CLT, como foto impressa sobre o próprio fundo desfocado ----------
const FotoCLT: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const entra = interpolate(f, [de, de + 12], [0, 1], { extrapolateRight: "clamp", easing: (t) => 1 - (1 - t) ** 3 });
  const z = interpolate(f, [de, ate], [1, 1.07]);
  const src = staticFile("video32/foto-clt.jpg");
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", left: -60, top: -110, width: 1200, height: 2134, filter: "blur(36px) brightness(0.45)" }} />
      <div style={{ position: "absolute", left: 540 - 300, top: 130, width: 600, padding: "16px 16px 60px", background: "#FFFFFF", borderRadius: 6,
        boxShadow: "0 30px 70px rgba(0,0,0,0.55)", transform: `translateY(${(1 - entra) * 50}px) rotate(${-3 + 1.5 * entra}deg) scale(${z})` }}>
        <Img src={src} style={{ display: "block", width: 568, height: 1010, objectFit: "cover" }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Logo da Promptado (branco), acima da cabeça ----------
const Logo: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const o = Math.min(interpolate(f, [de, de + 8], [0, 1], { extrapolateRight: "clamp" }), interpolate(f, [ate - 8, ate], [1, 0], { extrapolateLeft: "clamp" }));
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 430, display: "flex", justifyContent: "center", opacity: o }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 18, fontFamily: FONTE, fontSize: 84, fontWeight: 700, letterSpacing: "-0.04em", color: "#FFFFFF",
        filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.45))" }}>
        <LogoPromptado tamanho={96} cor="#FFFFFF" /> Promptado
      </span>
    </div>
  );
};

export const Video32b: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fim = linha.duracaoQuadros;
  const bl = blocos(palavras, fim);
  // Marcações do André (quadros exatos das telas pretas):
  //  120–283 casamento Coringa e Tainá · 283–460 casamento André e Mariely · 736–1031 foto de CLT
  //  1517–1704 casamento André e Mariely · 2088–2295 só você falando (o trecho vem da gravação original, sincronizado pelo áudio)
  const clipes: [number, number, string, number?, boolean?][] = [
    [120, 172, "co1", 0, true], // o beijo dos dois (antes de escurecer)
    [172, 283, "co2", 0, true], // os votos
    [283, 374, "c3"], // a Má lendo os votos para o André
    [374, 460, "c2"], // os dois no altar
    [1517, 1704, "c4b"], // de mãos dadas no gramado
    [2088, 2295, "eu5"], // você falando (trecho da gravação original no lugar da marcação; pedido do André)
  ];
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
        ) : (
          <QuadrosGlitch trechos={trechos} glitch={[]} />
        )}
        {clipes.map(([de, ate, src, ini, h]) => <Clipe key={src + de} de={de} ate={ate} src={src} inicio={ini} horizontal={h} />)}
        <FotoCLT de={736} ate={1031} />
        <Logo de={a("promptado", 1, -0.2)} ate={a("promptado", 2, 1.4)} />
        <Legenda bl={bl} />
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
