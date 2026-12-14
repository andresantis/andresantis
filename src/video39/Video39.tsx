import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo } from "../video1/Camera";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { Janela, LegendaE, montaGrupos, SERIFA, VERDE, VERDE_ESCURO, vida } from "../video37/componentes";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 39 (Reels): estilo E (janelas de vidro no topo, legenda centralizada) + placar da D.
// Rosto entre y ≈ 840 e 1380; parede livre em cima (janelas em y ≈ 220–800). Camiseta verde: palavra-chave da legenda em itálico branco.
const L = CORES.light;
const FONTE_VIDEO = { video: "editar/video39.mp4", mascaras: "", mascarasInv: "", zoom: false };
const SEGURA_NO_FIM = 60; // 2 s parado no close com a pergunta para comentar
const Y = 220;
const CLOSE = { escala: 1.3, origem: "560px 1000px", desdeOriginal: 1290 };
const trechos = linha.trechos as [number, number][];
export const duracaoVideo39 = () => linha.duracaoQuadros + SEGURA_NO_FIM;

const inicioDoClose = () => {
  let ini = 0;
  for (const [a, b] of trechos) {
    if (a >= CLOSE.desdeOriginal) return ini;
    ini += b - a;
  }
  return Infinity;
};

const CHAVES = new Set(["brasil", "confraternização", "janeiro", "carnaval", "nada", "reduzida", "março", "baixa"]);

// ---------- Calendário com DEZ · JAN · FEV · MAR ----------
type Mes = { nome: string; emoji: string; rotulo: string; acende: number; risca?: number };
const Calendario: React.FC<{ de: number; ate: number; meses: Mes[]; titulo: string }> = ({ de, ate, meses, titulo }) => {
  const f = useCurrentFrame();
  return (
    <Janela de={de} ate={ate} y={Y} titulo={titulo}>
      <div style={{ padding: "18px 18px 22px", display: "flex", gap: 14 }}>
        {meses.map((m) => {
          const on = f >= m.acende;
          const p = on ? vida(f, m.acende) : 0;
          const r = m.risca !== undefined ? Math.max(0, Math.min(1, (f - m.risca) / 6)) : 0;
          return (
            <div key={m.nome} style={{ position: "relative", flex: 1, height: 230, borderRadius: 22, background: on ? (r > 0 ? "#F3F3F5" : "#DCFCE7") : "#F3F3F5",
              border: `3px solid ${on && r === 0 ? VERDE : L.linha}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
              fontFamily: FONTE, transform: `scale(${on ? 0.92 + 0.08 * p : 1})` }}>
              <span style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-0.02em", color: on ? L.texto : L.textoApoio }}>{m.nome}</span>
              <span style={{ fontSize: 64, opacity: on ? 1 : 0.25, transform: `scale(${on ? 0.5 + 0.5 * p : 1})` }}>{m.emoji}</span>
              <span style={{ fontSize: 22, fontWeight: 700, color: on ? L.texto : "transparent", textAlign: "center", lineHeight: 1.1, padding: "0 6px" }}>{m.rotulo}</span>
              {r > 0 ? (
                <svg style={{ position: "absolute", inset: 0 }} width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1={12} y1={88} x2={12 + 76 * r} y2={88 - 76 * r} stroke="#1D1D1F" strokeWidth={4} strokeLinecap="round" />
                </svg>
              ) : null}
            </div>
          );
        })}
      </div>
    </Janela>
  );
};

// ---------- "3 meses de baixa" ----------
// ---------- CTA: pergunta para comentar ----------
const Pergunta: React.FC<{ de: number; ate: number; comenta: number }> = ({ de, ate, comenta }) => {
  const f = useCurrentFrame();
  return (
    <Janela de={de} ate={ate} y={Y} titulo="comentários">
      <div style={{ padding: "20px 28px 26px", fontFamily: FONTE, color: L.texto }}>
        <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.08 }}>
          e na sua empresa, os 3 meses <span style={{ fontFamily: SERIFA, fontStyle: "italic", fontWeight: 400, color: VERDE_ESCURO, fontSize: 54 }}>de baixa</span> também pesam?
        </div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 14, opacity: f >= comenta ? 1 : 0.4 }}>
          <span style={{ width: 52, height: 52, borderRadius: 26, background: "#E5E5EA" }} />
          <span style={{ flex: 1, fontSize: 32, color: L.textoApoio, fontWeight: 500 }}>adicione um comentário…<span style={{ color: VERDE_ESCURO, opacity: f % 20 < 10 ? 1 : 0 }}>|</span></span>
        </div>
      </div>
    </Janela>
  );
};

export const Video39: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fim = linha.duracaoQuadros + SEGURA_NO_FIM;
  const close = inicioDoClose();
  const tres = a("3", 1, -0.1);
  const entao = a("então", 1, -0.1);
  const meses = (risca: boolean): Mes[] => [
    { nome: "DEZ", emoji: "🥂", rotulo: "confraternização", acende: risca ? tres : a("dia"), risca: risca ? tres + 4 : undefined },
    { nome: "JAN", emoji: "🏖️", rotulo: "volta dia 8", acende: risca ? tres : a("janeiro"), risca: risca ? tres + 10 : undefined },
    { nome: "FEV", emoji: "🎉", rotulo: "carnaval", acende: risca ? tres : a("fevereiro"), risca: risca ? tres + 16 : undefined },
    { nome: "MAR", emoji: "🚀", rotulo: risca ? "agora sim" : "", acende: risca ? tres + 24 : 99999 },
  ];
  const grupos = montaGrupos(palavras, linha.duracaoQuadros);
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <AbsoluteFill style={f >= close ? { transform: `scale(${CLOSE.escala})`, transformOrigin: CLOSE.origem } : undefined}>
            <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
          </AbsoluteFill>
        ) : null}

        {/* o calendário do Brasil */}
        <Calendario de={a("brasil", 1, -0.1)} ate={tres} meses={meses(false)} titulo="calendário · 🇧🇷 Brasil" />
        {/* 3 meses de baixa */}
        <Calendario de={tres} ate={entao} meses={meses(true)} titulo="3 meses de baixa" />
        {/* CTA (com close no rosto) */}
        <Pergunta de={entao} ate={fim} comenta={a("baixa", 2)} />

        <LegendaE grupos={grupos} chaves={CHAVES} y={1440} corChave="#FFFFFF" />

        {modo === "previa" ? (
          <Sequence from={a("baixa", 2, -0.4)} durationInFrames={fim - a("baixa", 2, -0.4)}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.6} /></Sequence>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
