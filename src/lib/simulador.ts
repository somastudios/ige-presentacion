// Simulador didáctico de la cafetería (escena 6).
// Los supuestos son inventados para el ejercicio: no describen ni predicen un negocio real.

export const SIM = {
  minPrice: 20,
  maxPrice: 80,
  step: 5,
  initialPrice: 40,
  unitCost: 12, // costo variable por bebida vendida (MXN)
  fixedCosts: 900, // costos fijos del día (MXN)
  capacity: 90, // bebidas que se pueden preparar en un día
  demandBase: 140,
  demandSlope: 1.5,
} as const;

export type ResultStatus = 'profit' | 'loss' | 'even';
export type BreakEvenCase = 'covered' | 'aboveSales' | 'aboveCapacity';

export interface SimResult {
  price: number;
  demand: number; // demanda estimada
  sales: number; // bebidas vendidas
  limitedByCapacity: boolean;
  revenue: number; // ingresos
  variableCost: number; // costo variable total
  fixedCosts: number;
  totalCost: number;
  result: number; // resultado del día
  status: ResultStatus;
  breakEven: number; // bebidas necesarias para cubrir costos
  breakEvenCase: BreakEvenCase;
}

/** Todos los precios del deslizador: 20, 25, …, 80. */
export const PRICES: readonly number[] = Array.from(
  { length: (SIM.maxPrice - SIM.minPrice) / SIM.step + 1 },
  (_, i) => SIM.minPrice + i * SIM.step,
);

/** Ajusta cualquier valor al precio válido más cercano del deslizador. */
export function clampPrice(value: unknown): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? value : SIM.initialPrice;
  const snapped = Math.round((n - SIM.minPrice) / SIM.step) * SIM.step + SIM.minPrice;
  return Math.min(SIM.maxPrice, Math.max(SIM.minPrice, snapped));
}

export function simulate(price: number): SimResult {
  const p = clampPrice(price);
  // Math.round redondea .5 hacia arriba en positivos: 102.5 → 103.
  const demand = Math.max(0, Math.round(SIM.demandBase - SIM.demandSlope * p));
  const sales = Math.min(demand, SIM.capacity);
  const revenue = p * sales;
  const variableCost = SIM.unitCost * sales;
  const totalCost = variableCost + SIM.fixedCosts;
  const result = revenue - totalCost;
  const breakEven = Math.ceil(SIM.fixedCosts / (p - SIM.unitCost));
  const breakEvenCase: BreakEvenCase =
    breakEven > SIM.capacity ? 'aboveCapacity' : breakEven > sales ? 'aboveSales' : 'covered';
  return {
    price: p,
    demand,
    sales,
    limitedByCapacity: demand > SIM.capacity,
    revenue,
    variableCost,
    fixedCosts: SIM.fixedCosts,
    totalCost,
    result,
    status: result > 0 ? 'profit' : result < 0 ? 'loss' : 'even',
    breakEven,
    breakEvenCase,
  };
}

/** Resultados para todos los precios (para la gráfica). */
export const ALL_RESULTS: readonly SimResult[] = PRICES.map(simulate);

/** Precio con el mejor resultado del día dentro del rango (para la respuesta de apoyo). */
export function bestPrice(results: readonly SimResult[] = ALL_RESULTS): SimResult {
  return results.reduce((best, r) => (r.result > best.result ? r : best));
}

/** Precio con más bebidas vendidas (el más barato en caso de empate). */
export function mostSales(results: readonly SimResult[] = ALL_RESULTS): SimResult {
  return results.reduce((best, r) => (r.sales > best.sales ? r : best));
}
