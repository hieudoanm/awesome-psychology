export type RoadmapStatus = 'done' | 'learning' | 'skipped';
export type RoadmapProgress = Record<string, RoadmapStatus>;

export const ROADMAP_STORAGE_KEY = 'awesome-psychology-roadmap-progress';

export const ROADMAP_STATUSES: RoadmapStatus[] = [
  'done',
  'learning',
  'skipped',
];

const isStatus = (value: unknown): value is RoadmapStatus =>
  typeof value === 'string' &&
  ROADMAP_STATUSES.includes(value as RoadmapStatus);

export const readRoadmapProgress = (storage: Storage): RoadmapProgress => {
  try {
    const raw = storage.getItem(ROADMAP_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return Object.fromEntries(
      Object.entries(parsed).filter(([, value]) => isStatus(value))
    ) as RoadmapProgress;
  } catch {
    return {};
  }
};

export const writeRoadmapProgress = (
  storage: Storage,
  progress: RoadmapProgress
): void => {
  try {
    storage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(progress));
  } catch {}
};

export const setRoadmapStatus = (
  progress: RoadmapProgress,
  topicId: string,
  status: RoadmapStatus | null
): RoadmapProgress => {
  const next = { ...progress };
  if (status === null) {
    delete next[topicId];
  } else {
    next[topicId] = status;
  }
  return next;
};

export const countByStatus = (
  progress: RoadmapProgress,
  status: RoadmapStatus
): number => Object.values(progress).filter((value) => value === status).length;
