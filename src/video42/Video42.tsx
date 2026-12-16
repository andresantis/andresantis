import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo } from "../video1/Camera";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { LogoChatGPT } from "../video8/componentes";
import { PRETO, VERDE, VERDE_ESCURO, vida } from "../video37/componentes";
import { EMENDA, gruposR8, Impacto, LegendaR8, MetadeCima, Sobe } from "../ref8/componentes";
import config from "../../edicao/video42/config.json";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 42 (Reels): 10 códigos do ChatGPT. Estilo padrão "Promptado" com a Referência 8:
// nome do código = linha de impacto verde + zoom de corte; explicação = tela dividida com o ChatGPT em cima.
const L = CORES.light;
const FONTE_VIDEO = { video: "editar/video42.mp4", mascaras: "", mascarasInv: "", zoom: false };
const SEGURA = 45; // 1,5 s a mais no fim com o CTA
const trechos = linha.trechos as [number, number][];
export const duracaoVideo42 = () => linha.duracaoQuadros + SEGURA;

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
const janela = (de: number, ate: number): [number, number] => {
  let acc = 0, ini = -1, fim = -1;
  for (const [a, b] of trechos) {
    if (a / 30 >= de && a / 30 < ate) { if (ini < 0) ini = acc; fim = acc + b - a; }
    acc += b - a;
  }
  return [ini, fim];
};

// Os 10 códigos (nomes como o André escreveu) e o efeito em 1 linha, tirado da fala dele.
const CODIGOS: [string, string][] = [
  ["Truth Mode", "para de concordar com você e fica brutalmente honesto"],
  ["ELI10", "explica qualquer coisa como se você tivesse 10 anos"],
  ["Red Team", "vira advogado do diabo e faz as perguntas que ninguém quer fazer"],
  ["Hormozi", "vira um coach de negócios de 10 milhões de dólares"],
  ["/Human", "a resposta soa como uma pessoa de verdade, não um robô"],
  ["Future You", "responde como o seu eu do futuro"],
  ["Unlearn", "mostra as ideias erradas que não funcionam"],
  ["80/20", "o caminho mais fácil, com mais alavancagem (Pareto)"],
  ["Sócrates", "te ensina fazendo perguntas"],
  ["Lindy Mode", "métodos comprovados no longo prazo, não o hype"],
];
const NOMES = config.zooms.slice(0, 10); // a janela do nome de cada código é a do seu zoom

const IconeGPT: React.FC<{ t: number }> = ({ t }) => (
  <span style={{ display: "inline-flex", width: t, height: t, borderRadius: t / 2, background: "#0C0C0E", alignItems: "center", justifyContent: "center" }}>
    <LogoChatGPT tamanho={t * 0.66} />
  </span>
);

// ---------- Metade de cima: o código sendo digitado no ChatGPT ----------
const CartaoCodigo: React.FC<{ de: number; i: number }> = ({ de, i }) => {
  const f = useCurrentFrame();
  const [nome, efeito] = CODIGOS[i];
  const n = Math.round(interpolate(f, [de + 6, de + 6 + Math.max(10, nome.length * 2)], [0, nome.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const enviou = de + 10 + nome.length * 2;
  const resp = vida(f, enviou + 4);
  return (
    <MetadeCima>
      <Sobe de={de}>
        <div style={{ position: "absolute", left: 60, width: 960, top: 150, background: "#fff", borderRadius: 34, boxShadow: "0 24px 60px rgba(0,0,0,0.14)", fontFamily: FONTE, color: L.texto, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "22px 30px", borderBottom: `1px solid ${L.linha}` }}>
            <IconeGPT t={50} />
            <span style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.03em" }}>ChatGPT</span>
            <span style={{ marginLeft: "auto", background: VERDE, color: PRETO, fontSize: 32, fontWeight: 800, padding: "6px 18px", borderRadius: 999 }}>{i + 1}/10</span>
          </div>
          <div style={{ padding: "30px 30px 12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, background: "#F2F2F4", borderRadius: 999, padding: "18px 18px 18px 34px" }}>
              <span style={{ flex: 1, fontSize: 54, fontWeight: 800, letterSpacing: "-0.03em" }}>
                {nome.slice(0, n)}<span style={{ color: VERDE_ESCURO, opacity: f < enviou && f % 16 < 8 ? 1 : 0 }}>|</span>
              </span>
              <span style={{ width: 70, height: 70, borderRadius: 35, background: f >= enviou ? "#0C0C0E" : "#D1D1D6", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 40, fontWeight: 800, transform: `scale(${f >= enviou && f < enviou + 4 ? 0.88 : 1})` }}>↑</span>
            </div>
          </div>
          <div style={{ padding: "18px 34px 38px", minHeight: 150, opacity: Math.min(1, resp * 1.5), transform: `translateY(${(1 - resp) * 16}px)` }}>
            <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
              <IconeGPT t={46} />
              <span style={{ fontSize: 44, fontWeight: 600, lineHeight: 1.22, letterSpacing: "-0.025em" }}>{efeito}</span>
            </div>
          </div>
        </div>
      </Sobe>
    </MetadeCima>
  );
};

// ---------- Gancho: logo do ChatGPT no topo ----------
const LogoGancho: React.FC<{ ate: number }> = ({ ate }) => {
  const f = useCurrentFrame();
  if (f >= ate) return null;
  const p = vida(f, 0, ate);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 260, display: "flex", justifyContent: "center", opacity: Math.min(1, p * 2), transform: `scale(${0.8 + 0.2 * p})` }}>
      <span style={{ boxShadow: "0 20px 50px rgba(0,0,0,0.4)", borderRadius: 90 }}><IconeGPT t={180} /></span>
    </div>
  );
};

// ---------- CTA: seguir + enviar ----------
const CtaSegue: React.FC<{ de: number; envia: number }> = ({ de, envia }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = vida(f, de);
  const botao = (on: boolean, cor: string, txt: React.ReactNode, cliqueEm: number) => {
    const clique = f >= cliqueEm && f < cliqueEm + 5;
    return (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "22px 40px", borderRadius: 24, fontSize: 52, fontWeight: 800, letterSpacing: "-0.03em",
        background: on ? cor : "rgba(255,255,255,0.95)", color: on && cor === VERDE ? PRETO : "#0C0C0E", boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
        transform: `scale(${clique ? 0.9 : 1})` }}>{txt}</span>
    );
  };
  const seguiu = f >= de + 20, enviou = f >= envia + 6;
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 190, display: "flex", justifyContent: "center", gap: 28, fontFamily: FONTE,
      opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * -30}px)` }}>
      {botao(seguiu, VERDE, seguiu ? "✓ Seguindo" : "+ Seguir", de + 20)}
      {botao(enviou, VERDE, <><svg width={46} height={46} viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z" fill={enviou ? PRETO : "#0C0C0E"} /></svg>{enviou ? "Enviado" : "Enviar"}</>, envia + 6)}
    </div>
  );
};

export const Video42: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + SEGURA;
  const z = zoomEm(f);
  const d = divididaEm(f);
  const grupos = gruposR8(palavras, fimFala);
  const janelasNome = NOMES.map((n) => janela(n.de, n.ate));
  const janelasDiv = config.divididas.map((x) => janela(x.de, x.ate));
  const impactos: Impacto[] = [
    { de: 0, ate: a("que", 1, -0.05), antes: "", texto: "10 códigos secretos" },
    ...janelasNome.map(([ini, fimN], i) => ({ de: ini, ate: fimN, antes: `código nº ${i + 1}`, texto: CODIGOS[i][0] })),
  ];
  const cta = a("gostou", 1, -0.9);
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

        <LogoGancho ate={a("o", 1, -0.1)} />
        {janelasDiv.map(([ini, fimD], i) => (f >= ini && f < fimD ? <CartaoCodigo key={i} de={ini} i={i} /> : null))}

        <LegendaR8 grupos={grupos} impactos={impactos} dividida={(q) => !!divididaEm(q)} escondida={f >= fimFala} />
        <CtaSegue de={cta} envia={a("manda", 1, -0.1)} />

        {modo === "previa" ? (
          <>
            {janelasNome.map(([ini], i) => <Sequence key={`n${i}`} from={Math.max(0, ini - 3)} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.25} /></Sequence>)}
            {janelasDiv.map(([ini], i) => <Sequence key={`t${i}`} from={ini + 6} durationInFrames={Math.max(12, CODIGOS[i][0].length * 2 + 4)}><Audio src={staticFile("sons/teclas.wav")} volume={0.4} /></Sequence>)}
            <Sequence from={cta} durationInFrames={fim - cta}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.5} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
