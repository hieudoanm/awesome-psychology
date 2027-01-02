import { describe, expect, it } from 'vitest';
import { getResources } from '@/lib/resources';
import {
  countRoadmapTopics,
  countStageTopics,
  getRoadmap,
  getRoadmapTopics,
} from '@/lib/roadmap';

describe('roadmap resolution', () => {
  it('resolves every catalogue resource into seven ordered stages', () => {
    const roadmap = getRoadmap();
    expect(roadmap.stages).toHaveLength(7);
    expect(countRoadmapTopics()).toBe(getResources().length);
    expect(new Set(getRoadmapTopics().map((topic) => topic.id)).size).toBe(
      getResources().length
    );
  });

  it('preserves resource order within each stage', () => {
    const roadmap = getRoadmap();
    expect(roadmap.stages[0].groups[0].resources.map((r) => r.id)).toEqual([
      'biological-psychology',
      'cognitive-psychology',
      'developmental-psychology',
      'social-psychology',
    ]);
    expect(countStageTopics(roadmap.stages[6])).toBe(18);
  });

  it('resolves rich resource metadata rather than copying it', () => {
    const nBack = getRoadmapTopics().find((topic) => topic.id === 'n-back');
    expect(nBack?.name).toBe('N-Back');
    expect(nBack?.type).toBe('Game');
    expect(nBack?.url).toContain('/games/psychology/cognitive/memory/n-back');
  });
});
