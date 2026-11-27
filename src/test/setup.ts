import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(String(key)) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys()).at(index) ?? null;
    },
    removeItem(key: string) {
      store.delete(String(key));
    },
    setItem(key: string, value: string) {
      store.set(String(key), String(value));
    },
  };
}

// Node 20–26 safe Web Storage setup without requiring --localstorage-file
const localStorageMock = createMemoryStorage();
const sessionStorageMock = createMemoryStorage();

Object.defineProperty(window, "localStorage", {
  configurable: true,
  writable: true,
  value: localStorageMock,
});
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  writable: true,
  value: localStorageMock,
});
Object.defineProperty(window, "sessionStorage", {
  configurable: true,
  writable: true,
  value: sessionStorageMock,
});

Object.defineProperty(window, "scrollTo", {
  configurable: true,
  writable: true,
  value: () => {},
});

Object.defineProperty(window, "matchMedia", {
  configurable: true,
  writable: true,
  value: (query: string): MediaQueryList => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

type ObserverRecord = {
  callback: IntersectionObserverCallback;
  elements: Set<Element>;
  observer: IntersectionObserver;
};

const observerRegistry = new Set<ObserverRecord>();

class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = "0px";
  readonly thresholds: ReadonlyArray<number> = [0];
  private readonly record: ObserverRecord;

  constructor(callback: IntersectionObserverCallback) {
    this.record = {
      callback,
      elements: new Set<Element>(),
      observer: this,
    };
    observerRegistry.add(this.record);
  }

  observe(target: Element): void {
    this.record.elements.add(target);
  }

  unobserve(target: Element): void {
    this.record.elements.delete(target);
  }

  disconnect(): void {
    this.record.elements.clear();
    observerRegistry.delete(this.record);
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

export function emitIntersectionState(isElementIntersecting: (target: Element) => boolean): void {
  const emptyRect: DOMRectReadOnly = {
    bottom: 0,
    height: 0,
    left: 0,
    right: 0,
    top: 0,
    width: 0,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  };
  for (const record of observerRegistry) {
    const entries: IntersectionObserverEntry[] = Array.from(record.elements).map((target) => {
      const isIntersecting = isElementIntersecting(target);
      return {
        boundingClientRect: emptyRect,
        intersectionRatio: isIntersecting ? 1 : 0,
        intersectionRect: emptyRect,
        isIntersecting,
        rootBounds: null,
        target,
        time: Date.now(),
      };
    });
    if (entries.length > 0) {
      record.callback(entries, record.observer);
    }
  }
}

Object.defineProperty(window, "IntersectionObserver", {
  configurable: true,
  writable: true,
  value: MockIntersectionObserver,
});
Object.defineProperty(globalThis, "IntersectionObserver", {
  configurable: true,
  writable: true,
  value: MockIntersectionObserver,
});

class MockResizeObserver implements ResizeObserver {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

Object.defineProperty(window, "ResizeObserver", {
  configurable: true,
  writable: true,
  value: MockResizeObserver,
});
Object.defineProperty(globalThis, "ResizeObserver", {
  configurable: true,
  writable: true,
  value: MockResizeObserver,
});

afterEach(() => {
  cleanup();
  observerRegistry.clear();
  localStorageMock.clear();
  sessionStorageMock.clear();
});
