import { useRef } from "react";
import { gsap } from "../hooks/gsap";
import { useGsapContext } from "../hooks/useGsapContext";

function buildRevealAnimation(delay) {
  return {
    yPercent: 115,
    rotate: 3,
    opacity: 0,
    duration: 1.2,
    ease: "expo.out",
    stagger: 0.07,
    delay,
  };
}

export default function RevealText({
  as: Tag = "h2",
  text,
  className = "",
  accentWords = [],
  delay = 0,
  playOnLoad = false,
  reducedMotion,
}) {
  const containerRef = useRef(null);
  const words = text.split(" ");

  useGsapContext(
    containerRef,
    () => {
      if (reducedMotion) return;

      const innerWords = containerRef.current.querySelectorAll(".reveal-word__inner");
      const animation = buildRevealAnimation(delay);

      if (playOnLoad) {
        gsap.from(innerWords, animation);
        return;
      }

      gsap.from(innerWords, {
        ...animation,
        scrollTrigger: { trigger: containerRef.current, start: "top 85%" },
      });
    },
    [reducedMotion, playOnLoad, delay]
  );

  return (
    <Tag ref={containerRef} className={`reveal-text ${className}`} aria-label={text}>
      {words.map((word, index) => {
        const isAccent = accentWords.includes(word);
        return (
          <span className="reveal-word" aria-hidden="true" key={`${word}-${index}`}>
            <span className={`reveal-word__inner ${isAccent ? "is-accent" : ""}`}>{word}</span>
          </span>
        );
      })}
    </Tag>
  );
}
