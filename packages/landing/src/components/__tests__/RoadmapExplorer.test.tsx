import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import RoadmapExplorer from '@/components/roadmap/RoadmapExplorer';
import { ROADMAP_STORAGE_KEY } from '@/components/roadmap/roadmap-progress';
import { getRoadmap } from '@/lib/roadmap';

describe('RoadmapExplorer', () => {
  beforeEach(() => window.localStorage.clear());

  it('opens topic guidance and stores done progress locally', async () => {
    render(<RoadmapExplorer roadmap={getRoadmap()} />);

    await waitFor(() =>
      expect(window.localStorage.getItem(ROADMAP_STORAGE_KEY)).not.toBeNull()
    );
    fireEvent.click(
      screen.getByRole('button', { name: /Biological Psychology, pending/ })
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Biological Psychology' })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Done' }));
    await waitFor(() =>
      expect(window.localStorage.getItem(ROADMAP_STORAGE_KEY)).toContain(
        '"biological-psychology":"done"'
      )
    );
    expect(screen.getByText('1 done')).toBeInTheDocument();
  });

  it('closes the detail panel', async () => {
    render(<RoadmapExplorer roadmap={getRoadmap()} />);
    fireEvent.click(screen.getByRole('button', { name: /Memory, pending/ }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
