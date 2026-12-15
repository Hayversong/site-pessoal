'use client';
import { useTranslation } from '@/components/language';
import { ScrollText } from 'lucide-react';

import { ProjectLinks } from '@/components/portfolio/project-links';
import {
  getProjectKind,
  getProjectNumber,
  statusTone,
  statusLabel,
  type Project,
} from '@/data/projects';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const t = useTranslation();
  const number = getProjectNumber(project);
  const titleId = `missao-${project.id}`;
  const kind = getProjectKind(project, t);

  return (
    <article
      data-reveal-item
      aria-labelledby={titleId}
      style={{ viewTransitionName: `project-${project.id}` }}
      className="quest"
    >
      <div className="quest-card pixel-panel">
        <header className="quest-header">
          <p className="quest-number">
            <span className="quest-pointer" aria-hidden="true">
              ▶
            </span>
            {t('Mission', 'Missão')} {number}
            <span className="quest-kind">{kind}</span>
          </p>
          <p
            className="quest-status"
            data-tone={statusTone[project.status] ?? 'study'}
          >
            <span className="quest-status-mark" aria-hidden="true" />
            <span className="sr-only">Status: </span>
            {statusLabel(project.status, t)}
          </p>
        </header>

        <div className="quest-body">
          <div className="flex min-w-0 flex-col">
            <h3 id={titleId} className="rpg-title text-2xl sm:text-[1.7rem]">
              {project.title}
            </h3>

            <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-6">
              <p className="quest-label">{t('Items', 'Itens')}</p>
              <ul
                className="quest-items"
                aria-label={t('Technologies', 'Tecnologias')}
              >
                {project.technologies.map((technology) => (
                  <li key={technology} className="quest-item">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-4 pb-1">
              <ProjectLinks project={project} className="contents" />
              <a
                href={`/missoes/${project.id}`}
                aria-label={t(
                  `Read the mission log for ${project.title}`,
                  `Ler o diário da missão ${project.title}`,
                )}
                className="pixel-btn"
                data-variant="ghost"
              >
                <ScrollText aria-hidden="true" />
                {t('Mission log', 'Diário da missão')}
              </a>
            </div>
          </div>

          <details className="quest-log">
            <summary className="quest-log-toggle">
              <span>
                {t('Objectives and reward', 'Objetivos e recompensa')}
              </span>
              <span className="quest-log-arrow" aria-hidden="true">
                ▼
              </span>
            </summary>
            <div className="quest-log-content">
              <h4 className="quest-label" data-mark="primary">
                {t('Objectives', 'Objetivos')}
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">
                {t(
                  'What this project demonstrates',
                  'O que este projeto demonstra',
                )}
              </p>
              <ul className="mt-4 grid gap-3">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-6 text-foreground/90"
                  >
                    <span className="quest-check" aria-hidden="true">
                      ✓
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="quest-reward">
                <h4 className="quest-label" data-mark="xp">
                  {t('Reward', 'Recompensa')}
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t('Key takeaway', 'Principal aprendizado')}
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground/85">
                  {project.learning}
                </p>
              </div>
            </div>
          </details>
        </div>
      </div>
    </article>
  );
}
