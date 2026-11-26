import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { SCENES } from '../data/escenas';
import { CHALLENGE } from '../data/contenido';
import { useExperience } from '../state/experiencia';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { useCountUp } from '../motion/hooks';
import { Eyebrow, SceneFrame } from '../components/marco';
import { Icon } from '../components/iconos';
import { ALL_RESULTS, PRICES, SIM, bestPrice, mostSales, simulate } from '../lib/simulador';
import type { SimResult } from '../lib/simulador';
import { cx, int, mxn, signedMxn } from '../lib/format';

const meta = SCENES[5]!;

// Geometría de la gráfica (dos gráficas pequeñas que comparten el eje de precios; nunca doble eje).
const CW = 640;
const LEFT = 70;
const RIGHT = 10;
const COL = (CW - LEFT - RIGHT) / PRICES.length;
const BAR = COL - 6;
const SALES_TOP = 30;
const SALES_H = 66;
const SALES_MAX = 100;
const RES_TOP = 134;
const RES_H = 82;
const RES_MIN = -300;
const RES_MAX = 1700;
const RES_ZERO = RES_TOP + (RES_MAX / (RES_MAX - RES_MIN)) * RES_H;
const CH = 250;
const xOf = (i: number) => LEFT + i * COL + (COL - BAR) / 2;
const salesY = (v: number) => SALES_TOP + SALES_H - (v / SALES_MAX) * SALES_H;
const resY = (v: number) => RES_ZERO - (v / (RES_MAX - RES_MIN)) * RES_H;

/** Barra con el extremo de dato redondeado (4 px) y la base recta. */
function barPath(x: number, base: number, end: number, w: number): string {
  const r = Math.min(4, Math.abs(end - base), w / 2);
  if (end < base) {
    return `M${x} ${base}V${end + r}Q${x} ${end} ${x + r} ${end}H${x + w - r}Q${x + w} ${end} ${x + w} ${end + r}V${base}Z`;
  }
  return `M${x} ${base}V${end - r}Q${x} ${end} ${x + r} ${end}H${x + w - r}Q${x + w} ${end} ${x + w} ${end - r}V${base}Z`;
}

function useDebounced<T>(value: T, ms: number): T {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = window.setTimeout(() => setV(value), ms);
    return () => window.clearTimeout(t);
  }, [value, ms]);
  return v;
}

function breakEvenText(r: SimResult): string {
  if (r.breakEvenCase === 'aboveCapacity') {
    return `Con $${r.price} necesitarías vender ${r.breakEven} bebidas para cubrir los costos, pero solo puedes preparar ${SIM.capacity}. Aunque vendas todo, pierdes.`;
  }
  if (r.breakEvenCase === 'aboveSales') {
    return `Necesitas vender ${r.breakEven} bebidas para cubrir los costos y hoy solo vendes ${r.sales}.`;
  }
  return `Cubres los costos a partir de la bebida ${r.breakEven}. Hoy vendes ${r.sales}.`;
}

function statusLabel(r: SimResult): string {
  return r.status === 'profit' ? CHALLENGE.profit : r.status === 'loss' ? CHALLENGE.loss : CHALLENGE.even;
}

export function SceneReto() {
  const ref = useRef<HTMLElement>(null);
  const { price, setPrice, resetChallenge, answerShown, setAnswerShown, reduced } = useExperience();
  const r = simulate(price);
  const announced = useDebounced(r, 500);
  const priceRef = useRef<HTMLSpanElement>(null);
  const salesRef = useRef<HTMLSpanElement>(null);
  const revenueRef = useRef<HTMLSpanElement>(null);
  const resultRef = useRef<HTMLSpanElement>(null);
  const idx = PRICES.indexOf(r.price);
  const best = bestPrice();
  const most = mostSales();

  // El cálculo ya cambió; esto solo anima la pintura de los números.
  useCountUp(priceRef, r.price, (n) => `$${n}`, { enabled: !reduced, duration: 220 });
  useCountUp(salesRef, r.sales, (n) => int(n), { enabled: !reduced });
  useCountUp(revenueRef, r.revenue, mxn, { enabled: !reduced });
  useCountUp(resultRef, r.result, signedMxn, { enabled: !reduced });

  useEntrance(ref, (q, seq) => {
    seq.add(q('.eyebrow'), frames.slideX(-20), { duration: 500 });
    seq.add(q('.challenge__head .split__line'), frames.lineUp(), { duration: 760, at: 60, stagger: 90 });
    seq.add(q('.talk'), frames.fadeUp(12), { duration: 560, at: 360 });
    seq.add(q('.pricer'), frames.scaleIn(0.96), { duration: 620, at: 260, easing: EASE.outSoft });
    seq.add(q('.metric'), frames.fadeUp(14), { duration: 520, at: 380, stagger: 80 });
    seq.add(q('.money'), frames.wipe('left'), { duration: 700, at: 560, easing: EASE.inOut });
    seq.add(q('.chart .bar--sales'), [{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: 620, at: 620, stagger: 28, easing: EASE.out });
    seq.add(q('.chart .bar--result'), [{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: 620, at: 760, stagger: 28, easing: EASE.out });
    seq.add(q('.chart__focus'), frames.fade(), { duration: 400, at: 1100 });
  });

  // Reparto del dinero: ingresos contra costos y resultado.
  const scale = Math.max(r.revenue, r.totalCost);
  const pct = (v: number) => `${((v / scale) * 100).toFixed(2)}%`;
  const covered = Math.min(r.totalCost, r.revenue);
  const lossPart = Math.max(0, r.totalCost - r.revenue);

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="challenge">
        <header className="challenge__head">
          <Eyebrow meta={meta} text={CHALLENGE.kicker} />
          <SplitHeading id="reto-titulo" lines={CHALLENGE.title} className="h2" />
          <div className="talk">
            <p className="talk__q">{CHALLENGE.question}</p>
            <button type="button" className="btn btn--sm" aria-expanded={answerShown} aria-controls="reto-respuesta" onClick={() => setAnswerShown(!answerShown)}>
              {answerShown ? CHALLENGE.hide : CHALLENGE.reveal}
            </button>
            <p id="reto-respuesta" className="talk__a" hidden={!answerShown}>
              {CHALLENGE.answer}
              <span className="sr-only">
                {` En este ejercicio, con $${most.price} vendes ${most.sales} bebidas y el día deja ${signedMxn(most.result)}; con $${best.price} vendes ${best.sales} y deja ${signedMxn(best.result)}.`}
              </span>
            </p>
          </div>
        </header>

        <div className="challenge__body">
          <div className="challenge__left">
            <div className="pricer card">
              <div className="pricer__top">
                <label className="pricer__label" htmlFor="precio">
                  {CHALLENGE.priceLabel}
                </label>
                <button type="button" className="btn btn--sm btn--quiet pricer__reset" onClick={resetChallenge}>
                  <Icon name="replay" />
                  {CHALLENGE.reset}
                </button>
              </div>
              <p className="pricer__value" aria-hidden="true">
                <span ref={priceRef} />
              </p>
              <div className="pricer__control">
                <button type="button" className="btn btn--round" aria-label={CHALLENGE.less} onClick={() => setPrice(price - SIM.step)} aria-disabled={price <= SIM.minPrice}>
                  <Icon name="minus" />
                </button>
                <input
                  id="precio"
                  className="rail"
                  type="range"
                  min={SIM.minPrice}
                  max={SIM.maxPrice}
                  step={SIM.step}
                  value={r.price}
                  aria-valuetext={`$${r.price} por bebida`}
                  style={{ ['--p' as string]: `${((r.price - SIM.minPrice) / (SIM.maxPrice - SIM.minPrice)) * 100}%` }}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setPrice(Number(e.currentTarget.value))}
                />
                <button type="button" className="btn btn--round" aria-label={CHALLENGE.more} onClick={() => setPrice(price + SIM.step)} aria-disabled={price >= SIM.maxPrice}>
                  <Icon name="plus" />
                </button>
              </div>
              <p className="pricer__range" aria-hidden="true">
                <span>${SIM.minPrice}</span>
                <span>${SIM.maxPrice}</span>
              </p>
            </div>
            <details className="more">
              <summary>
                {CHALLENGE.assumptions} <Icon name="chevron" />
              </summary>
              <div className="more__body">
                <ul className="assumptions">
                  <li>Precio por bebida: de $20 a $80 MXN, en pasos de $5.</li>
                  <li>Costo variable: $12 por bebida vendida.</li>
                  <li>Costos fijos del día: $900.</li>
                  <li>Capacidad: 90 bebidas al día.</li>
                  <li>Demanda estimada = máx(0, redondeo(140 − 1.5 × precio)).</li>
                  <li>Ventas = mín(demanda estimada, capacidad).</li>
                  <li>Ingresos = precio × ventas. Costo variable total = 12 × ventas.</li>
                  <li>Resultado del día = ingresos − costo variable total − 900.</li>
                  <li>Punto de equilibrio = redondeo hacia arriba de 900 ÷ (precio − 12).</li>
                </ul>
              </div>
            </details>
            <details className="more more--table">
              <summary>
                Ver los datos en tabla <Icon name="chevron" />
              </summary>
              <div className="more__body">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">Precio</th>
                      <th scope="col">Bebidas</th>
                      <th scope="col">Ingresos</th>
                      <th scope="col">Resultado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ALL_RESULTS.map((d) => (
                      <tr key={d.price} aria-current={d.price === r.price ? 'true' : undefined}>
                        <th scope="row">${d.price}</th>
                        <td>{d.sales}</td>
                        <td>{mxn(d.revenue)}</td>
                        <td>{signedMxn(d.result)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
            <p className="disclaimer">
              <strong>{CHALLENGE.disclaimer}</strong> {CHALLENGE.disclaimerMore}
            </p>
          </div>

          <div className="outcome">
            <dl className="metrics">
              <div className="metric">
                <dt>{CHALLENGE.sales}</dt>
                <dd>
                  <span className="metric__value" ref={salesRef} aria-hidden="true" />
                  <span className="sr-only">{r.sales}</span>
                  <span className="metric__note">{r.limitedByCapacity ? 'tope de capacidad' : CHALLENGE.salesOf}</span>
                </dd>
              </div>
              <div className="metric">
                <dt>{CHALLENGE.revenue}</dt>
                <dd>
                  <span className="metric__value" ref={revenueRef} aria-hidden="true" />
                  <span className="sr-only">{mxn(r.revenue)}</span>
                  <span className="metric__note">precio × bebidas</span>
                </dd>
              </div>
              <div className={cx('metric', 'metric--result', `is-${r.status}`)}>
                <dt>{CHALLENGE.result}</dt>
                <dd>
                  <span className="metric__value" ref={resultRef} aria-hidden="true" />
                  <span className="sr-only">{signedMxn(r.result)}</span>
                  <span className={cx('status', `status--${r.status}`)}>{statusLabel(r)}</span>
                </dd>
              </div>
            </dl>

            <div className="money" aria-label={CHALLENGE.whereTitle} role="group">
              <p className="money__title">{CHALLENGE.whereTitle}</p>
              <div className="money__row">
                <span className="money__name">{CHALLENGE.revenue}</span>
                <span className="money__track">
                  <span className="money__seg money__seg--revenue" style={{ width: pct(r.revenue) }} />
                </span>
              </div>
              <div className="money__row">
                <span className="money__name">Se va en</span>
                <span className="money__track">
                  <span className="money__seg money__seg--var" style={{ width: pct(r.variableCost) }} />
                  <span className="money__seg money__seg--fixed" style={{ width: pct(SIM.fixedCosts) }} />
                  {r.result > 0 && <span className="money__seg money__seg--profit" style={{ width: pct(r.result) }} />}
                  {lossPart > 0 && (
                    <span className="money__loss" style={{ left: pct(covered), width: pct(lossPart) }} />
                  )}
                </span>
              </div>
              <ul className="legend">
                <li>
                  <span className="legend__key legend__key--var" /> {CHALLENGE.variable} <strong>{mxn(r.variableCost)}</strong>
                </li>
                <li>
                  <span className="legend__key legend__key--fixed" /> {CHALLENGE.fixed} <strong>{mxn(SIM.fixedCosts)}</strong>
                </li>
                <li>
                  <span className={cx('legend__key', r.result >= 0 ? 'legend__key--profit' : 'legend__key--loss')} /> {statusLabel(r)}{' '}
                  <strong>{mxn(Math.abs(r.result))}</strong>
                </li>
              </ul>
              <p className={cx('breakeven', r.breakEvenCase !== 'covered' && 'is-warning')}>{breakEvenText(r)}</p>
            </div>

            <figure className="chart">
              <figcaption className="sr-only">{CHALLENGE.chartTitle}</figcaption>
              <svg viewBox={`0 0 ${CW} ${CH}`} role="img" aria-label="Bebidas vendidas y resultado del día para cada precio, de $20 a $80. El detalle está en la tabla.">
                <g className="chart__focus" style={{ transform: `translateX(${(idx * COL).toFixed(2)}px)` }}>
                  <rect x={LEFT + 1} y={4} width={COL - 2} height={CH - 34} rx={10} />
                </g>
                <text className="chart__axis-title" x={0} y={12}>
                  {CHALLENGE.chartSales}
                </text>
                <path className="chart__grid" d={`M${LEFT} ${salesY(0)}H${CW - RIGHT}`} />
                <path className="chart__cap" d={`M${LEFT} ${salesY(SIM.capacity)}H${CW - RIGHT}`} />
                <text className="chart__tick" x={LEFT - 10} y={salesY(SIM.capacity) + 5} textAnchor="end">
                  90
                </text>
                <text className="chart__tick" x={LEFT - 10} y={salesY(0) + 5} textAnchor="end">
                  0
                </text>
                {ALL_RESULTS.map((d, i) => (
                  <path key={`s${d.price}`} className={cx('bar', 'bar--sales', i === idx && 'is-current')} d={barPath(xOf(i), salesY(0), salesY(d.sales), BAR)} />
                ))}

                <text className="chart__axis-title" x={0} y={RES_TOP - 12}>
                  {CHALLENGE.chartResult}
                </text>
                <path className="chart__grid" d={`M${LEFT} ${resY(1500)}H${CW - RIGHT}`} />
                <path className="chart__zero" d={`M${LEFT} ${RES_ZERO}H${CW - RIGHT}`} />
                <text className="chart__tick" x={LEFT - 10} y={resY(1500) + 5} textAnchor="end">
                  1,500
                </text>
                <text className="chart__tick" x={LEFT - 10} y={RES_ZERO + 5} textAnchor="end">
                  0
                </text>
                {ALL_RESULTS.map((d, i) => (
                  <path
                    key={`r${d.price}`}
                    className={cx('bar', 'bar--result', d.result < 0 ? 'is-loss' : 'is-gain', i === idx && 'is-current')}
                    d={barPath(xOf(i), RES_ZERO, resY(d.result), BAR)}
                  />
                ))}

                {ALL_RESULTS.map((d, i) => (
                  <text key={`x${d.price}`} className={cx('chart__x', i === idx && 'is-current')} x={xOf(i) + BAR / 2} y={CH - 8} textAnchor="middle">
                    ${d.price}
                  </text>
                ))}

                {answerShown &&
                  [most, best]
                    .filter((d) => d.price !== r.price)
                    .map((d) => {
                      const i = PRICES.indexOf(d.price);
                      return (
                        <g key={`ev${d.price}`} className="chart__evidence">
                          <rect x={LEFT + i * COL + 1} y={4} width={COL - 2} height={CH - 34} rx={10} />
                          <text className="chart__label" x={xOf(i) + BAR / 2} y={salesY(d.sales) - 8} textAnchor="middle">
                            {d.sales}
                          </text>
                          <text className="chart__label" x={xOf(i) + BAR / 2} y={d.result >= 0 ? resY(d.result) - 8 : resY(d.result) + 18} textAnchor="middle">
                            {signedMxn(d.result)}
                          </text>
                        </g>
                      );
                    })}
                <text className="chart__label" x={xOf(idx) + BAR / 2} y={salesY(r.sales) - 8} textAnchor="middle">
                  {r.sales}
                </text>
                <text className="chart__label" x={xOf(idx) + BAR / 2} y={r.result >= 0 ? resY(r.result) - 8 : resY(r.result) + 18} textAnchor="middle">
                  {signedMxn(r.result)}
                </text>

                {/* Zonas de toque: más grandes que la barra. Clic para probar ese precio. */}
                {ALL_RESULTS.map((d, i) => (
                  <rect
                    key={`h${d.price}`}
                    className="chart__hit"
                    x={LEFT + i * COL}
                    y={0}
                    width={COL}
                    height={CH}
                    onClick={() => setPrice(d.price)}
                  >
                    <title>{`$${d.price}: ${d.sales} bebidas, ingresos ${mxn(d.revenue)}, resultado ${signedMxn(d.result)}`}</title>
                  </rect>
                ))}
              </svg>
            </figure>

            <p className="sr-only" aria-live="polite">
              {`Con $${announced.price}: ${announced.sales} bebidas, ingresos de ${mxn(announced.revenue)}, ${statusLabel(announced).toLowerCase()} de ${mxn(Math.abs(announced.result))}.`}
            </p>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
