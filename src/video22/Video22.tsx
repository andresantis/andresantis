import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Camera, FonteVideo, PalavraAtrasDaPessoa, QuadrosGlitch } from "../video1/Camera";
import { Chat, Chaves, Eixo, NoEixo } from "../video1/componentes";
import { Item } from "../video1/roteiros";
import { criaAncora, Palavra } from "../video1/tempo";
import { Modo } from "../video1/Video1";
import {
  AnuncioRiscado, Blocos, ChamadaFinal22, ChatResumo, ChipVendas, GoogleEntende, InstaESite, LegendaCeu, montaLinhas, PainelPromptado,
  PalavraCeu, Placar, SiteEuEu, TelaBuscaAndre, TelaBuscaPromptado, TelaCitacoes, TelaExtenso, TelaFontes, TelaNaoEncontrado, TelaNemExiste,
  TelaNuncaCita, TelaTresErros,
} from "./componentes";
import legendas from "./legendas-completa.json";
import linha from "./linha-completa.json";

// Vídeo 22: estilo A (Interface) + lista numerada da B. Plano aprovado em edicao/video22/plano.md.
// Zoom alternado nos cortes; palavra grande atrás da cabeça (máscaras MODNet); textos centralizados na tela.
const FONTE = { video: "editar/video22.mp4", mascaras: "editar/mascaras-video22", mascarasInv: "editar/mascaras-inv-video22", zoom: true };
const SEGURA_NO_FIM = 15;
const EIXO = { dx: 60, escala: 0.93 };

export const duracaoVideo22 = () => linha.duracaoQuadros + SEGURA_NO_FIM;
const trechos = linha.trechos as [number, number][];

// tela: tela cheia (já se centraliza sozinha); esconde: some a legenda.
type Item22 = Item & { tela?: boolean };
type Grande = { de: number; ate: number; texto: string; sublinhado?: number; frente?: boolean };

const roteiro = (p: Palavra[]) => {
  const a = criaAncora(p);
  const chamada = a("cada");
  const fim = 99999;
  const erros = [a("primeiro"), a("segundo"), a("e", 6)];
  const grandes: Grande[] = [
    { de: a("existe"), ate: a("vende"), texto: "existe", frente: true },
    { de: a("estrutura"), ate: a("provavelmente"), texto: "estrutura", sublinhado: a("estrutura", 1, 0.3) },
    { de: a("seu"), ate: a("o", 5), texto: "site" },
    { de: a("saber"), ate: a("como"), texto: "IA", sublinhado: a("inteligência"), frente: true },
  ];
  const itens: Item22[] = [
    // gancho
    { de: a("vende"), ate: a("mas"), el: <ChipVendas desde={a("vende")} ate={a("mas")} /> },
    { de: a("mas"), ate: a("e"), esconde: true, tela: true, el: <TelaNuncaCita desde={a("mas")} nunca={a("nunca")} /> },
    { de: a("e"), ate: a("quando"), el: <AnuncioRiscado desde={a("e")} risco={a("anúncio", 1, 0.15)} ate={a("quando")} /> },
    // a pergunta
    {
      de: a("quando"), ate: a("ele"), esconde: true,
      el: <Chat desde={a("quando")} passos={[{ texto: "qual empresa contratar?", de: a("pergunta") }]} envia={a("contratar", 1, 0.45)} />,
    },
    {
      de: a("ele"), ate: a("isso"), esconde: true, tela: true,
      el: <TelaCitacoes desde={a("ele")} fontes={[a("cita", 2), a("viu"), a("outros")]} lugares={a("lugares")} />,
    },
    {
      de: a("isso"), ate: a("e", 2),
      el: <Chaves desde={a("isso")} y={1340} tamanho={80} caixa palavras={[["fontes,", a("fontes")], ["websites,", a("websites")], ["…", a("algo")]]} />,
    },
    { de: a("dentro"), ate: a("provavelmente"), el: <Blocos desde={a("dentro")} ate={a("provavelmente")} /> },
    {
      de: a("provavelmente"), ate: a("e", 3), esconde: true, tela: true,
      el: <TelaNaoEncontrado desde={a("provavelmente")} busca={a("você", 2)} resultado={a("aparecendo")} />,
    },
    { de: a("só"), ate: a("para", 2), el: <InstaESite insta={a("instagram")} site={a("site")} ate={a("para", 2)} /> },
    {
      de: a("para", 2), ate: a("e", 4), esconde: true, tela: true,
      el: <TelaNemExiste desde={a("para", 2)} some={a("nem")} palavras={[["você", a("você", 3)], ["nem", a("nem")], ["existe", a("existe", 2)]]} />,
    },
    // 3 erros
    {
      de: a("e", 4), ate: a("e", 5), esconde: true, tela: true,
      el: <TelaTresErros desde={a("e", 4)} tres={a("três")} erros={a("erros")} lista={a("todo")} />,
    },
    { de: a("e", 5), ate: a("mas", 2), el: <Placar inicios={erros} desde={a("e", 5)} ate={a("mas", 2)} /> },
    { de: a("falar"), ate: a("o", 5), el: <SiteEuEu desde={a("falar")} selecao={a("você", 4)} ate={a("o", 5)} /> },
    {
      de: a("segundo"), ate: a("e", 6), esconde: true, tela: true,
      el: <TelaFontes desde={a("segundo")} listas={a("listas")} comparativos={a("comparativos")} noticia={a("meios")} />,
    },
    { de: a("e", 6), ate: a("mas", 2), el: <GoogleEntende desde={a("conteúdos")} ok={a("entende")} ate={a("mas", 2)} /> },
    { de: a("mas", 2), ate: a("e", 7), esconde: true, tela: true, el: <TelaExtenso desde={a("mas", 2)} ia={a("ia")} extenso={a("extenso")} /> },
    { de: a("e", 7), ate: a("e", 8), esconde: true, el: <ChatResumo desde={a("trazer")} apaga={a("resumida")} ate={a("e", 8)} /> },
    { de: a("e", 7), ate: a("e", 8), el: <Placar inicios={[...erros, a("resumida", 1, 0.2)]} desde={a("e", 7)} ate={a("e", 8)} y={410} /> },
    // Promptado (imagens dos outros vídeos)
    {
      de: a("como"), ate: a("com"), esconde: true, tela: true,
      el: <TelaBuscaPromptado desde={a("como")} destaque={a("marca")} ias={[["ChatGPT", a("respostas")], ["Gemini", a("das", 2)], ["Perplexity", a("ias")]]} />,
    },
    {
      de: a("com"), ate: a("já", 2),
      el: <PainelPromptado desde={a("com")} ate={a("já", 2)} pilulas={[["posicionamento", a("posicionamento")], ["técnicas", a("técnicas")]]} />,
    },
    { de: a("já", 2), ate: chamada, esconde: true, tela: true, el: <TelaBuscaAndre desde={a("já", 2)} segue={a("segue")} fundador={a("porque")} /> },
    {
      de: chamada, ate: fim, esconde: true, tela: true,
      el: <ChamadaFinal22 desde={chamada} palavras={[["me", chamada + 3], ["segue", chamada + 7], ["pra", chamada + 11], ["mais", chamada + 15]]}
        botao={chamada + 24} foto={chamada + 34} />,
    },
  ];
  return { itens: itens.filter((i) => i.ate > i.de), grandes, chamada, glitch: [a("mas") - 1, a("como") - 1, a("três") - 1] };
};

export const Video22: React.FC<{ modo?: Modo }> = ({ modo = "previa" }) => {
  const frame = useCurrentFrame();
  const palavras = legendas as Palavra[];
  const r = roteiro(palavras);
  const ativos = r.itens.filter((i) => frame >= i.de && frame < i.ate);
  const grande = r.grandes.find((g) => frame >= g.de && frame < g.ate);
  const esconde = ativos.some((i) => i.esconde);
  const linhas = montaLinhas(palavras, linha.duracaoQuadros);
  const palavraGrande = grande && !esconde ? <PalavraCeu texto={grande.texto} desde={grande.de} sublinhado={grande.sublinhado} frente={grande.frente} /> : null;
  const atras = grande?.frente ? null : palavraGrande;
  return (
    <FonteVideo.Provider value={FONTE}>
      <AbsoluteFill style={{ backgroundColor: modo === "previa" ? "#000" : undefined }}>
        {modo === "previa" ? (
          <Camera trechos={trechos} volume={1} glitch={r.glitch}
            palavraAtiva={(f) => r.grandes.some((g) => !g.frente && f >= g.de && f < g.ate)} palavra={atras} />
        ) : (
          <>
            {atras ? <PalavraAtrasDaPessoa trechos={trechos}>{atras}</PalavraAtrasDaPessoa> : null}
            <QuadrosGlitch trechos={trechos} glitch={r.glitch} />
          </>
        )}
        {grande?.frente ? palavraGrande : null}
        <Eixo.Provider value={EIXO}>
          <NoEixo>
            {ativos.filter((i) => !i.esconde).map((i, k) => <AbsoluteFill key={k}>{i.el}</AbsoluteFill>)}
            <LegendaCeu linhas={linhas} escondida={esconde} />
          </NoEixo>
          {ativos.filter((i) => i.esconde).map((i, k) => (
            <AbsoluteFill key={`t${k}`}>{i.tela ? i.el : <NoEixo>{i.el}</NoEixo>}</AbsoluteFill>
          ))}
        </Eixo.Provider>
        {modo === "previa" ? (
          <>
            <Sequence from={r.chamada - 12} durationInFrames={20}>
              <Audio src={staticFile("sons/subida.wav")} />
            </Sequence>
            <Sequence from={r.chamada}>
              <Audio src={staticFile("sons/musiquinha.wav")} />
            </Sequence>
          </>
        ) : null}
      </AbsoluteFill>
    </FonteVideo.Provider>
  );
};
