'use client';

import { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowDown, ArrowUpRight } from 'lucide-react';
import { useTranslation } from '@/components/language';
import { ProjectLinks } from '@/components/portfolio/project-links';
import { ArcadeScene } from '@/components/portfolio/arcade-scene';
import { getProjectNumber, statusLabel, type Project } from '@/data/projects';

const colors = [0x476e58, 0x903f31, 0x81733d, 0x535f89, 0x735d82, 0xa0763c];

export function CartridgeRoom({ projects }: { projects: Project[] }) {
  const t = useTranslation();
  const [selected, setSelected] = useState(0);
  const details = useRef<HTMLElement>(null);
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
    setSelected((index + projects.length) % projects.length);

  function chooseFromCover(index: number) {
    choose(index);
    if (window.matchMedia('(max-width: 760px)').matches) {
      details.current?.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    }
  }

  return (
    <>
      <section
        className="arcade-hero"
        id="inicio"
        aria-labelledby="intro-title"
      >
        <div className="arcade-intro">
          <div className="arcade-serial">
            <span className="arcade-led" /> HAY / 16 · 2026
          </div>
          <h1 id="intro-title">
            Hayverson
            <br />
            Monteiro<span>.</span>
          </h1>
          <p className="arcade-role">
            {t(
              'Developer and game creator.',
              'Desenvolvedor e criador de jogos.',
            )}
          </p>
          <p className="arcade-intro-copy">
            {t(
              'I build things for the web, experiment with game mechanics and study how systems work. This is my collection of projects.',
              'Desenvolvo para a web, experimento mecânicas de jogos e estudo como os sistemas funcionam. Esta é minha coleção de projetos.',
            )}
          </p>
          <p className="arcade-location">
            {t(
              'Santa Helena, Brazil · Computer Science at UTFPR',
              'Santa Helena, Brasil · Ciência da Computação na UTFPR',
            )}
          </p>
          <div className="arcade-hero-metric">
            <strong>
              20<span>%</span>
            </strong>
            <p>
              {t(
                'improvement in a benchmark after optimising PHP systems during my UTFPR internship.',
                'de melhoria em benchmark após otimizar sistemas PHP no estágio da UTFPR.',
              )}
            </p>
          </div>
          <div className="arcade-hero-actions">
            <a href="#cartuchos" className="arcade-primary">
              {t('Browse cartridges', 'Explorar cartuchos')}{' '}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="#experiencia" className="arcade-text-link">
              {t('Experience', 'Experiência')}{' '}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="arcade-object">
          <div className="arcade-scene-tag">
            <span>HAYVISION</span>
            <span>{t('CARTRIDGE SYSTEM', 'SISTEMA DE CARTUCHOS')}</span>
          </div>
          <ArcadeScene
            entries={entries}
            selected={selected}
            onSelect={choose}
          />
          <p className="arcade-scene-hint">
            {t(
              'Choose a cartridge on the shelf.',
              'Escolha um cartucho na estante.',
            )}
          </p>
          <div className="arcade-scene-caption" aria-live="polite">
            <p>
              <span className="arcade-led" />
              {t('Now inserted', 'Cartucho inserido')} ·{' '}
              <strong>{project.title}</strong>
            </p>
            <a href="#cartuchos" className="arcade-text-link">
              {t('Cartridge details', 'Detalhes do cartucho')}{' '}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <p className="arcade-scene-description" aria-live="polite">
            {project.description}{' '}
            <a href={`/missoes/${project.id}`}>
              {t('Read more', 'Ler mais')} ↗
            </a>
          </p>
        </div>
      </section>

      <section
        className="arcade-collection"
        id="cartuchos"
        aria-labelledby="collection-title"
      >
        <header className="arcade-section-heading">
          <div>
            <p className="arcade-eyebrow">
              01 · {t('The hardware shelf', 'A estante de jogos')}
            </p>
            <h2 id="collection-title">{t('The collection.', 'A coleção.')}</h2>
          </div>
          <p>
            {t(
              'Each cartridge is a project. Choose one to load it into the console and read its story.',
              'Cada cartucho é um projeto. Selecione um para inserir no console e conhecer sua história.',
            )}
          </p>
        </header>
        <div className="arcade-collection-grid">
          <div>
            <div className="arcade-shelf-nav">
              <span>
                {String(selected + 1).padStart(2, '0')} /{' '}
                {String(projects.length).padStart(2, '0')}
              </span>
              <div>
                <button
                  type="button"
                  aria-label={t('Previous cartridge', 'Cartucho anterior')}
                  onClick={() => choose(selected - 1)}
                >
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label={t('Next cartridge', 'Próximo cartucho')}
                  onClick={() => choose(selected + 1)}
                >
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
            <fieldset
              className="arcade-covers"
              aria-label={t('Choose a cartridge', 'Escolher cartucho')}
            >
              {projects.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className="arcade-cart"
                  aria-pressed={selected === index}
                  aria-label={t(
                    `Select ${item.title}`,
                    `Selecionar ${item.title}`,
                  )}
                  onClick={() => chooseFromCover(index)}
                >
                  <span className="arcade-cart-physical">
                    <img
                      src={`/media/cartuchos/${item.id}.webp`}
                      width={720}
                      height={480}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="arcade-cart-ribs" aria-hidden="true" />
                  </span>
                  <span className="arcade-cart-name">{item.title}</span>
                </button>
              ))}
            </fieldset>
          </div>
          <article
            className="arcade-current"
            ref={details}
            aria-live="polite"
            aria-atomic="true"
          >
            <div className="arcade-current-label">
              <span>HAY-{getProjectNumber(project)}</span>
              <span>{statusLabel(project.status, t)}</span>
            </div>
            <img
              key={project.id}
              className="arcade-current-cover"
              src={`/media/cartuchos/${project.id}.webp`}
              width={720}
              height={480}
              alt={t(
                `${project.title} cartridge cover`,
                `Capa do cartucho de ${project.title}`,
              )}
              decoding="async"
            />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="arcade-tech">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
            <div className="arcade-project-actions">
              <a href={`/missoes/${project.id}`} className="arcade-primary">
                {t('Read project', 'Ver projeto')}{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <ProjectLinks
                project={project}
                className="arcade-link-group"
                secondary
              />
            </div>
            <a
              className="arcade-mobile-return arcade-text-link"
              href="#cartuchos"
            >
              {t('Back to cartridges ↑', 'Voltar aos cartuchos ↑')}
            </a>
          </article>
        </div>
        <a className="arcade-text-link arcade-catalog-jump" href="#projetos">
          {t('Browse the complete catalog ↓', 'Ver o catálogo completo ↓')}
        </a>
      </section>
    </>
  );
}
