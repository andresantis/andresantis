import { AbsoluteFill, Audio, Freeze, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONTE } from "../marca";
import { Camera, FonteVideo } from "../video1/Camera";
import { Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { PRETO, VERDE, vida } from "../video37/componentes";
import { CONDENSADA, gruposR8, Impacto, LegendaR8, MetadeCima } from "../ref8/componentes";
import config from "../../edicao/video49/config.json";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 49 (SF Leilões): duplex no Guarujá arrematado na venda direta da Caixa.
// Estilo padrão "Promptado" com a Referência 8: tela dividida com as fotos do apartamento (public/video49)
// e placas com os números que o André fala; no fim, cartão da SF Leilões.
const s = (t: number) => Math.round(t * 30); // segundos do vídeo editado -> quadros
const SEGURA = 36;
export const duracaoVideo49 = linha.duracaoQuadros + SEGURA;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ESCURO = "#0C0C0E";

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

// Foto do apartamento ocupando a metade de cima, com zoom lento.
const Foto: React.FC<{ img: string; de: number; dur: number; pos?: string }> = ({ img, de, dur, pos = "50% 50%" }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [de, de + dur], [1.0, 1.1], clamp);
  return <Img src={staticFile(`video49/${img}.jpg`)} style={{ position: "absolute", inset: 0, width: 1080, height: 960, objectFit: "cover", objectPosition: pos, transform: `scale(${z})`, transformOrigin: pos }} />;
};

// Placa com um número: etiqueta pequena + valor grande em verde.
const Placa: React.FC<{ de: number; rotulo: string; valor?: string; top: number; giro?: number }> = ({ de, rotulo, valor, top, giro = -2 }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = vida(f, de);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(12,12,14,0.9)", borderRadius: 28, padding: valor ? "18px 44px 22px" : "22px 40px", textAlign: "center",
        boxShadow: "0 20px 50px rgba(0,0,0,0.45)", transform: `rotate(${giro}deg) scale(${0.8 + 0.2 * p})`, opacity: Math.min(1, p * 2), border: `4px solid ${VERDE}` }}>
        <div style={{ fontFamily: FONTE, fontSize: valor ? 38 : 64, fontWeight: 800, letterSpacing: valor ? "0.02em" : "-0.03em", color: "#fff", textTransform: "uppercase" }}>{rotulo}</div>
        {valor ? <div style={{ fontFamily: CONDENSADA, fontSize: 130, lineHeight: 1.02, color: VERDE }}>{valor}</div> : null}
      </div>
    </div>
  );
};

const Pilula: React.FC<{ de: number; texto: string; top: number }> = ({ de, texto, top }) => {
  const f = useCurrentFrame();
  if (f < de) return null;
  const p = vida(f, de);
  return (
    <div style={{ position: "absolute", left: 0, width: 1080, top, textAlign: "center", opacity: Math.min(1, p * 2), transform: `translateY(${(1 - p) * 20}px)` }}>
      <span style={{ display: "inline-block", background: "#fff", color: ESCURO, fontFamily: FONTE, fontSize: 40, fontWeight: 800, letterSpacing: "-0.02em",
        padding: "12px 30px", borderRadius: 999, boxShadow: "0 10px 30px rgba(0,0,0,0.35)" }}>{texto}</span>
    </div>
  );
};

// ---------- Peças da metade de cima ----------
const Gancho: React.FC<{ de: number; ate: number }> = ({ de, ate }) => (
  <MetadeCima fundo="#000">
    <Foto img="piscina" de={de} dur={ate - de} pos="50% 55%" />
    <Placa de={s(1.0)} rotulo="Entrada" valor="R$ 16.350" top={120} />
    <Placa de={s(7.7)} rotulo="Aluguel do fim de semana" valor="R$ 10.700" top={470} giro={2} />
  </MetadeCima>
);
const Arremate: React.FC<{ de: number; ate: number }> = ({ de, ate }) => (
  <MetadeCima fundo="#000">
    <Foto img="sala" de={de} dur={ate - de} pos="50% 45%" />
    <Placa de={s(17.5)} rotulo="Arrematação" valor="R$ 327.000" top={300} />
    <Pilula de={s(19.7)} texto="Leilão da Caixa · venda direta" top={620} />
  </MetadeCima>
);
const Comissao: React.FC<{ de: number; ate: number }> = ({ de, ate }) => (
  <MetadeCima fundo="#000">
    <Foto img="varanda" de={de} dur={ate - de} pos="50% 40%" />
    <Placa de={s(22.4)} rotulo="Sem comissão de leiloeiro" top={400} />
  </MetadeCima>
);
const Parcela: React.FC = () => {
  const f = useCurrentFrame();
  const p = vida(f, s(28.6));
  return (
    <MetadeCima>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 180, textAlign: "center", fontFamily: FONTE, color: ESCURO }}>
        <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: "0.02em", color: "#6B6B76", textTransform: "uppercase" }}>Parcela</div>
        <div style={{ fontFamily: CONDENSADA, fontSize: 230, lineHeight: 1, color: "#16A34A", opacity: f >= s(28.6) ? Math.min(1, p * 2) : 0.15,
          transform: `scale(${f >= s(28.6) ? 0.85 + 0.15 * p : 0.85})` }}>R$ 3.200</div>
        <div style={{ marginTop: 10, fontSize: 52, fontWeight: 700, letterSpacing: "-0.03em" }}>por mês · financiamento bancário</div>
      </div>
    </MetadeCima>
  );
};
const Aluguel: React.FC<{ de: number; ate: number }> = ({ de, ate }) => (
  <MetadeCima fundo="#000">
    <Foto img="churrasqueira" de={de} dur={ate - de} pos="60% 50%" />
    <Placa de={s(32.8)} rotulo="1 fim de semana" valor="R$ 10.700" top={140} />
    <Placa de={s(33.9)} rotulo="= mais de 3 parcelas" top={560} giro={2} />
  </MetadeCima>
);
// "Um exemplo está aqui": as quatro fotos passam rápido.
const TOUR: [string, string][] = [["piscina", "50% 55%"], ["sala", "50% 45%"], ["churrasqueira", "60% 50%"], ["varanda", "50% 40%"]];
const Tour: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const f = useCurrentFrame();
  const passo = Math.max(10, Math.floor((ate - de) / TOUR.length));
  const i = Math.min(TOUR.length - 1, Math.floor((f - de) / passo));
  const q = Math.min(1, (f - de - i * passo) / 5);
  return (
    <MetadeCima fundo="#000">
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1.08 - 0.08 * q})`, opacity: 0.5 + 0.5 * q }}>
        <Foto img={TOUR[i][0]} de={de + i * passo} dur={passo} pos={TOUR[i][1]} />
      </div>
      <Pilula de={de} texto="Duplex no Guarujá" top={60} />
    </MetadeCima>
  );
};
const CartaoSF: React.FC = () => {
  const f = useCurrentFrame();
  const c = vida(f, s(59.3));
  const pulso = 1 + 0.04 * Math.abs(Math.sin((f - s(59.3)) / 7));
  return (
    <MetadeCima fundo={ESCURO}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 200, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONTE, color: "#fff", textAlign: "center" }}>
        <div style={{ fontSize: 110, fontWeight: 850, letterSpacing: "-0.05em" }}>SF Leilões</div>
        <div style={{ marginTop: 14, fontSize: 46, fontWeight: 600, letterSpacing: "-0.02em", color: "rgba(255,255,255,0.8)" }}>assessoria em leilões imobiliários</div>
        <div style={{ marginTop: 50, opacity: f >= s(59.3) ? Math.min(1, c * 2) : 0, transform: `scale(${f >= s(59.3) ? pulso : 1})` }}>
          <span style={{ display: "inline-block", background: VERDE, color: PRETO, fontFamily: CONDENSADA, fontSize: 96, textTransform: "uppercase", padding: "8px 44px", borderRadius: 20 }}>
            entre em contato
          </span>
        </div>
      </div>
    </MetadeCima>
  );
};

export const Video49: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const fimFala = linha.duracaoQuadros;
  const fim = fimFala + SEGURA;
  const z = zoomEm(f);
  const d = divididaEm(f) ?? (f >= fimFala ? (config.divididas as Dividida[]).find((x) => x.print === "cta") : undefined);
  const grupos = gruposR8(legendas as Palavra[], fimFala);
  const janelas = (config.divididas as Dividida[]).map((x) => {
    const [ini, fimJ] = janela(x.de, x.ate);
    return { id: x.print, ini, fim: x.print === "cta" ? fim : fimJ };
  });
  const impactos: Impacto[] = [{ de: s(38.6), ate: s(39.9), antes: "não é só comprar barato", texto: "é comprar certo" }];
  const camEstilo: React.CSSProperties | undefined = d ? { transform: `translateY(${960 - d.y}px)` }
    : z ? { transform: `scale(${z.escala})`, transformOrigin: `${z.origem[0]}px ${z.origem[1]}px` } : undefined;
  const pecas: Record<string, (de: number, ate: number) => React.ReactNode> = {
    gancho: (de, ate) => <Gancho de={de} ate={ate} />,
    arremate: (de, ate) => <Arremate de={de} ate={ate} />,
    comissao: (de, ate) => <Comissao de={de} ate={ate} />,
    parcela: () => <Parcela />,
    aluguel: (de, ate) => <Aluguel de={de} ate={ate} />,
    tour: (de, ate) => <Tour de={de} ate={ate} />,
    cta: () => <CartaoSF />,
  };
  return (
    <FonteVideo.Provider value={{ video: "editar/video49.mp4", mascaras: "", mascarasInv: "", zoom: false }}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <AbsoluteFill style={camEstilo}>
            {f >= fimFala ? (
              <Freeze frame={fimFala - 1}><Camera trechos={trechos} volume={0} glitch={[]} palavraAtiva={() => false} palavra={null} /></Freeze>
            ) : <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />}
          </AbsoluteFill>
        ) : null}

        {janelas.map(({ id, ini, fim: fj }) => (f >= ini && f < fj ? <AbsoluteFill key={id}>{pecas[id](ini, fj)}</AbsoluteFill> : null))}

        <LegendaR8 grupos={grupos} impactos={impactos} dividida={(q) => !!divididaEm(q)} escondida={f >= fimFala} y={1580} contorno />

        {modo === "previa" ? (
          <>
            {janelas.filter((j) => j.ini > 0).map(({ id, ini }) => <Sequence key={id} from={Math.max(0, ini - 3)} durationInFrames={36}><Audio src={staticFile("sons/subida.wav")} volume={0.2} /></Sequence>)}
            <Sequence from={s(59.3)} durationInFrames={fim - s(59.3)}><Audio src={staticFile("sons/musiquinha.wav")} volume={0.4} /></Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
