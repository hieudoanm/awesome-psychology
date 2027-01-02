export interface RoadmapGroupDefinition {
  id: string;
  title: string;
  summary: string;
  resourceIds: string[];
}

export interface RoadmapStageDefinition {
  id: string;
  title: string;
  summary: string;
  outcome: string;
  groups: RoadmapGroupDefinition[];
}

export interface RoadmapDefinition {
  slug: string;
  title: string;
  description: string;
  stages: RoadmapStageDefinition[];
}

const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const roadmapResourceIds = (roadmap: RoadmapDefinition): string[] =>
  roadmap.stages.flatMap((stage) =>
    stage.groups.flatMap((group) => group.resourceIds)
  );

const requireText = (
  errors: string[],
  label: string,
  field: string,
  value: string
): void => {
  if (value.trim() === '') errors.push(`${label}: empty "${field}"`);
};

const validateId = (
  errors: string[],
  label: string,
  id: string,
  seen: Set<string>
): void => {
  if (!ID_PATTERN.test(id)) {
    errors.push(`${label}: id "${id}" is not lowercase-hyphen`);
  }
  if (seen.has(id)) errors.push(`${label}: duplicate id "${id}"`);
  seen.add(id);
};

export const validateRoadmap = (
  roadmap: RoadmapDefinition,
  validResourceIds: ReadonlySet<string>
): string[] => {
  const errors: string[] = [];
  requireText(errors, 'roadmap', 'slug', roadmap.slug);
  requireText(errors, 'roadmap', 'title', roadmap.title);
  requireText(errors, 'roadmap', 'description', roadmap.description);
  validateId(errors, 'roadmap', roadmap.slug, new Set());
  if (roadmap.stages.length === 0) errors.push('roadmap: no stages');

  const seenStageIds = new Set<string>();
  const seenGroupIds = new Set<string>();
  const seenResourceIds = new Set<string>();

  for (const stage of roadmap.stages) {
    const label = `stage ${stage.id || '(no id)'}`;
    validateId(errors, label, stage.id, seenStageIds);
    requireText(errors, label, 'title', stage.title);
    requireText(errors, label, 'summary', stage.summary);
    requireText(errors, label, 'outcome', stage.outcome);
    if (stage.groups.length === 0) errors.push(`${label}: no groups`);

    for (const group of stage.groups) {
      const groupLabel = `${label}/group ${group.id || '(no id)'}`;
      validateId(errors, groupLabel, group.id, seenGroupIds);
      requireText(errors, groupLabel, 'title', group.title);
      requireText(errors, groupLabel, 'summary', group.summary);
      if (group.resourceIds.length === 0) {
        errors.push(`${groupLabel}: no resources`);
      }

      for (const resourceId of group.resourceIds) {
        if (!validResourceIds.has(resourceId)) {
          errors.push(`${groupLabel}: unknown resource id "${resourceId}"`);
        }
        if (seenResourceIds.has(resourceId)) {
          errors.push(`${groupLabel}: duplicate resource id "${resourceId}"`);
        }
        seenResourceIds.add(resourceId);
      }
    }
  }

  for (const resourceId of validResourceIds) {
    if (!seenResourceIds.has(resourceId)) {
      errors.push(`roadmap: resource "${resourceId}" is not mapped`);
    }
  }

  return errors;
};
