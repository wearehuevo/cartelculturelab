export type EditableTargetId =
  | 'hero-logo'
  | 'hero-title'
  | 'manifesto-medios'
  | 'manifesto-motores'
  | 'cinema-title';

export interface ElementLayoutOverride {
  scale: number; // 0.6 to 1.6 (1 = default 100%)
  offsetY: number; // -140 to 140 px
}

export type LayoutOverridesMap = Partial<Record<EditableTargetId, ElementLayoutOverride>>;

export const LAYOUT_STORAGE_KEY = 'ccl_layout_overrides_v1';

export const EDITABLE_TARGET_LABELS: Record<EditableTargetId, string> = {
  'hero-logo': 'Logo del Inicio',
  'hero-title': 'Título del Inicio',
  'manifesto-medios': 'Texto Medios Alternativos',
  'manifesto-motores': 'Texto Motores / Cultura',
  'cinema-title': 'Título del Caso',
};

export const DEFAULT_ELEMENT_OVERRIDE: ElementLayoutOverride = {
  scale: 1,
  offsetY: 0,
};

export function clampScale(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.round(Math.min(2.5, Math.max(0.5, value)) * 100) / 100;
}

export function clampOffsetY(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round(Math.min(140, Math.max(-140, value)));
}

export function normalizeOverride(
  raw?: Partial<ElementLayoutOverride> | null
): ElementLayoutOverride {
  return {
    scale: clampScale(raw?.scale ?? 1),
    offsetY: clampOffsetY(raw?.offsetY ?? 0),
  };
}

export function parseStoredLayoutOverrides(rawJson: string | null): LayoutOverridesMap {
  if (!rawJson) return {};
  try {
    const parsed = JSON.parse(rawJson) as Record<string, Partial<ElementLayoutOverride>>;
    if (!parsed || typeof parsed !== 'object') return {};
    const validIds: EditableTargetId[] = [
      'hero-logo',
      'hero-title',
      'manifesto-medios',
      'manifesto-motores',
      'cinema-title',
    ];
    const result: LayoutOverridesMap = {};
    for (const id of validIds) {
      if (parsed[id] && typeof parsed[id] === 'object') {
        result[id] = normalizeOverride(parsed[id]);
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function serializeLayoutOverrides(overrides: LayoutOverridesMap): string {
  return JSON.stringify(overrides);
}
