export const ELDRA_MAX_LEVEL = 600;
export const ELDRA_CONTENT_LEVEL = 30;
export const ELDRA_ERAS = ['Despertar', 'Consagração', 'Dominação', 'Ascensão', 'Transcendência', 'Eternidade'] as const;

export function eldLevel(n: number): number {
  return Math.max(1, Math.min(ELDRA_MAX_LEVEL, Math.floor(Number.isFinite(n) ? n : 1)));
}

export function eldXpNext(n: number): number {
  const lv = eldLevel(n);
  if (lv === ELDRA_MAX_LEVEL) return 0;
  const base = lv <= 30 ? Math.round(76 + 20 * lv + 2.2 * lv * lv) : Math.round(100 * lv * (1 + lv / 180 + lv * lv / 180000));
  return Math.round(base * (lv <= 10 ? 3.6 : lv <= 30 ? 3.6 - (lv - 10) * 0.045 : 2.7));
}

export function eldXpScale(hero: number, foe: number): number {
  const gap = eldLevel(hero) - eldLevel(foe);
  return gap <= 0 ? 1 + Math.min(0.35, -gap * 0.015) : gap <= 5 ? 1 : Math.max(0, 1 - (gap - 5) / 20);
}

export function eldAptitude(points: number): number {
  const n = Math.max(0, Math.min(600, Number.isFinite(points) ? points : 0));
  return Math.min(n, 50) + 0.6 * Math.min(100, Math.max(0, n - 50)) + 0.3 * Math.min(150, Math.max(0, n - 150)) + 0.1 * Math.max(0, n - 300);
}

export function eldItemLevel(minimum: number, level: number): number {
  return Math.max(eldLevel(minimum), Math.max(1, 25 * Math.floor(eldLevel(level) / 25)));
}

export function eldItemScale(minimum: number, level: number): number {
  return 1 + Math.max(0, eldItemLevel(minimum, level) - eldLevel(minimum)) * 0.008;
}

export function eldFamiliarCap(level: number): number {
  const half = Math.floor(eldLevel(level) / 2);
  return Math.min(120, Math.max(1, 5 + half + Math.min(15, half)));
}

export type EldraElement = 'fire' | 'ice' | 'nature' | 'lightning' | 'abyss';
export function eldDamage(raw: number, defense: number, penetration: number, resistance: number): number {
  return Math.max(0, raw) * 100 / (100 + Math.max(0, Math.max(0, defense) - Math.max(0, penetration))) * (1 - Math.max(-0.25, Math.min(0.5, resistance)));
}
