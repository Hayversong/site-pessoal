import type { Translate } from '@/lib/language';
import { projects } from '@/data/projects';

export type StudyTopic = {
  name: string;
  description: string;
};

export type SkillGroup = {
  name: string;
  skills: string[];
};

export function getStudyTopics(t: Translate): StudyTopic[] {
  return [
    {
      name: t('React and Next.js', 'React e Next.js'),
      description: t(
        'Exploring component design, state management, server rendering and accessible interfaces.',
        'Aprofundando componentização, gerenciamento de estado, renderização no servidor e interfaces acessíveis.',
      ),
    },
    {
      name: t('UI testing', 'Testes de interface'),
      description: t(
        'Testing components, mock API contracts and user flows to ship with confidence.',
        'Testando componentes, contratos de API simulada e fluxos de usuário para entregar com segurança.',
      ),
    },
    {
      name: 'SQL',
      description: t(
        'Practicing data modeling, queries and integration with backend applications.',
        'Praticando modelagem de dados, consultas e integração com aplicações back-end.',
      ),
    },
    {
      name: 'Python',
      description: t(
        'Building APIs and strengthening my grasp of Python through hands-on projects.',
        'Desenvolvendo APIs e consolidando fundamentos da linguagem com projetos práticos.',
      ),
    },
  ];
}
export const skillGroups: SkillGroup[] = [
  {
    name: 'Front-end',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'React Query',
      'Zustand',
      'Zod',
      'Vitest',
    ],
  },
  {
    name: 'Back-end',
    skills: ['PHP', 'Laravel', 'Go', 'Python', 'FastAPI', 'APIs REST'],
  },
  {
    name: 'Dados',
    skills: ['SQL', 'PostgreSQL', 'SQLite', 'SQLAlchemy'],
  },
  {
    name: 'Ferramentas',
    skills: ['Git', 'GitHub', 'Docker', 'Docker Compose'],
  },
];

// Compara nomes ignorando caixa, espaços e pontuação ("Tailwind CSS" = "tailwindcss").
function normalize(name: string) {
  return name.toLowerCase().replaceAll(/[^a-z0-9+#]/g, '');
}

export const totalProjects = projects.length;

// Quantos projetos de data/projects.ts listam a tecnologia.
export function countProjectsUsing(skill: string) {
  const target = normalize(skill);
  return projects.filter((project) =>
    project.technologies.some((tech) => normalize(tech) === target),
  ).length;
}
