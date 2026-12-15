import { describe, expect, it, vi } from 'vitest';
import { shareLink } from '../../site/js/share.js';

const URL = 'https://example.test/mindmap/#r=90-60-10-20';
const TITLE = 'My DISC result on Mindmap';

function failure(name) {
  return Object.assign(new Error(name), { name });
}

describe('shareLink', () => {
  it('uses the share sheet with only the title and the URL', async () => {
    const nav = { share: vi.fn().mockResolvedValue(undefined), clipboard: { writeText: vi.fn() } };
    expect(await shareLink(URL, TITLE, nav)).toBe('shared');
    expect(nav.share).toHaveBeenCalledWith({ title: TITLE, url: URL });
    expect(nav.clipboard.writeText).not.toHaveBeenCalled();
  });

  it('treats closing the share sheet as a cancel, not an error', async () => {
    const nav = {
      share: vi.fn().mockRejectedValue(failure('AbortError')),
      clipboard: { writeText: vi.fn() },
    };
    expect(await shareLink(URL, TITLE, nav)).toBe('cancelled');
    expect(nav.clipboard.writeText).not.toHaveBeenCalled();
  });

  it('copies the link when the share sheet fails', async () => {
    const nav = {
      share: vi.fn().mockRejectedValue(failure('NotAllowedError')),
      clipboard: { writeText: vi.fn().mockResolvedValue(undefined) },
    };
    expect(await shareLink(URL, TITLE, nav)).toBe('copied');
    expect(nav.clipboard.writeText).toHaveBeenCalledWith(URL);
  });

  it('copies the link when there is no share sheet', async () => {
    const nav = { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } };
    expect(await shareLink(URL, TITLE, nav)).toBe('copied');
    expect(nav.clipboard.writeText).toHaveBeenCalledWith(URL);
  });

  it('falls back to copying by hand when the clipboard refuses', async () => {
    const nav = { clipboard: { writeText: vi.fn().mockRejectedValue(failure('NotAllowedError')) } };
    expect(await shareLink(URL, TITLE, nav)).toBe('manual');
  });

  it('falls back to copying by hand when there is no clipboard either', async () => {
    expect(await shareLink(URL, TITLE, {})).toBe('manual');
  });
});
