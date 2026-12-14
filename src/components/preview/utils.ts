import type { ResumeSection, SummaryContent, SkillsContent } from '@/types/resume';

export function isSectionEmpty(section: ResumeSection): boolean {
  const content = section.content as any;
  // Malformed content (null / primitive) — treat as empty rather than throwing
  // on the `'items' in content` check below (issue #87).
  if (!content || typeof content !== 'object') return true;

  if (section.type === 'summary') {
    return !(content as SummaryContent).text;
  }

  if (section.type === 'skills') {
    const categories = (content as SkillsContent).categories;
    return !categories?.length || categories.every((cat) => !cat.skills?.length);
  }

  // work_experience, education, projects, certifications, languages, custom
  if ('items' in content) {
    return !content.items?.length;
  }

  return false;
}

/**
 * Escapes HTML and renders minimal inline markdown (**bold**, *italic*, `code`)
 * for client-side resume preview templates.
 */
export function md(text: unknown): string {
  if (text == null) return '';
  const escaped = String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

export function degreeField(degree?: unknown, field?: unknown): string {
  return [degree, field].map((v) => (v != null ? String(v).trim() : '')).filter(Boolean).join(' · ');
}
