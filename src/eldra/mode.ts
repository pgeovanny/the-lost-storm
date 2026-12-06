// During Vanguarda validation, /play/ is the training entry; adventure is explicit.
export function isLabMode(path: string, search: string): boolean {
  const params = new URLSearchParams(search);
  if (params.get('lab') === '1') return true;
  if (params.get('lab') === '0' || path === '/adventure' || path.startsWith('/adventure/')) return false;
  return true;
}
export function labRequested(): boolean {
  return isLabMode(window.location.pathname, window.location.search);
}
