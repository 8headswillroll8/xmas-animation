import { useRef, useEffect } from "react";
import { drawStitch } from "../utils/drawStitch";
import { STEP_Y, STEP_X, STITCH_SCALE } from "../config/knitConfig";

function KnitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stitchColor = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-stitch")
      .trim();

    function drawPattern() {
      ctx!.fillStyle = stitchColor;

      for (let y = 0; y < canvas!.height; y += STEP_Y) {
        for (let x = 0; x < canvas!.width; x += STEP_X) {
          ctx!.save();
          ctx!.translate(x, y);
          ctx!.scale(STITCH_SCALE, STITCH_SCALE);

          drawStitch(ctx!, 0, 0);

          ctx!.restore();
        }
      }
    }

    function handleResize() {
      canvas!.width = canvas!.clientWidth;
      canvas!.height = canvas!.clientHeight;

      drawPattern();
    }

    // Initialise
    handleResize();
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} />;
}

export default KnitBackground;
