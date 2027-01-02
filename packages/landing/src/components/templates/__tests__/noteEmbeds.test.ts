import { describe, expect, it } from 'vitest';
import { resolveEmbed } from '@/components/templates/noteEmbeds';

describe('resolveEmbed', () => {
  it('reports unknown embeds and the empty registry', () => {
    expect(() => resolveEmbed('missing')).toThrow(
      'note: unknown embed "missing", expected one of: none'
    );
  });
});
