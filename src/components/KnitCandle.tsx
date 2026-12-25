import { useRef, useEffect } from "react";
import { drawStitch } from "../utils/drawStitch";
import { STEP_X, STEP_Y, STITCH_SCALE } from "../config/knitConfig";

const CANDLE_PATTERN = [
  "................F................",
  "...............FFF...............",
  "...............FFF...............",
  "..............FFFFF..............",
  "..............FFFFF..............",
  "..............FFFFF..............",
  "...............FFF...............",
  "................F................",
  "..............CCCCC..............",
  "..............CCCCC..............",
  "..............CCCCC..............",
  "..............CCCCC..............",
  "...S..........CCCCC..........S...",
  ".S.S.S........CCCCC........S.S.S.",
  "..SSS.........CCCCC.........SSS..",
  "SSSSSSS.......CCCCC.......SSSSSSS",
  "..SSS.........CCCCC.........SSS..",
  ".S.S.S........CCCCC........S.S.S.",
  "...S..........CCCCC..........S...",
  "..............CCCCC..............",
  "..............CCCCC..............",
  "..............CCCCC..............",
  "............CCCSCCCCC............",
  ".............CCCCCCC.............",
];

function KnitCandle() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rows = CANDLE_PATTERN.length;
    const columns = CANDLE_PATTERN[0].length;

    canvas.width = columns * STEP_X;
    canvas.height = (rows - 1) * STEP_Y + 20 * STITCH_SCALE;

    function positionCandle() {
      const scene = canvas!.closest(".knit-scene");
      if (!scene) return;

      canvas!.style.transform = "none";

      const canvasRect = canvas!.getBoundingClientRect();
      const sceneRect = scene.getBoundingClientRect();

      const x = canvasRect.left - sceneRect.left;
      const y = canvasRect.top - sceneRect.top;

      const offsetX = Math.round(x / STEP_X) * STEP_X - x;
      const offsetY = Math.round(y / STEP_Y) * STEP_Y - y;

      canvas!.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    }

    positionCandle();
    window.addEventListener("resize", positionCandle);

    const resizeObserver = new ResizeObserver(positionCandle);

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const candleColor = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-candle")
      .trim();

    const flameColor = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-flame")
      .trim();

    let animationId: number;

    function animate(timestamp: number) {
      const seconds = timestamp / 1000;

      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      CANDLE_PATTERN.forEach((row, rowIndex) => {
        row.split("").forEach((character, columnIndex) => {
          if (character === ".") return;

          const x = columnIndex * STEP_X;
          const y = rowIndex * STEP_Y;

          ctx!.save();

          ctx!.fillStyle = character === "F" ? flameColor : candleColor;

          if (character === "F") {
            const wave = (Math.sin(seconds * 3.4 + rowIndex * 0.85) + 1) / 2;

            ctx!.globalAlpha = 0.5 + 0.5 * Math.pow(wave, 1.5);
          }

          ctx!.translate(x, y);
          ctx!.scale(STITCH_SCALE, STITCH_SCALE);
          drawStitch(ctx!, 0, 0);
          ctx!.restore();
        });
      });

      animationId = requestAnimationFrame(animate);
    }

    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", positionCandle);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="knit-candle" aria-hidden="true" />;
}

export default KnitCandle;
