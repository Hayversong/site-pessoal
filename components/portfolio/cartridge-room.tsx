'use client';

import { useState } from 'react';
import { useTranslation } from '@/components/language';
import { ProjectLinks } from '@/components/portfolio/project-links';
import { getProjectNumber, type Project } from '@/data/projects';

const labels: Record<string, string> = {
  dungenlab: 'lab',
  patchnotes: 'notes',
  questboard: 'quest',
  portfolio: 'folio',
  'gameshelf-api': 'api',
  'dungeon-meowster': 'meow',
};

function CartridgeLabel({ project }: { project: Project }) {
  return (
    <span className="cart-label" data-art={labels[project.id] ?? 'folio'}>
      <span className="cart-label-mark" aria-hidden="true">
        {project.id === 'dungenlab'
          ? '▦'
          : project.id === 'patchnotes'
            ? '≡'
            : project.id === 'questboard'
              ? '◆'
              : project.id === 'gameshelf-api'
                ? '⌘'
                : project.id === 'dungeon-meowster'
                  ? '✦'
                  : '▲'}
      </span>
      <span>{project.title}</span>
      <small>HAY · {getProjectNumber(project)}</small>
    </span>
  );
}

export function CartridgeRoom({ projects }: { projects: Project[] }) {
  const t = useTranslation();
  const [selected, setSelected] = useState(0);
  const [loaded, setLoaded] = useState<number | null>(null);
  const project = projects[loaded ?? selected];
  const current = projects[selected];
  const image = project.id === 'dungenlab' || project.id === 'portfolio';
  const ready = loaded !== null;
  return (
    <section
      className="cartridge-room"
      id="cartuchos"
      aria-labelledby="cart-room-title"
    >
      <header className="cart-room-head">
        <div>
          <p className="rpg-kicker">HAY / 16-BIT · 01</p>
          <h2 className="rpg-title" id="cart-room-title">
            {t('The cartridge collection', 'A coleção de cartuchos')}
          </h2>
          <p>
            {t(
              'Pick a project, insert it and discover what is inside.',
              'Escolha um projeto, insira o cartucho e descubra o que tem dentro.',
            )}
          </p>
        </div>
        <a className="cart-catalog" href="#projetos">
          {t('Skip to project catalog ↓', 'Ir direto ao catálogo ↓')}
        </a>
      </header>
      <div className="cart-desk">
        <div className="cart-display">
          <div className="cart-television">
            <div className="cart-tv-shell" aria-hidden="true" />
            <div className="cart-screen-bezel">
              <div className="cart-screen" aria-hidden="true">
                {!ready ? (
                  <div className="cart-standby">
                    <b>HAY / 16</b>
                    <span>{t('NO CARTRIDGE', 'SEM CARTUCHO')}</span>
                    <i>{t('Insert cartridge', 'Insira um cartucho')}</i>
                  </div>
                ) : (
                  <div key={project.id} className="cart-screen-on">
                    {image ? (
                      <img
                        src={`/media/missoes/${project.id}/tela.webp`}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div
                        className="cart-title-screen"
                        data-art={labels[project.id]}
                      >
                        <span>HAY / 16</span>
                        <strong>{project.title}</strong>
                        <small>PROJECT {getProjectNumber(project)}</small>
                      </div>
                    )}
                    <span className="cart-screen-caption">{project.title}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="cart-tv-lower" aria-hidden="true">
              <b>HAYVISION</b>
              <span className="cart-speaker" />
              <i data-on={ready} />
            </div>
          </div>
          <div className="cart-console" aria-hidden="true">
            <div className="cart-console-top">
              <div className="cart-slot" />
              {ready && (
                <div key={project.id} className="cart-loaded">
                  <CartridgeLabel project={project} />
                </div>
              )}
              <div className="cart-console-label">
                HAY <strong>16</strong>
                <small>CARTRIDGE SYSTEM</small>
              </div>
            </div>
            <div className="cart-console-front">
              <span>
                POWER <i data-on={ready} />
              </span>
              <div className="cart-port" />
              <div className="cart-port" />
              <span>RESET</span>
            </div>
          </div>
        </div>
        <div className="cart-collection">
          <div className="cart-shelf-title">
            <span>{t('CARTRIDGE LIBRARY', 'COLEÇÃO DE CARTUCHOS')}</span>
            <span>
              {String(selected + 1).padStart(2, '0')} /{' '}
              {String(projects.length).padStart(2, '0')}
            </span>
          </div>
          <fieldset
            className="cart-shelf"
            aria-label={t('Choose a cartridge', 'Escolher cartucho')}
          >
            {projects.map((item, index) => (
              <button
                key={item.id}
                className="cart-button"
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
                aria-label={t(
                  `Select ${item.title}`,
                  `Selecionar ${item.title}`,
                )}
              >
                <span className="cart-body">
                  <CartridgeLabel project={item} />
                </span>
                <span className="cart-index">
                  {getProjectNumber(item)} {selected === index ? '●' : '○'}
                </span>
              </button>
            ))}
          </fieldset>
          <div className="cart-controls">
            <button
              type="button"
              className="cart-insert"
              onClick={() => setLoaded(selected)}
              disabled={loaded === selected}
            >
              {loaded === selected
                ? t('Cartridge loaded', 'Cartucho inserido')
                : t('Insert cartridge', 'Inserir cartucho')}
            </button>
            <button
              type="button"
              className="cart-eject"
              disabled={!ready}
              onClick={() => setLoaded(null)}
            >
              {t('Eject', 'Ejetar')}
            </button>
          </div>
          <p className="cart-selection" aria-live="polite">
            {t('Selected:', 'Selecionado:')} <strong>{current.title}</strong>
            {ready ? ` · ${t('Loaded:', 'Inserido:')} ${project.title}` : ''}
          </p>
        </div>
      </div>
      <article className="cart-project-info">
        <div aria-live="polite">
          <p className="rpg-kicker">
            {ready
              ? t('Now playing', 'Em execução')
              : t('Selected cartridge', 'Cartucho selecionado')}{' '}
            · {getProjectNumber(project)}
          </p>
          <h3 className="rpg-title">{project.title}</h3>
          <p>{project.description}</p>
        </div>
        <div className="cart-project-links">
          <a href={`/missoes/${project.id}`} className="pixel-btn">
            {t('Project details', 'Ver projeto')} ↗
          </a>
          <ProjectLinks
            project={project}
            className="cart-project-actions"
            secondary
          />
        </div>
      </article>
    </section>
  );
}
