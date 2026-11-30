import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { LogoPromptado } from "../LogoPromptado";
import { CORES, FONTE } from "../marca";
import { Camera, FonteVideo, QuadrosGlitch } from "../video1/Camera";
import { cresce, Eixo, NoEixo } from "../video1/componentes";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import { Pilula } from "../video6/componentes";
import { Clarao, LegendaUmaPalavra } from "../video7/componentes";
import { NumeroGrande, SeloBastidores, TelaListaB } from "../cortes/componentes";
import { Traducao } from "../video25/componentes";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 27 (Reels, bastidores): estilo B. Rosto em x ≈ 440–840, y ≈ 370–900; logo da camiseta em y ≈ 1360–1480 (fica à mostra).
// Legenda de 1 palavra no peito (y ≈ 1180), pílulas no topo (y ≈ 270), e o celular com o fluxo de agendamento
// AO LADO do rosto, na área livre à esquerda (x 40–410), para o público ver o que vocês estão vendo na tela.
const E = CORES.dark;
const PRETO = CORES.textoSobreVerde;
const base: React.CSSProperties = { position: "absolute", fontFamily: FONTE };
const FONTE_VIDEO = { video: "editar/video27.mp4", mascaras: "", mascarasInv: "", zoom: false };
const SEGURA_NO_FIM = 15;
const EIXO = { dx: 60, escala: 0.93 };
const Y = 270;
const sombra = "0 14px 40px rgba(0,0,0,0.5)";
const VERDES = ["30", "trinta", "conversao", "reuniao", "confirmar", "horarios", "sdr", "acertamos", "gatilho", "vagas", "confetes", "agendada", "preenchido"];

export const duracaoVideo27 = () => linha.duracaoQuadros + SEGURA_NO_FIM;
const trechos = linha.trechos as [number, number][];

const Entre: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => {
  const f = useCurrentFrame();
  return f >= de && f < ate ? <AbsoluteFill>{children}</AbsoluteFill> : null;
};

// ---------- Celular com o fluxo: relatório → horários → formulário preenchido → confetes e e-mail ----------
type Etapas = { inicio: number; restam: number; horarios: number; toque: number; form: number; confirma: number; confete: number; email: number; fim: number };
const Celular: React.FC<{ e: Etapas }> = ({ e }) => {
  const f = useCurrentFrame();
  const sai = interpolate(f, [e.fim - 6, e.fim], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p = Math.min(cresce(f, e.inicio, 8), sai);
  if (p <= 0) return null;
  const W = 360, H = 640;
  const etapa = f >= e.confete ? 4 : f >= e.form ? 3 : f >= e.horarios ? 2 : 1;
  const linha = (w: number) => <div style={{ height: 12, borderRadius: 6, background: "#E5E5EA", width: `${w}%`, marginTop: 10 }} />;
  const verde = "#16A34A";
  let tela: React.ReactNode;
  if (etapa === 1) {
    const r = cresce(f, e.restam, 5);
    const pulso = 1 + 0.05 * Math.abs(Math.sin((f - e.restam) / 5));
    tela = (
      <>
        <div style={{ fontSize: 15, fontWeight: 600, color: "#6E6E73" }}>diagnóstico</div>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em", color: "#1D1D1F", lineHeight: 1.1 }}>Relatório da sua marca</div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {[["82,9%", "visibilidade"], ["67", "reputação"]].map(([v, t]) => (
            <div key={t} style={{ flex: 1, background: "#F5F5F7", borderRadius: 12, padding: "10px 10px" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: verde }}>{v}</div>
              <div style={{ fontSize: 13, color: "#6E6E73" }}>{t}</div>
            </div>
          ))}
        </div>
        {linha(100)}{linha(85)}{linha(92)}{linha(60)}
        {r > 0 ? (
          <div style={{ marginTop: 22, background: "#FEF3C7", border: "2px solid #F59E0B", borderRadius: 14, padding: "12px 14px", textAlign: "center",
            fontSize: 20, fontWeight: 800, color: "#92400E", opacity: r, transform: `scale(${pulso})` }}>⏳ Restam 9 horários</div>
        ) : null}
        <div style={{ marginTop: 14, background: E.verde, color: PRETO, borderRadius: 12, padding: "12px 0", textAlign: "center", fontSize: 20, fontWeight: 800 }}>
          Agendar reunião
        </div>
      </>
    );
  } else if (etapa === 2) {
    const horas = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];
    tela = (
      <>
        <div style={{ fontSize: 15, fontWeight: 600, color: "#6E6E73" }}>agendar reunião</div>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em", color: "#1D1D1F" }}>Escolha um horário</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#B45309", marginTop: 6 }}>⏳ restam 9 horários</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 16 }}>
          {horas.map((h) => {
            const sel = h === "17:00" && f >= e.toque;
            return (
              <div key={h} style={{ textAlign: "center", padding: "16px 0", borderRadius: 12, fontSize: 20, fontWeight: 700,
                background: sel ? E.verde : "#F5F5F7", color: sel ? PRETO : "#1D1D1F", border: sel ? "none" : "1px solid #D2D2D7",
                transform: sel ? `scale(${interpolate(f - e.toque, [0, 3, 6], [0.9, 1.08, 1], { extrapolateRight: "clamp" })})` : undefined }}>{h}</div>
            );
          })}
        </div>
      </>
    );
  } else if (etapa === 3) {
    const campos = [["Nome", "Cliente Exemplo"], ["E-mail", "cliente@empresa.com"], ["Telefone", "(11) 9 ••••-••••"]];
    const apertado = f >= e.confirma && f < e.confirma + 5;
    tela = (
      <>
        <div style={{ fontSize: 15, fontWeight: 600, color: "#6E6E73" }}>17:00 · confirmar</div>
        <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em", color: "#1D1D1F" }}>Seus dados</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: verde, marginTop: 4 }}>✓ já vem preenchido</div>
        {campos.map(([r, v], i) => (
          <div key={r} style={{ marginTop: 12, opacity: cresce(f, e.form + i * 3, 4) }}>
            <div style={{ fontSize: 14, color: "#6E6E73", fontWeight: 600 }}>{r}</div>
            <div style={{ display: "flex", justifyContent: "space-between", background: "#F5F5F7", borderRadius: 10, padding: "10px 12px", fontSize: 18,
              fontWeight: 600, color: "#1D1D1F" }}>{v}<span style={{ color: verde }}>✓</span></div>
          </div>
        ))}
        <div style={{ marginTop: 20, background: E.verde, color: PRETO, borderRadius: 12, padding: "14px 0", textAlign: "center", fontSize: 22, fontWeight: 800,
          transform: `scale(${apertado ? 0.94 : 1})` }}>Confirmar</div>
      </>
    );
  } else {
    const m = cresce(f, e.email, 6);
    tela = (
      <>
        {Array.from({ length: 36 }).map((_, i) => {
          const x = (i * 97) % 330, cores = [E.verde, "#F59E0B", "#3B82F6", "#EF4444", "#A855F7"];
          const y = ((f - e.confete) * (6 + (i % 5))) + ((i * 53) % 120) - 120;
          return <div key={i} style={{ position: "absolute", left: x + 10, top: y, width: 10, height: 16, background: cores[i % 5], borderRadius: 2,
            transform: `rotate(${(f * (8 + i)) % 360}deg)`, opacity: y < H ? 1 : 0 }} />;
        })}
        <div style={{ marginTop: 140, textAlign: "center" }}>
          <div style={{ fontSize: 70 }}>🎉</div>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em", color: "#1D1D1F" }}>Reunião agendada!</div>
          <div style={{ fontSize: 18, color: "#6E6E73", marginTop: 6 }}>hoje · 17:00</div>
        </div>
        {m > 0 ? (
          <div style={{ position: "absolute", left: 10, right: 10, top: 10, background: "#FFFFFF", borderRadius: 16, padding: "10px 12px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)", display: "flex", gap: 10, alignItems: "center", transform: `translateY(${(1 - m) * -80}px)` }}>
            <span style={{ fontSize: 26 }}>📧</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1D1D1F" }}>E-mail · agora</div>
              <div style={{ fontSize: 15, color: "#1D1D1F" }}>Sua reunião está confirmada ✓</div>
            </div>
          </div>
        ) : null}
      </>
    );
  }
  return (
    <div style={{ ...base, left: 40, top: 400, width: W, height: H, borderRadius: 48, background: "#111", padding: 12, opacity: p,
      transform: `translateX(${(1 - p) * -80}px) rotate(-2deg)`, boxShadow: sombra }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 38, background: "#FFFFFF", overflow: "hidden", padding: "34px 20px 20px" }}>
        <div style={{ position: "absolute", left: "50%", top: 10, width: 90, height: 22, marginLeft: -45, borderRadius: 11, background: "#111" }} />
        {tela}
      </div>
    </div>
  );
};

// ---------- Gráfico: antes (faixa de 8% a 20%) × este fim de semana (30%) ----------
const TelaGrafico: React.FC<{ desde: number; verde: number }> = ({ desde, verde }) => {
  const f = useCurrentFrame();
  const alt = (v: number) => (v / 35) * 760;
  const a = cresce(f, desde + 6, 10);
  const b = cresce(f, verde, 10);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #12261A 0%, #000 62%)", fontFamily: FONTE }}>
      <div style={{ ...base, left: 120, top: 320, fontSize: 44, fontWeight: 600, color: E.texto, textTransform: "uppercase" }}>
        <span style={{ color: E.verde }}>•</span> reuniões agendadas
      </div>
      <div style={{ ...base, left: 120, top: 380, fontSize: 32, fontWeight: 500, color: E.textoApoio }}>conversão nos fins de semana (sexta a segunda)</div>
      <div style={{ position: "absolute", left: 160, width: 760, top: 500, height: 800, borderBottom: `3px solid ${E.linha}` }}>
        {/* antes: faixa de 8% a 20% */}
        <div style={{ position: "absolute", left: 40, width: 280, bottom: alt(8), height: (alt(20) - alt(8)) * a, background: E.linha, borderRadius: 16 }} />
        {a > 0.9 ? <div style={{ position: "absolute", left: 40, width: 280, bottom: alt(20) + 14, textAlign: "center", fontSize: 64, fontWeight: 800,
          letterSpacing: "-0.05em", color: E.texto }}>8% a 20%</div> : null}
        <div style={{ position: "absolute", left: 40, width: 280, bottom: -70, textAlign: "center", fontSize: 30, fontWeight: 600, color: E.textoApoio }}>3 fins de semana antes</div>
        {/* este fim de semana: 30% */}
        <div style={{ position: "absolute", left: 440, width: 280, bottom: 0, height: alt(30) * b, background: E.verde, borderRadius: "16px 16px 0 0" }} />
        {b > 0.9 ? <div style={{ position: "absolute", left: 440, width: 280, bottom: alt(30) + 14, textAlign: "center", fontSize: 110, fontWeight: 800,
          letterSpacing: "-0.06em", color: E.verde, transform: `scale(${interpolate(f - verde - 10, [0, 4, 8], [1.3, 0.96, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}>30%</div> : null}
        <div style={{ position: "absolute", left: 440, width: 280, bottom: -70, textAlign: "center", fontSize: 30, fontWeight: 700, color: E.texto }}>este fim de semana</div>
      </div>
    </AbsoluteFill>
  );
};

export const Video27: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const f = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const a = criaAncora(palavras);
  const fim = linha.duracaoQuadros + SEGURA_NO_FIM;
  const fluxo: [number, number] = [a("dentro"), a("exato")];
  const grafico: [number, number] = [a("últimos"), a("maravilha")];
  const celular: Etapas = {
    inicio: a("diagnóstico"), restam: a("resta"), horarios: a("olhada"), toque: a("cinco"), form: a("preenchido"), confirma: a("confirmar", 2),
    confete: a("pum"), email: a("email"), fim: a("taxa"),
  };
  const chamada = a("acertamos");
  const telaCheia = [fluxo, grafico].some(([de, ate]) => f >= de && f < ate);
  return (
    <FonteVideo.Provider value={FONTE_VIDEO}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <Camera trechos={trechos} volume={1} glitch={[]} palavraAtiva={() => false} palavra={null} />
        ) : (
          <QuadrosGlitch trechos={trechos} glitch={[]} />
        )}
        <Eixo.Provider value={EIXO}>
          <NoEixo>
            {/* gancho */}
            <SeloBastidores texto="bastidores" desde={0} ate={fluxo[0]} />
            <NumeroGrande texto="30%" desde={a("30%")} ate={fluxo[0]} y={380} tamanho={230} />
            <Entre de={a("gatilho")} ate={a("lead")}>
              <Pilula texto="⚡ gatilho: últimas vagas" desde={a("gatilho")} y={Y} verde tamanho={46} />
            </Entre>
            <Entre de={a("conversão")} ate={a("sdr")}>
              <Pilula texto="30% de conversão em reuniões" desde={a("conversão")} y={Y} verde tamanho={42} />
            </Entre>
            <Entre de={a("sdr")} ate={a("sdr", 2)}>
              <Traducao termo="SDR" texto="vendedor que liga para o cliente" desde={a("sdr")} y={Y} />
            </Entre>
            <Entre de={a("sdr", 2)} ate={chamada}>
              <Pilula texto="✓ sem SDR" desde={a("sdr", 2)} y={Y} verde tamanho={56} />
            </Entre>
            <NumeroGrande texto="acertamos" desde={chamada} y={330} tamanho={150} />
            <LegendaUmaPalavra palavras={palavras} verdes={VERDES} y={1180} escondida={telaCheia} />
          </NoEixo>
        </Eixo.Provider>
        <Celular e={celular} />
        <Entre de={fluxo[0]} ate={fluxo[1]}>
          <TelaListaB desde={fluxo[0]} titulo="o novo fluxo" itens={[["📄 recebe o relatório", a("relatório")], ["📅 já marca a reunião", a("marca")]]} />
        </Entre>
        <Entre de={grafico[0]} ate={grafico[1]}><TelaGrafico desde={grafico[0]} verde={a("trinta")} /></Entre>
        {[fluxo[0], fluxo[1], grafico[0], grafico[1]].map((q) => (f >= q - 4 && f < q + 6 ? <Clarao key={q} em={q} /> : null))}
        {/* logo pequeno da Promptado no fim, junto do "acertamos" */}
        <Entre de={chamada} ate={fim}>
          <div style={{ ...base, left: 0, width: 1080, top: 560, textAlign: "center", opacity: cresce(f, chamada + 6, 6) }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "rgba(0,0,0,0.6)", color: E.texto, fontSize: 34, fontWeight: 700,
              padding: "10px 24px", borderRadius: 999 }}><LogoPromptado tamanho={36} cor={E.texto} /> Promptado</span>
          </div>
        </Entre>
        {modo === "previa" ? (
          <Sequence from={chamada} durationInFrames={fim - chamada}>
            <Audio src={staticFile("sons/musiquinha.wav")} />
          </Sequence>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
