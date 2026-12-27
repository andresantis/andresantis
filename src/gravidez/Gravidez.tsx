import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";
import { FONTE } from "../marca";

// Anúncio de gravidez (André e Mariely): retrospectiva 2021 -> 2026 e a virada para a barriga e o ultrassom em vídeo.
// Pensado para a música "Perfect" (Ed Sheeran, ~63 BPM): cada corte cai numa batida (1 batida = 0,952 s).
// A música é colocada no Instagram na hora de postar; o arquivo sai sem som.
const SERIFA = "Instrument Serif";
loadFont({ family: SERIFA, url: staticFile("fontes/InstrumentSerif-Italic.woff2"), style: "italic", weight: "400" });

const BATIDA = (30 * 60) / 63; // quadros por batida
const FUNDE = 12; // quadros de fusão entre uma cena e a próxima

type Cena = { img?: string; pos?: string; video?: string; ano?: string; texto: string; batidas: number; tipo?: "foto" | "preto" | "ultrassom" | "tela" };
const CENAS: Cena[] = [
  { img: "p_praia.jpg", pos: "72% 50%", ano: "2021", texto: "2021. Foi aqui que\ntudo começou.", batidas: 4 },
  { img: "p_natal21.jpg", ano: "2021", texto: "Natal em família,\ncom nossos cachorros", batidas: 3 },
  { img: "p_barcelona.jpg", ano: "2023", texto: "O mundo ficou\npequeno pra nós", batidas: 3 },
  { img: "p_piscina.jpg", texto: "Lado a lado,\nsempre", batidas: 3 },
  { img: "p_disney.jpg", ano: "2024", texto: "Colecionando\nmomentos", batidas: 3 },
  { img: "p_casamento.jpg", ano: "2025", texto: "Nos tornamos um só", batidas: 4 },
  { img: "p_cachorros.jpg", ano: "2025", texto: "O dia mais lindo\ndas nossas vidas", batidas: 3 },
  { video: "fogos.mp4", ano: "2026", texto: "2026 chegou…", batidas: 3 },
  { img: "p_barco.jpg", ano: "2026", texto: "Vivendo cada\nmomento juntos", batidas: 3 },
  { video: "europa.mp4", ano: "2026", texto: "Mais um sonho\nrealizado", batidas: 3 },
  { video: "umano.mp4", ano: "2026", texto: "1 ano de casados", batidas: 3 },
  { video: "italia.mp4", ano: "2026", texto: "Te amo cada\ndia mais", batidas: 3 },
  { video: "barriga.mp4", tipo: "tela", texto: "E agora, o nosso\nmaior presente…", batidas: 4 },
  { video: "us2d.mp4", texto: "Estamos grávidos.", batidas: 4 },
  { video: "us3d.mp4", texto: "Nosso bebê\nestá a caminho.", batidas: 6 },
  { video: "reacao.mp4", tipo: "tela", texto: "", batidas: 4 },
  { video: "barriga2.mp4", tipo: "tela", texto: "", batidas: 3 },
  { video: "barriga3.mp4", tipo: "tela", texto: "", batidas: 4 },
  { img: "p_natal26.jpg", ano: "2026", texto: "2027 vai ser o ano mais\nlindo das nossas vidas", batidas: 7 },
];
const SEGURA = 45; // 1,5 s a mais na última cena
const inicios: number[] = [];
let acc = 0;
for (const c of CENAS) { inicios.push(Math.round(acc * BATIDA)); acc += c.batidas; }
const FIM_BATIDAS = Math.round(acc * BATIDA);
export const duracaoGravidez = FIM_BATIDAS + SEGURA;

const suave = Easing.bezier(0.33, 0, 0.2, 1);

const Ano: React.FC<{ ano: string }> = ({ ano }) => (
  <div style={{ position: "absolute", top: 230, left: 0, width: 1080, display: "flex", justifyContent: "center" }}>
    <span style={{ fontFamily: FONTE, fontWeight: 700, fontSize: 38, color: "#fff", background: "rgba(20,20,22,0.72)", padding: "10px 30px", borderRadius: 999, letterSpacing: "0.02em" }}>{ano}</span>
  </div>
);

const Texto: React.FC<{ texto: string; dur: number; y: number; fundo?: boolean; tam?: number }> = ({ texto, dur, y, fundo = true, tam = 66 }) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [8, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: suave });
  const sai = interpolate(f, [dur - 4, dur + FUNDE - 2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: y, left: 90, width: 900, display: "flex", justifyContent: "center", opacity: ent * sai, transform: `translateY(${(1 - ent) * 18}px)` }}>
      <div style={{ fontFamily: SERIFA, fontStyle: "italic", fontSize: tam, lineHeight: 1.12, color: "#fff", textAlign: "center", whiteSpace: "pre-line", maxWidth: 900,
        background: fundo ? "rgba(20,20,22,0.62)" : undefined, padding: fundo ? "16px 38px 20px" : 0, borderRadius: 26, textShadow: fundo ? undefined : "0 2px 20px rgba(0,0,0,0.6)" }}>
        {texto}
      </div>
    </div>
  );
};

const Midia: React.FC<{ c: Cena; style: React.CSSProperties }> = ({ c, style }) =>
  c.video ? <OffthreadVideo src={staticFile(`gravidez/${c.video}`)} muted style={style} /> : <Img src={staticFile(`gravidez/${c.img}`)} style={style} />;

const CenaFoto: React.FC<{ c: Cena; dur: number; i: number }> = ({ c, dur, i }) => {
  const f = useCurrentFrame();
  const total = dur + FUNDE;
  const op = interpolate(f, [0, FUNDE], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // movimento lento (Ken Burns), alternando aproximar e afastar
  const z = interpolate(f, [0, total], i % 2 ? [1.08, 1.0] : [1.0, 1.08]);
  return (
    <AbsoluteFill style={{ opacity: op, backgroundColor: "#000" }}>
      <Midia c={c} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(46px) brightness(0.55)", transform: "scale(1.25)" }} />
      <div style={{ position: "absolute", left: 80, top: 330, width: 920, height: 1080, borderRadius: 30, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.55)" }}>
        <Midia c={c} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: c.pos ?? "50% 50%", transform: `scale(${z})`, transformOrigin: c.pos ?? "50% 50%" }} />
      </div>
      {c.ano ? <Ano ano={c.ano} /> : null}
      <Texto texto={c.texto} dur={dur} y={1450} />
    </AbsoluteFill>
  );
};

// vídeo em tela cheia (barriga, reação), com um degradê para o texto
const CenaTela: React.FC<{ c: Cena; dur: number }> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, FUNDE], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: op }}>
      <Midia c={c} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
      {c.texto ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)" }} /> : null}
      {c.texto ? <Texto texto={c.texto} dur={dur} y={1380} fundo={false} tam={78} /> : null}
    </AbsoluteFill>
  );
};

const CenaPreta: React.FC<{ c: Cena; dur: number }> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, FUNDE + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: op }}>
      <Texto texto={c.texto} dur={dur} y={860} fundo={false} tam={78} />
    </AbsoluteFill>
  );
};

const CenaUltrassom: React.FC<{ c: Cena; dur: number; batimento: boolean }> = ({ c, dur, batimento }) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, FUNDE], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // batimento: pulso suave a cada batida da música
  const fase = (f % BATIDA) / BATIDA;
  const pulso = batimento ? 1 + 0.025 * Math.exp(-fase * 6) : interpolate(f, [0, dur], [1, 1.05]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: op }}>
      <div style={{ position: "absolute", left: 40, top: 560, width: 1000, height: 620, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pulso})` }}>
        <Img src={staticFile(`gravidez/${c.img}`)} style={{ maxWidth: "100%", maxHeight: "100%", borderRadius: 18 }} />
      </div>
      <Texto texto={c.texto} dur={dur} y={1300} fundo={false} tam={80} />
    </AbsoluteFill>
  );
};

export const Gravidez: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    {CENAS.map((c, i) => {
      const de = inicios[i];
      const dur = (i + 1 < CENAS.length ? inicios[i + 1] : duracaoGravidez) - de;
      const ultima = i === CENAS.length - 1;
      return (
        <Sequence key={i} from={de} durationInFrames={dur + (ultima ? 0 : FUNDE)}>
          {c.tipo === "preto" ? <CenaPreta c={c} dur={dur} />
            : c.tipo === "tela" ? <CenaTela c={c} dur={dur} />
            : c.tipo === "ultrassom" ? <CenaUltrassom c={c} dur={dur} batimento={i === 17} />
            : <CenaFoto c={c} dur={ultima ? dur + 100 : dur} i={i} />}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
