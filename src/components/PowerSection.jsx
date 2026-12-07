import { useRef } from "react";
import { gsap } from "../hooks/gsap";
import { useGsapContext } from "../hooks/useGsapContext";
import { POWER_HIGHLIGHTS } from "../data/content";
import RevealText from "./RevealText";
import ChipDiagram from "./ChipDiagram";
import SpecCard from "./SpecCard";

function animateChip(sectionElement) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: sectionElement.querySelector(".power__chip"),
      start: "top 80%",
      end: "bottom 40%",
      scrub: 0.6,
    },
  });

  timeline
    .from(".chip__trace", { strokeDashoffset: 600, ease: "none" }, 0)
    .from(".chip__memory", { opacity: 0.1, stagger: 0.02, ease: "none" }, 0)
    .to(".chip__sm", { fill: "#76B900", fillOpacity: 0.85, stagger: { each: 0.004, from: "random" }, ease: "none" }, 0.1)
    .to(".chip__sm", { fillOpacity: 0.35, stagger: { each: 0.004, from: "random" }, ease: "none" }, 0.5);
}

function animateCards() {
  gsap.from(".spec-card", {
    opacity: 0,
    y: 60,
    rotateX: -18,
    duration: 1.1,
    ease: "power3.out",
    stagger: 0.12,
    scrollTrigger: { trigger: ".power__grid", start: "top 80%" },
  });
}

export default function PowerSection({ reducedMotion }) {
  const sectionRef = useRef(null);
  const leftHighlights = POWER_HIGHLIGHTS.slice(0, 3);
  const rightHighlights = POWER_HIGHLIGHTS.slice(3);

  useGsapContext(
    sectionRef,
    () => {
      if (reducedMotion) return;
      animateChip(sectionRef.current);
      animateCards();
    },
    [reducedMotion]
  );

  return (
    <section className="section power" id="power" ref={sectionRef}>
      <div className="section__intro">
        <p className="eyebrow">Liberte o poder</p>
        <RevealText
          text="Não é só mais rápida. É outra dimensão."
          accentWords={["dimensão."]}
          className="section__title"
          reducedMotion={reducedMotion}
        />
        <p className="section__lede">
          A arquitetura NVIDIA Blackwell é a plataforma definitiva para gamers e criadores:
          Tensor Cores de quinta geração, RT Cores de quarta geração e multiprocessadores
          desenhados para a era dos shaders neurais.
        </p>
      </div>

      <div className="power__grid">
        <div className="power__column">
          {leftHighlights.map((highlight) => (
            <SpecCard key={highlight.id} highlight={highlight} reducedMotion={reducedMotion} />
          ))}
        </div>

        <div className="power__chip">
          <div className="power__chip-glow" aria-hidden="true" />
          <ChipDiagram />
          <p className="power__chip-caption">Ilustração conceitual · GPU Blackwell · 512 bits</p>
        </div>

        <div className="power__column">
          {rightHighlights.map((highlight) => (
            <SpecCard key={highlight.id} highlight={highlight} reducedMotion={reducedMotion} />
          ))}
        </div>
      </div>
    </section>
  );
}
