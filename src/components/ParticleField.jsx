import { useEffect, useRef } from "react";

const PARTICLE_COUNT = 70;

function createParticle(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.4 + 0.3,
    speed: Math.random() * 0.25 + 0.05,
    drift: (Math.random() - 0.5) * 0.15,
    alpha: Math.random() * 0.45 + 0.08,
  };
}

function drawParticles(context, particles) {
  particles.forEach((particle) => {
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(118, 185, 0, ${particle.alpha})`;
    context.fill();
  });
}

function moveParticles(particles, width, height) {
  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += particle.drift;

    if (particle.y < -4) {
      particle.y = height + 4;
      particle.x = Math.random() * width;
    }
  });
}

export default function ParticleField({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let particles = [];
    let animationFrame = null;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: PARTICLE_COUNT }, () =>
        createParticle(canvas.clientWidth, canvas.clientHeight)
      );
    };

    const render = () => {
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      moveParticles(particles, canvas.clientWidth, canvas.clientHeight);
      drawParticles(context, particles);
      animationFrame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);

    if (reducedMotion) {
      drawParticles(context, particles);
    } else {
      render();
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
