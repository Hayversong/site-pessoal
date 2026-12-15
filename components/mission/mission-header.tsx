'use client';
import { useTranslation, LanguageToggle } from '@/components/language';
import { ScrollProgress } from '@/components/portfolio/scroll-progress';
import { ThemeToggle } from '@/components/portfolio/theme-toggle';

// Menu de pausa reduzido das páginas de missão: voltar ao registro e trocar o tema.
export function MissionHeader() {
  const t = useTranslation();
  return (
    <>
      <ScrollProgress />
      <header className="pause-header">
        <nav aria-label={t('Navigation', 'Navegação')} className="pause-menu">
          <a href="/" className="pause-link rpg-cursor">
            {t('Home', 'Início')}
          </a>
          <a href="/#projetos" className="pause-link rpg-cursor">
            {t('Missions', 'Missões')}
          </a>
          <span aria-hidden="true" className="pause-divider" />
          <LanguageToggle />
          <ThemeToggle />
        </nav>
      </header>
    </>
  );
}
