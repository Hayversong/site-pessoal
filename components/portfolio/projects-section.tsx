'use client';
import { useTranslation } from '@/components/language';
import { ProjectList } from '@/components/portfolio/project-list';
import { ScrollReveal } from '@/components/portfolio/scroll-reveal';

export function ProjectsSection() {
  const t = useTranslation();
  return (
    <section id="projetos" className="section-shell py-24 sm:py-32">
      <ScrollReveal
        className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        stagger
      >
        <div data-reveal-item>
          <p className="rpg-kicker">
            {t('Mission board', 'Registro de missões')}
          </p>
          <h2 className="rpg-title mt-3 text-4xl sm:text-5xl">
            {t(
              'Active and completed missions',
              'Missões em andamento e concluídas',
            )}
          </h2>
        </div>
        <p
          data-reveal-item
          className="max-w-md text-sm leading-6 text-muted-foreground sm:text-right"
        >
          {t(
            'Browse the source on GitHub and try a live demo where available. Each mission log covers the technical decisions I made and what I learned along the way.',
            'Projetos com código aberto no GitHub e demo no ar quando possível. Aqui, o foco está nas decisões técnicas e no que aprendi construindo.',
          )}
        </p>
      </ScrollReveal>

      <ProjectList />
    </section>
  );
}
