import { SPEC_COMPARISON } from "../data/content";

function formatValue(value, unit) {
  return `${value.toLocaleString("pt-BR")}${unit}`;
}

function formatMultiplier(spec) {
  const multiplier = spec.rtx5090 / spec.rtx4090;
  return `${multiplier.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}×`;
}

function ComparisonBar({ series, value, maxValue, unit, label }) {
  const widthPercent = (value / maxValue) * 100;
  const tooltip = `${series}: ${formatValue(value, unit)} (${label})`;

  return (
    <div className="chart__bar-row" tabIndex={0} aria-label={tooltip}>
      <div className="chart__track">
        <div
          className={`chart__bar chart__bar--${series === "RTX 5090" ? "new" : "old"}`}
          style={{ width: `${widthPercent}%` }}
        />
      </div>
      <span className="chart__value">{formatValue(value, unit)}</span>
      <span className="chart__tooltip" role="tooltip">
        {tooltip}
      </span>
    </div>
  );
}

function ComparisonRow({ spec }) {
  return (
    <li className="chart__row">
      <div className="chart__row-head">
        <span className="chart__label">{spec.label}</span>
        <span className="chart__multiplier">{formatMultiplier(spec)}</span>
      </div>
      <ComparisonBar series="RTX 5090" value={spec.rtx5090} maxValue={spec.rtx5090} unit={spec.unit} label={spec.label} />
      <ComparisonBar series="RTX 4090" value={spec.rtx4090} maxValue={spec.rtx5090} unit={spec.unit} label={spec.label} />
    </li>
  );
}

function AccessibleTable() {
  return (
    <table className="visually-hidden">
      <caption>Especificações oficiais NVIDIA: GeForce RTX 5090 e RTX 4090</caption>
      <thead>
        <tr>
          <th scope="col">Especificação</th>
          <th scope="col">RTX 5090</th>
          <th scope="col">RTX 4090</th>
        </tr>
      </thead>
      <tbody>
        {SPEC_COMPARISON.map((spec) => (
          <tr key={spec.id}>
            <th scope="row">{spec.label}</th>
            <td>{formatValue(spec.rtx5090, spec.unit)}</td>
            <td>{formatValue(spec.rtx4090, spec.unit)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function SpecComparisonChart() {
  return (
    <figure className="chart">
      <div className="chart__header">
        <figcaption className="chart__title">Geração contra geração</figcaption>
        <ul className="chart__legend">
          <li><span className="chart__swatch chart__swatch--new" />RTX 5090</li>
          <li><span className="chart__swatch chart__swatch--old" />RTX 4090</li>
        </ul>
      </div>

      <ol className="chart__rows" aria-hidden="true">
        {SPEC_COMPARISON.map((spec) => (
          <ComparisonRow key={spec.id} spec={spec} />
        ))}
      </ol>

      <AccessibleTable />
    </figure>
  );
}
