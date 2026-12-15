import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const html = readFileSync(new URL('../../site/index.html', import.meta.url), 'utf8');

const EXPECTED_CSP =
  "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; " +
  "font-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'";

describe('site/index.html', () => {
  it('carries the agreed Content-Security-Policy', () => {
    const match = html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]*)"/);
    expect(match?.[1]).toBe(EXPECTED_CSP);
  });

  it('uses only relative URLs, so it works under the /mindmap/ sub-path', () => {
    const urls = [...html.matchAll(/\s(?:src|href)="([^"]*)"/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.filter((url) => url.startsWith('/') || /^[a-z]+:/i.test(url))).toEqual([]);
  });

  it('sends no referrer', () => {
    expect(html).toContain('<meta name="referrer" content="no-referrer" />');
  });
});
