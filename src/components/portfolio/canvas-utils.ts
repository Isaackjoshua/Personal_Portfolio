export type Palette = {
  accent: string;
  a300: string;
  a400: string;
  bg: string;
  warm: string;
  coral: string;
  font: string;
  light: boolean;
};

/** Canvas can't read CSS variables, so the theme's colours are copied out. */
export function readPalette(el: Element): Palette {
  const cs = getComputedStyle(el);
  const light = document.documentElement.dataset.theme === "light";
  const v = (name: string, fallback: string) =>
    cs.getPropertyValue(name).trim() || fallback;
  return {
    accent: v("--color-accent", "#9184d9"),
    a300: v("--color-accent-300", "#d2cefd"),
    a400: v("--color-accent-400", "#b5abfc"),
    bg: v("--color-bg", "#161826"),
    warm: light ? "#d9822b" : "#f2b880",
    coral: light ? "#cf5f3c" : "#e98b6d",
    font: cs.fontFamily || "Inter, system-ui, sans-serif",
    light,
  };
}

/** Calls `fn` whenever the theme attribute on <html> changes. */
export function onThemeChange(fn: () => void): () => void {
  const mo = new MutationObserver(fn);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => mo.disconnect();
}

export function rgba(hex: string, a: number): string {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((x) => x + x)
          .join("")
      : h,
    16,
  );
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`;
}

/** Deterministic PRNG (mulberry32), so the network has the same shape on every visit. */
export function rng(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Same side padding as the content column: a centred 1320px frame. */
export function framePad(w: number): number {
  return Math.max(Math.min(64, Math.max(20, w * 0.05)), (w - 1320) / 2);
}

/**
 * Scroll position eased toward window.scrollY, so wheel steps glide. Shared by
 * the hero reveal and the network fade so both read the same value.
 */
const smooth = { y: null as number | null, frame: -1 };
export function smoothScrollY(frame: number): number {
  const vh = window.innerHeight || 800;
  const raw = window.scrollY || 0;
  if (smooth.frame === frame && smooth.y != null) return smooth.y;
  smooth.frame = frame;
  if (smooth.y == null || Math.abs(raw - smooth.y) > vh * 3) smooth.y = raw;
  smooth.y += (raw - smooth.y) * 0.1;
  return smooth.y;
}
