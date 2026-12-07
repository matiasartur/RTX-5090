import { useEffect, useRef } from "react";
import { gsap } from "../hooks/gsap";
import { useGsapContext } from "../hooks/useGsapContext";
import { VISUAL_SCENES } from "../data/content";
import RevealText from "./RevealText";

function setActiveProgress(container, activeIndex) {
  container.querySelectorAll(".visuals__tick").forEach((tick, index) => {
    tick.classList.toggle("is-active", index === activeIndex);
  });
}

const HIDDEN_CLIP = "circle(0% at 50% 55%)";
const FULL_CLIP = "circle(110% at 50% 55%)";

function addSceneReveal(timeline, scene, position) {
  timeline
    .fromTo(
      scene,
      { clipPath: HIDDEN_CLIP },
      { clipPath: FULL_CLIP, duration: 1, ease: "power2.inOut" },
      position
    )
    .fromTo(
      scene.querySelector(".visuals__video"),
      { scale: 1.06 },
      { scale: 1, duration: 1, ease: "power2.inOut" },
      position
    )
    .from(scene.querySelector(".visuals__caption"), { y: 60, opacity: 0, duration: 0.4 }, position + 0.6);
}

function addSceneExit(timeline, scene, position) {
  timeline
    .to(scene.querySelector(".visuals__video"), { scale: 1.04, duration: 1, ease: "none" }, position)
    .to(scene, { filter: "brightness(0.45)", duration: 1, ease: "none" }, position)
    .to(scene.querySelector(".visuals__caption"), { y: -60, opacity: 0, duration: 0.4 }, position);
}

function findActiveSceneIndex(self, sceneCount) {
  const elapsed = self.progress * self.animation.duration();
  const index = Math.floor(elapsed - 0.5);
  return Math.min(sceneCount - 1, Math.max(0, index));
}

function buildPinnedTimeline(section) {
  const scenes = gsap.utils.toArray(".visuals__scene");
  const progress = section.querySelector(".visuals__progress");

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".visuals__pin",
      start: "top top",
      end: `+=${(scenes.length + 1) * 100}%`,
      pin: true,
      scrub: 0.8,
      onUpdate: (self) => setActiveProgress(progress, findActiveSceneIndex(self, scenes.length)),
    },
  });

  addSceneReveal(timeline, scenes[0], 0);
  timeline.from(progress, { opacity: 0, x: 30, duration: 0.5 }, 0.5);

  for (let index = 1; index < scenes.length; index += 1) {
    addSceneExit(timeline, scenes[index - 1], index);
    addSceneReveal(timeline, scenes[index], index);
  }
}

function useVideosPlayWhenVisible(sectionRef, reducedMotion) {
  useEffect(() => {
    const videos = sectionRef.current.querySelectorAll("video");
    if (reducedMotion) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        videos.forEach((video) => {
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [sectionRef, reducedMotion]);
}

export default function VisualsSection({ reducedMotion }) {
  const sectionRef = useRef(null);
  useVideosPlayWhenVisible(sectionRef, reducedMotion);

  useGsapContext(
    sectionRef,
    () => {
      if (reducedMotion) return;
      buildPinnedTimeline(sectionRef.current);
    },
    [reducedMotion]
  );

  return (
    <section
      className={`section visuals ${reducedMotion ? "is-static" : ""}`}
      id="visuals"
      ref={sectionRef}
    >
      <div className="section__intro">
        <p className="eyebrow">Visuais sem limites</p>
        <RevealText
          text="A realidade não é mais o limite."
          accentWords={["limite."]}
          className="section__title"
          reducedMotion={reducedMotion}
        />
        <p className="section__lede">
          Ray tracing e IA definitivos. Path tracing com renderização neural leva o realismo
          do cinema para cada quadro, em tempo real.
        </p>
      </div>

      <div className="visuals__pin">
        <div className="visuals__scenes">
          {VISUAL_SCENES.map((scene) => (
            <article className="visuals__scene" key={scene.id}>
              <video
                className="visuals__video"
                src={scene.video}
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
              />
              <div className="visuals__scrim" aria-hidden="true" />
              <div className="visuals__caption">
                <span className="visuals__index">{scene.index}</span>
                <h3 className="visuals__title">{scene.title}</h3>
                <p className="visuals__text">{scene.text}</p>
              </div>
            </article>
          ))}
        </div>

        <ol className="visuals__progress" aria-hidden="true">
          {VISUAL_SCENES.map((scene, index) => (
            <li key={scene.id} className={`visuals__tick ${index === 0 ? "is-active" : ""}`}>
              <span>{scene.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
