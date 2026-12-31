'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export type ArcadeCue = 'eject' | 'insert' | 'tv-off' | 'tv-on';

/**
 * Quiet sound design for a mechanical cartridge and CRT power switch.
 * No audio assets, music, looping sample, or network dependency.
 */
export function useArcadeAudio() {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  const device = useRef<{
    context: AudioContext;
    master: GainNode;
    noise: AudioBuffer;
  } | null>(null);

  useEffect(() => {
    try {
      enabledRef.current = localStorage.getItem('hay16-sound') === 'on';
      setEnabled(enabledRef.current);
    } catch {
      /* preferences are optional */
    }
    return () => {
      if (device.current) void device.current.context.close().catch(() => {});
      device.current = null;
    };
  }, []);

  const arm = useCallback(() => {
    if (!enabledRef.current) return;
    try {
      if (!device.current) {
        const context = new AudioContext();
        const master = context.createGain();
        master.gain.value = 0.19;
        master.connect(context.destination);
        const noise = context.createBuffer(
          1,
          Math.floor(context.sampleRate * 0.22),
          context.sampleRate,
        );
        const samples = noise.getChannelData(0);
        for (let i = 0; i < samples.length; i++)
          samples[i] = Math.random() * 2 - 1;
        device.current = { context, master, noise };
      }
      const context = device.current.context;
      if (context.state === 'suspended') void context.resume().catch(() => {});
    } catch {
      /* Browser may not provide Web Audio. */
    }
  }, []);

  function toggle() {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    try {
      localStorage.setItem('hay16-sound', next ? 'on' : 'off');
    } catch {
      /* optional */
    }
    if (next) {
      arm();
      if (device.current)
        device.current.master.gain.setTargetAtTime(
          0.19,
          device.current.context.currentTime,
          0.015,
        );
    } else if (device.current)
      device.current.master.gain.setTargetAtTime(
        0,
        device.current.context.currentTime,
        0.01,
      );
  }

  const play = useCallback((cue: ArcadeCue) => {
    const audio = device.current;
    if (
      !enabledRef.current ||
      document.hidden ||
      !audio ||
      audio.context.state !== 'running'
    )
      return;
    const { context, master, noise } = audio;
    const now = context.currentTime;
    function tap(
      delay: number,
      frequency: number,
      duration: number,
      volume: number,
    ) {
      const src = context.createBufferSource(),
        filter = context.createBiquadFilter(),
        gain = context.createGain();
      src.buffer = noise;
      filter.type = 'bandpass';
      filter.frequency.value = frequency;
      filter.Q.value = 0.9;
      const t = now + delay;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(volume, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      src.connect(filter).connect(gain).connect(master);
      src.start(t);
      src.stop(t + duration + 0.005);
      src.onended = () => {
        src.disconnect();
        filter.disconnect();
        gain.disconnect();
      };
    }
    function thunk(
      delay: number,
      start: number,
      end: number,
      duration: number,
      volume: number,
    ) {
      const source = context.createOscillator(),
        gain = context.createGain();
      const t = now + delay;
      source.type = 'sine';
      source.frequency.setValueAtTime(start, t);
      source.frequency.exponentialRampToValueAtTime(end, t + duration);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(volume, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      source.connect(gain).connect(master);
      source.start(t);
      source.stop(t + duration + 0.006);
      source.onended = () => {
        source.disconnect();
        gain.disconnect();
      };
    }
    if (cue === 'eject') {
      tap(0, 900, 0.065, 0.26);
      tap(0.06, 1600, 0.045, 0.15);
    }
    if (cue === 'insert') {
      tap(0, 1500, 0.04, 0.34);
      thunk(0.008, 155, 64, 0.1, 0.35);
      tap(0.055, 700, 0.05, 0.18);
    }
    if (cue === 'tv-off') {
      tap(0, 760, 0.045, 0.2);
      thunk(0.008, 260, 75, 0.13, 0.13);
    }
    if (cue === 'tv-on') {
      tap(0, 1800, 0.05, 0.21);
      thunk(0.025, 310, 660, 0.105, 0.12);
      tap(0.08, 2400, 0.1, 0.1);
    }
  }, []);

  return { enabled, toggle, arm, play };
}
