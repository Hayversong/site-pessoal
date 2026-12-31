'use client';
import { useTranslation } from '@/components/language';
import { useEffect } from 'react';
import { MissionHeader } from '@/components/mission/mission-header';
import { MissionMedia } from '@/components/mission/mission-media';
import { ProjectLinks } from '@/components/portfolio/project-links';
import type { CaseStudy } from '@/data/case-studies';
import {
  getProjectKind,
  getProjectNumber,
  getProjects,
  statusLabel,
  statusTone,
} from '@/data/projects';

export function MissionContent({
  id,
  en,
  pt,
}: {
  id: string;
  en: CaseStudy;
  pt: CaseStudy;
}) {
  const t = useTranslation();
  const projects = getProjects(t);
  const index = projects.findIndex((item) => item.id === id);
  const project = projects[index];
  const study = t(en, pt);
  useEffect(() => {
    document.title = [
      project.title,
      t('Project notes', 'Registro do projeto'),
      'Hayverson Monteiro',
    ].join(' | ');
  }, [project.title, t]);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const number = getProjectNumber(project);

  return (
    <main
      className="arcade-mission relative isolate overflow-hidden"
      data-cartridge={project.id}
    >
      <a className="mission-skip" href="#mission-content">
        {t('Skip to content', 'Pular para o conteúdo')}
      </a>
      <MissionHeader projectId={project.id} />

      <article
        id="mission-content"
        tabIndex={-1}
        className="section-shell mission"
        aria-labelledby="mission-title"
        style={{ viewTransitionName: `project-${project.id}` }}
      >
        <header className="mission-hero">
          <img
            className="mission-cover"
            width={720}
            height={480}
            src={`/media/cartuchos/${project.id}.webp`}
            alt={t(`${project.title} cover`, `Capa de ${project.title}`)}
          />
          <p className="rpg-kicker">
            {t('Project notes', 'Registro do projeto')} {number} ·{' '}
            {getProjectKind(project, t)}
          </p>
          <h1 id="mission-title" className="rpg-title mission-title">
            {project.title}
          </h1>
          <p className="mission-lead">{project.description}</p>
          <ProjectLinks project={project} className="mission-actions" />
        </header>

        <div className="mission-layout">
          <aside
            className="mission-sheet pixel-panel"
            aria-label={t('Project details', 'Ficha técnica')}
          >
            <dl>
              <div>
                <dt className="quest-label">Status</dt>
                <dd>
                  <span
                    className="quest-status"
                    data-tone={statusTone[project.status] ?? 'study'}
                  >
                    <span className="quest-status-mark" aria-hidden="true" />
                    {statusLabel(project.status, t)}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="quest-label">
                  {t('Technologies', 'Tecnologias')}
                </dt>
                <dd>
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
                </dd>
              </div>
              <div>
                <dt className="quest-label" data-mark="xp">
                  {t('What I learned', 'O que aprendi')}
                </dt>
                <dd className="mission-reward">{project.learning}</dd>
              </div>
            </dl>
          </aside>

          <div className="mission-content">
            <section aria-labelledby="briefing">
              <h2 id="briefing" className="mission-heading">
                Briefing
              </h2>
              {study.briefing.map((paragraph) => (
                <p key={paragraph} className="mission-text">
                  {paragraph}
                </p>
              ))}
            </section>

            {study.media?.length ? (
              <section aria-labelledby="registro-visual">
                <h2 id="registro-visual" className="mission-heading">
                  {t('Gallery', 'Registro visual')}
                </h2>
                <div className="mission-gallery">
                  {study.media.map((media) => (
                    <MissionMedia key={media.src} media={media} />
                  ))}
                </div>
              </section>
            ) : null}

            <section aria-labelledby="objetivos">
              <h2 id="objetivos" className="mission-heading">
                {t('Completed objectives', 'Objetivos concluídos')}
              </h2>
              <ul className="mission-checklist">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>
                    <span className="quest-check" aria-hidden="true">
                      ✓
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </section>

            {study.decisions.length ? (
              <section aria-labelledby="estrategia">
                <h2 id="estrategia" className="mission-heading">
                  {t('Strategy', 'Estratégia')}
                </h2>
                <p className="mission-hint">
                  {t(
                    'My technical decisions and the reasoning behind them.',
                    'As decisões técnicas e o porquê.',
                  )}
                </p>
                <ol className="mission-notes">
                  {study.decisions.map((note) => (
                    <li key={note.title} className="mission-note pixel-panel">
                      <h3>{note.title}</h3>
                      <p>{note.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {study.obstacles?.length ? (
              <section aria-labelledby="armadilhas">
                <h2 id="armadilhas" className="mission-heading">
                  {t('Pitfalls', 'Armadilhas')}
                </h2>
                <p className="mission-hint">
                  {t(
                    'Challenges I ran into along the way.',
                    'O que deu trabalho no caminho.',
                  )}
                </p>
                <ul className="mission-notes" data-tone="trap">
                  {study.obstacles.map((note) => (
                    <li key={note.title} className="mission-note pixel-panel">
                      <h3>{note.title}</h3>
                      <p>{note.text}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {study.next?.length ? (
              <section aria-labelledby="proximas-fases">
                <h2 id="proximas-fases" className="mission-heading">
                  {t('Next stages', 'Próximas fases')}
                </h2>
                <ul className="mission-checklist" data-tone="todo">
                  {study.next.map((item) => (
                    <li key={item}>
                      <span className="quest-check" aria-hidden="true">
                        ☐
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>

        <nav
          className="mission-pager"
          aria-label={t('Other projects', 'Outros projetos')}
        >
          <a
            href={`/missoes/${previous.id}`}
            className="mission-pager-link pixel-panel"
            rel="prev"
          >
            <span className="mission-pager-label">
              {t('← Previous project', '← Projeto anterior')}
            </span>
            {previous.title}
          </a>
          <a
            href={`/missoes/${next.id}`}
            className="mission-pager-link pixel-panel"
            data-side="next"
            rel="next"
          >
            <span className="mission-pager-label">
              {t('Next project →', 'Próximo projeto →')}
            </span>
            {next.title}
          </a>
        </nav>
      </article>

      <footer className="section-shell border-t-[3px] border-dashed border-border py-8 text-center font-hud text-xs uppercase tracking-[0.06em] text-muted-foreground">
        {t(
          'made with curiosity, coffee and a few retries',
          'feito com curiosidade, café e algumas tentativas',
        )}
      </footer>
    </main>
  );
}
