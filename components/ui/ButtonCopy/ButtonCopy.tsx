'use client';

import { uiIcons } from '@/icon/ui';
import { cn } from '@/lib/utils/cn';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

const SIZE = 10;

type Props = {
  value: string;
};

export function CopyButton({ value }: Props) {
  const t = useTranslations();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        'flex items-center gap-2',
        'rounded-md px-2.5 py-1.5',
        'text-xs',
        'transition-colors duration-200',
        'hover:bg-neutral-300/70 dark:hover:bg-neutral-700/70',
        copied && 'text-green-600 dark:text-green-400',
        !copied && 'text-neutral-600 dark:text-neutral-400',
      )}
    >
      {copied ? (
        <>
          <uiIcons.check width={SIZE} height={SIZE} />
          {t('copied')}
        </>
      ) : (
        <>
          <uiIcons.copy width={SIZE} height={SIZE} />
          {t('copy')}
        </>
      )}
    </button>
  );
}
