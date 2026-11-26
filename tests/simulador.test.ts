import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate, clampPrice, PRICES, ALL_RESULTS, bestPrice, mostSales, SIM } from '../src/lib/simulador.ts';
import { mxn, signedMxn } from '../src/lib/format.ts';

test('estado inicial: $40 → 80 bebidas, $3,200 de ingresos y $1,340 de resultado', () => {
  const r = simulate(40);
  assert.equal(r.demand, 80);
  assert.equal(r.sales, 80);
  assert.equal(r.revenue, 3200);
  assert.equal(r.variableCost, 960);
  assert.equal(r.result, 1340);
  assert.equal(r.status, 'profit');
  assert.equal(r.breakEven, 33); // ceil(900 / 28)
  assert.equal(r.breakEvenCase, 'covered');
});

test('precio mínimo: la capacidad limita las ventas y el día deja pérdida', () => {
  const r = simulate(20);
  assert.equal(r.demand, 110);
  assert.equal(r.sales, 90);
  assert.equal(r.limitedByCapacity, true);
  assert.equal(r.revenue, 1800);
  assert.equal(r.result, -180);
  assert.equal(r.status, 'loss');
  assert.equal(r.breakEven, 113); // ceil(900 / 8)
  assert.equal(r.breakEvenCase, 'aboveCapacity');
});

test('redondeo de la demanda: 140 − 1.5 × 25 = 102.5 → 103', () => {
  assert.equal(simulate(25).demand, 103);
  assert.equal(simulate(35).demand, 88);
  assert.equal(simulate(45).demand, 73);
});

test('precio máximo', () => {
  const r = simulate(80);
  assert.equal(r.sales, 20);
  assert.equal(r.revenue, 1600);
  assert.equal(r.result, 460);
  assert.equal(r.breakEven, 14);
});

test('las fórmulas se cumplen para todos los precios', () => {
  assert.deepEqual(PRICES, [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80]);
  for (const r of ALL_RESULTS) {
    assert.equal(r.demand, Math.max(0, Math.round(140 - 1.5 * r.price)));
    assert.equal(r.sales, Math.min(r.demand, SIM.capacity));
    assert.equal(r.revenue, r.price * r.sales);
    assert.equal(r.variableCost, 12 * r.sales);
    assert.equal(r.result, r.revenue - r.variableCost - 900);
    assert.equal(r.breakEven, Math.ceil(900 / (r.price - 12)));
    // Coherencia: si cubres el punto de equilibrio, el resultado no es negativo.
    assert.equal(r.sales >= r.breakEven, r.result >= 0);
  }
});

test('vender más no siempre es ganar más', () => {
  assert.equal(mostSales().price, 20);
  assert.equal(bestPrice().price, 55);
  assert.equal(bestPrice().result, 1594);
  const maxRevenue = ALL_RESULTS.reduce((a, b) => (b.revenue > a.revenue ? b : a));
  assert.equal(maxRevenue.price, 45);
  assert.equal(maxRevenue.revenue, 3285);
});

test('clampPrice ajusta valores inválidos al rango y al paso', () => {
  assert.equal(clampPrice(42), 40);
  assert.equal(clampPrice(43), 45);
  assert.equal(clampPrice(5), 20);
  assert.equal(clampPrice(500), 80);
  assert.equal(clampPrice('40'), 40);
  assert.equal(clampPrice(Number.NaN), 40);
});

test('formato de moneda', () => {
  assert.equal(mxn(3200), '$3,200');
  assert.equal(signedMxn(1340), '+$1,340');
  assert.equal(signedMxn(-180), '−$180');
  assert.equal(signedMxn(0), '$0');
});
