// Diário de cada missão: o problema, as decisões técnicas e o que deu trabalho.
// Os textos seguem o README de cada repositório.

export type CaseStudyMedia = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  // GIFs ficam parados até a pessoa pedir para ver a animação.
  animation?: string;
  shape?: 'wide' | 'phone';
};

export type CaseStudyNote = {
  title: string;
  text: string;
};

export type CaseStudy = {
  briefing: string[];
  media?: CaseStudyMedia[];
  decisions: CaseStudyNote[];
  obstacles?: CaseStudyNote[];
  next?: string[];
};

import type { Translate } from '@/lib/language';
export function getCaseStudy(id: string, t: Translate) {
  const caseStudies: Record<string, CaseStudy> = {
    dungenlab: {
      briefing: [
        t(
          'Procedural generation is easy to explain but hard to see. An algorithm runs in milliseconds, leaving you with just the finished map. DunGenLab slows it down, draws each step on a canvas and explains what the algorithm is doing as it runs.',
          'Geração procedural é fácil de descrever e difícil de enxergar: o algoritmo roda em milissegundos e só o mapa pronto aparece. O DunGenLab desacelera esse processo e mostra cada passo em um canvas, com um texto dizendo o que o algoritmo está fazendo naquele momento.',
        ),
        t(
          'Choose from three algorithms, pause, step forward, adjust the speed, measure the results and export to PNG or JSON. The same seed and settings produce the same map in any browser.',
          'Dá para escolher entre três algoritmos, pausar, avançar um passo de cada vez, mudar a velocidade, medir o resultado e exportar em PNG ou JSON. A mesma seed com os mesmos parâmetros gera sempre o mesmo mapa, em qualquer navegador.',
        ),
      ],
      media: [
        {
          src: '/media/missoes/dungenlab/tela.webp',
          alt: t(
            'DunGenLab with a BSP map surrounded by algorithm controls, settings and metrics',
            'Tela do DunGenLab com um mapa gerado por BSP no centro e os painéis de algoritmo, parâmetros e métricas em volta',
          ),
          caption: t(
            'A BSP map framed by RPG-style menu panels.',
            'Mapa gerado por BSP, com os painéis no estilo de menu de RPG.',
          ),
          width: 1366,
          height: 768,
          shape: 'wide',
        },
        {
          src: '/media/missoes/dungenlab/drunkards-walk-poster.webp',
          animation: '/media/missoes/dungenlab/drunkards-walk.gif',
          alt: t(
            'A cave carved out by Drunkard’s Walk',
            "Caverna escavada pelo Drunkard's Walk",
          ),
          caption: t(
            'In Drunkard’s Walk, a walker picks random directions and carves out a path as it goes.',
            "Drunkard's Walk: um andarilho sorteia direções e abre chão por onde passa.",
          ),
          width: 480,
          height: 320,
        },
        {
          src: '/media/missoes/dungenlab/cellular-automata-poster.webp',
          animation: '/media/missoes/dungenlab/cellular-automata.gif',
          alt: t(
            'Caves formed from random noise using cellular automata',
            'Cavernas formadas pelo Cellular Automata a partir de ruído',
          ),
          caption: t(
            'Cellular automata turn noise into caves in four or five rounds.',
            'Cellular Automata: o ruído vira caverna em quatro ou cinco rodadas.',
          ),
          width: 480,
          height: 320,
        },
        {
          src: '/media/missoes/dungenlab/bsp-poster.webp',
          animation: '/media/missoes/dungenlab/bsp.gif',
          alt: t(
            'A dungeon of rooms and corridors generated with BSP',
            'Masmorra de salas e corredores gerada por BSP',
          ),
          caption: t(
            'BSP divides the map into a tree of regions and places a room in each leaf.',
            'BSP: o mapa é cortado em uma árvore e cada folha ganha uma sala.',
          ),
          width: 480,
          height: 320,
        },
        {
          src: '/media/missoes/dungenlab/tela-celular.webp',
          alt: t(
            'DunGenLab on mobile with the map above a set of tabs',
            'DunGenLab no celular, com o mapa no topo e os painéis em abas',
          ),
          caption: t(
            'On mobile, the panels become tabs and the map stays on top.',
            'No celular, as janelas viram abas e o mapa fica no topo.',
          ),
          width: 390,
          height: 1084,
          shape: 'phone',
        },
      ],
      decisions: [
        {
          title: t('Algorithms as generators', 'Algoritmos como generators'),
          text: t(
            'Each algorithm is a generator function (function*) that updates the grid and yields after each step. The same function supports animation, pausing, single steps and instant generation, so I only have one implementation to maintain.',
            'Cada algoritmo é uma function* que altera o grid e faz yield a cada passo. A mesma função serve para animar, pausar, avançar um passo ou gerar tudo de uma vez, então não existe uma versão "animada" e outra "instantânea" para manter em sincronia.',
          ),
        },
        {
          title: t('Seeded randomness', 'PRNG com seed'),
          text: t(
            'The core never calls Math.random. Each algorithm receives a mulberry32 generator seeded with an xmur3 hash of the seed text. This makes maps reproducible and lets me test that identical seeds produce identical grids.',
            'Nada no núcleo usa Math.random. Os algoritmos recebem um gerador mulberry32 alimentado por um hash xmur3 do texto da seed. É isso que torna os mapas reproduzíveis e permite testar que a mesma seed produz exatamente o mesmo grid.',
          ),
        },
        {
          title: t('A React-independent core', 'Núcleo sem React'),
          text: t(
            'Everything in src/core is pure TypeScript with no React or DOM dependencies. I can test algorithms, metrics and imports without a browser. A single hook, useGeneration, connects the UI to the core.',
            'Tudo em src/core é TypeScript puro, sem React e sem DOM. Algoritmos, métricas e importação rodam nos testes sem navegador. Quem conversa com o núcleo é um único hook, useGeneration.',
          ),
        },
        {
          title: t(
            'A Uint8Array grid outside React state',
            'Grid em Uint8Array, fora do estado',
          ),
          text: t(
            'A ref holds the map as a byte array. Algorithms update it in place and a version counter tells the canvas when to redraw. Updating React state with the entire grid on every frame would slow down the animation.',
            'O mapa é um array de bytes guardado em uma ref. Os algoritmos alteram o grid no lugar e um contador de versão avisa o canvas para redesenhar. Colocar o grid inteiro no estado do React a cada quadro deixaria a animação lenta.',
          ),
        },
        {
          title: t(
            'Integer scaling for pixel art',
            'Escala inteira para o pixel art',
          ),
          text: t(
            'Each tile uses the largest whole number of device pixels that fits the space measured by a ResizeObserver. Fractional sizes would make some tiles look larger than others.',
            'O tile na tela tem sempre um número inteiro de pixels do aparelho, o maior que cabe no espaço medido por um ResizeObserver. Com tile fracionário, uns quadrados sairiam maiores que outros.',
          ),
        },
      ],
      obstacles: [
        {
          title: t(
            'Flood fill stack overflows',
            'Flood fill que estoura a pilha',
          ),
          text: t(
            'The recursive region counter is shorter, but it overflows the stack on large maps with long connected regions. I switched to breadth-first search with a queue.',
            'A versão recursiva da contagem de regiões é mais curta, mas estoura a pilha em mapas grandes com uma região comprida. A contagem usa busca em largura com fila.',
          ),
        },
        {
          title: t(
            'Neighbors changing mid-round',
            'Vizinhos que mudam no meio da rodada',
          ),
          text: t(
            'Cellular Automata computes each round in a separate buffer so every tile sees its neighbors as they were at the start of the round.',
            'No Cellular Automata, cada rodada é calculada em um buffer separado, para que nenhum tile enxergue um vizinho que já mudou na mesma rodada.',
          ),
        },
        {
          title: t('Untrusted JSON files', 'Arquivo JSON não confiável'),
          text: t(
            'The importer checks the version, types, dimensions and tile contents. Invalid files trigger an on-screen message. Before generation, the app also clamps parameters to each algorithm’s limits.',
            'A importação confere versão, tipos, dimensões e o conteúdo dos tiles, e mostra uma mensagem na tela em vez de quebrar. Os parâmetros também são presos aos limites de cada algoritmo antes de gerar.',
          ),
        },
      ],
    },

    patchnotes: {
      briefing: [
        t(
          'Patchnotes brings game development progress together in one place with a metrics dashboard, a devlog, a profile and an assistant for designing game mechanics.',
          'O Patchnotes reúne em um só lugar o progresso de um jogo em desenvolvimento: dashboard de métricas, devlog, perfil e um assistente para apoiar a criação de mecânicas.',
        ),
        t(
          'I built the interface first, using Mock Service Worker to simulate the API. I documented the contracts in one file and later implemented them in FastAPI without changing the frontend.',
          'A interface foi construída antes do backend, sobre uma API simulada com Mock Service Worker. Os contratos ficaram documentados em um arquivo só, e na segunda etapa a API em FastAPI implementou esses mesmos contratos sem mudar o front.',
        ),
      ],
      decisions: [
        {
          title: t('API contracts first', 'Contrato antes do backend'),
          text: t(
            'Both sides use docs/API_CONTRACTS.md as the reference for endpoints, payloads and errors. The frontend and MSW handlers follow those contracts, and tests verify them.',
            'Endpoints, payloads e erros ficam em docs/API_CONTRACTS.md, a fonte única para os dois lados. O front e os handlers do MSW seguem esse arquivo, e os testes conferem os contratos.',
          ),
        },
        {
          title: t(
            'Reproducible error scenarios',
            'Cenários de erro reproduzíveis',
          ),
          text: t(
            'Every page accepts a mock parameter such as ?mock=dashboard:server-error or ?mock=profile:invalid-payload. I can preview empty states and 400, 401 and 500 errors without waiting for a server failure. A banner identifies the active scenario.',
            'Qualquer página aceita o parâmetro mock, como ?mock=dashboard:server-error ou ?mock=profile:invalid-payload, para ver as telas de vazio, 400, 401 e 500 sem depender de o servidor falhar. Um aviso no topo indica o cenário ativo.',
          ),
        },
        {
          title: t('Modules by domain', 'Módulos por domínio'),
          text: t(
            'The code is organized into auth, dashboard, devlog, chat and profile modules. React Query manages server data and Zustand stores only global UI state.',
            'O código fica dividido em auth, dashboard, devlog, chat e profile. React Query cuida dos dados do servidor e Zustand guarda só o estado global da interface.',
          ),
        },
        {
          title: t('Streaming responses', 'Resposta em streaming'),
          text: t(
            'With the live backend, the assistant streams tokens over a WebSocket. When the WebSocket variable is missing or MSW is active, chat uses the REST endpoint.',
            'Com o backend real, o assistente mostra a resposta token a token via WebSocket. Sem a variável do WebSocket, ou com o MSW, o chat usa a rota REST.',
          ),
        },
        {
          title: t('Session renewal', 'Sessão com refresh token'),
          text: t(
            'The backend uses JWTs and a rotating refresh token in an httpOnly cookie. The frontend renews sessions automatically and revokes them on the server at logout.',
            'O backend usa JWT com refresh token rotacionado em cookie httpOnly. O front renova a sessão sozinho e, no logout, revoga a sessão no servidor.',
          ),
        },
      ],
      obstacles: [
        {
          title: t('When the mock fails to start', 'Mock que não inicia'),
          text: t(
            'If the service worker fails to start, the app blocks unmocked requests and displays the reason for the failure with a retry button.',
            'Se o service worker não sobe, o app não faz nenhuma chamada sem mock: mostra a tela "A API simulada não iniciou" com o motivo e um botão para tentar de novo.',
          ),
        },
        {
          title: t(
            'Sessions expiring during use',
            'Sessão expirada no meio do uso',
          ),
          text: t(
            'A 401 ends the session and returns the user to the login screen. A mock scenario covers that flow too.',
            'Um 401 encerra a sessão e leva de volta ao login, e esse caminho também tem cenário simulado para ser testado.',
          ),
        },
      ],
      next: [
        t(
          'Full editing and management of devlog entries',
          'Edição e gerenciamento completo das entradas do devlog',
        ),
        t(
          'Profile picture uploads and storage',
          'Upload e armazenamento de imagens de perfil',
        ),
        t('More end-to-end tests', 'Mais testes end-to-end'),
        t(
          'Production setup and deployment',
          'Ambiente de produção e publicação da aplicação',
        ),
      ],
    },

    questboard: {
      briefing: [
        t(
          'A Kanban board for game development where each task is a quest. Completing cards earns XP based on rarity and helps the project gain levels and ranks.',
          'Um Kanban para acompanhar o desenvolvimento de jogos em que cada tarefa é uma quest: concluir cards rende XP por raridade, e o projeto sobe de level e de rank.',
        ),
        t(
          'I built it from scratch with Go, net/http, html/template, plain CSS and vanilla JavaScript. I wanted hands-on experience with software engineering and a clear view of how each part works.',
          'Construí do zero com Go, net/http, html/template, CSS puro e JavaScript vanilla. O objetivo era aprender engenharia de software com algo real, sem framework escondendo as partes.',
        ),
      ],
      decisions: [
        {
          title: t(
            'One responsibility per layer',
            'Camadas com responsabilidade única',
          ),
          text: t(
            'Handlers read requests and render templates. Services own business rules and sentinel errors. Storage handles reads and writes, and models define domain structs and methods. Handlers never access storage directly.',
            'Handler lê a requisição e renderiza o template, service guarda as regras de negócio e os erros sentinela, storage lê e escreve os dados, model tem as structs e os métodos de domínio. Handlers nunca acessam o storage direto.',
          ),
        },
        {
          title: t(
            'JSON locally, SQLite in production',
            'JSON no dia a dia, SQLite no deploy',
          ),
          text: t(
            'Local data goes into a JSON file created on the first write. In production, SQLite keeps the database in a single file on a persistent volume. A tool in cmd/migrate converts between formats.',
            'Localmente os dados vão para um arquivo JSON criado na primeira gravação. Em produção, SQLite usa um único arquivo de banco e funciona bem com volume persistente. Uma ferramenta em cmd/migrate converte um no outro.',
          ),
        },
        {
          title: t('Container deployment', 'Pronto para container'),
          text: t(
            'The Docker image uses a volume at /data, a health check at GET /healthz and a configurable PORT so the hosting platform can choose the port.',
            'Imagem Docker com volume em /data, healthcheck em GET /healthz e porta configurável por PORT, para a plataforma de deploy controlar.',
          ),
        },
        {
          title: t('Persistent drag and drop', 'Drag and drop que persiste'),
          text: t(
            'Drag cards to reorder them or move them between columns. Their status and position survive a page reload.',
            'Os cards mudam de coluna e de ordem arrastando, e status e ordem continuam iguais ao recarregar a página.',
          ),
        },
      ],
      obstacles: [
        {
          title: t(
            'No authentication in this version',
            'Sem autenticação nesta versão',
          ),
          text: t(
            'The forms have no login or CSRF protection. Public deployments require external access controls such as private hosting access, a VPN or basic authentication at the proxy.',
            'Os formulários não têm login nem proteção CSRF. Para uso público, o app precisa ficar atrás de uma proteção externa, como acesso privado da plataforma, VPN ou basic auth no proxy.',
          ),
        },
        {
          title: t('Data loss on redeployment', 'Dados que somem no redeploy'),
          text: t(
            'Without a persistent volume at /data, rebuilding or redeploying the container wipes the data.',
            'Sem volume persistente em /data, os dados se perdem em rebuild ou redeploy do container.',
          ),
        },
        {
          title: t('Go on WSL', 'Go no WSL'),
          text: t(
            'Accessing the project through \\\\wsl.localhost can cause Go to fail when locking go.mod. Running commands inside WSL solves it.',
            'Acessando o projeto por \\\\wsl.localhost, o Go pode falhar com erro de lock no go.mod. A saída é rodar os comandos dentro do WSL.',
          ),
        },
      ],
      next: [
        t('Card search and filters', 'Filtro e busca de cards'),
        t('Tags and assignees for each card', 'Tags e responsáveis por card'),
        t('REST API', 'API REST'),
        t('Operations and observability', 'Operação e observabilidade'),
      ],
    },

    portfolio: {
      briefing: [
        t(
          'This site. I wanted my projects to feel at home in a 16-bit RPG menu while keeping the code and technical decisions easy to find.',
          'Este site. A ideia era apresentar meus projetos de um jeito que tivesse a minha cara: um menu de RPG de 16 bits, sem perder a clareza para quem só quer ver o código e as decisões.',
        ),
        t(
          'The site is generated at build time and hosted on Vercel. Projects, skills and copy live in typed data files, so updating the portfolio is as simple as editing a list.',
          'É uma página estática gerada no build e publicada na Vercel. Projetos, competências e textos vêm de arquivos de dados tipados, então atualizar o portfólio é editar uma lista.',
        ),
      ],
      media: [
        {
          src: '/media/missoes/portfolio/tela.webp',
          alt: t(
            'Portfolio home page in dark mode with the character sheet and pause menu',
            'Página inicial do portfólio no tema escuro, com a ficha de personagem e o menu de pausa',
          ),
          caption: t(
            'The character sheet that opens the site.',
            'A ficha de personagem que abre o site.',
          ),
          width: 1366,
          height: 768,
          shape: 'wide',
        },
      ],
      decisions: [
        {
          title: t('Color tokens', 'Paleta como tokens'),
          text: t(
            'The Brasa palette uses OKLCH tokens for light and dark themes. Components have no hardcoded colors. Solid shadows and borders give the interface the depth of pixel art.',
            'A paleta Brasa fica em tokens OKLCH com versão clara e escura, e nenhum componente usa cor fixa. A profundidade vem de sombras sólidas e bordas, como em pixel art, sem brilho neon.',
          ),
        },
        {
          title: t(
            'One clock at eight frames per second',
            'Um relógio de 8 quadros por segundo',
          ),
          text: t(
            'Blinking cursors, Brasinha’s walk and the contact NPC share a single clock that runs at eight frames per second and stops when the tab is hidden.',
            'Cursores que piscam, a Brasinha andando e o NPC do contato usam um único relógio que roda a 8 quadros por segundo e para quando a aba fica escondida, em vez de animações CSS infinitas.',
          ),
        },
        {
          title: t(
            'Effects that respect reading preferences',
            'Efeitos que respeitam quem lê',
          ),
          text: t(
            'With prefers-reduced-motion enabled, sparks, transitions and the clock turn off. Hover effects only run on devices with a mouse, and keyboard focus also reveals the ▶ cursor on every link.',
            'Com prefers-reduced-motion ligado, faíscas, transições e o relógio são desligados. Efeitos de hover só existem em aparelhos com mouse, e todo link mostra o cursor ▶ também no foco do teclado.',
          ),
        },
        {
          title: t(
            'Keeping content separate from the interface',
            'Conteúdo separado da interface',
          ),
          text: t(
            'Each project is a typed object in data/projects.ts. Mission logs like this one live in data/case-studies.ts. The build generates pages from these lists.',
            'Cada projeto é um objeto tipado em data/projects.ts, e os diários como este ficam em data/case-studies.ts. As páginas são geradas no build a partir dessas listas.',
          ),
        },
      ],
      obstacles: [
        {
          title: t(
            'High idle CPU usage in Firefox',
            'Firefox gastando CPU parado',
          ),
          text: t(
            'Firefox used 24% to 28% CPU on an idle page because each looping CSS animation triggered a repaint every frame. Switching to the eight-frame clock brought usage down to about 4%.',
            'Com a página parada, o Firefox usava de 24% a 28% de CPU: cada animação CSS infinita força uma nova pintura a todo quadro. Depois de trocar as animações pelo relógio de 8 quadros, caiu para cerca de 4%.',
          ),
        },
        {
          title: t('Missing CRT scanlines', 'Linhas de CRT que não apareciam'),
          text: t(
            'Firefox skipped the stripes in a 2px repeating-linear-gradient. Repeating a regular linear-gradient with background-size fixed the scanlines in both browsers.',
            'O Firefox não desenhava as listras de um repeating-linear-gradient de 2px no filtro de CRT. Um linear-gradient comum repetido com background-size resolveu nos dois navegadores.',
          ),
        },
      ],
    },

    'gameshelf-api': {
      briefing: [
        t(
          'A REST API for managing a personal game collection. Users can add games, filter by status and platform, track progress and view collection statistics.',
          'API REST para organizar uma coleção pessoal de jogos: cadastro, filtros por status e plataforma, acompanhamento de progresso e um resumo estatístico da coleção.',
        ),
        t(
          'I built this project to learn how production APIs work, with a real database, versioned migrations, isolated tests and configuration kept outside the code.',
          'Foi um projeto de estudo para aprender a montar uma API do jeito que ela existe em produção: banco de verdade, migrations versionadas, testes isolados e configuração fora do código.',
        ),
      ],
      decisions: [
        {
          title: t('Layered architecture', 'Arquitetura em camadas'),
          text: t(
            'Controllers handle HTTP and translate errors into responses. Services implement business rules, repositories query through the Session and Pydantic schemas define input and output contracts.',
            'Controller cuida do HTTP e converte erros em respostas, service guarda as regras de negócio, repository faz as consultas com a Session e os schemas Pydantic definem os contratos de entrada e saída.',
          ),
        },
        {
          title: t(
            'Database versioning with Alembic',
            'Banco versionado com Alembic',
          ),
          text: t(
            'Migrations track changes to PostgreSQL. I review migrations generated with --autogenerate before running the upgrade.',
            'A evolução do PostgreSQL é feita por migrations. As geradas com --autogenerate são revisadas antes de rodar o upgrade.',
          ),
        },
        {
          title: t('Isolated SQLite tests', 'Testes com SQLite isolado'),
          text: t(
            'Tests send real HTTP requests against a separate SQLite database, so they run independently of local PostgreSQL.',
            'Os testes fazem requisições HTTP de verdade contra um SQLite separado, então rodam sem depender do PostgreSQL local.',
          ),
        },
        {
          title: t(
            'Keeping secrets out of the repository',
            'Segredos fora do repositório',
          ),
          text: t(
            'DATABASE_URL and SECRET_KEY come from a Git-ignored .env file, with .env.example as a template. Docker Compose runs PostgreSQL locally.',
            'DATABASE_URL e SECRET_KEY vêm de um .env ignorado pelo Git, com um .env.example como modelo. O PostgreSQL local sobe com Docker Compose.',
          ),
        },
      ],
    },

    'dungeon-meowster': {
      briefing: [
        t(
          'A retro feline adventure in development in GameMaker, with sprites drawn in Aseprite.',
          'Uma aventura felina retrô em desenvolvimento no GameMaker, com sprites feitos no Aseprite.',
        ),
        t(
          'This roguelike features varied enemies, card upgrades and stage progression. My goal is to finish a small, complete game without relying on tutorials.',
          'É um roguelike com inimigos diferentes, melhorias por cartas e progressão por fases. A regra que sigo é manter o escopo pequeno, mas completo, e construir sem depender de tutoriais.',
        ),
      ],
      decisions: [],
    },
  };

  return caseStudies[id];
}
