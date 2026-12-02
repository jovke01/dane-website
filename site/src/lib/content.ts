import site from '../content/site.json';
import landing from '../content/landing.json';

export { site, landing };

/** Escape HTML, then turn **x** into <strong>. Content is author-controlled. */
export function rich(s: string, strongClass = 'text-slate-900'): string {
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc.replace(/\*\*(.+?)\*\*/g, `<strong class="${strongClass}">$1</strong>`);
}
