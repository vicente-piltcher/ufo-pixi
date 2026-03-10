<template></template>

<script setup lang="ts">
import { onBeforeUnmount, inject, type Ref, watch } from "vue";
import { Application, Graphics } from "pixi.js";
import { PIXI_UFO_KEY } from "../Keys/pixiapp";
import { createUfo } from "../Objects/Ufo";
import { clamp } from '../Helpers/AnimationHelper';
import { useUfoStore } from "../Stores/useUfoStore";

const app: Ref<Application | null> | undefined = inject(PIXI_UFO_KEY);
const ufoStore = useUfoStore();

if (!app) throw new Error("PIXI_APP_KEY NOT PROVIDED");

const ufo: Graphics = createUfo();
let tickerFn: ((ticker: any) => void) | null = null;

// alvo do mouse (atualiza SEMPRE)
let targetX = 0;
let targetY = 0;

// estado físico
let vx = 0;
let vy = 0;
let bank = 0;
let pitch = 0;

// parâmetros (tune aqui)
const SPRING = 0.05; // força pra puxar pro alvo (↑ = mais agressivo)
const DAMPING = 0.4; // amortecimento (↓ = mais “mola”, ↑ = mais “pesado”)

const MAX_BANK = 1.0; // rotação visível
const BANK_FROM_VX = 0.03; // sensibilidade

const MAX_PITCH = 0.18; // quanto “amassa” (0.18 = bem visível)
const PITCH_FROM_VY = 0.02; // sensibilidade

const BANK_EASE = 0.35;
const PITCH_EASE = 0.35;

watch(app, (instance) => {
  if (!instance) return;

  instance.stage.addChild(ufo);

  targetX = instance.screen.width / 2;
  targetY = instance.screen.height / 2;
  ufo.x = targetX;
  ufo.y = targetY;

  tickerFn = (t) => {
    const dt = t.deltaTime; // ~1 em 60fps

    // erro até o alvo
    const dx = targetX - ufo.x;
    const dy = targetY - ufo.y;

    // spring physics
    vx = (vx + dx * SPRING) * DAMPING;
    vy = (vy + dy * SPRING) * DAMPING;

    ufo.x += vx * dt;
    ufo.y += vy * dt;

    // 1) BANK (esquerda/direita)

    const bankTarget = clamp(vx * BANK_FROM_VX, -MAX_BANK, MAX_BANK);
    bank += (bankTarget - bank) * BANK_EASE;
    ufo.rotation = bank;

    // 2) PITCH (subir/descer) simulado via scaleY
    // subir (vy negativo) -> “aperta”; descer (vy positivo) -> “estica”
    const pitchTarget = clamp(vy * PITCH_FROM_VY, -MAX_PITCH, MAX_PITCH);
    pitch += (pitchTarget - pitch) * PITCH_EASE;

    const baseScale = 1;
    ufo.scale.set(baseScale, baseScale - pitch);
  };

  instance.ticker.add(tickerFn);
  ufoStore.setUfo(ufo);
});

onBeforeUnmount(() => {
  window.removeEventListener("mousemove", onMove);

  const instance = app.value;
  if (instance && tickerFn) {
    instance.ticker.remove(tickerFn); // limpar ticker é best practice :contentReference[oaicite:3]{index=3}
  }

  ufo.destroy();
});

const onMove = (e: MouseEvent) => {
  targetX = e.clientX;
  targetY = e.clientY;
};

window.addEventListener("mousemove", (e: MouseEvent) => onMove(e));
</script>
