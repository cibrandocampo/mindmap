import { describe, expect, it } from 'vitest';
import { encodeFragment, parseFragment } from '../../site/js/share.js';

describe('encodeFragment', () => {
  it('writes the percentages in D-I-S-C order', () => {
    expect(encodeFragment({ C: 61, S: 30, I: 45, D: 72 })).toBe('r=72-45-30-61');
  });
});

describe('parseFragment', () => {
  it.each([
    { D: 72, I: 45, S: 30, C: 61 },
    { D: 0, I: 0, S: 0, C: 0 },
    { D: 100, I: 100, S: 100, C: 100 },
    { D: 5, I: 100, S: 0, C: 99 },
  ])('reads back what encodeFragment wrote: %o', (p) => {
    expect(parseFragment(`#${encodeFragment(p)}`)).toEqual(p);
  });

  it('accepts the fragment without its leading #', () => {
    expect(parseFragment('r=1-2-3-4')).toEqual({ D: 1, I: 2, S: 3, C: 4 });
  });

  it.each([
    '',
    '#',
    '#r=',
    '#r=1-2-3',
    '#r=1-2-3-4-5',
    '#r=101-2-3-4',
    '#r=-1-2-3-4',
    '#r=1.5-2-3-4',
    '#r=07-2-3-4',
    '#r=+7-2-3-4',
    '#r=1- 2-3-4',
    '#r=1-2-3-4&x=1',
    '#r=1-2-3-4 ',
    '#s=1-2-3-4',
    '#R=1-2-3-4',
    '#r=1--3-4',
    '#x=1&r=1-2-3-4',
  ])('rejects %j', (hash) => {
    expect(parseFragment(hash)).toBeNull();
  });
});
