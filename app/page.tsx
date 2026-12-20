'use client';

import { LanguageToggle, useTranslation } from '@/components/language';
import { CopyEmailButton } from '@/components/portfolio/copy-email-button';
import { ThemeToggle } from '@/components/portfolio/theme-toggle';
import { getProjects, statusLabel } from '@/data/projects';
import Link from 'next/link';
import { useEffect } from 'react';

function DungeonFigure() {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 285" fill="none">
      <path
        d="M48 38h83v62H96v27h64v-15h30V80h59v37h33V78h33V35h47V23h74v67h-74V72h-21v39h-33v30h35v-19h57v27h-28v23h-23v31h45v-24h45v79h-93v-24h-43v-35h-24v49h-45v-19h-28v-33h-45v29h-34v29H52v-69h71v19h14v-26h34v-39h-16v-17H80v-39H48Z"
        fill="currentColor"
        fillOpacity=".09"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="miter"
      />
      <path
        d="M73 64h10v10H73zM393 49h10v10h-10zM397 216h10v10h-10zM80 214h10v10H80zM208 143h10v10h-10z"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M101 84v15m12 27h14m100-11h14m37 16v17m63 39h13m19 24h14M244 215v15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 3"
      />
    </svg>
  );
}

function ResearchFigure() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 78"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
    >
      <path d="M40 12h55v24H40zM40 24h55m-27 12v19m-44 0h93m-93 0v10m44-10v10m49-10v10M14 65h20v10H14zm44 0h20v10H58zm49 0h20v10h-20z" />
      <path d="M100 20h15m19-11 14 5v11c0 9-8 15-14 18-7-4-14-9-14-18V14zm0 10v9m0 4v2" />
      <path d="M47 18h3m-3 12h3" />
    </svg>
  );
}

export default function Home() {
  const t = useTranslation();
  const projects = getProjects(t);
  const [featured, ...remaining] = projects;
  useEffect(() => {
    document.title = t(
      'Hayverson Monteiro | Lab notebook',
      'Hayverson Monteiro | Caderno de laboratório',
    );
  }, [t]);

  return (
    <div className="notebook" id="inicio">
      <a className="notebook-skip" href="#conteudo">
        {t('Skip to content', 'Pular para o conteúdo')}
      </a>
      <div className="notebook-shell">
        <header className="notebook-header">
          <a className="notebook-name" href="#inicio">
            Hayverson Monteiro
          </a>
          <nav
            className="notebook-nav"
            aria-label={t('Main navigation', 'Navegação principal')}
          >
            <a href="#projetos">{t('Projects', 'Projetos')}</a>
            <a href="#pesquisa">{t('Research', 'Pesquisa')}</a>
            <a href="#competencias">{t('About', 'Sobre')}</a>
          </nav>
          <div className="notebook-controls">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </header>

        <main id="conteudo" tabIndex={-1}>
          <section className="notebook-hero" aria-labelledby="notebook-title">
            <div>
              <p className="notebook-kicker">
                {t('Lab notebook', 'Caderno de laboratório')}
              </p>
              <h1 id="notebook-title">
                {t(
                  'A notebook of projects and experiments.',
                  'Um caderno de projetos e experimentos.',
                )}
              </h1>
              <p className="notebook-lead">
                {t(
                  'Web, games and research in practice.',
                  'Web, jogos e pesquisa em prática.',
                )}
              </p>
              <a className="notebook-cta" href="#projetos">
                <span aria-hidden="true">▸</span>
                {t('Explore projects', 'Explorar projetos')}
              </a>
            </div>
            <figure className="notebook-figure">
              <div className="notebook-grid">
                <DungeonFigure />
              </div>
              <figcaption>
                <span>Fig. 01 / DunGenLab</span>
                <span>{t('Dungeon schematic', 'Esquema de masmorra')}</span>
              </figcaption>
            </figure>
          </section>

          <section
            id="projetos"
            className="notebook-section"
            aria-labelledby="notebook-projects"
          >
            <h2 id="notebook-projects">
              {t('Featured experiments', 'Experimentos em destaque')}
            </h2>
            <ol className="notebook-index">
              {featured && (
                <li className="notebook-entry">
                  <span className="notebook-number" aria-hidden="true">
                    01
                  </span>
                  <div className="notebook-grid notebook-thumb">
                    <DungeonFigure />
                  </div>
                  <div className="notebook-entry-copy">
                    <h3>
                      <Link href={`/missoes/${featured.id}`}>
                        {featured.title}
                      </Link>
                    </h3>
                    <p>
                      {t(
                        'From seed to map, one step at a time.',
                        'Da semente ao mapa, passo a passo.',
                      )}
                    </p>
                  </div>
                  <span className="notebook-stamp">
                    {t('Procedural generation', 'Geração procedural')}
                  </span>
                </li>
              )}
              <li className="notebook-entry" id="pesquisa">
                <span className="notebook-number" aria-hidden="true">
                  02
                </span>
                <div className="notebook-grid notebook-thumb">
                  <ResearchFigure />
                </div>
                <div className="notebook-entry-copy">
                  <h3>QALO-K</h3>
                  <p>
                    {t(
                      'Research on network intrusion detection.',
                      'Pesquisa sobre detecção de intrusão em redes.',
                    )}
                  </p>
                </div>
                <span className="notebook-stamp">
                  {t('Ongoing research', 'Pesquisa em andamento')}
                </span>
              </li>
            </ol>
          </section>

          <section
            className="notebook-section notebook-archive"
            aria-labelledby="notebook-archive"
          >
            <h2 id="notebook-archive">
              {t('More project notes', 'Outras notas de projeto')}
            </h2>
            <ul>
              {remaining.map((project) => (
                <li key={project.id}>
                  <div>
                    <h3>
                      <Link href={`/missoes/${project.id}`}>
                        {project.title}
                      </Link>
                    </h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="notebook-stamp">
                    {statusLabel(project.status, t)}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="competencias"
            className="notebook-section notebook-about"
            aria-labelledby="notebook-about"
          >
            <div>
              <h2 id="notebook-about">{t('About', 'Sobre')}</h2>
              <p>
                {t(
                  'I’m a full-stack developer with a frontend focus. I build for the web, make games and document what I learn along the way.',
                  'Sou desenvolvedor fullstack com foco em frontend. Crio pra web, faço jogos e registro o que aprendo no caminho.',
                )}
              </p>
            </div>
            <div id="contato">
              <h2>{t('Contact', 'Contato')}</h2>
              <div className="notebook-contact">
                <a href="https://github.com/Hayversong">GitHub</a>
                <a href="https://www.linkedin.com/in/hayverson-monteiro">
                  LinkedIn
                </a>
                <CopyEmailButton email="hayversoon@gmail.com" />
              </div>
            </div>
          </section>
        </main>

        <footer className="notebook-footer">
          <span>
            {t(
              'The notebook of Hayverson Monteiro',
              'O caderno de Hayverson Monteiro',
            )}
          </span>
          <a href="#inicio">{t('Back to top ↑', 'Voltar ao topo ↑')}</a>
        </footer>
      </div>
    </div>
  );
}
