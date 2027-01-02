// Drei Modi: dark (Standard) · ultra (tiefschwarz) · light. Gespeichert in den Einstellungen, Wechsel als Kreis ab Mausposition.
export const THEMES = [
  { id: 'dark', l: 'Dark', s: 'Dunkelgrau, angenehm für lange Sessions', ic: 'moon', b: '#1a1a1d', k: '#2b2b30', t: '#f4f4f6' },
  { id: 'ultra', l: 'Ultra Dark', s: 'Tiefschwarz, voller Fokus auf die Datei', ic: 'contrast', b: '#050506', k: '#17171b', t: '#f4f4f6' },
  { id: 'light', l: 'Light', s: 'Hell, für draußen und helle Räume', ic: 'sun', b: '#ededea', k: '#fbfbfa', t: '#0a0a0c' },
];
const root = document.documentElement;
export const theme = () => root.dataset.theme || 'dark';
export const isLight = () => theme() === 'light';
export const cssVar = n => getComputedStyle(root).getPropertyValue(n).trim();
export function onTheme(fn) { window.addEventListener('ubtheme', fn); return () => window.removeEventListener('ubtheme', fn); }
function put(id) { root.dataset.theme = id; window.dispatchEvent(new Event('ubtheme')); }
export function applyTheme(id, at) {
  if (!THEMES.some(t => t.id === id)) id = 'dark';
  if (id === theme()) return put(id);
  const calm = document.body.classList.contains('rm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !at || !document.startViewTransition) return put(id);
  const x = at.x, y = at.y, r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(() => put(id));
  vt.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 560, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => { });
}
