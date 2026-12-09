import { AbsoluteFill, Audio, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo, QuadrosGlitch } from "../video1/Camera";
import { chega, cresce, Eixo, NoEixo, TelaCheia } from "../video1/componentes";
import { Legenda, montaLinhas } from "../video1/Legenda";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { Clarao } from "../video7/componentes";
import { ChipsRisco } from "../video13/componentes";
import { Comentario, Pilulas } from "../video25/componentes";
import { ChatPergunta } from "../video29/componentes";
import { NumeroGrande } from "../cortes/componentes";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 36 (Reels, mesma gravação do 35/36: gancho novo, final "clica no botão aqui abaixo"): estilo A (cards acima da cabeça, sobre a parede escura) + demonstração da plataforma (C) em tela cheia.
// Legenda pequena no topo; cabeça a partir de y ≈ 600, então os cards ficam em y ≈ 360–560.
const E = CORES.dark;
const PRETO = CORES.textoSobreVerde;
const base: React.CSSProperties = { position: "absolute", fontFamily: FONTE };
const FONTE_VIDEO = { video: "editar/video36.mp4", mascaras: "", mascarasInv: "", zoom: false };
const SEGURA_NO_FIM = 15;
const EIXO = { dx: 60, escala: 0.93 };
const Y = 370;
const sombra = "0 12px 34px rgba(0,0,0,0.45)";

export const duracaoVideo36 = () => linha.duracaoQuadros + SEGURA_NO_FIM;
const trechos = linha.trechos as [number, number][];

const Entre: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => {
  const f = useCurrentFrame();
  return f >= de && f < ate ? <AbsoluteFill>{children}</AbsoluteFill> : null;
};

// ---------- Tela cheia: a gravação da plataforma numa janela de navegador ----------
// partes: [de (quadro), segundo da gravação, velocidade, zoom final, origem do zoom]
type Parte = [number, number, number, number, string];
const W = 1000, H = Math.round((W * 1000) / 1916);
const TelaPlataforma: React.FC<{ desde: number; ate: number; partes: Parte[]; rotulos: [string, number][] }> = ({ desde, ate, partes, rotulos }) => {
  const f = useCurrentFrame();
  const k = partes.reduce((acc, p, i) => (f >= p[0] ? i : acc), 0);
  const [de, ini, vel, zoom, origem] = partes[k];
  const fimParte = k + 1 < partes.length ? partes[k + 1][0] : ate;
  const z = interpolate(f, [de, de + 18], [1, zoom], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - (1 - t) ** 3 });
  const rot = [...rotulos].reverse().find(([, q]) => f >= q);
  return (
    <TelaCheia>
      <div style={{ ...base, left: 70, top: 330, fontSize: 40, fontWeight: 500, color: chega(f, desde) }}>
        <span style={{ color: E.verde }}>•</span> dentro da Promptado
      </div>
      <div style={{ position: "absolute", left: -20, top: 640, width: W, borderRadius: 22, overflow: "hidden", background: "#1C1C1E", boxShadow: sombra,
        border: "2px solid #2C2C2E" }}>
        <div style={{ height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 18px" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
          <span style={{ flex: 1, marginLeft: 16, height: 28, borderRadius: 8, background: "#2C2C2E", display: "flex", alignItems: "center", gap: 8,
            padding: "0 12px", fontSize: 18, color: E.textoApoio }}><LogoPromptado tamanho={18} cor={E.textoApoio} /> app.promptado.com</span>
        </div>
        <div style={{ position: "relative", width: W, height: H, overflow: "hidden", background: "#fff" }}>
          <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: origem }}>
            <Sequence key={k} from={de} durationInFrames={fimParte - de} layout="none">
              <OffthreadVideo src={staticFile("editar/video33-plataforma.mp4")} startFrom={Math.round(ini * 30)} playbackRate={vel} muted style={{ width: W, height: H }} />
            </Sequence>
          </div>
        </div>
      </div>
      {rot ? (
        <div style={{ ...base, left: 60, width: 840, top: 1230, textAlign: "center" }}>
          <span key={rot[0]} style={{ display: "inline-block", background: E.verde, color: PRETO, fontSize: 52, fontWeight: 800, letterSpacing: "-0.02em",
            padding: "16px 38px", borderRadius: 999, boxShadow: sombra, transform: `scale(${0.8 + 0.2 * cresce(f, rot[1], 4)})` }}>{rot[0]}</span>
        </div>
      ) : null}
    </TelaCheia>
  );
};

// ---------- Logo da Promptado em destaque ----------
const LogoGrande: React.FC<{ desde: number; ate: number }> = ({ desde, ate }) => {
  const f = useCurrentFrame();
  const p = Math.min(cresce(f, desde, 6), interpolate(f, [ate - 6, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  if (p <= 0) return null;
  return (
    <div style={{ ...base, left: 60, width: 840, top: Y, textAlign: "center", opacity: p, transform: `scale(${0.85 + 0.15 * p})` }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 20, background: "rgba(10,10,12,0.85)", color: E.texto, fontSize: 80, fontWeight: 800,
        letterSpacing: "-0.04em", padding: "22px 44px", borderRadius: 999, boxShadow: sombra }}>
        <LogoPromptado tamanho={90} cor={E.texto} /> Promptado
      </span>
    </div>
  );
};

// ---------- CTA: pergunta + botão "toque no botão abaixo" com dedo, setas pulando e pulsos ----------
const BotaoAbaixo: React.FC<{ desde: number; clica: number; toque: number }> = ({ desde, clica, toque }) => {
  const f = useCurrentFrame();
  const p = cresce(f, desde, 6);
  if (p <= 0) return null;
  const b = cresce(f, clica, 6);
  const dedo = interpolate(f, [clica, toque], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const apertado = f >= toque && f < toque + 5;
  const pulso = (k: number) => { const t = ((f - toque + k * 12) % 36) / 36; return f >= toque ? t : 0; };
  return (
    <>
      <div style={{ ...base, left: 480 - 390, width: 780, top: Y, background: E.superficie, borderRadius: 30, padding: "22px 28px", display: "flex", alignItems: "center",
        gap: 20, opacity: p, transform: `translateY(${(1 - p) * -30}px)`, boxShadow: sombra }}>
        <span style={{ fontSize: 64 }}>🤔</span>
        <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.03em", color: E.texto, lineHeight: 1.1 }}>
          quer ver a ferramenta<br /><span style={{ color: E.verde }}>funcionando?</span>
        </div>
      </div>
      {b > 0 ? (
        <div style={{ ...base, left: 60, width: 840, top: 1180, textAlign: "center", opacity: b }}>
          <span style={{ position: "relative", display: "inline-block" }}>
            {[0, 1, 2].map((k) => {
              const t = pulso(k);
              return t > 0 ? <span key={k} style={{ position: "absolute", inset: 0, borderRadius: 30, border: `4px solid ${E.verde}`, opacity: 1 - t,
                transform: `scale(${1 + t * 0.35})` }} /> : null;
            })}
            <span style={{ position: "relative", display: "inline-block", background: E.verde, color: PRETO, fontSize: 60, fontWeight: 800, letterSpacing: "-0.03em",
              padding: "28px 50px", borderRadius: 30, boxShadow: `0 0 ${f >= toque ? 50 : 0}px rgba(34,197,94,0.7), ${sombra}`,
              transform: `scale(${(0.85 + 0.15 * b) * (apertado ? 0.92 : 1)})` }}>toque no botão abaixo</span>
            <span style={{ position: "absolute", left: interpolate(dedo, [0, 1], [700, 520]), top: interpolate(dedo, [0, 1], [200, 70]), fontSize: 100,
              transform: "rotate(-15deg)" }}>👆</span>
          </span>
          <div style={{ marginTop: 6, display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 0.6 }}>
            {[0, 1, 2].map((k) => (
              <span key={k} style={{ fontSize: 80, fontWeight: 800, color: E.verde, opacity: 0.35 + 0.65 * Math.abs(Math.sin((f - clica) / 5 - k * 0.6)),
                transform: `translateY(${Math.abs(Math.sin((f - clica) / 5)) * 14}px)` }}>⌄</span>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
};


// ---------- Carimbo "❌ fazendo tudo errado" sobre o chat do gancho ----------
const Carimbo: React.FC<{ desde: number; ate: number }> = ({ desde, ate }) => {
  const f = useCurrentFrame();
  if (f < desde || f >= ate) return null;
  const s = interpolate(f - desde, [0, 4, 8], [1.8, 0.92, 1], { extrapolateRight: "clamp" });
  const o = interpolate(f, [ate - 5, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ ...base, left: 60, width: 840, top: Y + 60, textAlign: "center", opacity: o }}>
      <span style={{ display: "inline-block", border: "8px solid #FF4D4D", color: "#FF4D4D", background: "rgba(10,10,12,0.85)", fontSize: 64, fontWeight: 900,
        letterSpacing: "-0.02em", textTransform: "uppercase", padding: "10px 30px", borderRadius: 18, transform: `rotate(-8deg) scale(${s})`,
        boxShadow: "0 12px 34px rgba(0,0,0,0.5)" }}>❌ fazendo tudo errado</span>
    </div>
  );
};

export const Video36: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fim = linha.duracaoQuadros + SEGURA_NO_FIM;
  const chamada = a("clica");
  const plat: [number, number] = [a("blogs", 1, -0.4), a("presença", 1, -1.6)];
  const telaCheia = f >= plat[0] && f < plat[1];
  const partes: Parte[] = [
    [plat[0], 40.0, 1, 1.15, "50% 30%"], // lista de posts do blog
    [a("análise", 1, -0.2), 44.5, 1.6, 1.2, "40% 35%"], // criar artigo
    [a("mostrar"), 10.0, 1.3, 1.25, "50% 45%"], // sugestões de tema
    [a("cria", 2), 62.0, 4, 1.3, "50% 35%"], // gerando o artigo
    [a("publica"), 113.5, 1.4, 1.15, "60% 45%"], // editor e publicar
    [a("sugestões"), 16.0, 1.3, 1.25, "50% 45%"], // sugestões de tema
    [a("seja", 1, -0.6), 124.0, 1, 1.1, "40% 30%"], // o artigo publicado no site
    [a("manualmente", 1, -1.4), 40.5, 1, 1.15, "50% 30%"], // a lista do blog: produção contínua
  ];
  const rotulos: [string, number][] = [
    ["✍️ conteúdo para o blog", plat[0]],
    ["🔎 análise do seu produto", a("análise")],
    ["💡 sugestões de tema", a("mostrar")],
    ["✍️ cria", a("cria", 2)],
    ["🚀 publica sozinho", a("publica")],
    ["💡 sugere", a("sugestões")],
    ["🌐 publicado no seu site", a("seja", 1, -0.6)],
    ["🔁 produção contínua", a("contínua")],
  ];
  const linhas = montaLinhas(palavras, linha.duracaoQuadros, 21);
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
            {/* o amigo quer ser citado pela IA */}
            <ChatPergunta desde={0} digita={6} resposta={a("indicasse")} y={Y} ate={a("matéria", 1, -0.6)} />
            <Carimbo desde={a("exatamente")} ate={a("matéria", 1, -0.6)} />
            <Pilulas y={Y} ate={a("só")} itens={[["📰 cada vez mais gente pesquisa na IA", a("matéria")]]} />
            {/* o caminho de SEO */}
            <Pilulas y={Y} ate={a("problema", 2)} itens={[["SEO", a("seo")], ["🌐 site padrão", a("padrão")], ["🔑 palavra-chave ×100", a("-chave,")]]} />
            <Entre de={a("problema", 2)} ate={a("ias", 1, -0.3)}>
              <ChipsRisco y={Y} itens={[["🔑 palavra-chave ×100", a("problema", 2), a("depende")]]} />
            </Entre>
            {/* o que a IA precisa */}
            <Pilulas y={Y} ate={a("quando", 1, -0.3)} itens={[["✓ conteúdo relevante", a("relevantes"), true], ["✓ o que você faz", a("compreender")]]} />
            <Entre de={a("responder")} ate={a("quando", 1, -0.3)}><Pilulas y={Y + 100} itens={[["✓ responde a pergunta", a("responder")]]} /></Entre>
            {/* a dúvida */}
            <Comentario desde={a("contratar", 1, -1.2)} y={Y} texto="vou ter que contratar alguém? 🤔" ate={a("promptado", 1, -0.4)} />
            <LogoGrande desde={a("promptado", 1, -0.3)} ate={plat[0]} />
            {/* presença e CTA */}
            <Entre de={a("presença")} ate={a("quer")}><NumeroGrande texto="presença" desde={a("presença")} y={Y} tamanho={150} /></Entre>
            <BotaoAbaixo desde={a("quer")} clica={chamada} toque={a("botão")} />
            <Legenda linhas={linhas} escondida={telaCheia} faixa />
          </NoEixo>
          <Entre de={plat[0]} ate={plat[1]}><TelaPlataforma desde={plat[0]} ate={plat[1]} partes={partes} rotulos={rotulos} /></Entre>
        </Eixo.Provider>
        {[plat[0], plat[1]].map((q) => (f >= q - 4 && f < q + 6 ? <Clarao key={q} em={q} /> : null))}
        {modo === "previa" ? (
          <>
            <Sequence from={chamada - 12} durationInFrames={20}><Audio src={staticFile("sons/subida.wav")} /></Sequence>
            <Sequence from={chamada} durationInFrames={fim - chamada}><Audio src={staticFile("sons/musiquinha.wav")} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
