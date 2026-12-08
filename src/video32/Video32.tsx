import { AbsoluteFill, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONTE } from "../marca";
import { LogoPromptado } from "../LogoPromptado";
import { Camera, FonteVideo, QuadrosGlitch } from "../video1/Camera";
import { criaAncora, FPS, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 32 (Reels, storytelling): estilo clean, uma cor só (branco). Sem pílulas, cards nem ilustrações:
// as imagens dos casamentos entram em tela cheia com dissolve, e a sua voz continua por baixo.
const FONTE_VIDEO = { video: "editar/video32.mp4", mascaras: "", mascarasInv: "", zoom: false };
const FIM_PRETO = 24; // 0,8 s de fade para preto no fim
const DISSOLVE = 9;

export const duracaoVideo32 = () => linha.duracaoQuadros + FIM_PRETO;
const trechos = linha.trechos as [number, number][];

// ---------- Legenda clean: frases curtas (até 4 palavras), brancas, com sombra suave ----------
type Bloco = { de: number; ate: number; texto: string };
const blocos = (p: Palavra[], fim: number): Bloco[] => {
  const out: Bloco[] = [];
  let atual: Palavra[] = [];
  p.forEach(([t, w], i) => {
    atual.push([t, w]);
    const fimFrase = /[.?!,]$/.test(w);
    const letras = atual.reduce((n, [, x]) => n + x.length + 1, 0);
    if (fimFrase || atual.length >= 4 || letras > 22 || i === p.length - 1) {
      out.push({ de: Math.round(atual[0][0] * FPS), ate: 0, texto: atual.map(([, x]) => x).join(" ").replace(/[,.]$/, "") });
      atual = [];
    }
  });
  out.forEach((b, i) => (b.ate = i + 1 < out.length ? out[i + 1].de : fim));
  return out;
};

const Legenda: React.FC<{ bl: Bloco[] }> = ({ bl }) => {
  const f = useCurrentFrame();
  const b = bl.find((x) => f >= x.de && f < x.ate);
  if (!b) return null;
  const p = interpolate(f - b.de, [0, 4], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 90, width: 900, top: 1330, textAlign: "center", fontFamily: FONTE, fontSize: 70, fontWeight: 600,
      letterSpacing: "-0.03em", lineHeight: 1.12, color: "#FFFFFF", opacity: p, transform: `translateY(${(1 - p) * 10}px)`,
      textShadow: "0 2px 6px rgba(0,0,0,0.55), 0 8px 30px rgba(0,0,0,0.45)" }}>
      {b.texto}
    </div>
  );
};

// ---------- Imagem de apoio em tela cheia, com dissolve na entrada e na saída e um leve zoom lento ----------
const Apoio: React.FC<{ de: number; ate: number; src: string; largura?: boolean }> = ({ de, ate, src, largura }) => {
  const f = useCurrentFrame();
  if (f < de - 1 || f >= ate) return null;
  const o = Math.min(interpolate(f, [de, de + DISSOLVE], [0, 1], { extrapolateRight: "clamp" }),
    interpolate(f, [ate - DISSOLVE, ate], [1, 0], { extrapolateLeft: "clamp" }));
  const z = interpolate(f, [de, ate], [1, 1.06]);
  const video = (style: React.CSSProperties) => (
    <Sequence from={de} layout="none">
      <OffthreadVideo src={staticFile(`editar/broll32/${src}.mp4`)} muted style={style} />
    </Sequence>
  );
  return (
    <AbsoluteFill style={{ opacity: o, background: "#000", overflow: "hidden" }}>
      {largura ? (
        // vídeo horizontal: fundo desfocado do próprio vídeo + o vídeo inteiro no meio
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


// ---------- Foto da época de CLT: como uma foto impressa (borda branca), sobre o próprio fundo desfocado ----------
const FotoCLT: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  if (f < de - 1 || f >= ate) return null;
  const o = Math.min(interpolate(f, [de, de + DISSOLVE], [0, 1], { extrapolateRight: "clamp" }),
    interpolate(f, [ate - DISSOLVE, ate], [1, 0], { extrapolateLeft: "clamp" }));
  const entra = interpolate(f, [de, de + 14], [0, 1], { extrapolateRight: "clamp", easing: (t) => 1 - (1 - t) ** 3 });
  const z = interpolate(f, [de, ate], [1, 1.05]);
  const src = staticFile("video32/foto-clt.jpg");
  return (
    <AbsoluteFill style={{ opacity: o, background: "#000", overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", left: -60, top: -110, width: 1200, height: 2134, filter: "blur(36px) brightness(0.45)" }} />
      <div style={{ position: "absolute", left: 540 - 300, top: 130, width: 600, padding: "16px 16px 60px", background: "#FFFFFF", borderRadius: 6,
        boxShadow: "0 30px 70px rgba(0,0,0,0.55)", transform: `translateY(${(1 - entra) * 60}px) rotate(${-3 + 1.5 * entra}deg) scale(${z})` }}>
        <Img src={src} style={{ display: "block", width: 568, height: 1010, objectFit: "cover" }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- Logo da Promptado (branco, discreto) quando você fala da Promptado ----------
const Logo: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const o = Math.min(interpolate(f, [de, de + 8], [0, 1], { extrapolateRight: "clamp" }), interpolate(f, [ate - 8, ate], [1, 0], { extrapolateLeft: "clamp" }));
  const s = interpolate(f, [de, de + 10], [0.9, 1], { extrapolateRight: "clamp", easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 430, display: "flex", justifyContent: "center", opacity: o, transform: `scale(${s})` }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 18, fontFamily: FONTE, fontSize: 84, fontWeight: 700, letterSpacing: "-0.04em", color: "#FFFFFF",
        textShadow: "0 4px 20px rgba(0,0,0,0.5)", filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.45))" }}>
        <LogoPromptado tamanho={96} cor="#FFFFFF" /> Promptado
      </span>
    </div>
  );
};

export const Video32: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fim = linha.duracaoQuadros;
  const bl = blocos(palavras, fim);
  // [de, até, clipe, horizontal?] — cada clipe tem a duração do arquivo em broll32/
  const apoios: [number, number, string, boolean?][] = [
    [a("casamento"), a("casamento") + 66, "co1", true], // Coringa e Tainá (beijo)
    [a("casamos", 1, -0.6), a("casamos", 1, -0.6) + 88, "c3"], // a Má lendo os votos para o André
    [a("má", 2, -0.4), a("má", 2, -0.4) + 92, "c2"], // os dois no altar
    [a("mão", 1, -0.3), a("mão", 1, -0.3) + 150, "c4"], // de mãos dadas
    [a("cima", 1, -0.2), a("cima", 1, -0.2) + 110, "c5"], // os seus votos
    [a("acontecer", 1, -0.2), a("victor", 1, -0.4), "c6"], // chuva de pétalas
    [a("victor", 1, -0.4), a("evolução", 1, 1.2), "co2", true], // Coringa e Tainá (votos)
    [fim - 84, fim, "c1"], // só o beijo ao pôr do sol (câmera lenta), na última frase
  ];
  const preto = interpolate(f, [fim - 4, fim + FIM_PRETO - 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
        ) : (
          <QuadrosGlitch trechos={trechos} glitch={[]} />
        )}
        {apoios.map(([de, ate, src, larg]) => <Apoio key={src + de} de={de} ate={ate} src={src} largura={larg} />)}
        <Logo de={a("promptado", 1, -0.2)} ate={a("promptado", 2, 1.6)} />
        <FotoCLT de={a("quando", 1, -0.1)} ate={a("sentia", 1, -0.3)} />
        <Legenda bl={bl} />
        {preto > 0 ? <AbsoluteFill style={{ background: "#000", opacity: preto }} /> : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
