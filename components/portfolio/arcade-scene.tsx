'use client';

import { useEffect, useRef, useState } from 'react';

export function ArcadeScene({
  entries,
  selected,
  onSelect,
}: {
  entries: { id: string; title: string; color: number }[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<{
    select: (index: number) => void;
    dispose: () => void;
  } | null>(null);
  const selectedRef = useRef(selected);
  const callback = useRef(onSelect);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    callback.current = onSelect;
  }, [onSelect]);
  useEffect(() => {
    selectedRef.current = selected;
    engine.current?.select(selected);
  }, [selected]);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void import('./arcade-scene-engine')
          .then(({ createArcadeScene }) => {
            if (cancelled) return;
            try {
              engine.current = createArcadeScene(element, {
                entries,
                selected: selectedRef.current,
                onSelect: (index) => callback.current(index),
                onReady: () => setReady(true),
                reducedMotion: motion.matches,
              });
            } catch {
              setReady(false);
            }
          })
          .catch(() => setReady(false));
      },
      { rootMargin: '100px' },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
      engine.current?.dispose();
      engine.current = null;
    };
  }, [entries]);
  return (
    <div className="arcade-scene-frame" data-ready={ready}>
      {!ready && (
        <div className="arcade-fallback">
          <div className="arcade-fallback-tv">
            <img src={`/media/cartuchos/${entries[selected].id}.webp`} alt="" />
          </div>
          <div className="arcade-fallback-console">HAY / 16</div>
        </div>
      )}
      <div className="arcade-scene" ref={host} aria-hidden="true" />
    </div>
  );
}
