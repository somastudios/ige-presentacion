import { cx } from '../lib/format';

interface SplitHeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  id?: string;
  lines: readonly string[];
  className?: string;
}

/**
 * Titular dividido en líneas con máscara, para revelarlo línea por línea.
 * Los lectores de pantalla leen el texto completo una sola vez (copia oculta visualmente);
 * las líneas animadas se marcan como decorativas. Sin JavaScript o sin animación se ve completo.
 */
export function SplitHeading({ as: Tag = 'h2', id, lines, className }: SplitHeadingProps) {
  return (
    <Tag id={id} className={cx('split', className)} tabIndex={-1}>
      <span className="sr-only">{lines.join(' ')}</span>
      <span className="split__visual" aria-hidden="true">
        {lines.map((line, i) => (
          <span className="split__mask" key={i}>
            <span className="split__line">{line}</span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
