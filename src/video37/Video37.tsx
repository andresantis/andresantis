import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo } from "../video1/Camera";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { LogoChatGPT } from "../video8/componentes";
import {
  CartaoPromptado, Emoji, Entre, Janela, JanelaPlataforma, LegendaD, LegendaE, Mao, montaGrupos, Notificacoes, Papel, Parte, Pilula, Placar,
  Polaroid, SERIFA, SiteRabisco, Traco, VERDE, VERDE_ESCURO, vida,
} from "./componentes";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 37 (Reels): estilo E "Prova na tela" (Ref 7) + peças do estilo D "Jornada" (Ref 6) no trecho do SEO.
// Rosto entre y ≈ 580 e 1330; parede escura em cima (janelas em y ≈ 200–560); legenda à esquerda sobre a camiseta.
const L = CORES.light;
const FONTE_VIDEO = { video: "editar/video37.mp4", mascaras: "", mascarasInv: "", zoom: false };
const SEGURA_NO_FIM = 15;
const Y = 205;
const CLOSE = { escala: 1.3, origem: "650px 1000px", desdeOriginal: 3000 }; // close no rosto a partir do trecho que começa no "Quer entender"
const trechos = linha.trechos as [number, number][];
export const duracaoVideo37 = () => linha.duracaoQuadros + SEGURA_NO_FIM;

const inicioDoClose = () => {
  let ini = 0;
  for (const [a, b] of trechos) {
    if (a >= CLOSE.desdeOriginal) return ini;
    ini += b - a;
  }
  return Infinity;
};

const CHAVES = new Set(["citassem", "matéria", "pesquisando", "seo", "padrão", "palavraschave", "problema", "repetir", "relevantes", "compreender", "oferece",
  "conta", "contratar", "promptado", "blogs", "análise", "automaticamente", "manualmente", "contínua", "presença", "blog"]);

const texto = (s: React.CSSProperties): React.CSSProperties => ({ fontFamily: FONTE, color: L.texto, letterSpacing: "-0.02em", ...s });

// ---------- Gancho: o chat de IA que não cita a empresa dele ----------
const ChatIA: React.FC<{ de: number; ate: number; respostas: number }> = ({ de, ate, respostas }) => {
  const f = useCurrentFrame();
  return (
    <Janela de={de} ate={ate} y={Y} titulo="ChatGPT" icone={<span style={{ background: "#1D1D1F", borderRadius: 8, padding: 4, display: "flex" }}><LogoChatGPT tamanho={20} /></span>}>
      <div style={{ padding: "20px 26px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        <span style={texto({ alignSelf: "flex-end", background: "#E9E9EE", borderRadius: 22, padding: "12px 22px", fontSize: 32, fontWeight: 600 })}>qual a melhor empresa pra contratar?</span>
        {["1. Concorrente A", "2. Concorrente B", "3. Concorrente C"].map((t, i) => {
          const q = respostas + i * 5;
          return f >= q ? <span key={t} style={texto({ fontSize: 32, fontWeight: 700, opacity: Math.min(1, vida(f, q) * 1.5) })}>{t}</span> : null;
        })}
      </div>
    </Janela>
  );
};

// ---------- A matéria ----------
const Materia: React.FC<{ de: number; ate: number }> = ({ de, ate }) => (
  <Janela de={de} ate={ate} y={Y} titulo="notícia">
    <div style={{ padding: "22px 30px 28px" }}>
      <div style={texto({ fontSize: 22, fontWeight: 700, color: VERDE_ESCURO, letterSpacing: "0.08em" })}>TECNOLOGIA</div>
      <div style={texto({ marginTop: 8, fontSize: 50, fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em" })}>
        Cada vez mais gente pesquisa <span style={{ fontFamily: SERIFA, fontStyle: "italic", fontWeight: 400, color: VERDE_ESCURO }}>direto na IA</span>
      </div>
      {[88, 72].map((w) => <div key={w} style={{ marginTop: 16, height: 14, width: `${w}%`, borderRadius: 7, background: "#E5E5EA" }} />)}
    </div>
  </Janela>
);

// ---------- Palavras-chave riscadas ----------
const PalavrasRiscadas: React.FC<{ de: number; ate: number; risca: number }> = ({ de, ate, risca }) => {
  const f = useCurrentFrame();
  return (
    <Janela de={de} ate={ate} y={Y} titulo="site do meu amigo">
      <div style={{ padding: "22px 24px 26px", display: "flex", flexWrap: "wrap", gap: 14 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const p = Math.max(0, Math.min(1, (f - risca - i * 3) / 5));
          return (
            <span key={i} style={texto({ position: "relative", fontSize: 32, fontWeight: 700, background: "#EDEDF0", borderRadius: 14, padding: "10px 18px", opacity: 1 - 0.45 * p })}>
              🔑 palavra-chave
              <span style={{ position: "absolute", left: 10, top: "52%", height: 5, width: `${p * 92}%`, background: "#1D1D1F", borderRadius: 3, transform: "rotate(-4deg)" }} />
            </span>
          );
        })}
      </div>
    </Janela>
  );
};

// ---------- O que a IA precisa (itens acendendo) ----------
const ListaIA: React.FC<{ de: number; ate: number; itens: [string, number][] }> = ({ de, ate, itens }) => {
  const f = useCurrentFrame();
  const atual = itens.reduce((acc, [, q], i) => (f >= q ? i : acc), -1);
  return (
    <Janela de={de} ate={ate} y={Y} titulo="o que a IA precisa">
      <div style={{ padding: "12px 14px 16px", display: "flex", flexDirection: "column", gap: 4 }}>
        {itens.map(([t, q], i) => {
          const on = f >= q;
          return (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, padding: "10px 16px", borderRadius: 16, background: i === atual ? "#DCFCE7" : "transparent" }}>
              <span style={{ width: 40, height: 40, borderRadius: 20, border: on ? "none" : `3px solid ${L.linha}`, background: on ? VERDE : "transparent", color: "#000",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 900, transform: `scale(${on ? 0.6 + 0.4 * vida(f, q) : 1})` }}>{on ? "✓" : ""}</span>
              <span style={texto({ fontSize: 38, fontWeight: on ? 800 : 500, color: on ? L.texto : L.textoApoio })}>{t}</span>
            </div>
          );
        })}
      </div>
    </Janela>
  );
};

// ---------- Terminal digitando a dúvida ----------
const Terminal: React.FC<{ de: number; ate: number; linhas: [string, number][] }> = ({ de, ate, linhas }) => {
  const f = useCurrentFrame();
  const mono: React.CSSProperties = { fontFamily: "DejaVu Sans Mono, Menlo, monospace", fontSize: 31, fontWeight: 700, color: L.texto, letterSpacing: "-0.02em" };
  return (
    <Janela de={de} ate={ate} y={Y} titulo="Terminal">
      <div style={{ padding: "22px 26px 28px", display: "flex", flexDirection: "column", gap: 14, minHeight: 150 }}>
        {linhas.map(([t, q], i) => {
          if (f < q - 4 && i > 0) return null;
          const n = Math.max(0, Math.min(t.length, Math.floor((f - q) * 1.6)));
          const ultima = i === linhas.length - 1 || f < linhas[i + 1][1] - 4;
          return (
            <div key={t} style={mono}>
              <span style={{ color: VERDE_ESCURO }}>~ % </span>{t.slice(0, n)}
              {ultima ? <span style={{ opacity: f % 16 < 8 ? 1 : 0, color: VERDE_ESCURO }}>▍</span> : null}
            </div>
          );
        })}
      </div>
    </Janela>
  );
};

// ---------- Presença digital ----------
const Presenca: React.FC<{ de: number; ate: number }> = ({ de, ate }) => (
  <Janela de={de} ate={ate} y={Y} titulo="o resultado">
    <div style={{ padding: "14px 30px 26px", textAlign: "center" }}>
      <div style={texto({ fontSize: 38, fontWeight: 600, color: L.textoApoio })}>fortalece a sua</div>
      <div style={{ fontFamily: SERIFA, fontStyle: "italic", fontSize: 124, color: VERDE_ESCURO, lineHeight: 1.0, letterSpacing: "-0.02em" }}>presença digital</div>
      <div style={texto({ fontSize: 40, fontWeight: 800 })}>dentro das IAs ✦</div>
    </div>
  </Janela>
);

// ---------- CTA: comentário "BLOG" ----------
const ComentaBlog: React.FC<{ de: number; digita: number; envia: number; ate: number }> = ({ de, digita, envia, ate }) => {
  const f = useCurrentFrame();
  const n = f < digita ? 0 : Math.min(4, Math.floor((f - digita) / 3) + 1);
  const enviado = f >= envia;
  return (
    <Janela de={de} ate={ate} y={Y} titulo="comentários">
      <div style={{ padding: "18px 22px", display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ flex: "none", width: 64, height: 64, borderRadius: 32, background: "#E5E5EA" }} />
        <span style={texto({ flex: 1, fontSize: 54, fontWeight: 800 })}>
          {"BLOG".slice(0, n)}<span style={{ opacity: f % 20 < 10 && !enviado ? 1 : 0, color: VERDE_ESCURO }}>|</span>
          {n === 0 ? <span style={{ color: L.textoApoio, fontWeight: 500, fontSize: 38 }}>adicione um comentário…</span> : null}
        </span>
        <span style={texto({ fontSize: 34, fontWeight: 800, padding: "14px 24px", borderRadius: 18, background: enviado ? VERDE : "#E5E5EA", color: enviado ? "#000" : L.textoApoio,
          transform: `scale(${f >= envia && f < envia + 4 ? 0.9 : 1})` })}>{enviado ? "✓ enviado" : "publicar"}</span>
      </div>
    </Janela>
  );
};

// ---------- Estilo D: a tela do caderno (o caminho do SEO) ----------
const TelaSEO: React.FC<{ a: ReturnType<typeof criaAncora>; palavras: Palavra[]; de: number }> = ({ a, palavras, de }) => {
  const f = useCurrentFrame();
  const kw = a("palavraschave");
  const posicoes: [number, number, number][] = [[210, 770, -6], [540, 760, 5], [190, 850, 4], [450, 840, -3], [640, 900, -7], [250, 930, 6], [470, 960, -4], [200, 1010, -2], [600, 1000, 3]];
  return (
    <Papel>
      <Mao texto="o caminho do" de={a("caminho")} x={100} y={300} tamanho={96} />
      <Traco d="M10 18 C 140 4, 300 30, 440 10" de={a("caminho", 1, 0.6)} x={110} y={410} w={460} h={40} largura={7} />
      <Placar texto="SEO" de={a("seo")} x={610} y={272} tamanho={110} />
      <SiteRabisco de={a("padrão", 1, -0.4)} x={160} y={620} />
      {posicoes.map(([x, y, r], i) => {
        const q = kw + i * 3;
        if (f < q) return null;
        const p = vida(f, q);
        return <div key={i} style={{ position: "absolute", left: x, top: y, fontFamily: "Caveat", fontWeight: 700, fontSize: 46, color: "#1D1D1F", transform: `rotate(${r}deg) scale(${p})` }}>palavra-chave</div>;
      })}
      <Mao texto="e os clientes" de={a("imaginava")} x={100} y={1190} tamanho={70} rot={-3} />
      <Mao texto="vão achar ele?" de={a("imaginava", 1, 0.5)} x={110} y={1270} tamanho={70} rot={-3} />
      <Traco d="M40 100 C 20 60, 40 20, 90 8 M 62 4 L 92 8 L 76 34" de={a("imaginava", 1, 1.0)} x={180} y={1080} w={120} h={110} largura={6} />
      <Polaroid de={de + 6} x={700} y={1100} rot={6}>
        <div style={{ position: "absolute", left: -132, top: -230, width: 1080, height: 1920, transform: "scale(0.4)", transformOrigin: "0 0" }}>
          <Camera trechos={trechos} volume={0} glitch={[]} palavraAtiva={() => false} palavra={null} />
        </div>
      </Polaroid>
      <Mao texto="eu" de={de + 14} x={610} y={1160} tamanho={70} rot={-8} dur={6} />
      <LegendaD palavras={palavras} />
    </Papel>
  );
};

export const Video37: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fim = linha.duracaoQuadros + SEGURA_NO_FIM;
  const close = inicioDoClose();
  const chamada = a("comenta");
  const papel: [number, number] = [a("só", 1, -0.12), a("problema", 1, -0.3)];
  const plat: [number, number] = [a("plataforma", 2, -0.15), a("fortalecer", 1, -0.15)];
  const partes: Parte[] = [
    [plat[0], 40.0, 1, 1.15, "50% 30%"], // lista de posts do blog
    [a("análise", 1, -0.2), 44.5, 1.6, 1.2, "40% 35%"], // criar artigo
    [a("criando"), 10.0, 1.3, 1.25, "50% 45%"], // sugestões de tema
    [a("cria", 2), 62.0, 4, 1.3, "50% 35%"], // gerando o artigo
    [a("publica"), 113.5, 1.4, 1.15, "60% 45%"], // editor e publicar
    [a("sugestões"), 16.0, 1.3, 1.25, "50% 45%"], // sugestões de tema
    [a("seja", 1, -0.6), 124.0, 1, 1.1, "40% 30%"], // o artigo publicado no site
    [a("manualmente", 1, -0.8), 40.5, 1, 1.15, "50% 30%"], // a lista do blog: produção contínua
  ];
  const rotulos: [string, number][] = [
    ["✍️ conteúdo pro blog", plat[0]],
    ["🔎 análise do seu produto", a("análise")],
    ["💡 sugestões de tema", a("criando")],
    ["✍️ cria", a("cria", 2)],
    ["🚀 publica sozinho", a("publica")],
    ["💡 sugere", a("sugestões")],
    ["🌐 no seu site", a("seja", 1, -0.6)],
    ["🔁 produção contínua", a("contínua")],
  ];
  const grupos = montaGrupos(palavras, linha.duracaoQuadros);
  const noPapel = f >= papel[0] && f < papel[1];
  const lupa = <span style={{ fontSize: 30 }}>🔎</span>;
  const check = <span style={{ fontSize: 30, color: VERDE, fontWeight: 900, fontFamily: FONTE }}>✓</span>;
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <AbsoluteFill style={f >= close ? { transform: `scale(${CLOSE.escala})`, transformOrigin: CLOSE.origem } : undefined}>
            <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
          </AbsoluteFill>
        ) : null}

        {/* gancho: a IA cita os concorrentes, não a empresa dele */}
        <ChatIA de={2} ate={a("viu", 1, -0.1)} respostas={a("citassem", 1, -0.3)} />
        <Pilula texto="✦ e a empresa dele? 🤔" de={a("empresa")} ate={a("viu", 1, -0.1)} x={130} y={568} />
        {/* a matéria e as pesquisas na IA */}
        <Materia de={a("matéria", 1, -0.15)} ate={a("pesquisando", 1, -0.1)} />
        <Notificacoes ate={papel[0]} x={110} y={Y} w={800} icone={lupa} itens={[
          ["nova pesquisa", "no ChatGPT", a("pesquisando", 1, -0.05)],
          ["nova pesquisa", "no Gemini", a("pesquisando", 1, 0.45)],
          ["nova pesquisa", "no Perplexity", a("pesquisando", 1, 0.95)],
        ]} />
        {/* o problema: repetir palavra-chave */}
        <PalavrasRiscadas de={papel[1]} ate={a("ias", 1, -0.15)} risca={a("depende")} />
        <Pilula texto="✦ não é repetir palavra-chave" de={a("repetir")} ate={a("ias", 1, -0.15)} x={120} y={490} />
        {/* o que a IA precisa */}
        <ListaIA de={a("ias", 1, -0.1)} ate={a("quando", 1, -0.1)} itens={[
          ["conteúdo relevante", a("relevantes")], ["o que sua empresa faz", a("faz")], ["o que ela oferece", a("oferece")], ["responder o usuário", a("responder")],
        ]} />
        {/* a dúvida */}
        <Terminal de={a("pergunta", 1, -0.2)} ate={a("foi", 1, -0.1)} linhas={[["como vou dar conta disso?", a("como")], ["contratar alguém só pra isso?", a("contratar", 1, -0.3)]]} />
        <Emoji e="😩" de={a("contratar")} ate={a("foi", 1, -0.1)} x={830} y={430} />
        {/* a Promptado */}
        <CartaoPromptado de={a("promptado", 1, -0.25)} ate={plat[0]} y={Y + 10} />
        <Pilula texto="✓ cria conteúdo relevante" de={a("cria")} ate={plat[0]} x={200} y={560} rot={2} />
        <JanelaPlataforma de={plat[0]} ate={plat[1]} y={190} partes={partes} rotulos={rotulos} />
        <Notificacoes ate={a("manualmente", 1, -0.5)} x={40} y={960} w={350} icone={check} itens={[
          ["artigo publicado", "no blog do site", a("publica")],
          ["no seu domínio", "seusite.com.br/blog", a("site", 4)],
        ]} />
        <Presenca de={plat[1]} ate={a("quer", 1, -0.1)} />
        {/* CTA (com close no rosto) */}
        <ComentaBlog de={a("quer")} digita={a("blog", 2)} envia={a("blog", 2, 0.6)} ate={fim} />
        <Pilula texto="comenta BLOG 👇" de={chamada} ate={fim} x={290} y={390} rot={-2} tamanho={44} />

        <LegendaE grupos={grupos} chaves={CHAVES} escondida={noPapel} />
        <Entre de={papel[0]} ate={papel[1]}><TelaSEO a={a} palavras={palavras} de={papel[0]} /></Entre>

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

export { VERDE };
