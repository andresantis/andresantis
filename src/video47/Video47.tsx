import { AbsoluteFill, Audio, Freeze, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { siClaude, siGoogle, siGooglegemini } from "simple-icons";
import { FONTE } from "../marca";
import { LogoPromptado } from "../LogoPromptado";
import { Camera, FonteVideo } from "../video1/Camera";
import { Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { CAMINHO_CHATGPT } from "../video8/logoChatgpt";
import { PRETO, VERDE, vida } from "../video37/componentes";
import { CONDENSADA, gruposR8, Impacto, LegendaR8, MetadeCima } from "../ref8/componentes";
import config from "../../edicao/video47/config.json";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 47 (Reels): react da notícia "ChatGPT perdendo fatia para Gemini e Claude".
// Estilo padrão "Promptado" com a Referência 8: tela dividida com os números da notícia (só os que o André fala),
// logos das IAs acendendo quando ele cita cada uma, e o cartão da Promptado no fim.
const s = (t: number) => Math.round(t * 30); // segundos do vídeo editado -> quadros
const SEGURA = 45;
export const duracaoVideo47 = linha.duracaoQuadros + SEGURA;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ESCURO = "#0C0C0E";
const CINZA = "#6B6B76";

type Dividida = { de: number; ate: number; y: number; print: string };
type Zoom = { de: number; ate: number; escala: number; origem: number[] };
const trechos = linha.trechos as [number, number][];
const trechoEm = (f: number) => {
  let acc = 0;
  for (const [a, b] of trechos) {
    if (f < acc + b - a) return a / 30;
    acc += b - a;
  }
  return Infinity;
};
const janela = (de: number, ate: number): [number, number] => {
  let acc = 0, ini = -1, fim = -1;
  for (const [a, b] of trechos) {
    if (a / 30 >= de && a / 30 < ate) { if (ini < 0) ini = acc; fim = acc + b - a; }
    acc += b - a;
  }
  return [ini, fim];
};
const divididaEm = (f: number) => { const t = trechoEm(f); return (config.divididas as Dividida[]).find((d) => d.de <= t && t < d.ate); };
const zoomEm = (f: number) => { const t = trechoEm(f); return (config.zooms as Zoom[]).find((z) => z.de <= t && t < z.ate); };

// ---------- Logos das IAs ----------
type IA = "chatgpt" | "gemini" | "claude" | "google";
const LOGOS: Record<IA, { nome: string; path: string; cor: string; vb: number }> = {
  chatgpt: { nome: "ChatGPT", path: CAMINHO_CHATGPT, cor: "#0C0C0E", vb: 24 },
  gemini: { nome: "Gemini", path: siGooglegemini.path, cor: `#${siGooglegemini.hex}`, vb: 24 },
  claude: { nome: "Claude", path: siClaude.path, cor: `#${siClaude.hex}`, vb: 24 },
  google: { nome: "Google IA", path: siGoogle.path, cor: `#${siGoogle.hex}`, vb: 24 },
};
const Logo: React.FC<{ ia: IA; tamanho: number }> = ({ ia, tamanho }) => (
  <svg width={tamanho} height={tamanho} viewBox={`0 0 ${LOGOS[ia].vb} ${LOGOS[ia].vb}`}><path d={LOGOS[ia].path} fill={LOGOS[ia].cor} /></svg>
);

const Titulo: React.FC<{ children: React.ReactNode; top?: number }> = ({ children, top = 120 }) => (
  <div style={{ position: "absolute", left: 0, width: 1080, top, textAlign: "center", fontFamily: FONTE, fontSize: 40, fontWeight: 600, color: CINZA, letterSpacing: "-0.02em" }}>{children}</div>
);

const formata = (v: number) => v.toFixed(1).replace(".", ",").replace(",0", "") + "%";

// Barra que muda de valor quando ele fala o número novo (escala: 77% = barra cheia).
const Barra: React.FC<{ de: number; muda: number; v0: number; v1: number; cor: string; corFinal: string }> = ({ de, muda, v0, v1, cor, corFinal }) => {
  const f = useCurrentFrame();
  const ent = vida(f, de);
  const t = interpolate(f, [muda, muda + 18], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const v = v0 + (v1 - v0) * t;
  const W = 860;
  return (
    <div style={{ position: "absolute", left: 110, top: 540, width: W }}>
      <div style={{ height: 120, borderRadius: 22, background: "#E4E4EA", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${(v / 77) * 100 * Math.min(1, ent * 1.4)}%`, background: t > 0 ? corFinal : cor, borderRadius: 22 }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 26, fontFamily: FONTE, color: ESCURO }}>
        <span style={{ fontSize: 40, fontWeight: 600, color: CINZA, letterSpacing: "-0.02em", opacity: t > 0 ? 1 : 0 }}>
          antes <span style={{ textDecoration: "line-through" }}>{formata(v0)}</span>
        </span>
        <span style={{ fontSize: 40, fontWeight: 600, color: CINZA, letterSpacing: "-0.02em" }}>{t > 0 ? "hoje" : "há 1 ano"}</span>
      </div>
      <div style={{ position: "absolute", left: 0, width: W, top: -250, textAlign: "center", fontFamily: CONDENSADA, fontSize: 210, lineHeight: 1, color: t > 0 ? corFinal : ESCURO }}>
        {formata(v)}
      </div>
    </div>
  );
};

// Abertura: o gancho, "ChatGPT: 77% para 63,8%".
const Abertura: React.FC = () => {
  const f = useCurrentFrame();
  const p = vida(f, 0);
  const q = Math.min(1, Math.max(0, (f - 12) / 8));
  return (
    <MetadeCima>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 150, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONTE }}>
        <div style={{ transform: `scale(${0.8 + 0.2 * p})`, opacity: Math.min(1, p * 2) }}><Logo ia="chatgpt" tamanho={190} /></div>
        <div style={{ marginTop: 26, fontSize: 64, fontWeight: 800, letterSpacing: "-0.05em", color: ESCURO }}>ChatGPT</div>
        <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 28, fontFamily: CONDENSADA, fontSize: 150, lineHeight: 1 }}>
          <span style={{ color: CINZA }}>77%</span>
          <span style={{ color: CINZA, fontSize: 110, opacity: q }}>→</span>
          <span style={{ color: "#DC2626", opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>63,8%</span>
        </div>
      </div>
    </MetadeCima>
  );
};

// "Em um ano, o ChatGPT caiu de 77% para 63,8%."
const QuedaChatgpt: React.FC<{ de: number }> = ({ de }) => (
  <MetadeCima>
    <Titulo>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 16 }}><Logo ia="chatgpt" tamanho={50} /> ChatGPT · visitas a chatbots de IA</span>
    </Titulo>
    <Barra de={de} muda={s(9.5)} v0={77} v1={63.8} cor={ESCURO} corFinal="#DC2626" />
  </MetadeCima>
);

// "Gemini e Claude saíram de 7,7% para 23,2%. E o Brasil já é o terceiro país dessa lista."
const SobeDuo: React.FC<{ de: number }> = ({ de }) => {
  const f = useCurrentFrame();
  const b = vida(f, s(18.7));
  return (
    <MetadeCima>
      <Titulo>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 16 }}><Logo ia="gemini" tamanho={50} /> Gemini + <Logo ia="claude" tamanho={50} /> Claude</span>
      </Titulo>
      <Barra de={de} muda={s(16.8)} v0={7.7} v1={23.2} cor={ESCURO} corFinal="#16A34A" />
      {f >= s(18.7) ? (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 800, textAlign: "center", opacity: Math.min(1, b * 2), transform: `translateY(${(1 - b) * 20}px)` }}>
          <span style={{ display: "inline-block", background: ESCURO, color: "#fff", fontFamily: FONTE, fontSize: 44, fontWeight: 700, letterSpacing: "-0.03em", padding: "12px 30px", borderRadius: 999 }}>
            Brasil: 3º país da lista
          </span>
        </div>
      ) : null}
    </MetadeCima>
  );
};

// "Ele pergunta para o Gemini, para o Claude, para o Google": os logos acendem quando ele fala.
const ORDEM: [IA, number][] = [["chatgpt", 0], ["gemini", s(26.25)], ["claude", s(27.5)], ["google", s(28.55)]];
const QuatroIAs: React.FC<{ de: number }> = ({ de }) => {
  const f = useCurrentFrame();
  return (
    <MetadeCima>
      <Titulo top={110}>seu cliente pergunta em todas</Titulo>
      <div style={{ position: "absolute", left: 60, width: 960, top: 300, display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 60 }}>
        {ORDEM.map(([ia, t]) => {
          const on = vida(f, Math.max(t, de));
          const aceso = f >= Math.max(t, de);
          return (
            <div key={ia} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: aceso ? 0.25 + 0.75 * Math.min(1, on * 2) : 0.18,
              transform: `scale(${aceso ? 0.9 + 0.1 * Math.min(1, on * 1.5) : 0.9})`, filter: aceso ? "none" : "grayscale(1)" }}>
              <Logo ia={ia} tamanho={130} />
              <div style={{ fontFamily: FONTE, fontSize: 46, fontWeight: 700, letterSpacing: "-0.03em", color: ESCURO }}>{LOGOS[ia].nome}</div>
            </div>
          );
        })}
      </div>
    </MetadeCima>
  );
};

// "Ser encontrado, ser citado e ser escolhido agora vale para todas as IAs."
const PASSOS: [string, number][] = [["encontrado", s(36.9)], ["citado", s(37.9)], ["escolhido", s(38.6)]];
const TresPassos: React.FC = () => {
  const f = useCurrentFrame();
  const t = vida(f, s(40.05));
  return (
    <MetadeCima>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        {PASSOS.map(([p, de], i) => {
          const a = vida(f, de);
          return (
            <div key={p} style={{ display: "flex", alignItems: "center", gap: 26, opacity: f >= de ? Math.min(1, a * 2) : 0, transform: `translateX(${(1 - a) * -40}px)` }}>
              <div style={{ width: 84, height: 84, borderRadius: 999, background: VERDE, color: PRETO, fontFamily: CONDENSADA, fontSize: 54, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
              <div style={{ width: 640, fontFamily: FONTE, fontSize: 76, whiteSpace: "nowrap", fontWeight: 800, letterSpacing: "-0.05em", color: ESCURO }}>
                <span style={{ fontWeight: 500, color: CINZA }}>ser </span>{p}
              </div>
            </div>
          );
        })}
      </div>
      {f >= s(40.05) ? (
        <div style={{ position: "absolute", left: 0, width: 1080, top: 590, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: Math.min(1, t * 2) }}>
          <div style={{ fontFamily: CONDENSADA, fontSize: 96, color: "#16A34A", textTransform: "uppercase", lineHeight: 1 }}>em todas as IAs</div>
          <div style={{ display: "flex", gap: 44 }}>{(["chatgpt", "gemini", "claude", "google"] as IA[]).map((ia) => <Logo key={ia} ia={ia} tamanho={84} />)}</div>
        </div>
      ) : null}
    </MetadeCima>
  );
};

// CTA: cartão da Promptado. No fim, a pergunta do roteiro para puxar comentários.
const CartaoPromptado: React.FC<{ fimFala: number }> = ({ fimFala }) => {
  const f = useCurrentFrame();
  const m = vida(f, s(43.6));
  const c = vida(f, s(47.1));
  const pulso = 1 + 0.04 * Math.abs(Math.sin((f - s(47.1)) / 7));
  const pg = vida(f, fimFala - 20);
  return (
    <MetadeCima fundo={ESCURO}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 110, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONTE, color: "#fff", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 18, fontSize: 76, fontWeight: 800, letterSpacing: "-0.05em" }}>
          <LogoPromptado tamanho={84} cor="#fff" /> Promptado
        </div>
        <div style={{ marginTop: 40, fontSize: 56, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.15, opacity: f >= s(43.6) ? Math.min(1, m * 2) : 0 }}>
          sua marca citada<br />nas respostas das IAs
        </div>
        <div style={{ marginTop: 40, opacity: f >= s(47.1) ? Math.min(1, c * 2) : 0, transform: `scale(${f >= s(47.1) ? pulso : 1})` }}>
          <span style={{ display: "inline-block", background: VERDE, color: PRETO, fontFamily: CONDENSADA, fontSize: 92, textTransform: "uppercase", padding: "8px 40px", borderRadius: 20 }}>
            fale com a gente
          </span>
        </div>
        <div style={{ marginTop: 44, fontSize: 40, fontWeight: 600, letterSpacing: "-0.02em", color: "rgba(255,255,255,0.85)", opacity: f >= fimFala - 20 ? Math.min(1, pg * 2) : 0 }}>
          E aí: em qual IA o seu cliente mais pergunta?
        </div>
      </div>
    </MetadeCima>
  );
};

export const Video47: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + SEGURA;
  const z = zoomEm(f);
  const d = divididaEm(f) ?? (f >= fimFala ? (config.divididas as Dividida[]).find((x) => x.print === "cta") : undefined);
  const grupos = gruposR8(palavras, fimFala);
  const janelas = (config.divididas as Dividida[]).map((x) => {
    const [ini, fimJ] = janela(x.de, x.ate);
    return { id: x.print, ini, fim: x.print === "cta" ? fim : fimJ };
  });
  const impactos: Impacto[] = [
    { de: s(24.0), ate: s(25.4), antes: "seu cliente não pergunta", texto: "só no ChatGPT" },
    { de: s(33.66), ate: s(35.75), antes: "nas outras, quem leva é", texto: "o seu concorrente" },
  ];
  const camEstilo: React.CSSProperties | undefined = d ? { transform: `translateY(${960 - d.y}px)` }
    : z ? { transform: `scale(${z.escala})`, transformOrigin: `${z.origem[0]}px ${z.origem[1]}px` } : undefined;
  const pecas: Record<string, (de: number) => React.ReactNode> = {
    abre: () => <Abertura />,
    chatgpt: (de) => <QuedaChatgpt de={de} />,
    duo: (de) => <SobeDuo de={de} />,
    ias: (de) => <QuatroIAs de={de} />,
    tres: () => <TresPassos />,
    cta: () => <CartaoPromptado fimFala={fimFala} />,
  };
  return (
    <FonteVideo.Provider value={{ video: "editar/video47.mp4", mascaras: "", mascarasInv: "", zoom: false }}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <AbsoluteFill style={camEstilo}>
            {f >= fimFala ? (
              <Freeze frame={fimFala - 1}><Camera trechos={trechos} volume={0} glitch={[]} palavraAtiva={() => false} palavra={null} /></Freeze>
            ) : <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />}
          </AbsoluteFill>
        ) : null}

        {janelas.map(({ id, ini, fim: fj }) => (f >= ini && f < fj ? <AbsoluteFill key={id}>{pecas[id](ini)}</AbsoluteFill> : null))}

        <LegendaR8 grupos={grupos} impactos={impactos} dividida={(q) => !!divididaEm(q)} escondida={f >= fimFala} y={1560} contorno />

        {modo === "previa" ? (
          <>
            {janelas.filter((j) => j.ini > 0).map(({ id, ini }) => <Sequence key={id} from={Math.max(0, ini - 3)} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.2} /></Sequence>)}
            <Sequence from={s(47.1)} durationInFrames={fim - s(47.1)}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.4} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
