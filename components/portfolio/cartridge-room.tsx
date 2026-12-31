'use client';

import { useMemo, useRef } from 'react';
import type { ArcadeCue } from './arcade-audio';
import { ArrowLeft, ArrowRight, ArrowDown, ArrowUpRight } from 'lucide-react';
import { useTranslation } from '@/components/language';
import { ProjectLinks } from '@/components/portfolio/project-links';
import { ArcadeScene } from '@/components/portfolio/arcade-scene';
import { getProjectNumber, statusLabel, type Project } from '@/data/projects';

const colors = [0x476e58, 0x903f31, 0x81733d, 0x535f89, 0x735d82, 0xa0763c];

export function CartridgeRoom({
  projects,
  selected,
  onSelect,
  onCue,
}: {
  projects: Project[];
  selected: number;
  onSelect: (index: number) => void;
  onCue: (cue: ArcadeCue) => void;
}) {
  const t = useTranslation();
  const details = useRef<HTMLElement>(null);
  const machine = useRef<HTMLDivElement>(null);
  const project = projects[selected];
  const entries = useMemo(
    () =>
      projects.map((item, index) => ({
        id: item.id,
        title: item.title,
        color: colors[index % colors.length],
      })),
    [projects],
  );
  const choose = (index: number) =>
    onSelect((index + projects.length) % projects.length);
  function chooseAndReveal(index: number, pointer: boolean) {
    choose(index);
    // Keep the actual boot sequence visible on phones. Keyboard users retain
    // focus on the selected cartridge and get the updated live project details.
    if (pointer && window.matchMedia('(max-width: 900px)').matches) {
      machine.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  return (
    <section id="inicio" className="game-home" aria-labelledby="intro-title">
      <header className="game-player">
        <div>
          <p className="game-player-id">
            <span className="arcade-led" /> PLAYER 01 <span>/</span> HAY-16
          </p>
          <h1 id="intro-title">
            Hayverson Monteiro<span>.</span>
          </h1>
          <p className="game-player-role">
            {t(
              'Computer Science · Developer & game creator',
              'Ciência da Computação · Desenvolvedor e criador de jogos',
            )}
          </p>
        </div>
        <div className="game-player-bio">
          <p>
            {t(
              'From the web to the dungeon, I build games, interfaces and systems worth exploring.',
              'Da web à masmorra, desenvolvo jogos, interfaces e sistemas que valem a pena explorar.',
            )}
          </p>
          <a href="#experiencia" className="game-profile-link">
            {t('About the developer', 'Conheça o desenvolvedor')}{' '}
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section
        id="cartuchos"
        tabIndex={-1}
        className="game-selection"
        aria-labelledby="collection-title"
      >
        <div className="game-deck-bar">
          <div className="game-deck-brand">
            <span className="game-deck-square" aria-hidden="true" />
            <h2 id="collection-title">
              {t('GAME SELECT', 'SELEÇÃO DE CARTUCHOS')}
            </h2>
          </div>
          <span className="game-deck-serial">
            {t(
              `${projects.length} PROJECTS · ONE CONSOLE`,
              `${projects.length} PROJETOS · UM CONSOLE`,
            )}
          </span>
          <a href="#projetos" className="game-catalog-link">
            {t('Full catalog', 'Catálogo completo')}{' '}
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="game-deck-body">
          <div className="game-machine" ref={machine}>
            <div className="game-machine-label">
              <span>HAYVISION / 16</span>
              <span className="game-machine-power">
                <span className="arcade-led" />
                {t('SYSTEM ON', 'SISTEMA LIGADO')}
              </span>
            </div>
            <ArcadeScene
              entries={entries}
              selected={selected}
              onSelect={choose}
              onCue={onCue}
            />
            <div className="game-machine-instruction">
              <span>
                {t(
                  'Choose a cartridge from the shelf below, or in the 3D scene when available.',
                  'Escolha um cartucho na estante abaixo ou na cena 3D, quando disponível.',
                )}
              </span>
              <span>16-BIT / 01</span>
            </div>
            <a href="#cartucho-ativo" className="game-machine-current">
              <span>
                <span className="arcade-led" />
                {project.title}
              </span>
              {t('View details ↓', 'Ver informações ↓')}
            </a>
            <p className="game-machine-summary" aria-live="polite">
              {project.description}
            </p>
          </div>

          <div className="game-library">
            <div className="game-shelf-toolbar">
              <span>{t('Cartridge library', 'Biblioteca de cartuchos')}</span>
              <div className="game-shelf-controls">
                <button
                  type="button"
                  aria-label={t('Previous cartridge', 'Cartucho anterior')}
                  onClick={() => choose(selected - 1)}
                >
                  <ArrowLeft size={17} aria-hidden="true" />
                </button>
                <span aria-live="polite">
                  {String(selected + 1).padStart(2, '0')} /{' '}
                  {String(projects.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  aria-label={t('Next cartridge', 'Próximo cartucho')}
                  onClick={() => choose(selected + 1)}
                >
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
            <fieldset
              className="game-cartridges"
              aria-label={t('Choose a cartridge', 'Escolher cartucho')}
            >
              {projects.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className="game-cartridge"
                  aria-pressed={index === selected}
                  aria-label={t(
                    `Select ${item.title}`,
                    `Selecionar ${item.title}`,
                  )}
                  onClick={(event) => chooseAndReveal(index, event.detail > 0)}
                >
                  <span className="game-cartridge-shell">
                    <img
                      src={`/media/cartuchos/${item.id}.webp`}
                      width={720}
                      height={480}
                      alt=""
                      decoding="async"
                    />
                    <span className="game-cartridge-ribs" aria-hidden="true" />
                  </span>
                  <span className="game-cartridge-title">
                    <span
                      className="game-selected-indicator"
                      aria-hidden="true"
                    >
                      {index === selected ? '▶' : '·'}
                    </span>
                    {item.title}
                  </span>
                </button>
              ))}
            </fieldset>
          </div>

          <article
            id="cartucho-ativo"
            className="game-active"
            ref={details}
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="game-active-header">
              <span>
                <span className="arcade-led" />
                {t('SELECTED CARTRIDGE', 'CARTUCHO SELECIONADO')}
              </span>
              <span>HAY-{getProjectNumber(project)}</span>
            </div>
            <div className="game-active-art">
              <img
                key={project.id}
                src={`/media/cartuchos/${project.id}.webp`}
                width={720}
                height={480}
                alt={t(
                  `${project.title} cartridge cover`,
                  `Capa do cartucho de ${project.title}`,
                )}
                decoding="async"
              />
            </div>
            <div className="game-active-copy">
              <p className="game-active-status">
                {statusLabel(project.status, t)}
              </p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="arcade-tech">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
            <div className="game-active-actions">
              <a href={`/missoes/${project.id}`} className="arcade-primary">
                {t('Open project', 'Abrir projeto')}{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <ProjectLinks
                project={project}
                className="arcade-link-group"
                secondary
              />
              <a
                className="game-return-link arcade-text-link"
                href="#cartuchos"
              >
                {t('Back to cartridges ↑', 'Voltar aos cartuchos ↑')}
              </a>
            </div>
          </article>
        </div>
        <div className="game-deck-footer">
          <span>
            <span className="arcade-led" />
            {t('All systems ready', 'Todos os sistemas prontos')}
          </span>
          <span>
            {t(
              'Explore with keyboard, mouse or touch.',
              'Explore com teclado, mouse ou toque.',
            )}
          </span>
        </div>
      </section>
    </section>
  );
}
