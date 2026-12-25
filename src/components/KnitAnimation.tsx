import { useRef, useEffect } from "react";
import { drawStitch } from "../utils/drawStitch";
import {
  PARTICLE_COUNT,
  MAX_SPEED,
  MIN_SPEED,
  STEP_Y,
  STEP_X,
  STITCH_SCALE,
} from "../config/knitConfig";

function KnitAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particleColor = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-particle")
      .trim();

    // Generate particles
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      column: Math.random(),
      offset: Math.random(),
      speed: MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED),
      opacity: 0.2 + Math.random() * 0.8,
    }));

    let animationId: number;

    function handleResize() {
      canvas!.width = canvas!.clientWidth;
      canvas!.height = canvas!.clientHeight;
    }

    function animate(timestamp: number) {
      const seconds = timestamp / 1000;

      const columns = Math.ceil(canvas!.width / STEP_X);
      const rows = Math.ceil(canvas!.height / STEP_Y);

      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      ctx!.fillStyle = particleColor;

      for (const particle of particles) {
        const column = Math.floor(particle.column * columns);

        const row = Math.floor(
          (particle.offset * rows + seconds * particle.speed) % rows,
        );

        ctx!.save();
        ctx!.globalAlpha = particle.opacity;
        ctx!.translate(column * STEP_X, row * STEP_Y);
        ctx!.scale(STITCH_SCALE, STITCH_SCALE);

        drawStitch(ctx!, 0, 0);

        ctx!.restore();
      }

      animationId = requestAnimationFrame(animate);
    }

    // Initialise
    handleResize();
    animationId = requestAnimationFrame(animate);
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} />;
}

export default KnitAnimation;
