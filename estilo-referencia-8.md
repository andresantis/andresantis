# Referência 8: "tela dividida" (enviada pelo André em 16/12/2026)

Arquivo: `referencias/ref8.mov`. É uma gravação de tela de um Reels de 2 min 38 s, sem som.
Fica só no computador (está no `.gitignore`).

Formato: um apresentador falando para a câmera, sentado, sobre uma ferramenta de IA.
Ele mostra a ferramenta funcionando e termina com o anúncio de um evento e um CTA de comentário.

## O que faz esse vídeo funcionar

**1. Ritmo:** 100 trocas de cena em 158 s, ou seja, **uma troca a cada ~1,5 s**.
Alterna o rosto em tela cheia com a tela dividida, e nunca fica mais de 3 s igual.

**2. Tela dividida (a peça principal)**
- **Metade de cima:** a prova ou a explicação.
  - Gravação real da ferramenta (terminal, agenda, arquivos), com zoom no ponto que importa.
  - Diagrama simples que se monta em fundo branco: ícone → caixa "Vault" → linha que conecta ao logo do Claude.
  - Cartão da marca: o logo grande sobre a cor da marca.
  - Visualizações e imagens que ilustram a ideia.
- **Metade de baixo:** o rosto, recortado para caber (a câmera desce, o rosto não encolhe).
- A emenda fica no meio (~50% da altura), com um degradê curto entre as duas metades.

**3. Legenda**
- **Rosto em tela cheia:**
  - Legenda branca, pequena, em negrito, com sombra leve.
  - Fica no peito ou queixo (~63% da altura), em 1 linha de 2 a 4 palavras.
- **Linha de impacto:** na frase-chave entra uma 2ª linha **em caixa alta, fonte condensada, amarela e ~2x maior**.
  - Exemplos: "TODA ESSA PARADA PRA MIM", "CHAMADA WEBFETCH", "NUNCA ESQUECE".
  - Aparece uma vez a cada 10–20 s, não em toda frase.
- **Tela dividida:** a legenda vira uma **faixa amarela com texto preto** bem em cima da emenda.

**4. Abertura:** o apresentador aparece recortado (sem o fundo) na frente de uma animação ligada ao tema.
A legenda vem por cima, e já no 1º segundo o vídeo mostra que o assunto é visual.

**5. Ícone flutuante:** quando ele cita um app, o ícone aparece pequeno na frente do peito por ~2 s, sem caixa nem texto.

**6. Parte final (anúncio)**
- Imagens de cinema em tela cheia.
- Tipografia serifada amarela em fundo preto, montando a frase ("Na próxima segunda" → "DIA 23/11").
- Página do evento rolando.

**7. CTA de comentário:** "**[CÉREBRO]** aqui nos comentários", com a palavra-chave entre colchetes em caixa alta amarela grande.
Quem comenta a palavra recebe o material.

## Como adaptar para a Promptado
- **Amarelo → verde Promptado `#22C55E`.** Na faixa, o texto fica preto sobre verde, que é a regra da marca.
- **Fonte condensada** para a linha de impacto: Anton ou Bebas Neue, licença OFL, instalada pelo npm como as outras.
  O texto normal continua em Geist.
- **Metade de cima:** gravação da plataforma Promptado, respostas reais do ChatGPT e outras IAs, e diagramas simples.
  Um exemplo de diagrama: "sua empresa → site → ChatGPT indica".
  Também entram logos das IAs e da Promptado em cartão.
- **CTA de palavra-chave:** "**[IA]** aqui nos comentários" ou outra palavra que o André escolher no plano.
- **Cuidado com a "cara de IA":** a metade de cima mostra **coisas reais** (tela, print, logo, diagrama limpo), nunca adesivos com emoji.
  Continua valendo **1 elemento por vez**.
