import { AbsoluteFill, Audio, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { FONTE } from "../marca";
import { Camera, FonteVideo } from "../video1/Camera";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { TelaCTA } from "../video30/Video30";
import { Entre, LegendaE, Mao, montaGrupos, SERIFA, Traco, VERDE, VERDE_ESCURO, vida } from "../video37/componentes";
import config from "../../edicao/video40/config.json";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 40 (Reels): estilo padrão "Promptado" (estilo.md, seção 6).
// O movimento vem das imagens: cortes, zoom de corte nas frases fortes e a gravação do ChatGPT em tela cheia.
// No máximo 1 elemento gráfico por vez. Camiseta verde: palavra-chave da legenda em itálico branco.
const FONTE_VIDEO = { video: "editar/video40.mp4", mascaras: "", mascarasInv: "", zoom: false };
const CTA = 105; // 3,5 s de tela "clique no link abaixo" depois da fala
const trechos = linha.trechos as [number, number][];
export const duracaoVideo40 = () => linha.duracaoQuadros + CTA;

// Segundo do original -> quadro do vídeo editado.
const quadroDe = (seg: number) => {
  let acc = 0;
  for (const [a, b] of trechos) {
    if (seg * 30 < b) return acc + Math.max(0, Math.round(seg * 30) - a);
    acc += b - a;
  }
  return acc;
};
// Zoom de corte do quadro editado f (o mesmo que exporta.py aplica no vídeo final).
const zoomEm = (f: number) => {
  let acc = 0;
  for (const [a, b] of trechos) {
    if (f < acc + b - a) return config.zooms.find((z) => z.de <= a / 30 && a / 30 < z.ate);
    acc += b - a;
  }
  return undefined;
};

const CHAVES = new Set(["ia", "wesley", "gran", "brasil", "indicada", "teste", "apareceu", "renomada", "posicionamento", "estratégico", "promptado", "inteligências"]);
const contorno: React.CSSProperties = { WebkitTextStroke: "10px rgba(12,12,14,0.9)", paintOrder: "stroke fill" };

// ---------- Gancho: título curto no topo ----------
const Gancho: React.FC<{ ate: number }> = ({ ate }) => {
  const f = useCurrentFrame();
  if (f >= ate) return null;
  const p = vida(f, 0, ate);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 300, textAlign: "center", color: "#fff", lineHeight: 1, opacity: Math.min(1, p * 2),
      transform: `translateY(${(1 - Math.min(1, p * 1.5)) * -30}px)` }}>
      <span style={{ fontFamily: FONTE, fontSize: 92, fontWeight: 850, letterSpacing: "-0.05em", ...contorno }}>A IA indica</span><br />
      <span style={{ fontFamily: SERIFA, fontStyle: "italic", fontSize: 140, color: VERDE, ...contorno, WebkitTextStroke: "5px rgba(12,12,14,0.92)" }}>essa BMW?</span>
    </div>
  );
};

// ---------- O teste: gravação do ChatGPT acelerada (9 s) em tela cheia ----------
// Quadros do clipe: 0–116 digitação (5x), 117–169 resposta chegando (2x), 170–199 rolagem (8x), 200–269 parado na lista.
const TELA_H = 2346; // 1320x2868 reduzido para 1080 de largura
const Teste: React.FC<{ de: number }> = ({ de }) => {
  const f = useCurrentFrame() - de;
  if (f < 0 || f >= 270) return null;
  const y = f < 112 ? -(TELA_H - 1920) : f < 170 ? interpolate(f, [112, 122], [-(TELA_H - 1920), 0], { extrapolateRight: "clamp" })
    : interpolate(f, [170, 200], [0, -150], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const zoom = interpolate(f, [200, 270], [1, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const entra = interpolate(f, [0, 6], [0.9, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom * entra})`, transformOrigin: "50% 40%", opacity: Math.min(1, f / 4) }}>
        <div style={{ position: "absolute", left: 0, top: y, width: 1080, height: TELA_H }}>
          <OffthreadVideo src={staticFile("video40/chatgpt-acelerado.mp4")} startFrom={0} muted style={{ width: 1080, height: TELA_H }} />
        </div>
        {/* anotações à mão sobre a lista (posições da tela parada, deslocada 150 px para cima) */}
        <Traco de={de + 204} x={10} y={628} w={540} h={130} largura={7} dur={12} cor={VERDE}
          d="M 40 70 C 40 20, 260 8, 470 18 C 530 24, 540 80, 500 108 C 420 128, 120 128, 50 104 C 20 92, 26 60, 70 40" />
        {f >= 222 ? (
          <div style={{ position: "absolute", left: 330, top: 1660, padding: "14px 30px 20px", background: "#FFFDF5", borderRadius: 14, transform: "rotate(-4deg)",
            boxShadow: "0 18px 40px rgba(0,0,0,0.5)", opacity: Math.min(1, (f - 222) / 4) }}>
            <Mao texto="cadê a Gran Brasil?" de={de + 224} x={0} y={0} tamanho={76} cor={VERDE_ESCURO} rot={0} />
            <span style={{ visibility: "hidden", fontFamily: "Caveat", fontWeight: 700, fontSize: 76, whiteSpace: "nowrap" }}>cadê a Gran Brasil?</span>
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- Marca: logo da Promptado quando ele fala o nome ----------
const SeloPromptado: React.FC<{ de: number; ate: number }> = ({ de, ate }) => (
  <Entre de={de} ate={ate}>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 300, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "22px 40px", borderRadius: 999, background: "rgba(250,250,252,0.95)",
        boxShadow: "0 20px 46px rgba(0,0,0,0.35)", fontFamily: FONTE, fontSize: 64, fontWeight: 800, letterSpacing: "-0.04em", color: "#0C0C0E" }}>
        <LogoPromptado tamanho={64} cor="#0C0C0E" /> Promptado
      </div>
    </div>
  </Entre>
);

export const Video40: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + CTA;
  const teste = quadroDe(26.62);
  const z = zoomEm(f);
  const grupos = montaGrupos(palavras, fimFala);
  const semLegenda = (f >= teste && f < teste + 270) || f >= fimFala;
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <AbsoluteFill style={z ? { transform: `scale(${z.escala})`, transformOrigin: `${z.origem[0]}px ${z.origem[1]}px` } : undefined}>
            <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
          </AbsoluteFill>
        ) : null}

        <Gancho ate={75} />
        <Sequence from={teste} durationInFrames={270} layout="none"><Teste de={0} /></Sequence>
        <SeloPromptado de={a("promptado", 1, -0.3)} ate={a("se", 3, -0.1)} />

        <LegendaE grupos={grupos} chaves={CHAVES} y={1440} corChave="#FFFFFF" escondida={semLegenda} />

        <Entre de={fimFala} ate={fim}><TelaCTA desde={fimFala} /></Entre>

        {modo === "previa" ? (
          <>
            <Sequence from={teste - 4} durationInFrames={40}><Audio src={staticFile("sons/subida.wav")} volume={0.35} /></Sequence>
            <Sequence from={teste + 2} durationInFrames={112}><Audio src={staticFile("sons/teclas.wav")} volume={0.5} /></Sequence>
            <Sequence from={fimFala - 12} durationInFrames={CTA + 12}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.6} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
