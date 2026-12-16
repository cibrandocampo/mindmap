import { describe, expect, it, vi } from 'vitest';
import { copyLink } from '../../site/js/share.js';

const URL = 'https://example.test/mindmap/#r=90-60-10-20';

describe('copyLink', () => {
  it('copies the URL to the clipboard and nothing else', async () => {
    const nav = { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } };
    expect(await copyLink(URL, nav)).toBe(true);
    expect(nav.clipboard.writeText).toHaveBeenCalledWith(URL);
  });

  it('reports a failure when the clipboard refuses', async () => {
    const refused = Object.assign(new Error('denied'), { name: 'NotAllowedError' });
    const nav = { clipboard: { writeText: vi.fn().mockRejectedValue(refused) } };
    expect(await copyLink(URL, nav)).toBe(false);
  });

  it('reports a failure when there is no clipboard', async () => {
    expect(await copyLink(URL, {})).toBe(false);
  });
});
