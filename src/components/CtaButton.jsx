function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function CtaButton({ href, children, variant = "primary", external = false }) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a href={href} className={`cta cta--${variant}`} {...externalProps}>
      <span className="cta__label">{children}</span>
      <ArrowIcon />
    </a>
  );
}
