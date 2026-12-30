import { english, portuguese, type Translate } from '@/lib/language';
export type Project = {
  id: string;
  title: string;
  description: string;
  status: string;
  technologies: string[];
  highlights: string[];
  learning: string;
  repository?: string;
  demoUrl?: string;
  itchUrl?: string;
};

function buildProjects(t: Translate): Project[] {
  return [
    {
      id: 'dungenlab',
      title: 'DunGenLab',
      description: t(
        'Explore procedural dungeon generation. Pick an algorithm, a seed and settings, then watch the map take shape step by step on a canvas with 16-bit RPG controls.',
        'Visualizador de geração procedural de masmorras: escolha o algoritmo, a seed e os parâmetros e assista ao mapa ser construído passo a passo em um canvas, com interface de menu de RPG 16 bits.',
      ),
      status: 'No ar',
      repository: 'https://github.com/Hayversong/DunGenLab',
      demoUrl: 'https://hayversong.github.io/DunGenLab/',
      technologies: ['React', 'TypeScript', 'Canvas', 'Vite', 'Vitest'],
      highlights: [
        t(
          'Play, pause or step through Drunkard’s Walk, Cellular Automata and BSP',
          "Drunkard's Walk, Cellular Automata e BSP animados com play, pause e passo manual",
        ),
        t(
          'Reproduce maps across browsers with the same seed and export to PNG or JSON',
          'Seed determinística: o mesmo mapa em qualquer navegador, com exportação em PNG e JSON',
        ),
        t(
          'Responsive layout with mobile tabs, keyboard shortcuts and continuous deployment to GitHub Pages',
          'Layout responsivo com abas no celular, atalhos de teclado e deploy contínuo no GitHub Pages',
        ),
      ],
      learning: t(
        'I learned to separate algorithm logic from rendering, animate state changes on a canvas without blocking the UI and test deterministic code.',
        'Aprendi a separar a lógica dos algoritmos da renderização, a animar estados no canvas sem travar a interface e a testar código determinístico.',
      ),
    },
    {
      id: 'patchnotes',
      title: 'Patchnotes',
      description: t(
        'A game development workspace with a metrics dashboard, devlog, assistant and profile. The frontend uses a mock API with documented contracts.',
        'Aplicação para organizar o desenvolvimento de jogos, com dashboard de métricas, devlog, assistente e perfil. O front evolui sobre uma API simulada com contratos documentados.',
      ),
      status: 'Em evolução',
      repository: 'https://github.com/Hayversong/app-patchnotes',
      technologies: [
        'Next.js',
        'TypeScript',
        'React Query',
        'Zustand',
        'Zod',
        'MSW',
      ],
      highlights: [
        t(
          'Authentication with protected routes and expired session handling',
          'Autenticação com rotas protegidas e tratamento de sessão expirada',
        ),
        t(
          'Loading, error, retry and empty states on every screen',
          'Estados de carregamento, erro, nova tentativa e vazio em todas as telas',
        ),
        t(
          'Reproducible 400, 401 and 500 responses with Mock Service Worker and contract tests',
          'Mock Service Worker com cenários 400, 401 e 500 reproduzíveis e testes dos contratos',
        ),
      ],
      learning: t(
        'I practiced modular architecture, caching and mutations with React Query, validation with Zod and building a frontend against API contracts before the backend was ready.',
        'Pratiquei arquitetura por módulos, cache e mutações com React Query, validação com Zod e como desenvolver o front antes do backend sem perder o contrato.',
      ),
    },
    {
      id: 'questboard',
      title: 'QuestBoard',
      description: t(
        'A gamified Kanban board where tasks become quests, completed cards earn XP and projects gain levels and ranks.',
        'Kanban gamificado em que tarefas viram quests, conclusões geram XP e cada projeto evolui em nível e rank.',
      ),
      status: 'Concluído',
      repository: 'https://github.com/Hayversong/questboard',
      technologies: ['Go', 'SQLite', 'JavaScript', 'Docker'],
      highlights: [
        t(
          'Separate layers for handlers, services, storage and domain logic',
          'Arquitetura separada em handlers, serviços, storage e domínio',
        ),
        t(
          'JSON and SQLite storage with a migration tool',
          'Persistência em JSON e SQLite, com ferramenta de migração',
        ),
        t(
          'Automated tests, a health check and a Docker image',
          'Testes automatizados, healthcheck e imagem Docker',
        ),
      ],
      learning: t(
        'I explored business rules, persistence, testing and how to structure a Go application beyond basic CRUD.',
        'Aprofundei regras de negócio, persistência, testes e a organização de uma aplicação Go que vai além de um CRUD básico.',
      ),
    },
    {
      id: 'portfolio',
      title: t('Personal portfolio', 'Portfólio pessoal'),
      description: t(
        'HAY / 16 turns my personal portfolio into an interactive collection of game cartridges, with a 3D console, a CRT display and a direct path to each project.',
        'HAY / 16 transforma meu portfólio em uma coleção interativa de cartuchos, com console 3D, tela CRT e acesso direto às informações de cada projeto.',
      ),
      status: 'No ar',
      repository: 'https://github.com/Hayversong/site-pessoal',
      demoUrl: 'https://hayverson.me',
      technologies: ['React', 'TypeScript', 'Three.js', 'WebGL', 'Web Audio'],
      highlights: [
        t(
          'Original 3D console with six cartridge covers and animated project switching',
          'Console 3D original com seis capas de cartuchos e troca animada de projetos',
        ),
        t(
          'Responsive, keyboard-accessible controls and a fallback without WebGL',
          'Controles responsivos, acessíveis pelo teclado e alternativa sem WebGL',
        ),
        t(
          'Static bilingual pages, deferred 3D loading and optional procedural sound effects',
          'Páginas estáticas bilíngues, carregamento 3D sob demanda e efeitos sonoros procedurais opcionais',
        ),
      ],
      learning: t(
        'I explored real-time 3D graphics, interaction state, sound design and accessibility while keeping project content separate from the interface.',
        'Explorei gráficos 3D em tempo real, estados de interação, design sonoro e acessibilidade, mantendo o conteúdo dos projetos separado da interface.',
      ),
    },
    {
      id: 'gameshelf-api',
      title: 'GameShelf API',
      description: t(
        'A REST API for a personal game library with CRUD operations, filters, progress tracking and collection statistics. SQLAlchemy stores data in PostgreSQL, and Alembic manages schema changes.',
        'API REST para organizar uma coleção pessoal de jogos, com CRUD, filtros, acompanhamento de progresso e resumo estatístico. Os dados são persistidos em PostgreSQL por meio do SQLAlchemy, e a evolução do banco é controlada pelo Alembic.',
      ),
      status: 'Projeto de estudo',
      repository:
        'https://github.com/Hayversong/fastcamp-LAMIA/tree/main/card-9/codigo_pessoal',
      technologies: [
        'Python',
        'FastAPI',
        'Pydantic',
        'SQLAlchemy',
        'PostgreSQL',
        'Docker',
      ],
      highlights: [
        t(
          'Full CRUD operations with status and platform filters',
          'CRUD completo de jogos com filtros por status e plataforma',
        ),
        t(
          'Progress tracking and collection statistics',
          'Atualização de progresso e resumo estatístico da coleção',
        ),
        t(
          'Layered architecture using FastAPI, SQLAlchemy and PostgreSQL',
          'Arquitetura em camadas com FastAPI, SQLAlchemy e PostgreSQL',
        ),
      ],
      learning: t(
        'I learned about HTTP routing, validation schemas, CRUD with an ORM, automated testing, dependency injection and the fundamentals of REST API design.',
        'Aprendi rotas HTTP, schemas de validação, CRUD com ORM, testes automatizados, injeção de dependências e os fundamentos de arquitetura e desenvolvimento de APIs RESTful.',
      ),
    },
    {
      id: 'dungeon-meowster',
      title: 'Dungeon Meowster',
      description: t(
        'A retro feline adventure in development.',
        'Uma aventura felina retrô em desenvolvimento.',
      ),
      status: 'Em evolução',
      itchUrl: 'https://hayversong.itch.io/dungeon-meowster',
      technologies: ['GameMaker', 'Aseprite'],
      highlights: [
        t(
          'Roguelike gameplay with a variety of enemies',
          'Experiência roguelike com diferentes inimigos',
        ),
        t(
          'Card upgrades and stage progression',
          'Sistema de melhorias por cartas e progressão por fases',
        ),
      ],
      learning: t(
        'I learned to build a roguelike without relying on tutorials by keeping the scope small enough to finish.',
        'Aprendi a desenvolver um jogo roguelike sem depender de tutoriais, mantendo um escopo pequeno, mas completo.',
      ),
    },
  ];
}
export const projects = buildProjects(english);
const ptProjects = buildProjects(portuguese);
export function getProjects(t: Translate) {
  return t(projects, ptProjects);
}
export function statusLabel(status: string, t: Translate) {
  const labels: Record<string, string> = {
    Todos: 'All',
    'No ar': 'Live',
    Concluído: 'Completed',
    'Em evolução': 'In development',
    'Projeto de estudo': 'Learning project',
  };
  return t(labels[status] ?? status, status);
}
export function getProjectNumber(project: Project) {
  return String(
    projects.findIndex((item) => item.id === project.id) + 1,
  ).padStart(2, '0');
}

export function getProjectKind(project: Project, t: Translate) {
  return project.itchUrl ? t('Game', 'Jogo') : 'Web/API';
}

export const statusTone: Record<string, string> = {
  'No ar': 'done',
  Concluído: 'done',
  'Em evolução': 'progress',
  'Projeto de estudo': 'study',
};
