# Sistema de design

Referência visual do portfólio. Antes de mudar cores, fontes, espaçamento ou animações, confira aqui.

## Contexto

- **O que é:** portfólio pessoal de um desenvolvedor fullstack com foco em frontend (React, TypeScript, Go, Python) que também cria jogos.
- **Para quem:** recrutadores, colegas e quem chega pelos links do GitHub e do itch.io.
- **Tipo:** site estático: a página inicial e um diário por projeto em `/missoes/[id]`.

## Direção

- **Tema:** RPG retrô de 16 bits. A interface lembra os menus de um JRPG: janelas com borda dupla, cursor ▶, ficha de personagem, registro de missões e inventário.
- **Sem neon:** nada de brilho, glow ou gradiente saturado. A profundidade vem de sombras sólidas deslocadas e bordas, como em pixel art.
- **Decoração:** intencional. Fundo sólido sem padrões decorativos, bordas pixeladas e ícones simples. Grades são reservadas para mapas e visualizações funcionais.
- **Regra de ouro:** o conteúdo real (projetos, código, aprendizados) vem primeiro. O vocabulário de RPG enfeita, não substitui a informação.

## Tipografia

| Papel          | Fonte                                      | Uso                                                                                        |
| -------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------ |
| Títulos e nome | Pixelify Sans (`font-pixel`, `.rpg-title`) | h1, h2, h3                                                                                 |
| HUD            | Silkscreen (`font-hud`, `.rpg-kicker`)     | rótulos, menu, botões, status. Sempre em caixa alta e em tamanhos pequenos (0.65 a 0.8rem) |
| Texto corrido  | Geist (`font-sans`)                        | parágrafos e descrições                                                                    |
| Tags e código  | Geist Mono (`font-mono`)                   | tecnologias, e-mail                                                                        |

Silkscreen só tem letras maiúsculas legíveis em tamanho pequeno. Nunca use em texto corrido.

## Cores

Paleta Brasa, definida como tokens em `app/globals.css`. Use sempre os tokens, nunca cores fixas.

| Token              | Escuro (masmorra)                               | Claro (pergaminho)      | Uso                                 |
| ------------------ | ----------------------------------------------- | ----------------------- | ----------------------------------- |
| `--background`     | grafite quente                                  | pergaminho              | fundo                               |
| `--card`           | grafite um pouco mais claro                     | pergaminho claro        | janelas                             |
| `--primary`        | laranja-chama                                   | laranja queimado        | destaque, botão principal, cursor ▶ |
| `--ember` / `--hp` | coral                                           | coral escuro            | segundo acento, barra de HP         |
| `--mp`             | azul acinzentado                                | azul acinzentado escuro | barra de MP                         |
| `--xp`             | ouro fosco                                      | ouro escuro             | barra de XP, nível                  |
| `--success`        | verde                                           | verde escuro            | estado concluído/ativo              |
| `--panel-border`   | borda das janelas                               |                         |                                     |
| `--panel-inner`    | linha interna da borda dupla e fundo das barras |                         |                                     |
| `--shadow-hard`    | sombra sólida deslocada                         |                         |                                     |

## Componentes base (`app/styles/rpg.css`)

- `.pixel-panel`: janela com borda dupla e sombra sólida de 6px.
- `.pixel-dialog`: caixa de diálogo (borda tripla).
- `.pixel-btn`: botão com "altura". Sobe 2px no hover e afunda 4px no clique, com a sombra sólida acompanhando. Use `data-variant="ghost"` para a versão secundária.
- `.rpg-cursor`: mostra ▶ à esquerda no hover, no foco, em `aria-current="location"` e em `aria-pressed="true"`.
- `.stat-bar`: barra segmentada. Controle com `--value` (0 a 1) e `--bar-color`. Dentro de um `ScrollReveal`, enche quando aparece.
- `.rpg-kicker` e `.rpg-title`: rótulo e título de seção.
- `.bg-dither`: textura histórica; não usar nas páginas do portfólio.

Efeitos de jogo ficam em `lib/retro-fx.ts` e `app/styles/retro-fx.css`:

- **Brasinha** (`brasinha-sprite.tsx`): mascote em pixel art 16x16 que anda sobre a barra de XP conforme a rolagem.
- **Transição de batalha:** blocos fecham e abrem a tela nos links internos (`warp`).
- **Faíscas** ao clicar em `.pixel-btn` (`burst`) e **texto flutuante** de item obtido (`popText`).
- **LEVEL UP!** ao chegar ao fim da página.
- **Troca de tema** com fade de paleta em degraus (`html[data-transition='theme']`).
- **Modo CRT:** ↑↑↓↓←→←→BA liga linhas de varredura estáticas.

Cada seção tem o próprio CSS em `app/styles/<seção>.css`.

## Diário da missão (`app/missoes/[id]`, `app/styles/mission.css`)

- Uma página por projeto, gerada no build a partir de `data/projects.ts` e `data/case-studies.ts`.
- Seções: Briefing, Registro visual, Objetivos concluídos, Estratégia (decisões técnicas), Armadilhas (o que deu trabalho) e Próximas fases. Seção sem conteúdo não aparece.
- Imagens ficam em `public/media/missoes/<id>/`, nunca em `public/missoes/`, para não colidir com a rota.
- GIFs começam parados no último quadro e só animam quando a pessoa clica em "Ver animação".
- Links entre páginas usam `<a>` comum: o `Link` do vinext quebra a navegação no build estático. A transição de batalha fecha a tela antes de trocar de página e abre de novo na chegada.

## Forma e espaçamento

- **Cantos:** retos (`border-radius: 0`) em janelas e botões. Nada de pílulas.
- **Borda:** `--pixel` (3px).
- **Espaçamento:** base de 4px; seções com `py-24 sm:py-32`; largura máxima de 70rem (`.section-shell`).

## Movimento

- **Curvas:** `--ease-out` para micro-interações e `--ease-out-expo` para deslocamentos maiores.
- **Durações:** 90ms (clique), 200–260ms (hover), 400–550ms (indicadores), 800–1200ms (entradas e barras).
- **Toque de jogo:** botões que afundam, cursor ▶ balançando, barras enchendo, texto de diálogo digitado.
- **Nada de animação CSS infinita.** O Firefox redesenha a tela a cada quadro enquanto ela roda, mesmo com a página parada (o site chegou a 28% de CPU parado). O que se repete usa o relógio retrô de 8 quadros por segundo: `html[data-beat]` alterna a cada 500ms para piscadas e cursores, e `onRetroFrame` troca os quadros de sprites.
- **Hover só com mouse:** efeitos de `:hover` ficam dentro de `@media (hover: hover)`, para não ficarem presos no toque.
- **Acessibilidade:** tudo é desligado com `prefers-reduced-motion: reduce`, e o conteúdo nunca depende da animação para aparecer.

## Registro de decisões

| Data       | Decisão                                                 | Motivo                                                                            |
| ---------- | ------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 2026-11-14 | Tema RPG retrô 16-bit sem neon, mantendo a paleta Brasa | Dar identidade própria ao portfólio, ligada ao lado de desenvolvimento de jogos   |
| 2026-11-18 | Relógio retrô de 8 fps no lugar de animações infinitas  | CPU com a página parada no Firefox caiu de ~25% para ~3,5%                        |
| 2026-11-27 | Diário por projeto em `/missoes/[id]`                   | Mostrar decisões e problemas reais de cada projeto, não só a lista de tecnologias |

## Home: ficha, missões e inventário

A home retoma a paleta Brasa em grafite (padrão) e pergaminho quente (opção).
A ficha apresenta nome, função, foto e contagens reais dos projetos. O registro
de missões é uma folha contínua com divisórias, hierarquia e prints originais
quando disponíveis, tecnologias e links
diretos. A seção Pesquisa inclui a demonstração interativa em três quadros do
mesmo BSP de DunGenLab, além do tema de pesquisa QALO-K sem divulgar resultados.
Os controles são botões reais com foco, estado selecionado e alvos de toque de
44px; os links de missão são âncoras comuns. O conteúdo não depende de animação.

Em telas amplas, a ficha e a demonstração BSP formam uma primeira dobra em
duas colunas, e o registro contém pares de missões compactas com as capturas
originais em linhas de destaque. Pesquisa e competências aproveitam espaço
lateral; a versão móvel preserva a ordem de leitura em uma coluna.

## Paletas de evolução Brasa

As três propostas abaixo se baseiam em paletas limitadas dos menus RPG retrô,
com separação entre tons de interface e estados semânticos. A escolhida é
**Forja de Latão**, por preservar o calor Brasa com acento menos saturado.

| Papel             | Forja de Latão (aplicada) | Cripta ametista (alternativa) | Manuscrito vinho (alternativa) |
| ----------------- | ------------------------- | ----------------------------- | ------------------------------ |
| Fundo escuro      | #141210                   | #181622                       | #1A1216                        |
| Superfície        | #211D18                   | #292436                       | #351E26                        |
| Texto             | #F5ECD8                   | #F4E8D6                       | #F8EAD5                        |
| Destaque          | #E5B875                   | #E7B56A                       | #E4BC78                        |
| Borda             | #8B6948                   | #8779A1                       | #A36B75                        |
| Sucesso           | #9BC5A0                   | #9FC9AC                       | #A6C99C                        |
| Estudo/informação | #B3BDDE                   | #B7C6E8                       | #BCC4E3                        |
| Atenção/erro      | #E59186                   | #EF9E93                       | #F2A39A                        |

A alternativa clara aplicada é pergaminho #EBDDCA, superfície #FFF3DD, tinta
#33251F, cobre #7A421F e borda #8A6745. O destaque escolhido fica na ficha: couro
#2C211F e placa #432B25 escuros, couro claro #F6E4C8 com placa #65392F; molduras
em latão #C6A16B / bronze #95652F. Sem brilho ou fundos texturizados. Os estados
continuam acompanhados de texto, não de cor isolada.

## HAY / 16 — acervo de cartuchos (branch experimental)

Direção editorial de um acervo de videogames antigos: texto forte e legível, uma bancada de madeira com CRT e console modelados em geometria própria, cartuchos com capas distintas, luz quente à frente e fria ao fundo. Paleta escura: #161613, #201f1b, #eee6d5, #e89b65; clara: #f3eee3, #2e2a24, #8f432a. Tipografia Geist, Geist Mono e Georgia na descrição. Sem fundo de grade decorativo, sem excesso de caixas ou brilho neon.

- A coleção e o catálogo tradicional coexistem: selecionar qualquer cartucho, clicar na cena 3D ou usar as setas troca a ficha imediatamente e move o cartucho para a entrada do console. Em telas pequenas, selecionar uma capa leva à ficha, com caminho de volta.
- Seis capas otimizadas em WebP 720×480; fontes e créditos em public/media/cartuchos/README.md.
- Three.js é carregado por importação dinâmica ao entrar na área visível. Apenas uma cena, sem loop permanente: atualiza com interação, animação, redimensionamento ou chegada de textura; interrompe fora da viewport e quando a aba fica oculta. Fallback CSS com a capa selecionada mantém todas as informações e ações mesmo sem WebGL; respeita prefers-reduced-motion.
- Navegação por teclado e toque através de botões sem depender do canvas, idioma PT/EN, tema claro/escuro, catálogo estático e links existentes. As páginas de projeto mantêm as rotas e conteúdo com a mesma direção editorial.

### Midnight Cartridge — revisão da direção

A tela inicial agora é a **seleção de cartuchos**, não uma vitrine editorial com o console como decoração. O bloco de apresentação é compacto, a bancada 3D ocupa a maior área, a ficha ativa fica ao lado (abaixo no celular), e a biblioteca permanece imediatamente associada a essa cena. A navegação usa indicação da seção atual e um catálogo alternativo; em telas estreitas os controles não quebram em várias linhas, e selecionar uma capa leva à ficha. O modelo inclui controle próprio com botões e direcional.

Paleta escura de RPGs 16 bits: fundo noite #111827; superfície #19243B; barra #22314E; texto pergaminho #F5EBD8; texto secundário #BBC7DD; seleção e ação âmbar #F4C16C; informação ciano suave #98D4DE. Tema claro: marfim #F4F0E6, texto azul #182743, destaque cobre #89491C, informação #235B6E. Pixelify Sans somente nos rótulos de identidade e títulos; Geist permanece para leitura. Contraste alvo ≥4,5:1 no texto e foco visível; animações apenas para seleção e resposta a interação. Sem novos pacotes ou imagens pesadas.

### Troca física, CRT e centralidade do console

O cartucho ativo é estado compartilhado entre a estante, cena, catálogo, atalho do cabeçalho e links de retorno das páginas de projeto. O parâmetro `cartucho` permite abrir um cartucho específico; o catálogo continua oferecendo links diretos de leitura.

A troca tem fases ordenadas: escurecimento da TV, ejeção vertical, retorno ao suporte, retirada da nova fita, deslocamento e alinhamento sobre o slot, encaixe, boot HAY/16 e revelação da capa. A luz de energia da TV acompanha o estado. Interrupções retomam as poses reais. A animação não se repete em idle e escolhas fora da tela iniciam ao retornar à bancada; movimento reduzido é instantâneo. O som é opcional e começa desligado: Web Audio sintetiza eventos mecânicos e de energia curtos, sem música, downloads ou reprodução automática. A preferência persiste localmente.

### Acento de cada cartucho e entrada em projeto

Cada fita carrega um acento baseado em sua capa: ouro (DunGenLab), verde suave (Patchnotes), bronze (QuestBoard), cobre (portfólio), azul (GameShelf) e menta (Dungeon Meowster). A troca atualiza somente LED, contorno de seleção, faixa do console, pequenos rótulos e indicador da navegação em 240–300 ms. Texto, estrutura e fundo principal permanecem na paleta Midnight Cartridge. No tema claro, cada acento tem versão escura para contraste. As cores de texto de acento testadas mantêm pelo menos 5,0:1 no claro e 6,6:1 no escuro sobre a barra.

A transição de blocos inspirada na entrada de uma batalha retorna somente na abertura/saída das páginas de projeto, com fechamento e revelação em tom azul-noturno. Ações de catálogo, seleção, rolagem normal e links externos não recebem o efeito. Preferência por movimento reduzido deixa a navegação imediata.

A estante 3D usa duas plataformas sólidas com alturas de apoio 0,47 e 0,96, ranhuras individuais, bordas de retenção e painel traseiro. A posição de repouso das fitas deriva da altura da respectiva prateleira, preservando os pontos de partida e retorno da animação. Isso evita a aparência de peças flutuantes.

### Verificação de desempenho antes da publicação

Geometrias e materiais iguais são compartilhados, e as peças rígidas repetidas usam instâncias sob o mesmo pai, mantendo seleção, sombras e animação. O mapa de sombras só é recalculado quando há movimento das fitas, não durante a movimentação da câmera. Em um teste Chromium com renderização WebGL por software, as chamadas de desenho durante hover caíram de 276 para 68 por quadro (-75,4%), e a renderização inicial de 276 para 126 (-54,3%). A comparação de duas capturas da mesma cena (865×481) registrou diferença de uma unidade em apenas cinco pixels. O resultado mede chamadas de desenho, não FPS no dispositivo final. Foram removidas também 68 regras de CSS sem elementos correspondentes na interface atual (aproximadamente 7 KB não comprimidos). Ao carregar um cartucho pelo catálogo, o foco acompanha a navegação para o console; a instrução é válida também sem WebGL.
