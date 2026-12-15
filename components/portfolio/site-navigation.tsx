'use client';
import { useTranslation, LanguageToggle } from '@/components/language';

import { ArrowUp } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ThemeToggle } from '@/components/portfolio/theme-toggle';
import { ScrollProgress } from '@/components/portfolio/scroll-progress';

const sections = [
  { id: 'inicio', label: 'Início', en: 'Home', optional: true },
  { id: 'projetos', label: 'Projetos', en: 'Projects' },
  { id: 'competencias', label: 'Aprendizado', en: 'Learning' },
  { id: 'contato', label: 'Contato', en: 'Contact' },
];

export function SiteNavigation() {
  const t = useTranslation();
  const [activeSection, setActiveSection] = useState('inicio');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    const moveIndicator = () => {
      const link = nav.querySelector<HTMLElement>('[aria-current="location"]');
      if (!link || link.offsetWidth === 0) {
        indicator.dataset.ready = 'false';
        return;
      }
      indicator.style.setProperty('--indicator-x', `${link.offsetLeft}px`);
      indicator.style.setProperty('--indicator-top', `${link.offsetTop}px`);
      indicator.style.setProperty('--indicator-width', `${link.offsetWidth}px`);
      indicator.style.setProperty(
        '--indicator-height',
        `${link.offsetHeight}px`,
      );
      indicator.dataset.ready = 'true';
    };

    moveIndicator();
    // A fonte pixel carrega depois e muda a largura dos links.
    const observer = new ResizeObserver(moveIndicator);
    observer.observe(nav);
    window.addEventListener('resize', moveIndicator);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', moveIndicator);
    };
  }, [activeSection, t]);

  useEffect(() => {
    const elements = sections
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5] },
    );

    elements.forEach((element) => observer.observe(element));
    // O botão de topo só aparece quando a pessoa volta a subir, para não cobrir o conteúdo na leitura.
    let lastY = window.scrollY;
    const updateScroll = () => {
      const y = window.scrollY;
      if (y < 500) setShowBackToTop(false);
      else if (y < lastY - 4) setShowBackToTop(true);
      else if (y > lastY + 4) setShowBackToTop(false);
      lastY = y;
    };
    window.addEventListener('scroll', updateScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateScroll);
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      <header className="pause-header">
        <nav
          ref={navRef}
          aria-label={t('Main navigation', 'Navegação principal')}
          className="pause-menu"
        >
          <span
            ref={indicatorRef}
            className="pause-indicator"
            aria-hidden="true"
          />
          {sections.map(({ id, label, en, optional }) => (
            <a
              key={id}
              className={
                optional
                  ? 'pause-link rpg-cursor nav-link-optional'
                  : 'pause-link rpg-cursor'
              }
              href={`#${id}`}
              aria-current={activeSection === id ? 'location' : undefined}
            >
              {t(en, label)}
            </a>
          ))}
          <span aria-hidden="true" className="pause-divider" />
          <LanguageToggle />
          <ThemeToggle />
        </nav>
      </header>
      <a
        href="#inicio"
        className={`pixel-btn pause-back-top ${showBackToTop ? 'pause-back-top-visible' : ''}`}
        data-variant="ghost"
        aria-label={t('Back to top', 'Voltar ao topo')}
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp aria-hidden="true" />
      </a>
    </>
  );
}
