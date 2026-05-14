import { vi } from 'vitest'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import type * as ThreeType from 'three'

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

gsap.registerPlugin(ScrollTrigger)

vi.mock('three', async (importOriginal) => {
  const actual = await importOriginal<typeof ThreeType>()
  return {
    ...actual,
    WebGLRenderer: vi.fn().mockImplementation(() => ({
      setSize: vi.fn(),
      setPixelRatio: vi.fn(),
      render: vi.fn(),
      dispose: vi.fn(),
    })),
  }
})

Object.defineProperty(window, 'scrollY', { value: 0, writable: true })
Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true })
Object.defineProperty(window, 'innerHeight', { value: 768, writable: true })
Object.defineProperty(window, 'devicePixelRatio', { value: 1, writable: true })

window.requestAnimationFrame = vi.fn().mockImplementation((cb: FrameRequestCallback) => setTimeout(cb, 0))
window.cancelAnimationFrame = vi.fn().mockImplementation((id: number | NodeJS.Timeout) => clearTimeout(id as number))

class MockResizeObserver {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
}

// @ts-expect-error - Mocking global ResizeObserver
window.ResizeObserver = MockResizeObserver

let observerCallback: IntersectionObserverCallback | null = null;

class MockIntersectionObserver {
  constructor(callback: IntersectionObserverCallback) {
    observerCallback = callback;
  }
  observe = vi.fn((element: Element) => {
    observerCallback?.([{ 
      isIntersecting: true, 
      boundingClientRect: {} as DOMRectReadOnly,
      intersectionRatio: 1,
      intersectionRect: {} as DOMRectReadOnly,
      rootBounds: null,
      target: element,
      time: Date.now()
    }], this as unknown as IntersectionObserver);
  });
  unobserve = vi.fn();
  disconnect = vi.fn();
}

// @ts-expect-error - Mocking global IntersectionObserver
window.IntersectionObserver = MockIntersectionObserver;

document.documentElement.lang = 'en'