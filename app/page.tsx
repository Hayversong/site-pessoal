'use client';

import { LanguageToggle, useTranslation } from '@/components/language';
import { CartridgeRoom } from '@/components/portfolio/cartridge-room';
import { DungeonSequence } from '@/components/portfolio/dungeon-sequence';
import { CopyEmailButton } from '@/components/portfolio/copy-email-button';
import { ThemeToggle } from '@/components/portfolio/theme-toggle';
import { ProjectLinks } from '@/components/portfolio/project-links';
import {
  getProjects,
  getProjectNumber,
  getProjectKind,
  statusLabel,
  statusTone,
  type Project,
} from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { useEffect } from 'react';

function MissionCard({ project }: { project: Project }) {
  const t = useTranslation();
  const screenshot = project.id === 'dungenlab' || project.id === 'portfolio';
  return (
    <li
      className={`adventure-mission ${screenshot ? 'adventure-featured' : ''}`}
    >
      <header className="adventure-window-bar">
        <span className="rpg-kicker">
          {t('Mission', 'Missão')} {getProjectNumber(project)} ·{' '}
          {getProjectKind(project, t)}
        </span>
        <span className="quest-status" data-tone={statusTone[project.status]}>
          <span className="quest-status-mark" aria-hidden="true" />
          {statusLabel(project.status, t)}
        </span>
      </header>
      <div className="adventure-mission-body">
        {screenshot && (
          <figure className="adventure-screenshot">
            {/* Static export: the original, optimized project capture, not generated art. */}
            <img
              src={`/media/missoes/${project.id}/tela.webp`}
              alt={
                project.id === 'dungenlab'
                  ? t(
                      'BSP map surrounded by DunGenLab algorithm controls',
                      'Mapa BSP entre os controles de algoritmo do DunGenLab',
                    )
                  : t(
                      'Original RPG portfolio interface',
                      'Interface RPG original do portfólio',
                    )
              }
              loading="lazy"
              decoding="async"
              width="1366"
              height="768"
            />
            <figcaption>
              {project.id === 'portfolio'
                ? t(
                    'Previous RPG portfolio screenshot',
                    'Print da versão RPG anterior',
                  )
                : t('Project screenshot', 'Print do projeto')}
            </figcaption>
          </figure>
        )}
        <div className="adventure-mission-copy">
          <h3 className="rpg-title">{project.title}</h3>
          <p>{project.description}</p>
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
          <div className="adventure-actions">
            <a
              href={`/missoes/${project.id}`}
              className="pixel-btn"
              aria-label={t(
                `Read the mission log for ${project.title}`,
                `Ler o diário da missão ${project.title}`,
              )}
            >
              <span aria-hidden="true">▶</span>
              {t('Mission log', 'Diário da missão')}
            </a>
            <ProjectLinks project={project} className="contents" secondary />
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Home() {
  const t = useTranslation();
  const projects = getProjects(t);
  const completed = projects.filter(
    (p) => p.status === 'No ar' || p.status === 'Concluído',
  ).length;
  useEffect(() => {
    document.title = t(
      'Hayverson Monteiro | Full-stack Developer · Frontend Focus',
      'Hayverson Monteiro | Fullstack com foco em Frontend',
    );
  }, [t]);

  return (
    <div className="adventure" id="inicio">
      <a className="adventure-skip" href="#conteudo">
        {t('Skip to content', 'Pular para o conteúdo')}
      </a>
      <div className="adventure-shell">
        <header className="adventure-header">
          <a className="adventure-brand rpg-title" href="#inicio">
            <span aria-hidden="true">◆</span> Hayverson
          </a>
          <div className="adventure-controls">
            <LanguageToggle />
            <ThemeToggle />
          </div>
          <nav
            className="adventure-nav"
            aria-label={t('Main navigation', 'Navegação principal')}
          >
            <a href="#cartuchos">{t('Cartridges', 'Cartuchos')}</a>
            <a href="#projetos">{t('Projects', 'Projetos')}</a>
            <a href="#pesquisa">{t('Research', 'Pesquisa')}</a>
            <a href="#competencias">{t('Skills', 'Competências')}</a>
            <a href="#contato">{t('Contact', 'Contato')}</a>
          </nav>
        </header>
        <main id="conteudo" tabIndex={-1}>
          <div className="adventure-overview">
            <section
              className="adventure-hero pixel-panel"
              aria-labelledby="adventure-title"
            >
              <div className="adventure-window-bar">
                <span className="rpg-kicker">
                  <span aria-hidden="true">◆</span>{' '}
                  {t('Character sheet', 'Ficha do personagem')}
                </span>
                <span className="adventure-id">HAYLIGHT-001</span>
              </div>
              <div className="adventure-character">
                <figure className="adventure-portrait">
                  <img
                    src="/hayth-profile.webp"
                    alt={t('Portrait of Hayverson', 'Retrato de Hayverson')}
                    width="480"
                    height="640"
                    decoding="async"
                  />
                  <figcaption>{t('Player 01', 'Jogador 01')}</figcaption>
                </figure>
                <div className="adventure-intro">
                  <p className="rpg-kicker">
                    {t(
                      'Developer · Game creator',
                      'Desenvolvedor · Criador de jogos',
                    )}
                  </p>
                  <h1 id="adventure-title" className="rpg-title">
                    Hayverson Monteiro
                  </h1>
                  <p className="adventure-role">
                    {t(
                      'Full-stack developer · Frontend focus',
                      'Desenvolvedor fullstack · Foco em frontend',
                    )}
                  </p>
                  <p className="adventure-dialog">
                    {t(
                      'I build accessible interfaces, web applications and games. I document technical decisions, experiments and what I learn along the way.',
                      'Crio interfaces acessíveis, aplicações web e jogos. Registro as decisões técnicas, os experimentos e o que aprendo no caminho.',
                    )}
                  </p>
                  <div className="adventure-actions">
                    <a className="pixel-btn" href="#cartuchos">
                      <span aria-hidden="true">▶</span>
                      {t('Explore projects', 'Explorar projetos')}
                    </a>
                    <a
                      className="pixel-btn"
                      data-variant="ghost"
                      href="https://github.com/Hayversong"
                    >
                      GitHub ↗
                    </a>
                    <a
                      className="pixel-btn"
                      data-variant="ghost"
                      href="https://hayversong.itch.io"
                    >
                      itch.io ↗
                    </a>
                  </div>
                </div>
                <dl className="adventure-record">
                  <div>
                    <dt>{t('Missions', 'Missões')}</dt>
                    <dd>{String(projects.length).padStart(2, '0')}</dd>
                  </div>
                  <div>
                    <dt>{t('Live or finished', 'No ar ou concluídas')}</dt>
                    <dd>{String(completed).padStart(2, '0')}</dd>
                  </div>
                  <div>
                    <dt>{t('Focus', 'Foco')}</dt>
                    <dd>Web / Games</dd>
                  </div>
                </dl>
              </div>
            </section>
            <DungeonSequence />
          </div>

          <CartridgeRoom projects={projects} />

          <section
            id="projetos"
            className="adventure-section"
            aria-labelledby="adventure-projects"
          >
            <header className="adventure-section-title">
              <div>
                <p className="rpg-kicker">
                  01 / {t('Mission board', 'Registro de missões')}
                </p>
                <h2 id="adventure-projects" className="rpg-title">
                  {t('Projects', 'Projetos')}
                </h2>
              </div>
              <p>
                {t(
                  'Source code, playable demos and the story behind each project.',
                  'Código, demos e a história por trás de cada projeto.',
                )}
              </p>
            </header>
            <ul className="adventure-missions pixel-panel">
              {projects.map((project) => (
                <MissionCard key={project.id} project={project} />
              ))}
            </ul>
          </section>

          <div className="adventure-support">
            <section
              id="pesquisa"
              className="adventure-section"
              aria-labelledby="adventure-research"
            >
              <header className="adventure-section-title">
                <div>
                  <p className="rpg-kicker">
                    02 / {t('Discovery', 'Descobertas')}
                  </p>
                  <h2 id="adventure-research" className="rpg-title">
                    {t('Research and experiments', 'Pesquisa e experimentos')}
                  </h2>
                </div>
              </header>
              <article className="adventure-research">
                <header className="adventure-window-bar">
                  <span className="rpg-kicker">
                    {t('Research quest', 'Missão de pesquisa')}
                  </span>
                </header>
                <div className="adventure-research-copy">
                  <span className="quest-status" data-tone="progress">
                    <span className="quest-status-mark" aria-hidden="true" />
                    {t('Ongoing research', 'Pesquisa em andamento')}
                  </span>
                  <h3 className="rpg-title">QALO-K</h3>
                  <p>
                    {t(
                      'Research on network intrusion detection.',
                      'Pesquisa sobre detecção de intrusão em redes.',
                    )}
                  </p>
                </div>
              </article>
              <a
                href="#experimento-bsp"
                className="pixel-btn adventure-research-link"
                data-variant="ghost"
              >
                {t('DunGenLab · BSP experiment', 'DunGenLab · Experimento BSP')}
              </a>
            </section>

            <section
              id="competencias"
              className="adventure-section"
              aria-labelledby="adventure-skills"
            >
              <header className="adventure-section-title">
                <div>
                  <p className="rpg-kicker">
                    03 / {t('Inventory', 'Inventário')}
                  </p>
                  <h2 id="adventure-skills" className="rpg-title">
                    {t('Skills', 'Competências')}
                  </h2>
                </div>
              </header>
              <ul className="adventure-inventory pixel-panel">
                {skillGroups.map((group) => (
                  <li key={group.name}>
                    <h3 className="rpg-kicker">
                      {group.name === 'Dados'
                        ? t('Data', 'Dados')
                        : group.name === 'Ferramentas'
                          ? t('Tools', 'Ferramentas')
                          : group.name}
                    </h3>
                    <ul className="quest-items">
                      {group.skills.map((skill) => (
                        <li key={skill} className="quest-item">
                          {skill === 'APIs REST'
                            ? t('REST APIs', skill)
                            : skill}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section
            id="contato"
            className="adventure-section"
            aria-labelledby="adventure-contact"
          >
            <header className="adventure-section-title">
              <div>
                <p className="rpg-kicker">04 / {t('Dialogue', 'Diálogo')}</p>
                <h2 id="adventure-contact" className="rpg-title">
                  {t('Contact', 'Contato')}
                </h2>
              </div>
            </header>
            <div className="pixel-dialog adventure-contact">
              <img
                src="/charmander-avatar.jpg"
                alt=""
                width="400"
                height="400"
                loading="lazy"
                decoding="async"
              />
              <div>
                <p className="rpg-title">
                  {t('Let’s talk!', 'Vamos conversar!')}
                </p>
                <p>
                  {t(
                    'Want to discuss a project, an opportunity or game development?',
                    'Quer conversar sobre um projeto, uma oportunidade ou desenvolvimento de jogos?',
                  )}
                </p>
                <div className="adventure-actions">
                  <a
                    className="pixel-btn"
                    href="https://www.linkedin.com/in/hayverson-monteiro"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    className="pixel-btn"
                    data-variant="ghost"
                    href="https://github.com/Hayversong"
                  >
                    GitHub ↗
                  </a>
                  <CopyEmailButton email="hayversoon@gmail.com" />
                  <a
                    className="pixel-btn"
                    data-variant="ghost"
                    href="mailto:hayversoon@gmail.com"
                  >
                    {t('Send email', 'Enviar e-mail')}
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer className="adventure-footer">
          <span>
            {t(
              'Made with curiosity, coffee and a few retries',
              'Feito com curiosidade, café e algumas tentativas',
            )}
          </span>
          <a href="#inicio">{t('Back to top ↑', 'Voltar ao topo ↑')}</a>
        </footer>
      </div>
    </div>
  );
}
