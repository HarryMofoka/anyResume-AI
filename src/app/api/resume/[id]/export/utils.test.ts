import { describe, expect, it } from 'vitest';
import {
  buildExportThemeCSS,
  DEFAULT_THEME,
  degreeField,
  esc,
  md,
  sanitizeAvatarUrl,
} from './utils';

describe('resume export utils', () => {
  it('escapes HTML and renders safe inline markdown', () => {
    expect(esc('<script>alert("x")</script>')).toBe('&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;');
    expect(md('Built **fast** *systems* with `TS` <img src=x onerror=alert(1)>')).toBe(
      'Built <strong>fast</strong> <em>systems</em> with <code>TS</code> &lt;img src=x onerror=alert(1)&gt;'
    );
  });

  it('formats degree and field cleanly', () => {
    expect(degreeField('BSc', 'Computer Science')).toBe('BSc · Computer Science');
    expect(degreeField('BSc', '')).toBe('BSc');
    expect(degreeField('', '')).toBe('');
  });

  it('sanitizes CSS injection payloads in buildExportThemeCSS', () => {
    const css = buildExportThemeCSS(
      {
        ...DEFAULT_THEME,
        primaryColor: 'red; } body { background: url(http://evil.test) }',
        fontFamily: 'Inter; } * { display:none',
      },
      'classic'
    );
    expect(css).not.toContain('evil.test');
    expect(css).not.toContain('display:none');
    expect(css).toContain(DEFAULT_THEME.primaryColor);
    expect(css).toContain(DEFAULT_THEME.fontFamily);
  });

  it('blocks private/internal/file avatar URLs and allows https or base64 data images', () => {
    expect(sanitizeAvatarUrl('http://127.0.0.1:8080/secret')).toBe('');
    expect(sanitizeAvatarUrl('file:///etc/passwd')).toBe('');
    expect(sanitizeAvatarUrl('https://169.254.169.254/latest/meta-data/')).toBe('');
    expect(sanitizeAvatarUrl('https://cdn.example.com/avatar.png')).toBe('https://cdn.example.com/avatar.png');
    expect(sanitizeAvatarUrl('data:image/png;base64,AAAA')).toBe('data:image/png;base64,AAAA');
  });
});
