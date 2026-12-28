'use client';
import { useTranslation } from '@/components/language';

import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { popText } from '@/lib/retro-fx';

type CopyEmailButtonProps = { email: string };
type CopyStatus = 'idle' | 'copied' | 'selected' | 'failed';

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const t = useTranslation();
  const messages: Record<CopyStatus, string> = {
    idle: '',
    copied: t('> email copied!', '> e-mail copiado!'),
    selected: t(
      '> address selected. Copy it manually.',
      '> endereço selecionado. Copie manualmente.',
    ),
    failed: t('> copying unavailable.', '> cópia indisponível.'),
  };

  const [status, setStatus] = useState<CopyStatus>('idle');
  const [user, domain] = email.split('@');
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );

  async function handleCopy(event: React.MouseEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(email);
      setStatus('copied');
      popText(
        box.left + box.width / 2,
        box.top,
        t('Item acquired: email!', 'Item obtido: e-mail!'),
      );
    } catch {
      const selection = window.getSelection();
      const emailNode = document.getElementById('contact-email');
      const range = document.createRange();
      if (emailNode && selection) {
        range.selectNodeContents(emailNode);
        selection.removeAllRanges();
        selection.addRange(range);
        setStatus(
          selection.toString().trim() === email ? 'selected' : 'failed',
        );
      } else {
        setStatus('failed');
      }
    }
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setStatus('idle'), 2500);
  }

  return (
    <div className="copy-email">
      <button
        type="button"
        className="pixel-btn rpg-cursor copy-email-btn"
        data-variant="ghost"
        onClick={handleCopy}
        aria-label={t(
          `Copy ${email} to the clipboard`,
          `Copiar o e-mail ${email} para a área de transferência`,
        )}
      >
        {status === 'copied' ? (
          <Check aria-hidden="true" />
        ) : (
          <Copy aria-hidden="true" />
        )}
        <span id="contact-email" className="copy-email-address">
          {user}@<wbr />
          {domain}
        </span>
      </button>
      <output
        className="copy-email-log"
        aria-live="polite"
        data-status={status}
      >
        {messages[status]}
      </output>
    </div>
  );
}
