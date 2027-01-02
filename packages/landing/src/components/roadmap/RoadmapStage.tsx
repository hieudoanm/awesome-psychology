import type { FC } from 'react';
import type { Resource } from '@awesome-psychology/data/resources';
import RoadmapNodeCard from '@/components/roadmap/RoadmapNodeCard';
import type { RoadmapProgress } from '@/components/roadmap/roadmap-progress';
import type { RoadmapStage as RoadmapStageModel } from '@/lib/roadmap';
import { countStageTopics } from '@/lib/roadmap';

interface RoadmapStageProps {
  stage: RoadmapStageModel;
  index: number;
  isLast: boolean;
  progress: RoadmapProgress;
  onSelect: (resource: Resource) => void;
}

const countDone = (
  stage: RoadmapStageModel,
  progress: RoadmapProgress
): number =>
  stage.groups.reduce(
    (total, group) =>
      total +
      group.resources.filter((resource) => progress[resource.id] === 'done')
        .length,
    0
  );

const RoadmapStage: FC<RoadmapStageProps> = ({
  stage,
  index,
  isLast,
  progress,
  onSelect,
}) => {
  const total = countStageTopics(stage);
  const done = countDone(stage, progress);

  return (
    <li className="flex gap-4 sm:gap-5">
      <div className="flex w-9 shrink-0 flex-col items-center">
        <div className="bg-primary text-primary-content z-10 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold shadow-sm">
          {index + 1}
        </div>
        {!isLast && <div className="bg-base-300 -mt-1 w-px flex-1" />}
      </div>

      <section id={stage.id} className="min-w-0 flex-1 scroll-mt-24 pb-10">
        <div className="border-base-300 bg-base-100 overflow-hidden rounded-2xl border shadow-sm">
          <header className="border-base-300 bg-base-200/50 border-b p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base-content text-xl font-bold">
                  {stage.title}
                </h3>
                <p className="text-base-content/65 mt-2 max-w-3xl text-sm leading-relaxed">
                  {stage.summary}
                </p>
              </div>
              <span className="badge badge-outline shrink-0">
                {done}/{total} done
              </span>
            </div>
            <p className="text-base-content/60 mt-4 rounded-xl text-sm leading-relaxed">
              <span className="text-base-content font-semibold">Outcome:</span>{' '}
              {stage.outcome}
            </p>
          </header>

          <div className="space-y-6 p-5">
            {stage.groups.map((group) => (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <div className="mb-3">
                  <h4
                    id={`group-${group.id}`}
                    className="text-base-content text-sm font-bold tracking-wide uppercase">
                    {group.title}
                  </h4>
                  <p className="text-base-content/55 mt-1 text-xs leading-relaxed">
                    {group.summary}
                  </p>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {group.resources.map((resource) => (
                    <RoadmapNodeCard
                      key={resource.id}
                      resource={resource}
                      status={progress[resource.id]}
                      onSelect={onSelect}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </li>
  );
};

RoadmapStage.displayName = 'RoadmapStage';

export default RoadmapStage;
