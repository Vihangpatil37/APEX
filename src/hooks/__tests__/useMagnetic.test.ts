import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useMagnetic } from '../useMagnetic';
import gsap from 'gsap';

vi.mock('gsap', () => ({
  default: {
    quickTo: vi.fn().mockReturnValue(vi.fn()),
    to: vi.fn(),
  },
}));

describe('useMagnetic', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Ensure window.innerWidth is > 768 for the hook to activate
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1024 });
    // Ensure 'ontouchstart' is not in window
    if ('ontouchstart' in window) {
      delete (window as any).ontouchstart;
    }
  });

  it('should return a ref', () => {
    const { result } = renderHook(() => useMagnetic());
    expect(result.current).toBeDefined();
    expect(result.current.current).toBe(null);
  });

  it('should initialize gsap.quickTo when element is attached', () => {
    const element = document.createElement('div');
    const ref = { current: element };
    
    renderHook(() => useMagnetic(0.5, ref as any));

    expect(gsap.quickTo).toHaveBeenCalledWith(element, "x", expect.any(Object));
    expect(gsap.quickTo).toHaveBeenCalledWith(element, "y", expect.any(Object));
  });

  it('should not initialize on small screens', () => {
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 500 });
    const element = document.createElement('div');
    const ref = { current: element };
    
    renderHook(() => useMagnetic(0.5, ref as any));

    expect(gsap.quickTo).not.toHaveBeenCalled();
  });
});
