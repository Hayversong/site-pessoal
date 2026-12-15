'use client';
import { useTranslation } from '@/components/language';

import { useEffect, useRef, useState } from 'react';

const targetName = 'Hayverson';
const randomCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function getRandomCharacter(character: string) {
  if (character === ' ') return ' ';
  const index = Math.floor(Math.random() * randomCharacters.length);
  return randomCharacters[index];
}

type AnimatedNameProps = { className?: string };

export function AnimatedName({ className }: AnimatedNameProps) {
  const t = useTranslation();
  const [displayName, setDisplayName] = useState(targetName);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  function animateName() {
    if (intervalRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let revealedLetters = 0;

    intervalRef.current = setInterval(() => {
      setDisplayName(
        targetName
          .split('')
          .map((character, index) =>
            index < Math.floor(revealedLetters)
              ? character
              : getRandomCharacter(character),
          )
          .join(''),
      );

      revealedLetters += 0.35;

      if (revealedLetters >= targetName.length + 1) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        setDisplayName(targetName);
      }
    }, 55);
  }

  return (
    <div className={['hero-name', className].filter(Boolean).join(' ')}>
      <h1 className="rpg-title">
        <span className="sr-only">{targetName}</span>
        <span aria-hidden="true">{displayName}</span>
        <span aria-hidden="true" className="hero-name-cursor">
          _
        </span>
      </h1>
      <button
        type="button"
        onClick={animateName}
        className="hero-name-trigger"
        aria-label={t(
          'Shuffle the letters of my name',
          'Embaralhar as letras do nome',
        )}
        title={t(
          'Click to shuffle the letters',
          'Clique para embaralhar as letras',
        )}
      />
    </div>
  );
}
