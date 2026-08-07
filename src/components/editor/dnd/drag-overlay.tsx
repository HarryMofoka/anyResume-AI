'use client';

import { DragOverlay as DndDragOverlay } from '@dnd-kit/core';

interface DragOverlayProps {
  children: React.ReactNode;
}

/**
 * DragOverlay component/function.
 * Handles core logic or rendering for this module.
 */
export function DragOverlay({ children }: DragOverlayProps) {
  return <DndDragOverlay>{children}</DndDragOverlay>;
}
