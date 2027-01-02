import { Composition } from "remotion";
import { FORMATO_HORIZONTAL, FORMATO_VERTICAL } from "./formato";
import { Teste } from "./Teste";
import { duracaoVideo1, Video1 } from "./video1/Video1";
import { duracaoVideo2, Video2 } from "./video2/Video2";
import { duracaoVideo3, Video3 } from "./video3/Video3";
import { duracaoVideo4, Video4 } from "./video4/Video4";
import { duracaoVideo5, Video5 } from "./video5/Video5";
import { duracaoVideo6, Video6 } from "./video6/Video6";
import { duracaoVideo7, Video7 } from "./video7/Video7";
import { Capa7 } from "./video7/Capa";
import { duracaoVideo8, Video8 } from "./video8/Video8";
import { Capa8 } from "./video8/Capa";
import { Corte, duracaoCorte } from "./cortes/Corte";
import { duracaoVideo13, Video13 } from "./video13/Video13";
import { Capa13 } from "./video13/Capa";
import { duracaoVideo15, Video15 } from "./video15/Video15";
import { Capa15 } from "./video15/Capa";
import { duracaoVideo16, Video16 } from "./video16/Video16";
import { Capa16 } from "./video16/Capa";
import { duracaoVideo17, Video17 } from "./video17/Video17";
import { Capa17 } from "./video17/Capa";
import { duracaoVideo22, Video22 } from "./video22/Video22";
import { Capa22 } from "./video22/Capa";
import { duracaoVideo23, Video23 } from "./video23/Video23";
import { Capa23 } from "./video23/Capa";
import { duracaoVideo25, Video25 } from "./video25/Video25";
import { Capa25 } from "./video25/Capa";
import { duracaoVideo26, Video26 } from "./video26/Video26";
import { duracaoVideo27, Video27 } from "./video27/Video27";
import { Capa27 } from "./video27/Capa";
import { duracaoVideo28, Video28 } from "./video28/Video28";
import { Capa28 } from "./video28/Capa";
import { duracaoVideo29, Video29 } from "./video29/Video29";
import { Capa29 } from "./video29/Capa";
import { duracaoVideo30, Video30 } from "./video30/Video30";
import { Capa30 } from "./video30/Capa";
import { duracaoVideo31, Video31 } from "./video31/Video31";
import { Capa31 } from "./video31/Capa";
import { duracaoVideo32, Video32 } from "./video32/Video32";
import { Capa32 } from "./video32/Capa";
import { Capa32b } from "./video32/Capa2";
import { duracaoVideo33, Video33 } from "./video33/Video33";
import { Capa33 } from "./video33/Capa";
import { duracaoVideo34, Video34 } from "./video34/Video34";
import { Capa34 } from "./video34/Capa";
import { duracaoVideo35, Video35 } from "./video35/Video35";
import { duracaoVideo36, Video36 } from "./video36/Video36";
import { Capa35 } from "./video35/Capa";
import { duracaoVideo37, Video37 } from "./video37/Video37";
import { Capa37 } from "./video37/Capa";
import { duracaoVideo38, Video38 } from "./video38/Video38";
import { Capa38 } from "./video38/Capa";
import { duracaoVideo39, Video39 } from "./video39/Video39";
import { Capa39 } from "./video39/Capa";
import { duracaoVideo40, Video40 } from "./video40/Video40";
import { Capa40 } from "./video40/Capa";
import { duracaoVideo41, Video41 } from "./video41/Video41";
import { Capa41 } from "./video41/Capa";
import { duracaoVideo42, Video42 } from "./video42/Video42";
import { Capa42 } from "./video42/Capa";
import { duracaoVideo43, Video43 } from "./video43/Video43";
import { Capa43 } from "./video43/Capa";
import { duracaoVideo44, Video44 } from "./video44/Video44";
import { Capa44 } from "./video44/Capa";
import { duracaoVideo44b, Video44b } from "./video44b/Video44b";
import { duracaoVideo45, Video45 } from "./video45/Video45";
import { duracaoVideo47, Video47 } from "./video47/Video47";
import { Capa47 } from "./video47/Capa";
import { duracaoVideo48, Video48 } from "./video48/Video48";
import { Capa48 } from "./video48/Capa";
import { duracaoVideo49, Video49 } from "./video49/Video49";
import { duracaoVideo50, Video50 } from "./video50/Video50";
import { Capa50 } from "./video50/Capa";
import { duracaoGravidez, Gravidez, GravidezCapa } from "./gravidez/Gravidez";
import { duracaoVideo32b, Video32b } from "./video32b/Video32b";
import { duracaoReuniao, Reuniao } from "./reunioes/Reuniao";
import { CapaReuniao } from "./reunioes/Capa";
import { duracaoVideo21, Thumb21, Video21 } from "./video21/Video21";
import { duracaoVideo24, Thumb24, Video24 } from "./video24/Video24";

const IDS_REUNIOES = ["video18", "video19", "video20"];
import { CapaCorte } from "./cortes/Capa";

const IDS_CORTES = ["corte1", "corte2", "corte3", "corte4", "corte5", "corte6", "corte7", "corte8"];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Teste"
        component={Teste}
        durationInFrames={5 * FORMATO_VERTICAL.fps}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video1-Curta"
        component={Video1}
        durationInFrames={duracaoVideo1("curta")}
        defaultProps={{ versao: "curta" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video1-Completa"
        component={Video1}
        durationInFrames={duracaoVideo1("completa")}
        defaultProps={{ versao: "completa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video2"
        component={Video2}
        durationInFrames={duracaoVideo2()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video3"
        component={Video3}
        durationInFrames={duracaoVideo3()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video4"
        component={Video4}
        durationInFrames={duracaoVideo4()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video5"
        component={Video5}
        durationInFrames={duracaoVideo5()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video6"
        component={Video6}
        durationInFrames={duracaoVideo6()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video7"
        component={Video7}
        durationInFrames={duracaoVideo7()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa7" component={Capa7} durationInFrames={1} {...FORMATO_VERTICAL} />
      <Composition
        id="Video8"
        component={Video8}
        durationInFrames={duracaoVideo8()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa8" component={Capa8} durationInFrames={1} {...FORMATO_VERTICAL} />
      <Composition
        id="Video13"
        component={Video13}
        durationInFrames={duracaoVideo13()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa13" component={Capa13} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition
        id="Video15"
        component={Video15}
        durationInFrames={duracaoVideo15()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa15" component={Capa15} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb15" component={Capa15} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video16"
        component={Video16}
        durationInFrames={duracaoVideo16()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa16" component={Capa16} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb16" component={Capa16} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video17"
        component={Video17}
        durationInFrames={duracaoVideo17()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa17" component={Capa17} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb17" component={Capa17} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video22"
        component={Video22}
        durationInFrames={duracaoVideo22()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa22" component={Capa22} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb22" component={Capa22} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video23"
        component={Video23}
        durationInFrames={duracaoVideo23()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa23" component={Capa23} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb23" component={Capa23} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video25"
        component={Video25}
        durationInFrames={duracaoVideo25()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa25" component={Capa25} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb25" component={Capa25} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video26"
        component={Video26}
        durationInFrames={duracaoVideo26()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video27"
        component={Video27}
        durationInFrames={duracaoVideo27()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa27" component={Capa27} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb27" component={Capa27} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video28"
        component={Video28}
        durationInFrames={duracaoVideo28()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa28" component={Capa28} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb28" component={Capa28} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video29"
        component={Video29}
        durationInFrames={duracaoVideo29()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa29" component={Capa29} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb29" component={Capa29} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video30"
        component={Video30}
        durationInFrames={duracaoVideo30()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa30" component={Capa30} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb30" component={Capa30} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video31"
        component={Video31}
        durationInFrames={duracaoVideo31()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa31" component={Capa31} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb31" component={Capa31} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video32"
        component={Video32}
        durationInFrames={duracaoVideo32()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa32" component={Capa32} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb32" component={Capa32} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Capa32b" component={Capa32b} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb32b" component={Capa32b} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video33"
        component={Video33}
        durationInFrames={duracaoVideo33()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa33" component={Capa33} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb33" component={Capa33} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video34"
        component={Video34}
        durationInFrames={duracaoVideo34()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa34" component={Capa34} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb34" component={Capa34} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video35"
        component={Video35}
        durationInFrames={duracaoVideo35()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video36"
        component={Video36}
        durationInFrames={duracaoVideo36()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video37"
        component={Video37}
        durationInFrames={duracaoVideo37()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video38"
        component={Video38}
        durationInFrames={duracaoVideo38()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video39"
        component={Video39}
        durationInFrames={duracaoVideo39()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video40"
        component={Video40}
        durationInFrames={duracaoVideo40()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video41"
        component={Video41}
        durationInFrames={duracaoVideo41()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video42"
        component={Video42}
        durationInFrames={duracaoVideo42()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa42" component={Capa42} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb42" component={Capa42} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video43"
        component={Video43}
        durationInFrames={duracaoVideo43()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa43" component={Capa43} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb43" component={Capa43} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video44"
        component={Video44}
        durationInFrames={duracaoVideo44()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Capa44" component={Capa44} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb44" component={Capa44} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video44b"
        component={Video44b}
        durationInFrames={duracaoVideo44b()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />      <Composition
        id="Video45"
        component={Video45}
        durationInFrames={duracaoVideo45("v1")}
        defaultProps={{ modo: "previa" as const, versao: "v1" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video45b"
        component={Video45}
        durationInFrames={duracaoVideo45("v2")}
        defaultProps={{ modo: "previa" as const, versao: "v2" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition
        id="Video46"
        component={Video45}
        durationInFrames={duracaoVideo45("v3")}
        defaultProps={{ modo: "previa" as const, versao: "v3" as const }}
        {...FORMATO_VERTICAL}
      />
      <Composition id="Video47" component={Video47} durationInFrames={duracaoVideo47} {...FORMATO_VERTICAL} />
      <Composition id="Capa47" component={Capa47} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb47" component={Capa47} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Video48" component={Video48} durationInFrames={duracaoVideo48} {...FORMATO_VERTICAL} />
      <Composition id="Capa48" component={Capa48} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb48" component={Capa48} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Video49" component={Video49} durationInFrames={duracaoVideo49} {...FORMATO_VERTICAL} />
      <Composition id="Video50" component={Video50} durationInFrames={duracaoVideo50("v1")} defaultProps={{ modo: "previa" as const, versao: "v1" as const }} {...FORMATO_VERTICAL} />
      <Composition id="Video50b" component={Video50} durationInFrames={duracaoVideo50("v2")} defaultProps={{ modo: "previa" as const, versao: "v2" as const }} {...FORMATO_VERTICAL} />
      <Composition id="Capa50" component={Capa50} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb50" component={Capa50} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Capa50B" component={Capa50} durationInFrames={1} defaultProps={{ thumb: false, fundo: "ilustracao" as const }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb50B" component={Capa50} durationInFrames={1} defaultProps={{ thumb: true, fundo: "ilustracao" as const }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Gravidez" component={Gravidez} durationInFrames={duracaoGravidez} {...FORMATO_VERTICAL} />
      <Composition id="GravidezYouTube" component={Gravidez} durationInFrames={duracaoGravidez} fps={30} width={1920} height={1080} defaultProps={{ deitado: true }} />
      <Composition id="GravidezCapa" component={GravidezCapa} durationInFrames={1} fps={30} width={1280} height={720} />

      <Composition id="Capa41" component={Capa41} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb41" component={Capa41} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Capa40" component={Capa40} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb40" component={Capa40} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Capa39" component={Capa39} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb39" component={Capa39} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Capa38" component={Capa38} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb38" component={Capa38} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Capa37" component={Capa37} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb37" component={Capa37} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition id="Capa35" component={Capa35} durationInFrames={1} defaultProps={{ thumb: false }} {...FORMATO_VERTICAL} />
      <Composition id="Thumb35" component={Capa35} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      <Composition
        id="Video32b"
        component={Video32b}
        durationInFrames={duracaoVideo32b()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_VERTICAL}
      />
      {IDS_REUNIOES.map((id) => (
        <Composition key={id} id={`Video${id.slice(5)}`} component={Reuniao} durationInFrames={duracaoReuniao(id)}
          defaultProps={{ id, modo: "previa" as const }} {...FORMATO_VERTICAL} />
      ))}
      {IDS_REUNIOES.map((id) => (
        <Composition key={`c${id}`} id={`Capa${id.slice(5)}`} component={CapaReuniao} durationInFrames={1}
          defaultProps={{ id, thumb: false }} {...FORMATO_VERTICAL} />
      ))}
      {IDS_REUNIOES.map((id) => (
        <Composition key={`t${id}`} id={`Thumb${id.slice(5)}`} component={CapaReuniao} durationInFrames={1}
          defaultProps={{ id, thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      ))}
      <Composition
        id="Video21"
        component={Video21}
        durationInFrames={duracaoVideo21()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_HORIZONTAL}
      />
      <Composition id="Thumb21" component={Thumb21} durationInFrames={1} {...FORMATO_HORIZONTAL} width={1280} height={720} />
      <Composition id="Thumb21-HD" component={Thumb21} durationInFrames={1} {...FORMATO_HORIZONTAL} />
      <Composition
        id="Video24"
        component={Video24}
        durationInFrames={duracaoVideo24()}
        defaultProps={{ modo: "previa" as const }}
        {...FORMATO_HORIZONTAL}
      />
      <Composition id="Thumb24" component={Thumb24} durationInFrames={1} {...FORMATO_HORIZONTAL} width={1280} height={720} />
      <Composition id="Thumb24-HD" component={Thumb24} durationInFrames={1} {...FORMATO_HORIZONTAL} />
      <Composition id="Thumb13" component={Capa13} durationInFrames={1} defaultProps={{ thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      {IDS_CORTES.map((id, i) => (
        <Composition key={id} id={`Corte${i + 1}`} component={Corte} durationInFrames={duracaoCorte(id)}
          defaultProps={{ id, modo: "previa" as const }} {...FORMATO_VERTICAL} />
      ))}
      {IDS_CORTES.map((id, i) => (
        <Composition key={`c${id}`} id={`Capa-Corte${i + 1}`} component={CapaCorte} durationInFrames={1}
          defaultProps={{ id, thumb: false }} {...FORMATO_VERTICAL} />
      ))}
      {IDS_CORTES.map((id, i) => (
        <Composition key={`t${id}`} id={`Thumb-Corte${i + 1}`} component={CapaCorte} durationInFrames={1}
          defaultProps={{ id, thumb: true }} {...FORMATO_VERTICAL} height={1350} />
      ))}
    </>
  );
};
