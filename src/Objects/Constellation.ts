import {
  Container,
  ParticleContainer,
  Particle,
  Sprite,
  Graphics,
  Texture,
  Application,
} from "pixi.js";

type StarfieldSpriteOptions = {
  starCount?: number;
  radius?: number;
  useParticleContainer?: boolean;
  twinkle?: boolean;
  debug?: boolean;
  debugForceNormalBlend?: boolean;
};

function makeStarTexture(app: Application): Texture {
  const g = new Graphics();
  g.circle(16, 16, 2).fill({ color: 0xffffff, alpha: 1 });
  g.circle(16, 16, 6).fill({ color: 0xffffff, alpha: 0.10 });
  g.circle(16, 16, 10).fill({ color: 0xffffff, alpha: 0.05 });
  const tex = app.renderer.generateTexture(g);
  g.destroy();
  return tex;
}

export function createStarfieldSprites(app: Application, opts: StarfieldSpriteOptions = {}) {
  const starCount = opts.starCount ?? 600;
  const radius =
    opts.radius ?? (Math.hypot(app.screen.width, app.screen.height) / 2 + 200);
  const twinkle = opts.twinkle ?? true;

  const tex = makeStarTexture(app);

  const root = new Container();
  root.x = app.screen.width / 2;
  root.y = -60;

  const starsLayer: Container =
    (opts.useParticleContainer ?? false)
      ? new ParticleContainer({
          dynamicProperties: {
            position: true,
            scale: true,
            rotation: false,
            uvs: false,
            color: twinkle,
          },
        })
      : new Container();

  root.addChild(starsLayer);

  if (opts.debug) {
    const cross = new Graphics()
      .rect(-2, -20, 4, 40).fill({ color: 0xff3355, alpha: 1 })
      .rect(-20, -2, 40, 4).fill({ color: 0xff3355, alpha: 1 });

    const ring = new Graphics()
      .circle(0, 0, Math.min(radius, 800))
      .stroke({ width: 2, color: 0x22d3ee, alpha: 0.35 });

    root.addChild(ring, cross);
  }

  const usingParticleContainer = starsLayer instanceof ParticleContainer;

  for (let i = 0; i < starCount; i++) {
    const ang = Math.random() * Math.PI * 2;
    const dist = Math.sqrt(Math.random()) * radius;

    const x = Math.cos(ang) * dist;
    const y = Math.sin(ang) * dist;

    const scale =
      opts.debug && i < 5
        ? 8
        : Math.random() < 0.85
          ? 0.35 + Math.random() * 0.35
          : 0.7 + Math.random() * 0.6;

    const alpha =
      opts.debug && i < 5 ? 1 : 0.35 + Math.random() * 0.65;

    const blend = (opts.debug && i < 5) || opts.debugForceNormalBlend ? "normal" : "add";

    if (usingParticleContainer) {
      const p = new Particle(tex);
      p.x = x; p.y = y;
      p.scaleX = scale; p.scaleY = scale;
      p.alpha = alpha;
      starsLayer.blendMode = blend;

      (p as any)._tw = Math.random() * Math.PI * 2;
      (p as any)._twS = 0.6 + Math.random() * 1.8;

      (starsLayer as ParticleContainer).addParticle(p);
    } else {
      const s = new Sprite(tex);
      s.anchor.set(0.5);
      s.x = x; s.y = y;
      s.scale.set(scale);
      s.alpha = alpha;
      s.blendMode = blend;

      starsLayer.addChild(s);
    }
  }

  // ✅ estrela gigante no centro (debug)
  if (opts.debug) {
    const center = new Sprite(tex);
    center.anchor.set(0.5);
    center.scale.set(12);
    center.alpha = 1;
    center.blendMode = "normal";
    root.addChild(center);
  }

  function update(deltaTime: number) {
    root.rotation += 0.0005 * deltaTime;

    if (twinkle) {
      // Container normal: usa children
      if (!usingParticleContainer) {
        for (const c of starsLayer.children as any[]) {
          if (c?._tw == null) continue;
          c._tw += 0.02 * c._twS * deltaTime;
          c.alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(c._tw));
        }
      } else {
        // ParticleContainer: partículas estão em particleChildren :contentReference[oaicite:3]{index=3}
        const pc = starsLayer as ParticleContainer;
        for (const p of (pc as any).particleChildren as any[]) {
          if (p?._tw == null) continue;
          p._tw += 0.02 * p._twS * deltaTime;
          p.alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(p._tw));
        }
      }
    }
  }

  function resize() {
    root.x = app.screen.width / 2;
    root.y = app.screen.height / 2;
  }

  function destroy() {
    root.destroy({ children: true });
    tex.destroy(true);
  }

  return { layer: root, update, resize, destroy };
}
