import type { Application, Graphics } from "pixi.js";

export const clamp = (v: number, min: number, max: number) => {
    return Math.max(min, Math.min(max,v))
}

export function aabbIntersects(a: DOMRect, b: DOMRect) {
  return (
    a.left < b.right &&
    a.right > b.left &&
    a.top < b.bottom &&
    a.bottom > b.top
  );
}


export function getUfoViewportRect(app: Application, canvas: HTMLCanvasElement, object: Graphics): DOMRect | null {
  if (!app || !canvas) return null;

  const b = object.getBounds(); // em coordenadas do canvas (px)
  const c = canvas.getBoundingClientRect(); // posição do canvas na viewport

  // b.x/b.y são relativos ao canvas; converte para viewport somando c.left/top
  return new DOMRect(
    c.left + b.x,
    c.top + b.y,
    b.width,
    b.height
  );
}

export function resolveCollision(colisor: DOMRect, colider: DOMRect) {
  // centros
  const ucx = colisor.left + colisor.width / 2;
  const ucy = colisor.top + colisor.height / 2;
  const tcx = colider.left + colider.width / 2;
  const tcy = colider.top + colider.height / 2;

  // overlaps
  const overlapX =
    ucx < tcx ? (colisor.right - colider.left) : (colider.right - colisor.left);

  const overlapY =
    ucy < tcy ? (colisor.bottom - colider.top) : (colider.bottom - colisor.top);

  return { overlapX, overlapY }
}