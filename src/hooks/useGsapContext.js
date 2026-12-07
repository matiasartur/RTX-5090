import { useLayoutEffect } from "react";
import { gsap } from "./gsap";

export function useGsapContext(scopeRef, buildAnimations, dependencies) {
  useLayoutEffect(() => {
    const context = gsap.context(buildAnimations, scopeRef);
    return () => context.revert();
  }, dependencies);
}
