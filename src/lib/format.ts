const MINUS = '−';
const money = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 0, minimumFractionDigits: 0 });

/** $3,200 · −$180 */
export function mxn(value: number): string {
  const abs = money.format(Math.abs(Math.round(value)));
  return value < 0 ? `${MINUS}$${abs}` : `$${abs}`;
}

/** +$1,340 · −$180 · $0 */
export function signedMxn(value: number): string {
  if (value > 0) return `+${mxn(value)}`;
  return mxn(value);
}

export function int(value: number): string {
  const abs = money.format(Math.abs(Math.round(value)));
  return value < 0 ? `${MINUS}${abs}` : abs;
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
