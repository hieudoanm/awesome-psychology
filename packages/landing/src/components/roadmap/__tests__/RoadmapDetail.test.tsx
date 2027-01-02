import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { Resource } from '@awesome-psychology/data/resources';
import RoadmapDetail from '../RoadmapDetail';
import { getResources } from '@/lib/resources';

const resourceById = (id: string): Resource => {
  const resource = getResources().find((item) => item.id === id);
  if (!resource) throw new Error(`Missing test resource ${id}`);
  return resource;
};

const topicFor = (resource: Resource) => ({
  resource,
  stageTitle: 'Test stage',
  groupTitle: 'Test group',
});

describe('RoadmapDetail', () => {
  it('renders nothing without a selected topic', () => {
    const { container } = render(
      <RoadmapDetail
        topic={null}
        status={undefined}
        onClose={vi.fn()}
        onStatus={vi.fn()}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('closes when Escape is pressed', () => {
    const onClose = vi.fn();
    render(
      <RoadmapDetail
        topic={topicFor(resourceById('biological-psychology'))}
        status={undefined}
        onClose={onClose}
        onStatus={vi.fn()}
      />
    );

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(onClose).toHaveBeenCalledOnce();
  });

  it('shows clinical caution for assessments and clinical resources', () => {
    const { unmount } = render(
      <RoadmapDetail
        topic={topicFor(resourceById('big-five-inventory'))}
        status={undefined}
        onClose={vi.fn()}
        onStatus={vi.fn()}
      />
    );

    expect(screen.getByText(/Educational use only/)).toBeInTheDocument();
    unmount();

    render(
      <RoadmapDetail
        topic={topicFor(resourceById('psychological-disorders'))}
        status={undefined}
        onClose={vi.fn()}
        onStatus={vi.fn()}
      />
    );

    expect(screen.getByText(/Educational use only/)).toBeInTheDocument();
  });

  it('clears an existing status', () => {
    const onStatus = vi.fn();
    render(
      <RoadmapDetail
        topic={topicFor(resourceById('memory'))}
        status="done"
        onClose={vi.fn()}
        onStatus={onStatus}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

    expect(onStatus).toHaveBeenCalledWith('memory', null);
  });
});
