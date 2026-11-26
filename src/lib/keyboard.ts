// Reglas para que los atajos del modo exposición nunca le roben teclas a un control.

const TEXT_INPUT_TYPES = new Set(['text', 'search', 'email', 'number', 'tel', 'url', 'password', 'date', 'time']);
const WIDGET_ROLES = new Set([
  'slider',
  'spinbutton',
  'textbox',
  'combobox',
  'listbox',
  'radio',
  'radiogroup',
  'tab',
  'tablist',
  'menu',
  'menuitem',
  'option',
  'scrollbar',
  'grid',
  'tree',
]);

/** Controles que usan las flechas por sí mismos (deslizador, radios, campos de texto…). */
export function usesArrowKeys(el: Element | null): boolean {
  if (!el) return false;
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) return true;
  if (el instanceof HTMLInputElement) {
    return el.type === 'range' || el.type === 'radio' || TEXT_INPUT_TYPES.has(el.type);
  }
  if (el instanceof HTMLElement && el.isContentEditable) return true;
  const role = el.getAttribute('role');
  return role != null && WIDGET_ROLES.has(role);
}

/** Controles que usan Re Pág / Av Pág (deslizador, listas, campos de texto…). Los botones no. */
export function usesPageKeys(el: Element | null): boolean {
  if (!el) return false;
  if (el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) return true;
  if (el instanceof HTMLInputElement) return el.type === 'range' || TEXT_INPUT_TYPES.has(el.type);
  if (el instanceof HTMLElement && el.isContentEditable) return true;
  const role = el.getAttribute('role');
  return role === 'slider' || role === 'spinbutton' || role === 'listbox' || role === 'grid' || role === 'textbox';
}

/** Cualquier elemento que la barra espaciadora pueda activar o escribir. */
export function isInteractive(el: Element | null): boolean {
  if (!el || el === document.body || el === document.documentElement) return false;
  if (usesArrowKeys(el)) return true;
  if (el.closest('button, a[href], input, select, textarea, summary, label, [role="button"], [role="switch"], [contenteditable="true"]')) {
    return true;
  }
  const tabindex = el.getAttribute('tabindex');
  return tabindex != null && tabindex !== '-1';
}
