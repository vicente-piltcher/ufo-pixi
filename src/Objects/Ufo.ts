import { Graphics } from "pixi.js";

let ufo: Graphics;

export function createUfo(): Graphics {
  ufo = new Graphics();

  ufo.ellipse(0, 0, 30, 10).fill({ color: 0x9aa6b2 });
  ufo.ellipse(0, 4, 26, 6).fill({ color: 0x6b7280 });
  ufo.ellipse(0, -8, 12, 6).fill({ color: 0x7dd3fc, alpha: 0.9 });

  const lightY = 6;
  const lightRadius = 2;
  const spacing = 10;

  for (let i = -1; i <= 1; i++) {
    ufo.circle(i * spacing, lightY, lightRadius).fill({ color: 0x22d3ee });
  }

  return ufo;
}
