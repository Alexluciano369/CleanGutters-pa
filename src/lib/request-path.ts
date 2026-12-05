type PrerenderScope = typeof globalThis & { __PRERENDER_PATH__?: string };

export function setPrerenderPath(path: string): void {
  (globalThis as PrerenderScope).__PRERENDER_PATH__ = path;
}

export function requestPath(): string {
  if (typeof window !== "undefined") {
    return window.location.pathname.replace(/\/+$/, "") || "/";
  }

  const injected = (globalThis as PrerenderScope).__PRERENDER_PATH__;
  return (injected || "/").replace(/\/+$/, "") || "/";
}
