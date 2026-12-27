let shouldSkipNextCurtain = false;
let menuReturnDelayMs = 0;

const MAIN_UNFOLD_ROUTES = new Set(["/", "/work", "/about", "/contact"]);

export function isMainUnfoldRoute(pathname: string): boolean {
  const normalized = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  return MAIN_UNFOLD_ROUTES.has(normalized);
}

export function markSkipNextRouteCurtain(): void {
  shouldSkipNextCurtain = true;
}

export function consumeSkipNextRouteCurtain(): boolean {
  if (!shouldSkipNextCurtain) return false;
  shouldSkipNextCurtain = false;
  return true;
}

export function markMenuClosingToHome(): void {
  menuReturnDelayMs = 450;
}

export function consumeMenuClosingDelay(): number {
  const delay = menuReturnDelayMs;
  menuReturnDelayMs = 0;
  return delay / 1000;
}
