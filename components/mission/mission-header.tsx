'use client';
import { useTranslation, LanguageToggle } from '@/components/language';
import { ScrollProgress } from '@/components/portfolio/scroll-progress';
import { ThemeToggle } from '@/components/portfolio/theme-toggle';

// Menu de pausa reduzido das páginas de missão: voltar ao registro e trocar o tema.
export function MissionHeader({ projectId }: { projectId: string }) {
  const t = useTranslation();
  return (
    <>
      <ScrollProgress />
      <header className="pause-header">
        <nav aria-label={t('Navigation', 'Navegação')} className="pause-menu">
          <a
            href={`/?cartucho=${projectId}#cartuchos`}
            aria-label={t('Return to console', 'Voltar ao console')}
            className="pause-link rpg-cursor"
          >
            {t('Return to console', 'Voltar ao console')}
          </a>
          <a href="/#projetos" className="pause-link rpg-cursor">
            {t('Catalog', 'Catálogo')}
          </a>
          <span aria-hidden="true" className="pause-divider" />
          <LanguageToggle />
          <ThemeToggle />
        </nav>
      </header>
    </>
  );
}
