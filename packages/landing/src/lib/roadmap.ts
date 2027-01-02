import roadmapJson from '@awesome-psychology/data/roadmap.json';
import type {
  RoadmapDefinition,
  RoadmapGroupDefinition,
  RoadmapStageDefinition,
} from '@awesome-psychology/data/roadmap';
import type { Resource } from '@awesome-psychology/data/resources';
import { getResources } from '@/lib/resources';

export interface RoadmapGroup extends Omit<
  RoadmapGroupDefinition,
  'resourceIds'
> {
  resources: Resource[];
}

export interface RoadmapStage extends Omit<RoadmapStageDefinition, 'groups'> {
  groups: RoadmapGroup[];
}

export interface Roadmap extends Omit<RoadmapDefinition, 'stages'> {
  stages: RoadmapStage[];
}

const resourcesById = new Map(
  getResources().map((resource) => [resource.id, resource])
);

const resolveResources = (ids: string[]): Resource[] =>
  ids.flatMap((id) => {
    const resource = resourcesById.get(id);
    return resource ? [resource] : [];
  });

const definition = roadmapJson as RoadmapDefinition;

const roadmap: Roadmap = {
  ...definition,
  stages: definition.stages.map((stage) => ({
    ...stage,
    groups: stage.groups.map((group) => ({
      ...group,
      resources: resolveResources(group.resourceIds),
    })),
  })),
};

export const getRoadmap = (): Roadmap => roadmap;

export const getRoadmapTopics = (): Resource[] =>
  roadmap.stages.flatMap((stage) =>
    stage.groups.flatMap((group) => group.resources)
  );

export const countRoadmapTopics = (): number => getRoadmapTopics().length;

export const countStageTopics = (stage: RoadmapStage): number =>
  stage.groups.reduce((total, group) => total + group.resources.length, 0);
