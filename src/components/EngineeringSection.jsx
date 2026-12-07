import { useCallback, useRef, useState } from "react";
import { gsap } from "../hooks/gsap";
import { ENGINEERING_STEPS } from "../data/content";
import RevealText from "./RevealText";
import GpuCanvas from "./GpuCanvas";
import EngineeringCallout from "./EngineeringCallout";
import { renderCallout } from "./calloutPlacement";

const STEP_POSES = {
  cooling: { x: 0.12, y: 0.4, z: 0 },
  fans: { x: 0.18, y: -0.4, z: 0 },
  heatsink: { x: 0.2, y: Math.PI - 0.55, z: 0 },
  connector: { x: 0.85, y: -0.15, z: 0 },
  frame: { x: 0.2, y: -0.95, z: 0.05 },
  logo: { x: 0.95, y: 0.35, z: 0 },
};

function poseStage(stage, stepId) {
  const pose = STEP_POSES[stepId];
  stage.rotation.set(pose.x, pose.y, pose.z);
}

function buildPoseTimeline(stage, pinElement, onStepChange) {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: pinElement,
      start: "top top",
      end: `+=${ENGINEERING_STEPS.length * 70}%`,
      pin: true,
      scrub: 1,
      onUpdate: (self) => {
        const index = Math.min(
          ENGINEERING_STEPS.length - 1,
          Math.floor(self.progress * ENGINEERING_STEPS.length)
        );
        onStepChange(index);
      },
    },
  });

  ENGINEERING_STEPS.forEach((step, index) => {
    timeline.to(stage.rotation, { ...STEP_POSES[step.id], duration: 1, ease: "power2.inOut" }, index);
  });

  return timeline;
}

const CALLOUT_FADE_OUT_SECONDS = 0.25;
const CALLOUT_FADE_IN_SECONDS = 0.45;

function createCalloutFader(calloutElement, activeIndexRef) {
  const state = { displayedIndex: activeIndexRef.current, isFadingOut: false };

  const fadeIn = () => {
    state.displayedIndex = activeIndexRef.current;
    state.isFadingOut = false;
    gsap.to(calloutElement, {
      opacity: 1,
      duration: CALLOUT_FADE_IN_SECONDS,
      ease: "power2.out",
      overwrite: true,
    });
  };

  const fadeOutIfStepChanged = () => {
    if (state.isFadingOut) return;
    if (state.displayedIndex === activeIndexRef.current) return;

    state.isFadingOut = true;
    gsap.to(calloutElement, {
      opacity: 0,
      duration: CALLOUT_FADE_OUT_SECONDS,
      ease: "power2.in",
      overwrite: true,
      onComplete: fadeIn,
    });
  };

  const stop = () => gsap.killTweensOf(calloutElement);

  return { state, fadeOutIfStepChanged, stop };
}

function startCalloutLoop(scene, calloutElement, canvasElement, activeIndexRef) {
  const fader = createCalloutFader(calloutElement, activeIndexRef);
  let frame = null;

  const update = () => {
    fader.fadeOutIfStepChanged();

    const step = ENGINEERING_STEPS[fader.state.displayedIndex];
    const anchor = scene.projectAnchor(step.anchor);
    if (anchor) {
      renderCallout(calloutElement, anchor, step.title, canvasElement.clientWidth, canvasElement.clientHeight);
    }
    frame = requestAnimationFrame(update);
  };

  update();

  return () => {
    cancelAnimationFrame(frame);
    fader.stop();
  };
}

export default function EngineeringSection({ reducedMotion }) {
  const pinRef = useRef(null);
  const stageRef = useRef(null);
  const calloutRef = useRef(null);
  const sceneRef = useRef(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const changeStep = useCallback((index) => {
    if (activeIndexRef.current === index) return;
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  const selectStepManually = (index) => {
    if (!reducedMotion) return;
    changeStep(index);
    if (sceneRef.current) poseStage(sceneRef.current.stage, ENGINEERING_STEPS[index].id);
  };

  const handleSceneReady = useCallback(
    (scene) => {
      sceneRef.current = scene;
      scene.stage.userData.fanSpeed = 0.6;
      poseStage(scene.stage, ENGINEERING_STEPS[0].id);

      const canvasElement = stageRef.current.querySelector("canvas");
      const stopCallouts = startCalloutLoop(scene, calloutRef.current, canvasElement, activeIndexRef);
      const timeline = reducedMotion ? null : buildPoseTimeline(scene.stage, pinRef.current, changeStep);

      return () => {
        stopCallouts();
        timeline?.scrollTrigger?.kill();
        timeline?.kill();
      };
    },
    [reducedMotion, changeStep]
  );

  const activeStep = ENGINEERING_STEPS[activeIndex];

  return (
    <section className="section engineering" id="engineering">
      <div className="section__intro">
        <p className="eyebrow">Projetada para dominar</p>
        <RevealText
          text="Cada detalhe. Projetado para a excelência."
          accentWords={["excelência."]}
          className="section__title"
          reducedMotion={reducedMotion}
        />
      </div>

      <div className="engineering__pin" ref={pinRef}>
        <div className="engineering__steps">
          <p className="engineering__counter">
            <span>{String(activeIndex + 1).padStart(2, "0")}</span> /{" "}
            {String(ENGINEERING_STEPS.length).padStart(2, "0")}
          </p>

          <ol className="engineering__list">
            {ENGINEERING_STEPS.map((step, index) => (
              <li
                key={step.id}
                className={`engineering__item ${index === activeIndex ? "is-active" : ""}`}
                tabIndex={reducedMotion ? 0 : -1}
                onPointerEnter={() => selectStepManually(index)}
                onFocus={() => selectStepManually(index)}
              >
                <span className="engineering__item-title">{step.title}</span>
              </li>
            ))}
          </ol>

          <p className="engineering__active-title">{activeStep.title}</p>

          <p className="engineering__description" aria-live="polite">
            {activeStep.text}
          </p>
        </div>

        <div className="engineering__stage" ref={stageRef}>
          <div className="engineering__grid-lines" aria-hidden="true" />
          <GpuCanvas fitWidth={4.4} reducedMotion={reducedMotion} onReady={handleSceneReady} />
          <EngineeringCallout ref={calloutRef} />
        </div>
      </div>
    </section>
  );
}
