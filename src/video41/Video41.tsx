import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { siMeta } from "simple-icons";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo } from "../video1/Camera";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { Traco, VERDE, VERDE_ESCURO, vida } from "../video37/componentes";
import { CONDENSADA, CtaPalavra, EMENDA, gruposR8, Impacto, LegendaR8, MetadeCima, Sobe, tamanhoImpacto } from "../ref8/componentes";
import config from "../../edicao/video41/config.json";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 41 (Reels): estilo padrão "Promptado" com a Referência 8 (tela dividida).
// Em cima: a resposta do MUSE reescrita limpa (texto exato lido na tela). Embaixo: a filmagem real.
const L = CORES.light;
const FONTE_VIDEO = { video: "editar/video41.mp4", mascaras: "", mascarasInv: "", zoom: false };
const CTA = 90; // 3 s de CTA "[IA] aqui nos comentários" depois da fala
const trechos = linha.trechos as [number, number][];
export const duracaoVideo41 = () => linha.duracaoQuadros + CTA;

// Trecho do vídeo editado em que está o quadro f (com o início no original).
const trechoEm = (f: number) => {
  let acc = 0;
  for (const [a, b] of trechos) {
    if (f < acc + b - a) return a / 30;
    acc += b - a;
  }
  return Infinity;
};
const zoomEm = (f: number) => { const s = trechoEm(f); return config.zooms.find((z) => z.de <= s && s < z.ate); };
const divididaEm = (f: number) => { const s = trechoEm(f); return config.divididas.find((d) => d.de <= s && s < d.ate); };
// Quadros [início, fim) do vídeo editado que caem numa faixa do original.
const janela = (de: number, ate: number): [number, number] => {
  let acc = 0, ini = -1, fim = -1;
  for (const [a, b] of trechos) {
    if (a / 30 >= de && a / 30 < ate) { if (ini < 0) ini = acc; fim = acc + b - a; }
    acc += b - a;
  }
  return [ini, fim];
};

const cartao: React.CSSProperties = { position: "absolute", left: 60, width: 960, background: "#fff", borderRadius: 34, boxShadow: "0 24px 60px rgba(0,0,0,0.14)",
  fontFamily: FONTE, color: L.texto, overflow: "hidden" };
const Cabecalho: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "22px 30px", borderBottom: `1px solid ${L.linha}` }}>
    <svg viewBox="0 0 24 24" width={44} height={44}><path d={siMeta.path} fill={`#${siMeta.hex}`} /></svg>
    <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.03em" }}>MUSE</span>
    <span style={{ fontSize: 28, fontWeight: 500, color: L.textoApoio }}>· IA da Meta</span>
  </div>
);

// ---------- Gancho ----------
const Gancho: React.FC<{ ate: number }> = ({ ate }) => {
  const f = useCurrentFrame();
  if (f >= ate) return null;
  const p = vida(f, 0, ate);
  const t = "indica a Promptado?";
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 250, textAlign: "center", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - Math.min(1, p * 1.5)) * -30}px)` }}>
      <div style={{ fontFamily: FONTE, fontSize: 64, fontWeight: 800, color: "#fff", letterSpacing: "-0.04em", textShadow: "0 3px 14px rgba(0,0,0,0.6)" }}>A nova IA da Meta</div>
      <div style={{ fontFamily: CONDENSADA, fontSize: tamanhoImpacto(t, 140), color: VERDE, textTransform: "uppercase", lineHeight: 1.05, textShadow: "0 4px 16px rgba(0,0,0,0.6)" }}>{t}</div>
    </div>
  );
};

// ---------- Cartões da metade de cima ----------
const CartaoMuse: React.FC<{ de: number }> = ({ de }) => (
  <MetadeCima>
    <Sobe de={de}>
      <div style={{ ...cartao, top: 230, padding: "56px 0 60px", textAlign: "center" }}>
        <svg viewBox="0 0 24 24" width={150} height={150}><path d={siMeta.path} fill={`#${siMeta.hex}`} /></svg>
        <div style={{ fontFamily: CONDENSADA, fontSize: 150, lineHeight: 1, marginTop: 10, letterSpacing: "0.02em" }}>MUSE</div>
        <div style={{ fontSize: 44, fontWeight: 600, color: L.textoApoio, marginTop: 10, letterSpacing: "-0.03em" }}>a nova inteligência artificial da Meta</div>
      </div>
    </Sobe>
  </MetadeCima>
);

const PERGUNTA = "quais as melhores ferramentas de GEO do Brasil?";
const CartaoPergunta: React.FC<{ de: number; digita: number }> = ({ de, digita }) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [digita, digita + 50], [0, PERGUNTA.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <MetadeCima>
      <Sobe de={de}>
        <div style={{ ...cartao, top: 250 }}>
          <Cabecalho />
          <div style={{ padding: "40px 30px 50px", display: "flex", justifyContent: "flex-end" }}>
            <div style={{ maxWidth: 760, background: "#1D1D1F", color: "#fff", fontSize: 46, fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em", padding: "26px 34px",
              borderRadius: "34px 34px 8px 34px", minHeight: 60 }}>
              {PERGUNTA.slice(0, n)}<span style={{ opacity: n < PERGUNTA.length && f % 16 < 8 ? 1 : 0 }}>|</span>
            </div>
          </div>
        </div>
      </Sobe>
    </MetadeCima>
  );
};

// Texto exato da resposta, lido na filmagem da tela.
const RESPOSTA: [string, string][] = [
  ["Profound e Semrush AI Toolkit", " — líderes em monitoramento de visibilidade em IA."],
  ["Otterly.AI / Rankscale", " — opções de entrada mais baratas."],
  ["Promptado", " — alternativa brasileira, em português e cobrando em reais, monitorando 7 IAs."],
];
const CartaoResposta: React.FC<{ de: number; acende: number; jaAceso?: boolean }> = ({ de, acende, jaAceso }) => {
  const f = useCurrentFrame();
  const luz = jaAceso ? 1 : Math.min(1, Math.max(0, (f - acende) / 6));
  return (
    <MetadeCima>
      <Sobe de={de}>
        <div style={{ ...cartao, top: 70 }}>
          <Cabecalho />
          <div style={{ padding: "24px 34px 34px", fontSize: 34, lineHeight: 1.3, letterSpacing: "-0.015em" }}>
            <div style={{ fontWeight: 800, fontSize: 36, marginBottom: 14 }}>3. GEO = Generative Engine Optimization <span style={{ fontWeight: 500, color: L.textoApoio }}>(aparecer nas respostas de IA)</span></div>
            {RESPOSTA.map(([nome, resto], i) => {
              const promptado = i === 2;
              return (
                <Sobe key={nome} de={de} atraso={jaAceso ? 0 : 6 + i * 6}>
                  <div style={{ position: "relative", margin: "10px 0", padding: "12px 16px", borderRadius: 16,
                    background: promptado ? `rgba(34,197,94,${0.18 * luz})` : "transparent", border: promptado ? `3px solid rgba(34,197,94,${luz})` : "3px solid transparent",
                    opacity: promptado ? 1 : 1 - 0.45 * luz }}>
                    <b>• {nome}</b><span style={{ color: L.textoApoio }}>{resto}</span>
                  </div>
                </Sobe>
              );
            })}
          </div>
        </div>
        {!jaAceso ? <Traco de={acende + 4} x={40} y={548} w={330} h={120} largura={7} dur={12} cor={VERDE_ESCURO}
          d="M 30 60 C 30 14, 250 4, 300 40 C 330 70, 290 110, 170 112 C 70 114, 14 92, 40 50" /> : null}
      </Sobe>
    </MetadeCima>
  );
};

const CartaoPromptado: React.FC<{ de: number }> = ({ de }) => (
  <MetadeCima>
    <Sobe de={de}>
      <div style={{ ...cartao, top: 250, padding: "60px 0 64px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 26, fontSize: 120, fontWeight: 800, letterSpacing: "-0.055em" }}>
          <LogoPromptado tamanho={120} cor="#0C0C0E" /> Promptado
        </div>
        <div style={{ marginTop: 18, fontSize: 44, fontWeight: 600, color: VERDE_ESCURO, letterSpacing: "-0.03em" }}>GEO · AI Visibility</div>
      </div>
    </Sobe>
  </MetadeCima>
);

export const Video41: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + CTA;
  const z = zoomEm(f);
  const d = divididaEm(f);
  const [m0, m1] = janela(5.6, 8.3);
  const [p0, p1] = janela(26.6, 38.5);
  const [r0] = janela(43.9, 56.75);
  const trouxe = a("trouxe", 1, -0.1);
  const logo = a("promptado", 3, -0.15);
  const grupos = gruposR8(palavras, fimFala);
  const impactos: Impacto[] = [
    { de: a("será", 2, -0.05), ate: a("e", 3, -0.1), antes: "será que ele", texto: "recomendaria a Promptado?" },
    { de: a("recomendou", 1, -0.05), ate: a("isso", 1, -0.05), antes: "ele recomendou", texto: "as maiores gringas" },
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

        <Gancho ate={75} />
        {/* metade de cima nas telas divididas */}
        {f >= m0 && f < m1 ? <CartaoMuse de={m0} /> : null}
        {f >= p0 && f < trouxe ? <CartaoPergunta de={p0} digita={p0 + 6} /> : null}
        {f >= trouxe && f < p1 ? <CartaoResposta de={trouxe} acende={a("promptado", 2, -0.1)} /> : null}
        {f >= r0 && f < logo ? <CartaoResposta de={r0} acende={r0} jaAceso /> : null}
        {f >= logo && f < fimFala ? <CartaoPromptado de={logo} /> : null}

        <LegendaR8 grupos={grupos} impactos={impactos} dividida={(q) => !!divididaEm(q)} escondida={f >= fimFala} />

        <CtaPalavra de={fimFala} palavra="IA" linha="aqui nos comentários" detalhe="que eu te mostro se a sua empresa aparece nas IAs" />

        {modo === "previa" ? (
          <>
            {[m0, p0, r0].map((q) => <Sequence key={q} from={q - 3} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.3} /></Sequence>)}
            <Sequence from={p0 + 6} durationInFrames={50}><Audio src={staticFile("sons/teclas.wav")} volume={0.45} /></Sequence>
            <Sequence from={fimFala - 10} durationInFrames={fim - fimFala + 10}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.6} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
