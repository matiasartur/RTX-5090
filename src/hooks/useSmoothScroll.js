import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./gsap";

function findHashTarget(event) {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return null;
  return document.querySelector(link.getAttribute("href"));
}

function completeAnimation(animation) {
  if (animation && typeof animation.progress === "function") {
    animation.progress(1);
  }
}

function finishAnimationsUpTo(scrollPosition) {
  const viewportBottom = scrollPosition + window.innerHeight;

  ScrollTrigger.getAll().forEach((trigger) => {
    const isScrubbed = Boolean(trigger.vars.scrub);
    const hasStarted = trigger.start <= (isScrubbed ? scrollPosition : viewportBottom);
    if (!hasStarted) return;

    if (isScrubbed) {
      completeAnimation(trigger.getTween?.());
      return;
    }
    completeAnimation(trigger.animation);
  });
}

function jumpToSection(lenis, target) {
  lenis.scrollTo(target, { immediate: true, force: true });
  ScrollTrigger.update();
  finishAnimationsUpTo(window.scrollY);
}

function refreshWhenFontsLoad() {
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

export function useSmoothScroll(reducedMotion) {
  useEffect(() => {
    refreshWhenFontsLoad();
    if (reducedMotion) return undefined;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    const updateLenis = (time) => lenis.raf(time * 1000);

    const handleClick = (event) => {
      const target = findHashTarget(event);
      if (!target) return;
      event.preventDefault();
      jumpToSection(lenis, target);
    };

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(updateLenis);
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, [reducedMotion]);
}
