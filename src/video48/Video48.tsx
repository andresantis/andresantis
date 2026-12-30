import { AbsoluteFill, Audio, Freeze, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { FONTE } from "../marca";
import { Camera, FonteVideo } from "../video1/Camera";
import { Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { vida } from "../video37/componentes";
import { CONDENSADA } from "../ref8/componentes";
import config from "../../edicao/video48/config.json";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 48 (Reels): paródia de lançamento "Airplane Mode Club", gravado no dia da viagem.
// Lifestyle: legenda embaixo, palavra a palavra, com a palavra falada em amarelo (pedido no roteiro).
// Peças: revelação do clube com o botão do modo avião ligando, zooms rápidos, e "FUI." no fim.
const s = (t: number) => Math.round(t * 30); // segundos do vídeo editado -> quadros
const SEGURA = 60;
export const duracaoVideo48 = linha.duracaoQuadros + SEGURA;
const AMARELO = "#FFD60A";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const contorno: React.CSSProperties = { WebkitTextStroke: "9px rgba(10,10,12,0.95)", paintOrder: "stroke fill" };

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
const zoomEm = (f: number) => { const t = trechoEm(f); return (config.zooms as Zoom[]).find((z) => z.de <= t && t < z.ate); };

// ---------- Legenda palavra a palavra (até 3 palavras na linha, a falada em amarelo) ----------
type Bloco = { de: number; ate: number; ws: { de: number; w: string }[] };
const blocos = (p: Palavra[], total: number): Bloco[] => {
  const out: Bloco[] = [];
  p.forEach(([t, w], i) => {
    const ult = out[out.length - 1];
    const ant = i > 0 ? p[i - 1][1] : "";
    const quebra = !ult || ult.ws.length >= 3 || /[.,?!]$/.test(ant) || s(t) - ult.ws[ult.ws.length - 1].de > 18;
    if (quebra) out.push({ de: s(t), ate: 0, ws: [{ de: s(t), w }] });
    else ult.ws.push({ de: s(t), w });
  });
  out.forEach((b, i) => { b.ate = i + 1 < out.length ? out[i + 1].de : Math.min(total, b.ws[b.ws.length - 1].de + 24); });
  return out;
};

const Legenda: React.FC<{ bl: Bloco[]; escondida: boolean }> = ({ bl, escondida }) => {
  const f = useCurrentFrame();
  if (escondida) return null;
  const b = bl.find((x) => f >= x.de && f < x.ate);
  if (!b) return null;
  const pop = interpolate(f - b.de, [0, 4], [0.9, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 50, width: 980, top: 1480, textAlign: "center", fontFamily: FONTE, fontSize: 74, fontWeight: 850,
      letterSpacing: "-0.04em", lineHeight: 1.05, transform: `scale(${pop})` }}>
      {b.ws.map((x, i) => {
        const ativa = f >= x.de && (i + 1 >= b.ws.length || f < b.ws[i + 1].de);
        return (
          <span key={i} style={{ color: ativa ? AMARELO : "#fff", ...contorno, display: "inline-block", marginRight: 18,
            transform: ativa ? "scale(1.06)" : undefined, opacity: f >= x.de ? 1 : 0.0 }}>{x.w.replace(/[,]$/, "")}</span>
        );
      })}
    </div>
  );
};


// ---------- Imagens de referência (fotos do Unsplash em public/video48, ver CREDITOS.txt) ----------
// Cartão na parte de cima, com X vermelho no que ele recusa.
type Foto = { img: string; de: number; ate: number; nao?: boolean };
const FOTOS: Foto[] = [
  { img: "aviao", de: 12.9, ate: 14.3 },
  { img: "reuniao", de: 30.7, ate: 32.2, nao: true },
  { img: "networking", de: 32.2, ate: 33.5, nao: true },
  { img: "call", de: 33.5, ate: 35.0, nao: true },
  { img: "ia", de: 43.7, ate: 46.2 },
  { img: "promptado", de: 46.2, ate: 47.7 },
  { img: "futebol", de: 54.8, ate: 56.6 },
  { img: "audio", de: 57.5, ate: 58.7, nao: true },
  { img: "cafe", de: 59.6, ate: 61.2, nao: true },
  { img: "dinheiro", de: 65.0, ate: 67.5 },
  { img: "praia", de: 79.8, ate: 81.3 },
  { img: "prainha", de: 88.5, ate: 92.0 },
];

const BalaoAudio: React.FC = () => (
  <div style={{ width: "100%", height: "100%", background: "#0B141A", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 22, background: "#005C4B", borderRadius: 30, padding: "26px 34px", width: 620 }}>
      <svg width={54} height={54} viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#E9EDEF" /></svg>
      <div style={{ display: "flex", alignItems: "center", gap: 6, flex: 1 }}>
        {[10, 22, 34, 18, 40, 28, 14, 36, 24, 44, 20, 30, 12, 26, 38, 16, 32, 22, 12, 28].map((h, i) => (
          <div key={i} style={{ width: 9, height: h, borderRadius: 5, background: "#B6C2C7" }} />
        ))}
      </div>
      <div style={{ fontFamily: FONTE, fontSize: 32, color: "#B6C2C7" }}>0:03</div>
    </div>
  </div>
);

const CartaoPromptado: React.FC = () => (
  <div style={{ width: "100%", height: "100%", background: "#0C0C0E", display: "flex", alignItems: "center", justifyContent: "center", gap: 24,
    fontFamily: FONTE, fontSize: 96, fontWeight: 800, letterSpacing: "-0.05em", color: "#fff" }}>
    <LogoPromptado tamanho={110} cor="#fff" /> Promptado
  </div>
);

const Fotos: React.FC = () => {
  const f = useCurrentFrame();
  const i = FOTOS.findIndex((x) => f >= s(x.de) && f < s(x.ate));
  if (i < 0) return null;
  const x = FOTOS[i];
  const de = s(x.de), ate = s(x.ate);
  const p = interpolate(f, [de, de + 6], [0, 1], { ...clamp, easing: (q) => 1 - (1 - q) ** 3 });
  const sai = interpolate(f, [ate - 4, ate], [1, 0], clamp);
  const giro = i % 2 ? 3 : -3;
  const lento = interpolate(f, [de, ate], [1.0, 1.08], clamp);
  const xis = interpolate(f, [de + 8, de + 14], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 210, display: "flex", justifyContent: "center", opacity: sai }}>
      <div style={{ position: "relative", width: 800, height: 520, borderRadius: 30, overflow: "hidden", border: "10px solid #fff",
        boxShadow: "0 30px 70px rgba(0,0,0,0.5)", transform: `rotate(${giro * p}deg) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 2) }}>
        {x.img === "audio" ? <BalaoAudio /> : x.img === "promptado" ? <CartaoPromptado /> : (
          <Img src={staticFile(`video48/${x.img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${lento})` }} />
        )}
        {x.nao && xis > 0 ? (
          <svg width={800} height={520} viewBox="0 0 800 520" style={{ position: "absolute", left: 0, top: 0 }}>
            <line x1={230} y1={90} x2={230 + 340 * xis} y2={90 + 340 * xis} stroke="#FF2D2D" strokeWidth={38} strokeLinecap="round" />
            {xis > 0.5 ? <line x1={570} y1={90} x2={570 - 340 * (xis - 0.5) * 2} y2={90 + 340 * (xis - 0.5) * 2} stroke="#FF2D2D" strokeWidth={38} strokeLinecap="round" /> : null}
          </svg>
        ) : null}
      </div>
    </div>
  );
};

// Botão do modo avião (estilo celular), ligando.
const Aviao: React.FC<{ tamanho: number; cor: string }> = ({ tamanho, cor }) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 24 24"><path fill={cor} d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" /></svg>
);
const BotaoModoAviao: React.FC<{ liga: number; escala?: number }> = ({ liga, escala = 1 }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [liga, liga + 7], [0, 1], clamp);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 26, background: "rgba(28,28,30,0.92)", borderRadius: 34, padding: "22px 30px",
      boxShadow: "0 20px 50px rgba(0,0,0,0.45)", transform: `scale(${escala})`, fontFamily: FONTE }}>
      <div style={{ width: 72, height: 72, borderRadius: 18, background: t > 0.5 ? "#FF9F0A" : "#3A3A3C", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Aviao tamanho={48} cor="#fff" />
      </div>
      <div style={{ fontSize: 46, fontWeight: 600, color: "#fff", letterSpacing: "-0.02em" }}>Modo Avião</div>
      <div style={{ width: 110, height: 66, borderRadius: 999, background: t > 0.5 ? "#34C759" : "#48484A", position: "relative", marginLeft: 14 }}>
        <div style={{ position: "absolute", top: 5, left: 5 + 44 * t, width: 56, height: 56, borderRadius: 999, background: "#fff", boxShadow: "0 3px 8px rgba(0,0,0,0.3)" }} />
      </div>
    </div>
  );
};

// Revelação: "Airplane Mode Club" grande, com o botão ligando.
const Revelacao: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const p = vida(f, de);
  const sai = interpolate(f, [ate - 6, ate], [1, 0], clamp);
  const linhas: [string, number][] = [["AIRPLANE", s(28.76)], ["MODE", s(29.46)], ["CLUB", s(29.72)]];
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.55 * Math.min(1, p * 2) * sai})`, alignItems: "center", justifyContent: "center", opacity: sai }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -120 }}>
        {linhas.map(([l, t]) => {
          const q = vida(f, t);
          return (
            <div key={l} style={{ fontFamily: CONDENSADA, fontSize: 220, lineHeight: 0.98, color: l === "CLUB" ? AMARELO : "#fff", ...contorno,
              opacity: f >= t ? Math.min(1, q * 3) : 0, transform: `scale(${f >= t ? 1.25 - 0.25 * Math.min(1, q * 1.5) : 1})` }}>{l}</div>
          );
        })}
        <div style={{ marginTop: 50, opacity: Math.min(1, vida(f, s(30.0)) * 2) }}><BotaoModoAviao liga={s(30.3)} /></div>
      </div>
    </AbsoluteFill>
  );
};

// "Tô desligando": o botão aparece no topo e liga.
const Desligando: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  if (f < de || f >= ate) return null;
  const p = vida(f, de);
  const sai = interpolate(f, [ate - 6, ate], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top: 230, display: "flex", justifyContent: "center", opacity: Math.min(1, p * 2) * sai,
      transform: `translateY(${(1 - p) * -30}px)` }}>
      <BotaoModoAviao liga={de + 10} escala={0.9} />
    </div>
  );
};

// Fim: "FUI." grande, com o nome do clube.
const Fui: React.FC<{ de: number }> = ({ de }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = vida(f, de);
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.6 * Math.min(1, p * 2)})`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: Math.min(1, p * 2), transform: `scale(${0.85 + 0.15 * p})` }}>
        <div style={{ fontFamily: CONDENSADA, fontSize: 330, lineHeight: 1, color: AMARELO, ...contorno }}>FUI.</div>
        <div style={{ marginTop: 20, display: "inline-flex", alignItems: "center", gap: 18, fontFamily: FONTE, fontSize: 54, fontWeight: 800, color: "#fff", letterSpacing: "-0.04em" }}>
          <Aviao tamanho={58} cor="#fff" /> Airplane Mode Club
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Video48: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + SEGURA;
  const bl = blocos(legendas as Palavra[], fimFala);
  const z = zoomEm(f);
  const revDe = s(28.6), revAte = s(31.2);
  const camEstilo: React.CSSProperties | undefined = z ? { transform: `scale(${z.escala})`, transformOrigin: `${z.origem[0]}px ${z.origem[1]}px` } : undefined;
  return (
    <FonteVideo.Provider value={{ video: "editar/video48.mp4", mascaras: "", mascarasInv: "", zoom: false }}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <AbsoluteFill style={camEstilo}>
            {f >= fimFala ? (
              <Freeze frame={fimFala - 1}><Camera trechos={trechos} volume={0} glitch={[]} palavraAtiva={() => false} palavra={null} /></Freeze>
            ) : <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />}
          </AbsoluteFill>
        ) : null}

        <Fotos />
        <Revelacao de={revDe} ate={revAte} />
        <Desligando de={s(86.3)} ate={s(88.3)} />
        <Legenda bl={bl} escondida={(f >= revDe && f < revAte) || f >= fimFala} />
        <Fui de={fimFala} />

        {modo === "previa" ? (
          <>
            <Sequence from={revDe - 3} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.25} /></Sequence>
            {FOTOS.map((x) => <Sequence key={x.img} from={s(x.de) - 2} durationInFrames={30}><Audio src={staticFile("sons/subida.wav")} volume={0.12} /></Sequence>)}
            <Sequence from={s(86.3)} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.2} /></Sequence>
            <Sequence from={fimFala - 10} durationInFrames={fim - fimFala + 10}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.4} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
