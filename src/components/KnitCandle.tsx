import { useRef, useEffect } from "react";
import { drawStitch } from "../utils/drawStitch";
import { STEP_X, STEP_Y, STITCH_SCALE } from "../config/knitConfig";

const CANDLE_PATTERN = [
  "....F....",
  "...FFF...",
  "...FFF...",
  "..FFFFF..",
  "..FFFFF..",
  "...FFF...",
  "....F....",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "..CCCCC..",
  "CCCCCCCCC",
  ".CCCCCCC.",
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
      const parent = canvas!.parentElement;
      if (!parent) return;

      const centerX = (parent.clientWidth - canvas!.width) / 2;
      const targetY = (parent.clientHeight - canvas!.height) / 5;

      const x = Math.round(centerX / STEP_X) * STEP_X;
      const y = Math.round(targetY / STEP_Y) * STEP_Y;

      canvas!.style.left = `${x}px`;
      canvas!.style.top = `${y}px`;
    }

    positionCandle();
    window.addEventListener("resize", positionCandle);

    const candleColor = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-candle")
      .trim();

    const flameColor = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-flame")
      .trim();

    CANDLE_PATTERN.forEach((row, rowIndex) => {
      row.split("").forEach((character, columnIndex) => {
        if (character === ".") return;

        const x = columnIndex * STEP_X;
        const y = rowIndex * STEP_Y;

        ctx.fillStyle = character === "F" ? flameColor : candleColor;

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(STITCH_SCALE, STITCH_SCALE);
        drawStitch(ctx, 0, 0);
        ctx.restore();
      });
    });

    return () => {
      window.removeEventListener("resize", positionCandle);
    };
  }, []);

  return <canvas ref={canvasRef} className="knit-candle" />;
}

export default KnitCandle;
