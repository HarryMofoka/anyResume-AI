'use client';

interface FieldWrapperProps {
  children: React.ReactNode;
  columns?: number;
}

/**
 * FieldWrapper component/function.
 * Handles core logic or rendering for this module.
 */
export function FieldWrapper({ children, columns = 2 }: FieldWrapperProps) {
  return (
    <div
      className="grid gap-3"
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {children}
    </div>
  );
}
