'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowUp, Code2, BriefcaseBusiness } from 'lucide-react';
import { LanguageToggle, useTranslation } from '@/components/language';
import { CartridgeRoom } from '@/components/portfolio/cartridge-room';
import { DungeonSequence } from '@/components/portfolio/dungeon-sequence';
import { CopyEmailButton } from '@/components/portfolio/copy-email-button';
import { ThemeToggle } from '@/components/portfolio/theme-toggle';
import { ProjectLinks } from '@/components/portfolio/project-links';
import {
  getProjects,
  getProjectNumber,
  statusLabel,
  type Project,
} from '@/data/projects';
import { skillGroups } from '@/data/skills';

function CatalogRow({ project }: { project: Project }) {
  const t = useTranslation();
  return (
    <li className="arcade-catalog-row">
      <a
        className="arcade-cover-link"
        href={`/missoes/${project.id}`}
        aria-label={t(`Read ${project.title}`, `Ler ${project.title}`)}
      >
        <img
          src={`/media/cartuchos/${project.id}.webp`}
          width={720}
          height={480}
          alt={t(`${project.title} cover`, `Capa de ${project.title}`)}
          loading="lazy"
          decoding="async"
        />
      </a>
      <div>
        <div className="arcade-catalog-meta">
          <span>HAY-{getProjectNumber(project)}</span>
          <span>{statusLabel(project.status, t)}</span>
        </div>
        <h3>
          <a href={`/missoes/${project.id}`}>
            {project.title} <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </h3>
        <p>{project.description}</p>
        <ul className="arcade-tech">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        <div className="arcade-project-actions">
          <a href={`/missoes/${project.id}`} className="arcade-text-link">
            {t('Read project', 'Ver projeto')}{' '}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <ProjectLinks
            project={project}
            className="arcade-link-group"
            secondary
          />
        </div>
      </div>
    </li>
  );
}

export default function Home() {
  const t = useTranslation();
  const projects = getProjects(t);
  const [activeSection, setActiveSection] = useState('cartuchos');
  useEffect(() => {
    const ids = ['cartuchos', 'experiencia', 'projetos', 'pesquisa', 'contato'];
    let frame = 0;
    const update = () => {
      frame = 0;
      const offset =
        (document.querySelector('.arcade-header')?.getBoundingClientRect()
          .height ?? 70) + 45;
      let active = ids[0];
      for (const id of ids) {
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <= offset
        )
          active = id;
      }
      setActiveSection(active);
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', scroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', scroll);
    };
  }, []);
  useEffect(() => {
    document.title = t(
      'Hayverson Monteiro | Developer and game creator',
      'Hayverson Monteiro | Desenvolvedor e criador de jogos',
    );
  }, [t]);

  return (
    <div className="arcade-portfolio">
      <a className="arcade-skip" href="#conteudo">
        {t('Skip to content', 'Pular para o conteúdo')}
      </a>
      <header className="arcade-header">
        <div className="arcade-header-inner">
          <a className="arcade-brand" href="#inicio">
            HAY<span>/</span>16 <small>Hayverson Monteiro</small>
          </a>
          <nav aria-label={t('Main navigation', 'Navegação principal')}>
            <a
              href="#cartuchos"
              aria-current={
                activeSection === 'cartuchos' ? 'location' : undefined
              }
            >
              {t('Cartridges', 'Cartuchos')}
            </a>
            <a
              href="#experiencia"
              aria-current={
                activeSection === 'experiencia' ? 'location' : undefined
              }
            >
              <span className="nav-wide">{t('Experience', 'Experiência')}</span>
              <span className="nav-compact">{t('Profile', 'Perfil')}</span>
            </a>
            <a
              href="#projetos"
              aria-current={
                activeSection === 'projetos' ? 'location' : undefined
              }
            >
              {t('Catalog', 'Catálogo')}
            </a>
            <a
              href="#pesquisa"
              aria-current={
                activeSection === 'pesquisa' ? 'location' : undefined
              }
            >
              {t('Research', 'Pesquisa')}
            </a>
            <a
              href="#contato"
              aria-current={
                activeSection === 'contato' ? 'location' : undefined
              }
            >
              {t('Contact', 'Contato')}
            </a>
          </nav>
          <div className="arcade-header-controls">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>
      </header>
      <main id="conteudo" className="arcade-main" tabIndex={-1}>
        <CartridgeRoom projects={projects} />
        <section
          className="arcade-editorial"
          id="experiencia"
          aria-labelledby="experience-title"
        >
          <header className="arcade-section-heading">
            <div>
              <p className="arcade-eyebrow">
                02 · {t('Player profile', 'Ficha do jogador')}
              </p>
              <h2 id="experience-title">
                {t('Player profile.', 'Experiência.')}
              </h2>
            </div>
            <p>
              {t(
                'Computer Science, user support, software development and games.',
                'Ciência da Computação, suporte a usuários, desenvolvimento de software e jogos.',
              )}
            </p>
          </header>
          <div className="arcade-experience-grid">
            <aside className="arcade-profile">
              <img
                src="/hayth-profile.webp"
                alt={t('Portrait of Hayverson', 'Retrato de Hayverson')}
                width="480"
                height="640"
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3>Hayverson Monteiro</h3>
                <p>
                  {t(
                    'Computer Science · UTFPR',
                    'Ciência da Computação · UTFPR',
                  )}
                </p>
                <dl>
                  <div>
                    <dt>{t('Based in', 'Localização')}</dt>
                    <dd>Santa Helena, PR</dd>
                  </div>
                  <div>
                    <dt>{t('Languages', 'Idiomas')}</dt>
                    <dd>
                      {t(
                        'Portuguese · Advanced English',
                        'Português · Inglês avançado',
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt>{t('Interests', 'Interesses')}</dt>
                    <dd>Web · Games · Cybersecurity</dd>
                  </div>
                </dl>
              </div>
            </aside>
            <div className="arcade-experience">
              <article>
                <p className="arcade-eyebrow">
                  UTFPR /{' '}
                  {t(
                    'Technical support and systems',
                    'Suporte técnico e sistemas',
                  )}
                </p>
                <h3>{t('IT internship', 'Estágio em TI')}</h3>
                <p>
                  {t(
                    'Developed a key lending system for UTFPR using PHP and Laravel.',
                    'Desenvolvi um sistema de empréstimo de chaves para a UTFPR em PHP e Laravel.',
                  )}
                </p>
                <p className="arcade-experience-contribution">
                  {t(
                    'Optimised PHP systems through refactoring and removal of unused code; investigated network routes and permission issues, restoring lab computers’ internet access.',
                    'Otimizei sistemas PHP com refatoração e remoção de código morto; investiguei problemas de rota e permissões, restabelecendo o acesso à internet de computadores de laboratório.',
                  )}
                </p>
                <p className="arcade-result">
                  <strong>20%</strong>{' '}
                  {t(
                    'benchmark improvement in the optimised system',
                    'de melhoria em benchmark do sistema otimizado',
                  )}
                </p>
              </article>
              <article>
                <p className="arcade-eyebrow">UTFPR / OUT 2025 – MAR 2026</p>
                <h3>DuoEduca</h3>
                <p>
                  {t(
                    'Fixed interface bugs in an educational board game, organised test feedback and researched minigames and mechanics to keep players engaged.',
                    'Corrigi bugs de interface em um jogo de tabuleiro educacional, organizei feedback dos testes e pesquisei minigames e mecânicas para manter o interesse dos jogadores.',
                  )}
                </p>
                <p className="arcade-result">
                  <strong>≈11.3%</strong>{' '}
                  {t(
                    'increase in interest estimated by the team after proposed interaction changes',
                    'de aumento de interesse estimado pela equipe após sugestões de novas interações',
                  )}
                </p>
              </article>
              <article>
                <p className="arcade-eyebrow">{t('Education', 'Formação')}</p>
                <h3>
                  {t(
                    'B.Sc. Computer Science',
                    'Bacharelado em Ciência da Computação',
                  )}
                </h3>
                <p>
                  {t(
                    'Federal University of Technology – Paraná. Expected graduation: second half of 2027.',
                    'Universidade Tecnológica Federal do Paraná. Previsão de conclusão: segundo semestre de 2027.',
                  )}
                </p>
              </article>
            </div>
          </div>
          <div id="competencias" className="arcade-skills">
            <h3>{t('Tools and languages', 'Ferramentas e linguagens')}</h3>
            <dl>
              {skillGroups.map((group) => (
                <div key={group.name}>
                  <dt>
                    {group.name === 'Dados'
                      ? t('Data', 'Dados')
                      : group.name === 'Ferramentas'
                        ? t('Tools', 'Ferramentas')
                        : group.name}
                  </dt>
                  <dd>{group.skills.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section
          className="arcade-editorial"
          id="projetos"
          aria-labelledby="catalog-title"
        >
          <header className="arcade-section-heading">
            <div>
              <p className="arcade-eyebrow">
                03 · {t('Project archive', 'Arquivo de projetos')}
              </p>
              <h2 id="catalog-title">
                {t('Project catalog.', 'Catálogo de projetos.')}
              </h2>
            </div>
            <p>
              {t(
                'The full collection, with source code, demos and technical notes.',
                'A coleção completa, com código, demos e decisões técnicas.',
              )}
            </p>
          </header>
          <ul className="arcade-catalog">
            {projects.map((project) => (
              <CatalogRow key={project.id} project={project} />
            ))}
          </ul>
        </section>
        <section
          className="arcade-editorial"
          id="pesquisa"
          aria-labelledby="research-title"
        >
          <header className="arcade-section-heading">
            <div>
              <p className="arcade-eyebrow">
                04 · {t('Lab notes', 'Caderno de laboratório')}
              </p>
              <h2 id="research-title">
                {t('Research and experiments.', 'Pesquisa e experimentos.')}
              </h2>
            </div>
            <p>
              {t(
                'A closer look at systems, algorithms and the ideas behind the games.',
                'Um olhar mais de perto sobre sistemas, algoritmos e as ideias por trás dos jogos.',
              )}
            </p>
          </header>
          <div className="arcade-research">
            <article className="arcade-research-copy">
              <p className="arcade-eyebrow">
                {t('Ongoing research', 'Pesquisa em andamento')}
              </p>
              <h3>QALO-K</h3>
              <p>
                {t(
                  'Research on network intrusion detection and experimental evaluation of clustering algorithms.',
                  'Pesquisa sobre detecção de intrusão em redes e avaliação experimental de algoritmos de agrupamento.',
                )}
              </p>
              <a href="#experimento-bsp" className="arcade-text-link">
                {t('Explore the BSP experiment', 'Explorar o experimento BSP')}{' '}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
            <DungeonSequence />
          </div>
        </section>
        <section
          className="arcade-editorial arcade-contact"
          id="contato"
          aria-labelledby="contact-title"
        >
          <header>
            <p className="arcade-eyebrow">
              05 · {t('Player two?', 'Jogador dois?')}
            </p>
            <h2 id="contact-title">{t('Let’s play.', 'Vamos conversar.')}</h2>
            <p>
              {t(
                'Open to opportunities, ideas and collaborations.',
                'Aberto a oportunidades, ideias e colaborações.',
              )}
            </p>
          </header>
          <div className="arcade-contact-links">
            <a href="https://www.linkedin.com/in/hayverson-monteiro">
              <BriefcaseBusiness size={17} aria-hidden="true" /> LinkedIn{' '}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="https://github.com/Hayversong">
              <Code2 size={17} aria-hidden="true" /> GitHub{' '}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href="https://hayversong.itch.io">
              itch.io <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <CopyEmailButton email="hayversoon@gmail.com" />
            <a href="mailto:hayversoon@gmail.com">
              {t('Send email', 'Enviar e-mail')}{' '}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer className="arcade-footer">
        <span>HAY / 16 · © 2026 Hayverson Monteiro</span>
        <a href="#inicio">
          {t('Back to top', 'Voltar ao topo')}{' '}
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}
