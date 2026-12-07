import { useEffect, useRef } from "react";
import { gsap } from "../hooks/gsap";

function formatNumber(value) {
  return Math.round(value).toLocaleString("pt-BR");
}

export default function CountUp({ to, suffix = "", duration = 2, reducedMotion }) {
  const valueRef = useRef(null);

  useEffect(() => {
    const element = valueRef.current;
    const renderValue = (value) => {
      element.textContent = `${formatNumber(value)}${suffix}`;
    };

    if (reducedMotion) {
      renderValue(to);
      return undefined;
    }

    const counter = { value: 0 };
    renderValue(0);

    const tween = gsap.to(counter, {
      value: to,
      duration,
      ease: "power3.out",
      onUpdate: () => renderValue(counter.value),
      scrollTrigger: { trigger: element, start: "top 90%", once: true },
    });

    return () => tween.kill();
  }, [to, suffix, duration, reducedMotion]);

  return (
    <span ref={valueRef} className="count-up">
      {formatNumber(to)}
      {suffix}
    </span>
  );
}
