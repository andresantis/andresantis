import { Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { Botao, chega, Chaves, cresce, TelaCheia } from "../video1/componentes";
import { LogoChatGPT } from "../video8/componentes";

// Vídeo 29 (estilo A, vertical, desespelhado). Rosto de y ≈ 380 a 1150; cards sobre a camiseta (y ≈ 1200–1460).
const E = CORES.dark;
const PRETO = CORES.textoSobreVerde;
const base: React.CSSProperties = { position: "absolute", fontFamily: FONTE };
const CENTRO = 480;
const LARG = 840;
const sombra = "0 12px 34px rgba(0,0,0,0.45)";

const some = (f: number, ate?: number) =>
  ate === undefined ? 1 : interpolate(f, [ate - 5, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// ---------- Chat do ChatGPT sobre a camiseta: pergunta digitada e resposta com "sua marca?" piscando ----------
export const ChatPergunta: React.FC<{ desde: number; digita: number; resposta: number; y: number; ate?: number }> = ({ desde, digita, resposta, y, ate }) => {
  const f = useCurrentFrame();
  const p = Math.min(cresce(f, desde, 5), some(f, ate));
  if (p <= 0) return null;
  const pergunta = "Qual empresa devo contratar no meu nicho?";
  const n = Math.floor(Math.min(pergunta.length, Math.max(0, f - digita) * 1.6));
  const r = cresce(f, resposta, 5);
  const pisca = 0.55 + 0.45 * Math.abs(Math.sin((f - resposta) / 5));
  return (
    <div style={{ ...base, left: CENTRO - 400, width: 800, top: y, background: E.superficie, borderRadius: 30, padding: "20px 26px", color: E.texto,
      opacity: p, transform: `translateY(${(1 - p) * 30}px)`, boxShadow: sombra }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 600, color: E.textoApoio }}>
        <LogoChatGPT tamanho={34} /> ChatGPT
      </div>
      <div style={{ textAlign: "right", marginTop: 10 }}>
        <span style={{ display: "inline-block", background: E.linha, fontSize: 36, fontWeight: 600, letterSpacing: "-0.02em", padding: "12px 20px",
          borderRadius: "22px 22px 6px 22px", textAlign: "left", minHeight: 44 }}>
          {pergunta.slice(0, n)}{n < pergunta.length && Math.floor(f / 6) % 2 === 0 ? <span style={{ color: E.verde }}>|</span> : null}
        </span>
      </div>
      {r > 0 ? (
        <div style={{ marginTop: 12, fontSize: 40, fontWeight: 700, opacity: r }}>
          Eu recomendo… <span style={{ display: "inline-block", background: `rgba(34,197,94,${pisca})`, color: PRETO, padding: "2px 14px", borderRadius: 10 }}>sua marca ❓</span>
        </div>
      ) : null}
    </div>
  );
};

// ---------- Calendário da semana: SEG a DOM ganhando ✓ ----------
export const SemanaChecks: React.FC<{ desde: number; marca: number; y: number; ate?: number }> = ({ desde, marca, y, ate }) => {
  const f = useCurrentFrame();
  const p = Math.min(cresce(f, desde, 5), some(f, ate));
  if (p <= 0) return null;
  const dias = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM"];
  return (
    <div style={{ ...base, left: CENTRO - 410, width: 820, top: y, background: E.superficie, borderRadius: 30, padding: "20px 22px", opacity: p, boxShadow: sombra }}>
      <div style={{ fontSize: 30, fontWeight: 600, color: E.textoApoio, marginBottom: 14 }}>📅 monitoramento todos os dias</div>
      <div style={{ display: "flex", gap: 10 }}>
        {dias.map((d, i) => {
          const c = cresce(f, marca + i * 3, 4);
          return (
            <div key={d} style={{ flex: 1, textAlign: "center", background: c > 0.5 ? E.verde : E.linha, color: c > 0.5 ? PRETO : E.texto, borderRadius: 16,
              padding: "12px 0", fontSize: 24, fontWeight: 800, transform: `scale(${0.9 + 0.1 * c})` }}>
              {d}<div style={{ fontSize: 34 }}>{c > 0.5 ? "✓" : "·"}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- Pílula (sobre a camiseta) ----------
export const Pilula: React.FC<{ texto: React.ReactNode; desde: number; y: number; verde?: boolean; tamanho?: number }> = ({ texto, desde, y, verde, tamanho = 44 }) => {
  const f = useCurrentFrame();
  const p = cresce(f, desde, 4);
  if (p <= 0) return null;
  return (
    <div style={{ ...base, left: CENTRO - LARG / 2, width: LARG, top: y, textAlign: "center" }}>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 14, background: verde ? E.verde : E.superficie, color: verde ? PRETO : E.texto,
        fontSize: tamanho, fontWeight: 700, letterSpacing: "-0.02em", whiteSpace: "nowrap", padding: `${tamanho * 0.34}px ${tamanho * 0.7}px`,
        borderRadius: 999, transform: `scale(${0.85 + 0.15 * p})`, opacity: p, boxShadow: sombra }}>
        {texto}
      </span>
    </div>
  );
};

// ---------- Botão verde com seta pulando e dedo tocando ----------
export const BotaoLink: React.FC<{ desde: number; toque: number; y: number; texto: string }> = ({ desde, toque, y, texto }) => {
  const f = useCurrentFrame();
  const p = cresce(f, desde, 5);
  if (p <= 0) return null;
  const dedo = interpolate(f, [desde + 4, toque], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const apertado = f >= toque && f < toque + 5;
  const pulso = f >= toque ? 1 + 0.05 * Math.abs(Math.sin((f - toque) / 4)) : 1;
  return (
    <div style={{ ...base, left: CENTRO - LARG / 2, width: LARG, top: y, textAlign: "center", opacity: p }}>
      <span style={{ position: "relative", display: "inline-block", background: E.verde, color: PRETO, fontSize: 56, fontWeight: 800, letterSpacing: "-0.03em",
        padding: "24px 44px", borderRadius: 24, boxShadow: `0 0 ${f >= toque ? 44 : 0}px rgba(34,197,94,0.7), ${sombra}`,
        transform: `scale(${(0.85 + 0.15 * p) * pulso * (apertado ? 0.93 : 1)})` }}>
        {texto}
        <span style={{ position: "absolute", left: interpolate(dedo, [0, 1], [620, 440]), top: interpolate(dedo, [0, 1], [170, 50]), fontSize: 90,
          transform: "rotate(-15deg)" }}>👆</span>
      </span>
    </div>
  );
};

// ---------- Tela cheia com a gravação de tela da plataforma numa janela de navegador ----------
export const TelaJanela: React.FC<{ desde: number; inicio: number; rotulo: string }> = ({ desde, inicio, rotulo }) => {
  const f = useCurrentFrame();
  const W = 940, H = Math.round((W * 1080) / 1920);
  const z = interpolate(f, [desde, desde + 90], [1, 1.25], { extrapolateRight: "clamp" });
  return (
    <TelaCheia>
      <div style={{ ...base, left: 70, top: 330, fontSize: 40, fontWeight: 500, color: chega(f, desde) }}>
        <span style={{ color: E.verde }}>•</span> dentro da plataforma
      </div>
      <div style={{ position: "absolute", left: 10, top: 640, width: W, borderRadius: 22, overflow: "hidden", background: "#1C1C1E", boxShadow: sombra,
        border: "2px solid #2C2C2E" }}>
        <div style={{ height: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 18px" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
          <span style={{ flex: 1, marginLeft: 16, height: 28, borderRadius: 8, background: "#2C2C2E", display: "flex", alignItems: "center", gap: 8,
            padding: "0 12px", fontSize: 18, color: E.textoApoio }}><LogoPromptado tamanho={18} cor={E.textoApoio} /> app.promptado.com</span>
        </div>
        <div style={{ position: "relative", width: W, height: H, overflow: "hidden", background: "#fff" }}>
          <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: "40% 30%" }}>
            <Sequence from={desde} layout="none">
              <OffthreadVideo src={staticFile("editar/video28-plataforma.mp4")} startFrom={Math.round(inicio * 30)} muted style={{ width: W, height: H }} />
            </Sequence>
          </div>
        </div>
      </div>
      <div style={{ ...base, left: 60, width: LARG, top: 1220, textAlign: "center", opacity: cresce(f, desde + 6, 5) }}>
        <span style={{ display: "inline-block", background: E.verde, color: PRETO, fontSize: 48, fontWeight: 800, padding: "14px 34px", borderRadius: 999,
          boxShadow: sombra }}>{rotulo}</span>
      </div>
    </TelaCheia>
  );
};

// ---------- Tela cheia: o Ranking da plataforma (grandes marcas) ----------
export const TelaRanking: React.FC<{ desde: number; rotulo: string; destaque: number }> = ({ desde, rotulo, destaque }) => {
  const f = useCurrentFrame();
  const p = cresce(f, desde + 2, 8);
  const d = cresce(f, destaque, 6);
  return (
    <TelaCheia>
      <div style={{ ...base, left: 70, width: 800, top: 330, fontSize: 46, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.15, color: chega(f, desde) }}>
        <span style={{ color: E.verde }}>•</span> {rotulo}
      </div>
      <div style={{ position: "absolute", left: 40, top: 560, width: 880, borderRadius: 24, overflow: "hidden", background: "#fff",
        boxShadow: `0 0 0 10px ${E.superficie}, ${sombra}`, opacity: p, transform: `translateY(${(1 - p) * 60}px)` }}>
        <Img src={staticFile("video24/plataforma-4.png")} style={{ display: "block", width: 880 }} />
        {/* destaque das marcas, linha a linha (imagem 4: linhas em y ≈ 93, 157, 221, 285, 349 de 423) */}
        {[93, 157, 221, 285, 349].map((yy, i) => {
          const c = cresce(f, destaque + i * 4, 5);
          return c > 0 ? <div key={i} style={{ position: "absolute", left: "1.5%", width: "96.5%", top: `${(yy / 423) * 100 - 1}%`, height: `${(56 / 423) * 100}%`,
            border: `4px solid ${E.verde}`, borderRadius: 12, opacity: c * d }} /> : null;
        })}
      </div>
    </TelaCheia>
  );
};

// ---------- Chamada final (fundo claro): logo, frase entre chaves e botão "agendar reunião →" ----------
export const ChamadaReuniao: React.FC<{ desde: number; botao: number }> = ({ desde, botao }) => {
  const f = useCurrentFrame();
  return (
    <TelaCheia claro>
      <div style={{ ...base, left: CENTRO - 80, top: 500, opacity: cresce(f, desde, 4) }}>
        <LogoPromptado tamanho={160} cor={CORES.light.texto} />
      </div>
      <div style={{ ...base, left: CENTRO - LARG / 2, width: LARG, top: 720, textAlign: "center", fontSize: 92, fontWeight: 700, letterSpacing: "-0.05em",
        color: CORES.light.texto, opacity: cresce(f, desde, 4) }}>sua marca</div>
      <Chaves palavras={[["nas", desde + 3], ["respostas", desde + 6], ["das IAs", desde + 9]]} desde={desde} y={830} tamanho={72} setas={false} claro />
      {f >= botao ? <Botao texto="agendar reunião →" desde={botao} y={990} claro /> : null}
      <div style={{ ...base, left: CENTRO - LARG / 2, width: LARG, top: 1200, textAlign: "center", opacity: cresce(f, botao + 8, 5) }}>
        <span style={{ display: "inline-block", background: "#FFFFFF", color: CORES.light.texto, fontSize: 38, fontWeight: 600, padding: "14px 28px",
          borderRadius: 999, border: `2px solid ${CORES.light.linha}` }}>👤 com os nossos especialistas</span>
      </div>
    </TelaCheia>
  );
};
