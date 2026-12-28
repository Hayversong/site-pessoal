'use client';

import { useState } from 'react';
import { useTranslation } from '@/components/language';
import { bspFrames } from '@/data/notebook-bsp';

export function DungeonSequence() {
  const t = useTranslation();
  const [step, setStep] = useState(0);
  const stages = [
    {
      name: t('Division', 'Divisão'),
      detail: t(
        'BSP splits the map into eight rectangular regions.',
        'O BSP divide o mapa em oito regiões retangulares.',
      ),
    },
    {
      name: t('Rooms', 'Salas'),
      detail: t(
        'A room is carved inside each region, leaving space around the edges.',
        'Cada região ganha uma sala, com espaço entre ela e as bordas.',
      ),
    },
    {
      name: t('Corridors', 'Corredores'),
      detail: t(
        'Seven corridors connect the rooms into a single dungeon.',
        'Sete corredores ligam as salas numa única masmorra.',
      ),
    },
  ];
  return (
    <figure className="pixel-panel adventure-bsp" id="experimento-bsp">
      <div className="adventure-window-bar">
        <span className="rpg-kicker">
          {t('Dungeon experiment', 'Experimento de masmorra')}
        </span>
        <span className="adventure-id">BSP</span>
      </div>
      <div className="adventure-grid adventure-bsp-map">
        <svg
          aria-hidden="true"
          viewBox="-1 -1 58 34"
          shapeRendering="crispEdges"
        >
          <rect
            x="0"
            y="0"
            width="56"
            height="32"
            fill="none"
            stroke="currentColor"
            strokeWidth=".22"
          />
          {step === 0 ? (
            <path d={bspFrames[0]} fill="currentColor" />
          ) : (
            <>
              <path d={bspFrames[0]} fill="currentColor" opacity=".20" />
              <path d={bspFrames[1]} fill="currentColor" />
              {step === 2 && (
                <path d={bspFrames[2]} fill="currentColor" opacity=".6" />
              )}
            </>
          )}
        </svg>
      </div>

      <div className="adventure-bsp-notes">
        <p className="adventure-bsp-title">
          {t('How a dungeon is born', 'Como nasce uma masmorra')}
        </p>
        <p className="adventure-bsp-instruction">
          {t(
            'Choose a step to reveal the same map.',
            'Escolha uma etapa para revelar o mesmo mapa.',
          )}
        </p>
        <fieldset
          className="adventure-bsp-steps"
          aria-label={t('Generation steps', 'Etapas da geração')}
        >
          {stages.map(({ name }, index) => (
            <button
              key={index}
              type="button"
              aria-pressed={step === index}
              onClick={() => setStep(index)}
            >
              <span aria-hidden="true">0{index + 1}</span> {name}
            </button>
          ))}
        </fieldset>
        <p
          className="adventure-bsp-caption"
          aria-live="polite"
          aria-atomic="true"
        >
          <strong>{stages[step].name}: </strong>
          {stages[step].detail}
        </p>
      </div>
      <figcaption>
        <span>DunGenLab / BSP</span>
        <span>Seed: caderno-bsp · 56 × 32</span>
      </figcaption>
    </figure>
  );
}
