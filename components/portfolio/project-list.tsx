'use client';
import { useTranslation } from '@/components/language';

import { useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';

import { ProjectCard } from '@/components/portfolio/project-card';
import { projects, getProjects, statusLabel } from '@/data/projects';
import { ScrollReveal } from '@/components/portfolio/scroll-reveal';
import { withViewTransition } from '@/lib/view-transition';

const statusOrder = ['No ar', 'Concluído', 'Em evolução', 'Projeto de estudo'];
const statuses = [
  'Todos',
  ...statusOrder.filter((item) =>
    projects.some((project) => project.status === item),
  ),
];

export function ProjectList() {
  const t = useTranslation();
  const [status, setStatus] = useState('Todos');
  const [technology, setTechnology] = useState('Todas');
  const technologies = useMemo(
    () =>
      [...new Set(projects.flatMap((project) => project.technologies))].sort(),
    [],
  );
  // No desktop o registro fica sempre aberto via ::details-content; sem esse
  // suporte, abre os <details> por script.
  useEffect(() => {
    if (CSS.supports('selector(::details-content)')) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const sync = () => {
      if (!desktop.matches) return;
      document
        .querySelectorAll<HTMLDetailsElement>('details.quest-log')
        .forEach((details) => {
          details.open = true;
        });
    };
    sync();
    desktop.addEventListener('change', sync);
    return () => desktop.removeEventListener('change', sync);
  }, [status, technology]);

  function updateFilter(update: () => void) {
    withViewTransition(() => flushSync(update));
  }

  const filteredProjects = getProjects(t).filter(
    (project) =>
      (status === 'Todos' || project.status === status) &&
      (technology === 'Todas' || project.technologies.includes(technology)),
  );

  return (
    <>
      <div className="quest-filters pixel-dialog mb-8">
        <fieldset className="min-w-0">
          <legend className="quest-filters-label">
            {t('Filter by status', 'Filtrar por status')}
          </legend>
          <div className="quest-filter-group">
            {statuses.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={status === item}
                onClick={() => updateFilter(() => setStatus(item))}
                className="quest-filter rpg-cursor"
              >
                {statusLabel(item, t)}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="quest-select-label">
          <span className="quest-filters-label">
            {t('Filter by technology', 'Filtrar por tecnologia')}
          </span>
          <span className="quest-select-wrap">
            <select
              value={technology}
              onChange={(event) => {
                const value = event.target.value;
                updateFilter(() => setTechnology(value));
              }}
              className="quest-select"
            >
              <option value="Todas">{t('All', 'Todas')}</option>
              {technologies.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </span>
        </label>
      </div>
      <p className="sr-only" aria-live="polite">
        {filteredProjects.length} {t('projects found', 'projetos encontrados')}
      </p>
      <ScrollReveal className="grid gap-6" stagger>
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        {filteredProjects.length === 0 ? (
          <p
            data-reveal-item
            className="pixel-dialog p-6 text-sm text-muted-foreground"
          >
            {t(
              'No projects match these filters.',
              'Nenhum projeto corresponde a esses filtros.',
            )}
          </p>
        ) : null}
      </ScrollReveal>
    </>
  );
}
