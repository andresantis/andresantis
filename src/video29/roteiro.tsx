import { LogoPromptado } from "../LogoPromptado";
import { CORES } from "../marca";
import { criaAncora, Palavra } from "../video1/tempo";
import { Clarao } from "../video7/componentes";
import { PalavraGrande } from "../video1/componentes";
import { ItemA, RoteiroA } from "../video23/roteiro";
import { Comentario, TelaPlataforma, Traducao } from "../video25/componentes";
import { BotaoLink, ChamadaReuniao, ChatPergunta, Pilula, SemanaChecks, TelaJanela, TelaRanking } from "./componentes";

// Roteiro do vídeo 29 (plano aprovado em edicao/video29/plano.md), estilo A.
// Legenda pequena no topo; palavra grande atrás da cabeça (y ≈ 300); cards sobre a camiseta (Y ≈ 1220).
const Y = 1220;
const SEM_FIM = 99999;

export const roteiroVideo29 = (p: Palavra[]): RoteiroA => {
  const a = criaAncora(p);
  const chamada = a("entra");
  const el = (de: number, ate: number, e: React.ReactNode): ItemA => ({ de, ate, el: e });
  const tela = (de: number, ate: number, e: React.ReactNode): ItemA[] => [
    { de, ate, esconde: true, el: e },
    { de: de - 4, ate: de + 6, esconde: true, el: <Clarao em={de} /> },
  ];
  const itens: ItemA[] = [
    // gancho: 2027
    el(a("2027"), a("era"), <PalavraGrande texto="2027" desde={a("2027")} contador sublinhado={a("chegando")} centro sombra topo={1130} />),
    el(a("era"), a("se"), <Pilula texto="🤖 a era da IA" desde={a("era")} y={Y + 40} verde tamanho={52} />),
    // a pergunta para o ChatGPT
    el(a("chatgpt"), a("se", 2), <ChatPergunta desde={a("chatgpt")} digita={a("pergunta")} resposta={a("recomendada")} y={Y - 40} ate={a("se", 2)} />),
    // vem para a Promptado
    el(a("dúvida"), a("monitora"), <Pilula texto={<><LogoPromptado tamanho={46} cor={CORES.dark.texto} /> Promptado</>} desde={a("dúvida")} y={Y} tamanho={50} />),
    el(a("correndo"), a("monitora"), <Pilula texto="🏃 vem correndo" desde={a("correndo")} y={Y + 120} verde tamanho={44} />),
    // monitora as IAs
    ...tela(a("monitora"), a("como", 2), <TelaPlataforma desde={a("monitora")} ate={a("como", 2)} rotulo="monitorando as principais IAs" scan />),
    { de: a("aparece"), ate: a("como", 2), esconde: true, el: <Pilula texto="✓ aparece   ✗ não aparece" desde={a("aparece")} y={1360} tamanho={44} /> },
    // como a gente faz isso?
    el(a("como", 2), a("monitora", 2, -0.3), <Comentario desde={a("como", 2)} y={Y} texto="como vocês fazem isso? 🤔" ate={a("monitora", 2, -0.3)} />),
    el(a("monitora", 2, -0.3), a("encontrando"), <SemanaChecks desde={a("monitora", 2, -0.3)} marca={a("todos")} y={Y - 30} ate={a("encontrando")} />),
    el(a("gaps"), a("positivos"), <Traducao termo="gap" texto="onde sua marca perde espaço" desde={a("gaps")} y={Y} />),
    el(a("melhorar"), a("positivos"), <Pilula texto="⚠️ precisa melhorar" desde={a("melhorar")} y={Y + 110} tamanho={42} />),
    el(a("positivos"), a("partir", 1, -0.5), <Pilula texto="👍 pontos positivos" desde={a("positivos")} y={Y + 40} verde tamanho={50} />),
    // plano de ação (você se vira para o monitor)
    ...tela(a("partir", 1, -0.5), a("se", 4), <TelaJanela desde={a("partir", 1, -0.5)} inicio={36.2} rotulo="📋 plano de ação" />),
    // quer saber mais?
    el(a("aparecer"), a("entre"), <PalavraGrande texto="aparecer" desde={a("aparecer")} sublinhado={a("aparecer", 1, 0.3)} centro sombra topo={1150} />),
    el(a("entre"), a("não", 2), <BotaoLink desde={a("entre")} toque={a("link")} y={Y} texto="agendar reunião ↓" />),
    el(a("não", 2), a("porque"), <Pilula texto="⏳ não espere 2027 chegar" desde={a("não", 2)} y={Y + 40} verde tamanho={50} />),
    // grandes marcas
    ...tela(a("porque"), chamada, <TelaRanking desde={a("porque")} destaque={a("grandes")} rotulo="grandes marcas já estão nas respostas das IAs" />),
    // chamada final
    ...tela(chamada, SEM_FIM, <ChamadaReuniao desde={chamada} botao={a("agende")} />),
  ];
  return { chamada, inicioCapitulos: 0, itens: itens.filter((i) => i.ate > i.de) };
};
