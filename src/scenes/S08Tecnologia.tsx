import { useEffect, useRef, useState } from 'react';
import { SCENES } from '../data/escenas';
import { TECH_SCENE } from '../data/contenido';
import { useExperience } from '../state/experiencia';
import { useEntrance } from '../motion/useEntrance';
import { EASE, frames } from '../motion/secuencia';
import { SplitHeading } from '../motion/SplitHeading';
import { Eyebrow, SceneFrame } from '../components/marco';
import { simulate } from '../lib/simulador';
import { signedMxn } from '../lib/format';

const meta = SCENES[7]!;

/* Estados «antes» y «después» de cada mejora. Datos simulados, coherentes con el reto. */

function PedidosAntes() {
  const notes = ['¿Me apartas dos?', 'Talla M, porfa', 'Paso el viernes', '¿Sigue disponible?', 'Ya te pagué', '¿Hay en negro?'];
  return (
    <div className="mess">
      {notes.map((n, i) => (
        <span key={n} className={`mess__note mess__note--${i}`}>
          {n}
        </span>
      ))}
    </div>
  );
}

function PedidosDespues() {
  const rows = [
    ['Ana', '2 sudaderas', 'Vie', 'Pagado'],
    ['Luis', '1 sudadera', 'Sáb', 'Pendiente'],
    ['Sofía', '3 playeras', 'Lun', 'Pagado'],
  ];
  return (
    <table className="ledger">
      <thead>
        <tr>
          <th scope="col">Cliente</th>
          <th scope="col">Pedido</th>
          <th scope="col">Entrega</th>
          <th scope="col">Estado</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            <td>{r[0]}</td>
            <td>{r[1]}</td>
            <td>{r[2]}</td>
            <td>
              <span className={r[3] === 'Pagado' ? 'pill pill--ok' : 'pill'}>{r[3]}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function InventarioAntes() {
  return (
    <svg className="boxes" viewBox="0 0 320 190" aria-hidden="true" focusable="false">
      {[
        [30, 110, -6],
        [110, 118, 4],
        [190, 108, -3],
        [64, 40, 8],
        [150, 46, -9],
        [226, 34, 5],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x! + 36} ${y! + 32})`}>
          <rect x={x} y={y} width="72" height="64" rx="10" className="boxes__box" />
          <path d={`M${x! + 10} ${y! + 20}h52`} className="boxes__tape" />
          <text x={x! + 36} y={y! + 50} textAnchor="middle" className="boxes__q">
            ?
          </text>
        </g>
      ))}
    </svg>
  );
}

function InventarioDespues() {
  const items = [
    { name: 'Vasos', left: 64, max: 100 },
    { name: 'Café en grano', left: 18, max: 100, alert: true },
    { name: 'Leche', left: 42, max: 100 },
  ];
  return (
    <ul className="stock">
      {items.map((it) => (
        <li key={it.name} className={it.alert ? 'stock__row is-alert' : 'stock__row'}>
          <span className="stock__name">{it.name}</span>
          <span className="stock__bar">
            <span style={{ width: `${it.left}%` }} />
          </span>
          <span className="stock__value">{it.left}%</span>
          {it.alert && <span className="stock__alert">Pedir hoy</span>}
        </li>
      ))}
    </ul>
  );
}

function DecisionesAntes() {
  return (
    <div className="hunch">
      <p className="hunch__bubble">«Creo que si subo el precio, nadie va a comprar…»</p>
      <p className="hunch__bubble hunch__bubble--b">«O mejor lo bajo para vender más»</p>
    </div>
  );
}

function DecisionesDespues() {
  const a = simulate(40);
  const b = simulate(55);
  const max = Math.max(a.result, b.result);
  return (
    <div className="compare">
      <p className="compare__title">Resultado del día</p>
      {[a, b].map((r) => (
        <div key={r.price} className="compare__row">
          <span className="compare__label">${r.price}</span>
          <span className="compare__bar">
            <span style={{ width: `${(r.result / max) * 100}%` }} />
          </span>
          <span className="compare__value">{signedMxn(r.result)}</span>
        </div>
      ))}
      <p className="compare__note">Mismo reto de la cafetería · {TECH_SCENE.simulated.toLowerCase()}</p>
    </div>
  );
}

const PANELS = [
  { Before: PedidosAntes, After: PedidosDespues },
  { Before: InventarioAntes, After: InventarioDespues },
  { Before: DecisionesAntes, After: DecisionesDespues },
];

export function SceneTecnologia() {
  const ref = useRef<HTMLElement>(null);
  const { reduced } = useExperience();
  const [after, setAfter] = useState(false);
  const firstRun = useRef(true);

  useEntrance(ref, (q, seq) => {
    seq.add(q('.eyebrow'), frames.slideX(-20), { duration: 500 });
    seq.add(q('.tech__head .split__line'), frames.lineUp(), { duration: 760, at: 60, stagger: 90 });
    seq.add(q('.tech__head .lead'), frames.fadeUp(12), { duration: 540, at: 300 });
    seq.add(q('.tech__switch'), frames.fadeUp(10), { duration: 480, at: 420 });
    seq.add(q('.panel'), frames.wipe('left'), { duration: 760, at: 380, stagger: 110, easing: EASE.inOut });
  });

  // Antes → después: una cortina recorre cada panel, una tras otra.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (reduced) return;
    const root = ref.current;
    if (!root) return;
    const anims: Animation[] = [];
    root.querySelectorAll('.panel__state.is-shown').forEach((el, i) => {
      anims.push(el.animate(frames.wipe(after ? 'left' : 'right'), { duration: 640, delay: i * 120, easing: EASE.inOut, fill: 'backwards' }));
    });
    root.querySelectorAll('.panel__sweep').forEach((el, i) => {
      anims.push(
        el.animate(
          [
            { transform: after ? 'translateX(0)' : 'translateX(100cqw)', opacity: 1 },
            { transform: after ? 'translateX(100cqw)' : 'translateX(0)', opacity: 1 },
          ],
          { duration: 640, delay: i * 120, easing: EASE.inOut, fill: 'backwards' },
        ),
      );
    });
    root.querySelectorAll('.panel__caption').forEach((el, i) => {
      anims.push(el.animate(frames.fadeUp(8), { duration: 360, delay: 300 + i * 120, easing: EASE.out, fill: 'backwards' }));
    });
    return () => anims.forEach((a) => a.cancel());
  }, [after, reduced]);

  return (
    <SceneFrame meta={meta} sectionRef={ref}>
      <div className="tech">
        <header className="tech__head">
          <Eyebrow meta={meta} />
          <SplitHeading id="tecnologia-titulo" lines={TECH_SCENE.title} className="h2" />
          <div className="tech__aside">
            <p className="lead">{TECH_SCENE.lead}</p>
            <div className="selector tech__switch" role="group" aria-label={TECH_SCENE.groupLabel} data-value={after ? '1' : '0'}>
              <span className="selector__thumb" aria-hidden="true" />
              <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>
                {TECH_SCENE.before}
              </button>
              <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>
                {TECH_SCENE.after}
              </button>
            </div>
          </div>
        </header>

        <ul className="panels">
          {TECH_SCENE.items.map((item, i) => {
            const { Before, After } = PANELS[i]!;
            return (
              <li key={item.id} className="panel card" data-state={after ? 'after' : 'before'}>
                <p className="panel__name">
                  <span className="panel__num">{String(i + 1).padStart(2, '0')}</span> {item.name}
                </p>
                <div className="panel__view">
                  <div className={after ? 'panel__state' : 'panel__state is-shown'} aria-hidden={after} inert={after}>
                    <Before />
                  </div>
                  <div className={after ? 'panel__state is-shown' : 'panel__state'} aria-hidden={!after} inert={!after}>
                    <After />
                  </div>
                  <span className="panel__sweep" aria-hidden="true" />
                </div>
                <p className="panel__caption">
                  <span className="tag">{after ? TECH_SCENE.after : TECH_SCENE.before}</span> {after ? item.after : item.before}
                </p>
              </li>
            );
          })}
        </ul>

        <p className="small tech__note">
          {TECH_SCENE.note} <span className="tech__subjects">{TECH_SCENE.subjects}</span> <span className="tag">{TECH_SCENE.simulated}</span>
        </p>
      </div>
    </SceneFrame>
  );
}
