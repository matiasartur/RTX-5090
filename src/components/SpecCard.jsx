import CountUp from "./CountUp";

function updateSpotlight(event) {
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
  card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
}

function SpecValue({ highlight, reducedMotion }) {
  if (highlight.countTo === undefined) {
    return <span className="spec-card__text-value">{highlight.value}</span>;
  }

  return <CountUp to={highlight.countTo} suffix={highlight.suffix} reducedMotion={reducedMotion} />;
}

export default function SpecCard({ highlight, reducedMotion }) {
  return (
    <article className="spec-card" onPointerMove={updateSpotlight}>
      <p className="spec-card__label">{highlight.label}</p>
      <p className="spec-card__value">
        <SpecValue highlight={highlight} reducedMotion={reducedMotion} />
      </p>
      <p className="spec-card__detail">{highlight.detail}</p>
    </article>
  );
}
