import { TextDecoder, TextEncoder } from 'node:util';
import { vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';

if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder as typeof global.TextDecoder;
}

// jsdom does not implement structuredClone, which fake-indexeddb requires.
if (typeof window.structuredClone !== 'function') {
  Object.defineProperty(window, 'structuredClone', {
    configurable: true,
    writable: true,
    value: (value: unknown): unknown => JSON.parse(JSON.stringify(value)),
  });
}

Element.prototype.scrollIntoView = () => {};

class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

global.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;

// A no-op 2D context, complete enough that a component drawing to a canvas
// renders in jsdom without throwing. Add any method a test needs here rather
// than mocking per test.
const canvasContextMock = {
  // Transform / lifecycle
  save: vi.fn(),
  restore: vi.fn(),
  scale: vi.fn(),
  translate: vi.fn(),
  rotate: vi.fn(),
  setTransform: vi.fn(),
  resetTransform: vi.fn(),
  drawImage: vi.fn(),
  // Path construction
  beginPath: vi.fn(),
  closePath: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  arc: vi.fn(),
  arcTo: vi.fn(),
  ellipse: vi.fn(),
  rect: vi.fn(),
  fillRect: vi.fn(),
  strokeRect: vi.fn(),
  clearRect: vi.fn(),
  quadraticCurveTo: vi.fn(),
  bezierCurveTo: vi.fn(),
  // Path rendering
  stroke: vi.fn(),
  fill: vi.fn(),
  clip: vi.fn(),
  setLineDash: vi.fn(),
  getLineDash: vi.fn(() => []),
  isPointInPath: vi.fn(() => false),
  // Text
  fillText: vi.fn(),
  strokeText: vi.fn(),
  measureText: vi.fn(() => ({ width: 0 })),
  // Style properties, assigned directly by the components under test
  fillStyle: '',
  strokeStyle: '',
  lineWidth: 1,
  globalAlpha: 1,
  font: '',
  textAlign: 'start',
  textBaseline: 'alphabetic',
};

HTMLCanvasElement.prototype.getContext = (() =>
  canvasContextMock) as unknown as typeof HTMLCanvasElement.prototype.getContext;

HTMLMediaElement.prototype.play = () => Promise.resolve();
HTMLMediaElement.prototype.pause = () => {};

// @testing-library/dom detects fake timers through the `jest` global and
// calls `jest.advanceTimersByTime` inside waitFor — bridge it to vitest.
(globalThis as Record<string, unknown>).jest = {
  advanceTimersByTime: (ms: number) => vi.advanceTimersByTime(ms),
};

if (!('IntersectionObserver' in globalThis)) {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  (globalThis as Record<string, unknown>).IntersectionObserver = IO;
}

if (typeof window !== 'undefined' && !window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    onchange: null,
    dispatchEvent: () => false,
  })) as never;
}
