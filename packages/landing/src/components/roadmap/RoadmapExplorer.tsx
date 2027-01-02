'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FC } from 'react';
import { PiArrowClockwise, PiMouseLeftClick } from 'react-icons/pi';
import type { Resource } from '@awesome-psychology/data/resources';
import RoadmapDetail from '@/components/roadmap/RoadmapDetail';
import type { RoadmapTopicSelection } from '@/components/roadmap/RoadmapDetail';
import RoadmapStage from '@/components/roadmap/RoadmapStage';
import {
  countByStatus,
  readRoadmapProgress,
  setRoadmapStatus,
  writeRoadmapProgress,
} from '@/components/roadmap/roadmap-progress';
import type { RoadmapStatus } from '@/components/roadmap/roadmap-progress';
import type { Roadmap } from '@/lib/roadmap';

interface RoadmapExplorerProps {
  roadmap: Roadmap;
}

const buildSelections = (roadmap: Roadmap): RoadmapTopicSelection[] =>
  roadmap.stages.flatMap((stage) =>
    stage.groups.flatMap((group) =>
      group.resources.map((resource) => ({
        resource,
        stageTitle: stage.title,
        groupTitle: group.title,
      }))
    )
  );

const RoadmapExplorer: FC<RoadmapExplorerProps> = ({ roadmap }) => {
  const selections = useMemo(() => buildSelections(roadmap), [roadmap]);
  const [progress, setProgress] = useState<Record<string, RoadmapStatus>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(readRoadmapProgress(window.localStorage));
      setHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (hydrated) writeRoadmapProgress(window.localStorage, progress);
  }, [hydrated, progress]);

  const selected = selections.find(
    (selection) => selection.resource.id === selectedId
  );
  const total = selections.length;
  const done = countByStatus(progress, 'done');
  const learning = countByStatus(progress, 'learning');
  const skipped = countByStatus(progress, 'skipped');
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const hasProgress = done + learning + skipped > 0;

  const updateStatus = useCallback(
    (topicId: string, status: RoadmapStatus | null) => {
      setProgress((current) => setRoadmapStatus(current, topicId, status));
    },
    []
  );
  const closeDetail = useCallback(() => setSelectedId(null), []);
  const selectResource = useCallback(
    (resource: Resource) => setSelectedId(resource.id),
    []
  );

  return (
    <div>
      <div className="border-base-300 bg-base-100 mb-8 rounded-2xl border p-5 shadow-sm">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-base-content text-xl font-bold">
              Track your progress
            </h3>
            <p className="text-base-content/60 mt-2 flex items-center gap-2 text-sm">
              <PiMouseLeftClick className="text-primary h-4 w-4" />
              Click any topic for guidance, links and progress controls.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <span className="text-success font-semibold">{done} done</span>
            <span className="text-warning font-semibold">
              {learning} learning
            </span>
            <span className="text-base-content/55 font-semibold">
              {skipped} skipped
            </span>
            <span className="text-base-content/55">{total} topics</span>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <progress
            className="progress progress-success h-3 flex-1"
            value={done}
            max={total}
            aria-label={`${percent}% of roadmap complete`}
          />
          <span className="text-base-content/70 w-12 text-right text-sm font-bold">
            {percent}%
          </span>
        </div>
        {hasProgress && (
          <button
            type="button"
            onClick={() => setProgress({})}
            className="btn btn-ghost btn-xs mt-3 gap-1.5">
            <PiArrowClockwise className="h-3.5 w-3.5" />
            Reset local progress
          </button>
        )}
      </div>

      <ol>
        {roadmap.stages.map((stage, index) => (
          <RoadmapStage
            key={stage.id}
            stage={stage}
            index={index}
            isLast={index === roadmap.stages.length - 1}
            progress={progress}
            onSelect={selectResource}
          />
        ))}
      </ol>

      <RoadmapDetail
        topic={selected ?? null}
        status={selected ? progress[selected.resource.id] : undefined}
        onClose={closeDetail}
        onStatus={updateStatus}
      />
    </div>
  );
};

RoadmapExplorer.displayName = 'RoadmapExplorer';

export default RoadmapExplorer;
