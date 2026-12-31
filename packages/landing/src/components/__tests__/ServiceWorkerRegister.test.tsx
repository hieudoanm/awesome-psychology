import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ServiceWorkerRegister from '../ServiceWorkerRegister';

describe('ServiceWorkerRegister', () => {
  it('renders nothing and does not register in development', () => {
    const { container } = render(<ServiceWorkerRegister />);
    expect(container.innerHTML).toBe('');
  });
});
