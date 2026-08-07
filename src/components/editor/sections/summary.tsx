'use client';

import { EditableRichText } from '../fields/editable-rich-text';
import type { ResumeSection, SummaryContent } from '@/types/resume';

interface Props {
  section: ResumeSection;
  onUpdate: (content: Partial<SummaryContent>) => void;
}

/**
 * SummarySection component/function.
 * Handles core logic or rendering for this module.
 */
export function SummarySection({ section, onUpdate }: Props) {
    const content = section.content as SummaryContent;

  return (
    <EditableRichText
      label={"Description"}
      value={content.text}
      onChange={(v) => onUpdate({ text: v })}
      rows={4}
    />
  );
}
