export function drawStitch(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
) {
  // Left half
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 9, y + 5, x + 9, y + 12);
  ctx.lineTo(x + 9, y + 20);
  ctx.quadraticCurveTo(x, y + 15, x, y + 7);
  ctx.closePath();
  ctx.fill();

  // Right half
  ctx.beginPath();
  ctx.moveTo(x + 20, y);
  ctx.quadraticCurveTo(x + 11, y + 5, x + 11, y + 12);
  ctx.lineTo(x + 11, y + 20);
  ctx.quadraticCurveTo(x + 20, y + 15, x + 20, y + 7);
  ctx.closePath();
  ctx.fill();
}
