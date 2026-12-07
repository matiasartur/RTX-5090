import { useRef } from "react";

const MAGNETIC_STRENGTH = 0.25;

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function CtaButton({ href, children, variant = "primary", external = false }) {
  const buttonRef = useRef(null);

  const handlePointerMove = (event) => {
    const bounds = buttonRef.current.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left - bounds.width / 2) * MAGNETIC_STRENGTH;
    const offsetY = (event.clientY - bounds.top - bounds.height / 2) * MAGNETIC_STRENGTH;
    buttonRef.current.style.setProperty("--magnet-x", `${offsetX}px`);
    buttonRef.current.style.setProperty("--magnet-y", `${offsetY}px`);
  };

  const handlePointerLeave = () => {
    buttonRef.current.style.setProperty("--magnet-x", "0px");
    buttonRef.current.style.setProperty("--magnet-y", "0px");
  };

  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a
      ref={buttonRef}
      href={href}
      className={`cta cta--${variant}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...externalProps}
    >
      <span className="cta__label">{children}</span>
      <ArrowIcon />
    </a>
  );
}
