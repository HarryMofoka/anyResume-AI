'use client';

import { Cpu } from 'lucide-react';
import { useSettingsStore } from '@/stores/settings-store';
import { useUIStore } from '@/stores/ui-store';
import { Badge } from '@/components/ui/badge';

export function AIModelBadge() {
  const { aiProvider, aiModel } = useSettingsStore();
  const openModal = useUIStore((s) => s.openModal);

  return (
    <button
      type="button"
      onClick={() => openModal('settings')}
      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer"
      title="Click to change AI Model & Settings"
    >
      <Cpu className="h-3.5 w-3.5 text-emerald-500" />
      <span className="capitalize">{aiProvider}</span>
      <span className="text-zinc-400">/</span>
      <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">{aiModel}</span>
    </button>
  );
}

export function LocaleSwitcher() {
  return <AIModelBadge />;
}
