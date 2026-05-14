import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useAnimatedCounter } from '../useAnimatedCounter';

describe('useAnimatedCounter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with 0', () => {
    const { result } = renderHook(() => useAnimatedCounter(100));
    expect(result.current.count).toBe(0);
    expect(result.current.hasAnimated).toBe(false);
  });

  it('should start animation when element intersects', async () => {
    // In our mock, observe triggers the intersection callback immediately
    // with isIntersecting: true
    const element = document.createElement('div');
    const { result } = renderHook(() => useAnimatedCounter(100, 100, 0.1, { current: element } as any));
    
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 150));
    });

    expect(result.current.hasAnimated).toBe(true);
    expect(result.current.count).toBe(100);
  });
});
