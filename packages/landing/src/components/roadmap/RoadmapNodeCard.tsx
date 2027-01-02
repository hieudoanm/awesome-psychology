import type { FC } from 'react';
import {
  PiArrowRight,
  PiCheckCircle,
  PiCircle,
  PiMinusCircle,
  PiPlayCircle,
} from 'react-icons/pi';
import type { Resource } from '@awesome-psychology/data/resources';
import type { RoadmapStatus } from '@/components/roadmap/roadmap-progress';

interface RoadmapNodeCardProps {
  resource: Resource;
  status: RoadmapStatus | undefined;
  onSelect: (resource: Resource) => void;
}

const CARD_STYLES: Record<RoadmapStatus | 'pending', string> = {
  pending:
    'border-base-300 bg-base-100 hover:border-primary/50 hover:bg-base-200/60',
  done: 'border-success/60 bg-success/10 hover:bg-success/15',
  learning: 'border-warning/60 bg-warning/10 hover:bg-warning/15',
  skipped: 'border-base-300 bg-base-200/50 opacity-70 hover:opacity-100',
};

const STATUS_ICONS: Record<
  RoadmapStatus | 'pending',
  FC<{ className?: string }>
> = {
  pending: PiCircle,
  done: PiCheckCircle,
  learning: PiPlayCircle,
  skipped: PiMinusCircle,
};

const ICON_STYLES: Record<RoadmapStatus | 'pending', string> = {
  pending: 'text-base-content/30',
  done: 'text-success',
  learning: 'text-warning',
  skipped: 'text-base-content/40',
};

const RoadmapNodeCard: FC<RoadmapNodeCardProps> = ({
  resource,
  status,
  onSelect,
}) => {
  const state = status ?? 'pending';
  const Icon = STATUS_ICONS[state];

  return (
    <button
      type="button"
      onClick={() => onSelect(resource)}
      aria-label={`${resource.name}, ${state}`}
      className={`group flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-sm ${CARD_STYLES[state]}`}>
      <Icon className={`h-5 w-5 shrink-0 ${ICON_STYLES[state]}`} />
      <span className="min-w-0 flex-1">
        <span className="text-base-content block truncate text-sm font-semibold">
          {resource.name}
        </span>
        <span className="text-base-content/50 mt-0.5 block truncate text-xs">
          {resource.type}
          {resource.subcategory !== '' && ` · ${resource.subcategory}`}
        </span>
      </span>
      <PiArrowRight className="text-base-content/30 group-hover:text-primary h-4 w-4 shrink-0 transition-colors" />
    </button>
  );
};

RoadmapNodeCard.displayName = 'RoadmapNodeCard';

export default RoadmapNodeCard;
