import { useEffect, useRef } from "react";
import { createGpuScene } from "../three/gpuScene";

function toNormalizedPointer(event) {
  return {
    x: (event.clientX / window.innerWidth) * 2 - 1,
    y: -((event.clientY / window.innerHeight) * 2 - 1),
  };
}

export default function GpuCanvas({
  fitWidth,
  viewShiftY = 0,
  reducedMotion,
  onReady,
  className = "",
}) {
  const canvasRef = useRef(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = createGpuScene(canvas, { fitWidth, viewShiftY, reducedMotion });

    const resize = () => scene.resize(canvas.clientWidth, canvas.clientHeight);
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? scene.start() : scene.stop()),
      { rootMargin: "120px" }
    );
    visibilityObserver.observe(canvas);

    const handlePointerMove = (event) => {
      const pointer = toNormalizedPointer(event);
      scene.setPointer(pointer.x, pointer.y);
    };
    window.addEventListener("pointermove", handlePointerMove);

    let disposed = false;
    let cleanupFromParent = null;
    scene.ready.then(() => {
      if (disposed) return;
      cleanupFromParent = onReadyRef.current?.(scene);
    });

    return () => {
      disposed = true;
      if (typeof cleanupFromParent === "function") cleanupFromParent();
      window.removeEventListener("pointermove", handlePointerMove);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      scene.dispose();
    };
  }, [fitWidth, viewShiftY, reducedMotion]);

  return <canvas ref={canvasRef} className={`gpu-canvas ${className}`} aria-hidden="true" />;
}
