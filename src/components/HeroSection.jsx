import { useCallback, useRef } from "react";
import { gsap } from "../hooks/gsap";
import { useGsapContext } from "../hooks/useGsapContext";
import GpuCanvas from "./GpuCanvas";
import RevealText from "./RevealText";
import CtaButton from "./CtaButton";
import ParticleField from "./ParticleField";
import { isNarrowScreen } from "../hooks/useIsNarrowScreen";

function animateCardEntrance(stage) {
  return gsap
    .timeline({ delay: 0.25 })
    .from(stage.position, { z: -9, y: 1.4, duration: 2.6, ease: "expo.out" }, 0)
    .from(stage.rotation, { x: 0.9, y: -1.4, z: 0.25, duration: 2.8, ease: "expo.out" }, 0);
}

function animateCardScrollExit(stage, sectionElement) {
  return gsap
    .timeline({
      scrollTrigger: {
        trigger: sectionElement,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(stage.position, { y: 1.1, z: -2.5, ease: "none" }, 0)
    .to(stage.rotation, { x: -0.55, y: 0.5, ease: "none" }, 0);
}

export default function HeroSection({ reducedMotion }) {
  const sectionRef = useRef(null);
  const narrow = isNarrowScreen();
  const fitWidth = narrow ? 4.1 : 7.6;
  const viewShiftY = narrow ? 0.02 : 0.1;

  const handleSceneReady = useCallback(
    (scene) => {
      if (reducedMotion) return undefined;

      const entrance = animateCardEntrance(scene.stage);
      const exit = animateCardScrollExit(scene.stage, sectionRef.current);

      return () => {
        entrance.kill();
        exit.scrollTrigger?.kill();
        exit.kill();
      };
    },
    [reducedMotion]
  );

  useGsapContext(
    sectionRef,
    () => {
      if (reducedMotion) return;

      gsap.from(".hero__eyebrow, .hero__subtitle, .hero__actions, .hero__scroll-cue", {
        opacity: 0,
        y: 24,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12,
        delay: 1.1,
      });

      gsap.to(".hero__copy", {
        opacity: 0,
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "60% top",
          scrub: true,
        },
      });
    },
    [reducedMotion]
  );

  return (
    <section className="hero" id="top" ref={sectionRef}>
      <div className="hero__backdrop" aria-hidden="true" />
      <ParticleField reducedMotion={reducedMotion} />

      <div className="hero__copy hero__copy--top">
        <p className="hero__eyebrow">
          <span className="dot" aria-hidden="true" />
          GeForce RTX 5090 · Arquitetura NVIDIA Blackwell
        </p>
        <RevealText
          as="h1"
          text="A NOVA ERA DOS GRÁFICOS."
          className="hero__title"
          accentWords={["GRÁFICOS."]}
          playOnLoad
          delay={0.5}
          reducedMotion={reducedMotion}
        />
      </div>

      <div className="hero__stage">
        <GpuCanvas
          fitWidth={fitWidth}
          viewShiftY={viewShiftY}
          reducedMotion={reducedMotion}
          onReady={handleSceneReady}
        />
      </div>

      <div className="hero__copy hero__copy--bottom">
        <p className="hero__subtitle">
          <strong>GeForce RTX 5090.</strong> Poder além dos limites da imaginação.
        </p>
        <div className="hero__actions">
          <CtaButton href="#power">Explore a RTX 5090</CtaButton>
          <CtaButton href="#power" variant="ghost">
            Descubra a arquitetura
          </CtaButton>
        </div>
      </div>

      <div className="hero__scroll-cue" aria-hidden="true">
        <span>Role para descobrir</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
