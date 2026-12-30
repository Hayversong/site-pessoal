'use client';

import { useEffect } from 'react';
import {
  clearWarp,
  prefersReducedMotion,
  warpArrival,
  warpTo,
} from '@/lib/retro-fx';

/**
 * The retro battle-style wipe is reserved for opening and leaving a project.
 * Ordinary section anchors, cartridge selection, theme changes and external
 * destinations keep their native interaction and do not trigger the effect.
 */
export function ProjectTransitions() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        prefersReducedMotion()
      )
        return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href]',
      );
      if (
        !link ||
        link.hasAttribute('download') ||
        (link.target && link.target !== '_self')
      )
        return;
      if (
        link.origin !== window.location.origin ||
        link.pathname === window.location.pathname
      )
        return;
      const isProject = (pathname: string) =>
        /^\/missoes\/[^/]+\/?$/.test(pathname);
      if (!isProject(link.pathname) && !isProject(window.location.pathname))
        return;
      // A non-project internal URL should not be treated as part of the case-study flow.
      if (!isProject(link.pathname) && link.pathname !== '/') return;
      event.preventDefault();
      warpTo(link.href);
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) clearWarp();
    };
    warpArrival();
    document.addEventListener('click', onClick);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('pageshow', onPageShow);
    };
  }, []);
  return null;
}
