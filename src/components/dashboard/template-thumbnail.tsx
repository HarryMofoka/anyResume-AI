'use client';

import type React from 'react';

export interface TemplateThumbnailProps {
  template: string;
  className?: string;
}

function ClassicThumb() {
  return (
    <div className="flex h-full w-full flex-col gap-1.5 p-3">
      <div className="h-2.5 w-1/2 rounded bg-zinc-800" />
      <div className="h-1.5 w-1/3 rounded bg-zinc-300" />
      <div className="mt-2 h-px w-full bg-zinc-200" />
      <div className="h-1.5 w-full rounded bg-zinc-200" />
      <div className="h-1.5 w-5/6 rounded bg-zinc-200" />
      <div className="h-1.5 w-2/3 rounded bg-zinc-200" />
    </div>
  );
}

const thumbnails: Record<string, React.ComponentType> = {
  classic: ClassicThumb,
};

export function TemplateThumbnail({ template, className = '' }: TemplateThumbnailProps) {
  const Thumb = thumbnails[template] || ClassicThumb;
  return (
    <div className={`overflow-hidden rounded-md bg-white ${className}`}>
      <Thumb />
    </div>
  );
}
