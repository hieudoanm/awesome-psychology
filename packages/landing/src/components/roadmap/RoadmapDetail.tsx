import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { FC } from 'react';
import {
  PiArrowSquareOut,
  PiBookOpen,
  PiCheckCircle,
  PiMinusCircle,
  PiPlayCircle,
  PiX,
} from 'react-icons/pi';
import type { Resource } from '@awesome-psychology/data/resources';
import type { RoadmapStatus } from '@/components/roadmap/roadmap-progress';
import { resourcePath } from '@/lib/resources';

export interface RoadmapTopicSelection {
  resource: Resource;
  stageTitle: string;
  groupTitle: string;
}

interface RoadmapDetailProps {
  topic: RoadmapTopicSelection | null;
  status: RoadmapStatus | undefined;
  onClose: () => void;
  onStatus: (topicId: string, status: RoadmapStatus | null) => void;
}

const TYPE_GUIDANCE: Record<string, string> = {
  Note: 'Read the interactive note slowly, then write a two-sentence explanation from memory before moving on.',
  Practice:
    'Try the practice in a short session, notice what changed, and record one observation before moving on.',
  Assessment:
    'Complete the scale educationally, inspect how items and scoring work, and treat the result as a reflective prompt rather than a diagnosis.',
  Game: 'Play a few focused rounds, identify the cognitive demand being exercised, and stop while attention is still fresh.',
};

const ACTIONS: {
  status: RoadmapStatus;
  label: string;
  icon: FC<{ className?: string }>;
}[] = [
  { status: 'done', label: 'Done', icon: PiCheckCircle },
  { status: 'learning', label: 'Learning', icon: PiPlayCircle },
  { status: 'skipped', label: 'Skip', icon: PiMinusCircle },
];

const ACTION_STYLES: Record<RoadmapStatus, string> = {
  done: 'btn-success',
  learning: 'btn-warning',
  skipped: 'btn-neutral',
};

const needsClinicalCaution = (resource: Resource): boolean =>
  resource.type === 'Assessment' || resource.category === 'Clinical Notes';

const RoadmapDetail: FC<RoadmapDetailProps> = ({
  topic,
  status,
  onClose,
  onStatus,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!topic) return;
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [topic, onClose]);

  if (!topic) return null;
  const { resource } = topic;
  const guidance =
    TYPE_GUIDANCE[resource.type] ??
    'Explore the resource, capture one takeaway, and decide whether it belongs in your active learning loop.';

  return (
    <div className="fixed inset-0 z-[70]">
      <button
        type="button"
        aria-label="Close topic details"
        onClick={onClose}
        className="bg-base-content/40 absolute inset-0 h-full w-full cursor-default backdrop-blur-sm"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="roadmap-topic-title"
        className="border-base-300 bg-base-100 absolute top-0 right-0 flex h-full w-full max-w-xl flex-col border-l shadow-2xl sm:w-[32rem]">
        <header className="border-base-300 flex items-start justify-between gap-4 border-b p-5">
          <div>
            <p className="text-base-content/50 text-xs font-semibold tracking-wide uppercase">
              {topic.stageTitle} · {topic.groupTitle}
            </p>
            <h2
              id="roadmap-topic-title"
              className="text-base-content mt-2 text-2xl font-bold">
              {resource.name}
            </h2>
          </div>
          <button
            type="button"
            ref={closeButtonRef}
            onClick={onClose}
            aria-label="Close"
            className="btn btn-ghost btn-sm btn-square">
            <PiX className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          <section>
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="badge badge-primary">{resource.type}</span>
              <span className="badge badge-outline">{resource.category}</span>
              {resource.subcategory !== '' && (
                <span className="badge badge-outline">
                  {resource.subcategory}
                </span>
              )}
            </div>
            <p className="text-base-content/70 leading-relaxed">
              {resource.description}
            </p>
          </section>

          <section className="border-base-300 bg-base-200/50 rounded-2xl border p-4">
            <h3 className="text-base-content flex items-center gap-2 text-sm font-bold">
              <PiBookOpen className="text-primary h-4 w-4" />
              How to use this topic
            </h3>
            <p className="text-base-content/65 mt-2 text-sm leading-relaxed">
              {guidance}
            </p>
            {needsClinicalCaution(resource) && (
              <p className="text-warning mt-3 text-xs leading-relaxed font-medium">
                Educational use only: self-report scores and clinical notes do
                not diagnose, treat or replace professional care.
              </p>
            )}
          </section>

          <section aria-labelledby="topic-progress-heading">
            <h3
              id="topic-progress-heading"
              className="text-base-content text-sm font-bold">
              Track progress
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {ACTIONS.map(({ status: action, label, icon: Icon }) => (
                <button
                  key={action}
                  type="button"
                  aria-pressed={status === action}
                  onClick={() => onStatus(resource.id, action)}
                  className={`btn btn-sm gap-1.5 ${status === action ? ACTION_STYLES[action] : 'btn-outline'}`}>
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
              {status && (
                <button
                  type="button"
                  onClick={() => onStatus(resource.id, null)}
                  className="btn btn-ghost btn-sm">
                  Clear
                </button>
              )}
            </div>
          </section>
        </div>

        <footer className="border-base-300 grid gap-2 border-t p-5 sm:grid-cols-2">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary gap-2">
            <PiArrowSquareOut className="h-4 w-4" />
            Open resource
          </a>
          <Link href={resourcePath(resource)} className="btn btn-outline">
            View catalogue entry
          </Link>
        </footer>
      </aside>
    </div>
  );
};

RoadmapDetail.displayName = 'RoadmapDetail';

export default RoadmapDetail;
