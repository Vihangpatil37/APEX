import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useIntersectionObserver } from '../useIntersectionObserver';

describe('useIntersectionObserver', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize without entry', () => {
    const ref = { current: null };
    const { result } = renderHook(() => useIntersectionObserver(ref as any, {}));
    expect(result.current).toBeUndefined();
  });

  it('should return entry when intersecting', () => {
    const element = document.createElement('div');
    const ref = { current: element };
    const { result } = renderHook(() => useIntersectionObserver(ref as any, {}));

    expect(result.current).toBeDefined();
    expect(result.current?.isIntersecting).toBe(true);
  });

  it('should respect freezeOnceVisible', () => {
    const element = document.createElement('div');
    const ref = { current: element };
    const { result, rerender } = renderHook(
      ({ freeze }) => useIntersectionObserver(ref as any, { freezeOnceVisible: freeze }),
      { initialProps: { freeze: true } }
    );

    expect(result.current?.isIntersecting).toBe(true);
    
    // Rerender with different props should not trigger effect if frozen
    rerender({ freeze: false });
    expect(result.current?.isIntersecting).toBe(true);
  });
});
