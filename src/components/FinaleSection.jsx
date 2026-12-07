import { useCallback, useRef } from "react";
import { gsap } from "../hooks/gsap";
import { useGsapContext } from "../hooks/useGsapContext";
import { OFFICIAL_PAGE_URL } from "../data/content";
import GpuCanvas from "./GpuCanvas";
import RevealText from "./RevealText";
import CtaButton from "./CtaButton";
import { isNarrowScreen } from "../hooks/useIsNarrowScreen";

const FINALE_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261022_235442_c62146c2-3f2f-46c0-ab51-649a4aa26cf5.mp4";

function animateCardRise(stage, sectionElement) {
  return gsap.fromTo(
    stage.rotation,
    { x: 0.6, y: -0.9 },
    {
      x: 0.12,
      y: 0.25,
      ease: "none",
      scrollTrigger: { trigger: sectionElement, start: "top bottom", end: "center center", scrub: true },
    }
  );
}

export default function FinaleSection({ reducedMotion }) {
  const sectionRef = useRef(null);
  const narrow = isNarrowScreen();
  const fitWidth = narrow ? 4.8 : 9.3;
  const viewShiftY = narrow ? -0.16 : -0.2;

  const handleSceneReady = useCallback(
    (scene) => {
      scene.stage.userData.fanSpeed = 1.4;
      if (reducedMotion) return undefined;

      const tween = animateCardRise(scene.stage, sectionRef.current);
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    [reducedMotion]
  );

  useGsapContext(
    sectionRef,
    () => {
      if (reducedMotion) return;

      gsap.from(".finale__video", {
        scale: 1.08,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "top top", scrub: true },
      });

      gsap.from(".finale__subtitle, .finale__actions", {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ".finale__copy", start: "top 80%" },
      });
    },
    [reducedMotion]
  );

  return (
    <section className="finale" id="finale" ref={sectionRef}>
      <video
        className="finale__video"
        src={FINALE_VIDEO}
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="finale__scrim" aria-hidden="true" />

      <div className="finale__stage">
        <GpuCanvas
          fitWidth={fitWidth}
          viewShiftY={viewShiftY}
          reducedMotion={reducedMotion}
          onReady={handleSceneReady}
        />
      </div>

      <div className="finale__copy">
        <p className="eyebrow">O futuro chegou</p>
        <RevealText
          text="O FUTURO NÃO ESPERA."
          accentWords={["ESPERA."]}
          className="finale__title"
          reducedMotion={reducedMotion}
        />
        <p className="finale__subtitle">
          <strong>GeForce RTX 5090.</strong> Viva o extraordinário.
        </p>
        <div className="finale__actions">
          <CtaButton href={OFFICIAL_PAGE_URL} external>
            Conheça a GeForce RTX 5090
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
