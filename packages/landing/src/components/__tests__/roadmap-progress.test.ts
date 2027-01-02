import { beforeEach, describe, expect, it } from 'vitest';
import {
  countByStatus,
  readRoadmapProgress,
  ROADMAP_STORAGE_KEY,
  setRoadmapStatus,
  writeRoadmapProgress,
} from '@/components/roadmap/roadmap-progress';

describe('roadmap progress storage', () => {
  beforeEach(() => window.localStorage.clear());

  it('round-trips valid statuses', () => {
    writeRoadmapProgress(window.localStorage, {
      memory: 'done',
      attention: 'learning',
    });
    expect(readRoadmapProgress(window.localStorage)).toEqual({
      memory: 'done',
      attention: 'learning',
    });
  });

  it('drops invalid stored values', () => {
    window.localStorage.setItem(
      ROADMAP_STORAGE_KEY,
      JSON.stringify({ memory: 'done', broken: 'finished' })
    );
    expect(readRoadmapProgress(window.localStorage)).toEqual({
      memory: 'done',
    });
  });

  it('sets and clears statuses immutably', () => {
    const initial = { memory: 'learning' as const };
    const done = setRoadmapStatus(initial, 'memory', 'done');
    expect(done.memory).toBe('done');
    expect(initial.memory).toBe('learning');
    expect(setRoadmapStatus(done, 'memory', null)).toEqual({});
  });

  it('counts statuses', () => {
    expect(countByStatus({ a: 'done', b: 'done', c: 'skipped' }, 'done')).toBe(
      2
    );
  });
});
