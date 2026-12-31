'use client';

import { useEffect, useRef, useState } from 'react';
import type { ArcadeCue } from './arcade-audio';

export function ArcadeScene({
  entries,
  selected,
  onSelect,
  onCue,
}: {
  entries: { id: string; title: string; color: number }[];
  selected: number;
  onSelect: (index: number) => void;
  onCue: (cue: ArcadeCue) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<{
    select: (index: number) => void;
    dispose: () => void;
  } | null>(null);
  const selectedRef = useRef(selected);
  const callback = useRef(onSelect);
  const cueCallback = useRef(onCue);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    callback.current = onSelect;
    cueCallback.current = onCue;
  }, [onSelect, onCue]);
  useEffect(() => {
    const changed = selectedRef.current !== selected;
    selectedRef.current = selected;
    if (engine.current) engine.current.select(selected);
    else if (changed) {
      cueCallback.current('tv-off');
      const insert = window.setTimeout(
        () => cueCallback.current('insert'),
        170,
      );
      const boot = window.setTimeout(() => cueCallback.current('tv-on'), 260);
      return () => {
        window.clearTimeout(insert);
        window.clearTimeout(boot);
      };
    }
  }, [selected]);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    setReady(false);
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
                onCue: (cue) => cueCallback.current(cue),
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
            <img
              key={entries[selected].id}
              className="game-fallback-cover"
              src={`/media/cartuchos/${entries[selected].id}.webp`}
              alt=""
            />
          </div>
          <div className="arcade-fallback-console">HAY / 16</div>
        </div>
      )}
      <div className="arcade-scene" ref={host} aria-hidden="true" />
    </div>
  );
}
