'use client';
import { useTranslation } from '@/components/language';
import { ArrowUpRight, Code2, Joystick, Play } from 'lucide-react';

import type { Project } from '@/data/projects';

type ProjectLinksProps = {
  project: Project;
  className?: string;
  secondary?: boolean;
};

// Demo, código e itch.io. O primeiro link disponível é o principal; os outros ficam como secundários.
export function ProjectLinks({
  project,
  className,
  secondary = false,
}: ProjectLinksProps) {
  const t = useTranslation();
  if (!project.demoUrl && !project.repository && !project.itchUrl) return null;

  return (
    <div className={className}>
      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={t(
            `Open the ${project.title} demo`,
            `Abrir a demo do projeto ${project.title}`,
          )}
          className="pixel-btn"
          data-variant={secondary ? 'ghost' : undefined}
        >
          <Play aria-hidden="true" />
          {t('View demo', 'Ver demo')}
          <ArrowUpRight aria-hidden="true" />
        </a>
      ) : null}

      {project.repository ? (
        <a
          href={project.repository}
          target="_blank"
          rel="noreferrer"
          aria-label={t(
            `Explore the source code for ${project.title} on GitHub`,
            `Explorar o código do projeto ${project.title} no GitHub`,
          )}
          className="pixel-btn"
          data-variant={secondary || project.demoUrl ? 'ghost' : undefined}
        >
          <Code2 aria-hidden="true" />
          {t('View code', 'Explorar código')}
          <ArrowUpRight aria-hidden="true" />
        </a>
      ) : null}

      {project.itchUrl ? (
        <a
          href={project.itchUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={t(
            `Play ${project.title} on itch.io`,
            `Jogar ${project.title} no itch.io`,
          )}
          className="pixel-btn"
          data-variant={
            secondary || project.demoUrl || project.repository
              ? 'ghost'
              : undefined
          }
        >
          <Joystick aria-hidden="true" />
          {t('Play on itch.io', 'Jogar no itch.io')}
          <ArrowUpRight aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}
