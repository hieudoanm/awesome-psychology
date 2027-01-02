import { describe, expect, it } from 'vitest';
import { getResources } from '@/lib/resources';
import {
  countRoadmapTopics,
  countStageTopics,
  getRoadmap,
  getRoadmapTopics,
} from '@/lib/roadmap';

describe('roadmap resolution', () => {
  it('resolves every catalogue resource into ten ordered stages', () => {
    const roadmap = getRoadmap();
    expect(roadmap.stages).toHaveLength(10);
    expect(countRoadmapTopics()).toBe(getResources().length);
    expect(new Set(getRoadmapTopics().map((topic) => topic.id)).size).toBe(
      getResources().length
    );
  });

  it('preserves resource order within each stage', () => {
    const roadmap = getRoadmap();
    const foundations = roadmap.stages.find(
      (stage) => stage.id === 'foundations'
    );
    const reasoning = roadmap.stages.find(
      (stage) => stage.id === 'reasoning-training'
    );
    expect(foundations?.groups[0].resources.map((r) => r.id)).toEqual([
      'biological-psychology',
      'cognitive-psychology',
      'developmental-psychology',
      'social-psychology',
    ]);
    expect(reasoning && countStageTopics(reasoning)).toBe(18);
  });

  it('resolves rich resource metadata rather than copying it', () => {
    const nBack = getRoadmapTopics().find((topic) => topic.id === 'n-back');
    expect(nBack?.name).toBe('N-Back');
    expect(nBack?.type).toBe('Game');
    expect(nBack?.url).toContain('/games/psychology/cognitive/memory/n-back');
  });
});
