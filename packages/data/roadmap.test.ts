import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import roadmapJson from './roadmap.json' with { type: 'json' };
import {
  roadmapResourceIds,
  validateRoadmap,
  type RoadmapDefinition,
} from './roadmap.ts';

const roadmap = roadmapJson as RoadmapDefinition;

const validIds = new Set(roadmapResourceIds(roadmap));

describe('roadmap definition', () => {
  it('maps every referenced resource exactly once', () => {
    const ids = roadmapResourceIds(roadmap);
    assert.equal(ids.length, new Set(ids).size);
    assert.deepEqual(validateRoadmap(roadmap, validIds), []);
  });

  it('reports unknown and unmapped resources', () => {
    const broken = structuredClone(roadmap);
    broken.stages[0].groups[0].resourceIds[0] = 'missing-resource';
    const errors = validateRoadmap(broken, validIds);
    assert.ok(errors.some((error) => error.includes('unknown resource id')));
    assert.ok(errors.some((error) => error.includes('not mapped')));
  });

  it('orders stages progressively', () => {
    assert.deepEqual(
      roadmap.stages.map((stage) => stage.id),
      [
        'survey-the-field',
        'research-methods',
        'foundations',
        'cognitive-processes',
        'personality-emotion-health',
        'clinical-literacy',
        'self-assessment-practice',
        'attention-training',
        'memory-training',
        'reasoning-training',
      ]
    );
  });
});
