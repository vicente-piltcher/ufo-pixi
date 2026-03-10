<template>
  <div>
    <canvas ref="canvasRef" class="w-full ">
      <slot />
    </canvas>
  </div>
</template>

<script setup lang="ts">
import { ref, provide, onMounted, onBeforeUnmount, type Ref } from "vue";
import { Application } from "pixi.js";
import { createStarfieldSprites } from "../Objects/Constellation.ts";
import Title from "../components/Title.vue"

let starTick: ((t: any) => void) | null = null;
let starField: ReturnType<typeof createStarfieldSprites> | null = null;

const slots = defineSlots<{
  default(): any;
}>();

const props = defineProps<{ appKey: Symbol }>();

const canvasRef = ref<HTMLCanvasElement | null>(null);



let appRef: Ref<Application | null> = ref(null);
provide(props.appKey, appRef);

onMounted(async () => {
  debugger;
  if (!canvasRef.value) return;
  const app = new Application();
  await app.init({
    canvas: canvasRef.value,
    resizeTo: window,
    antialias: true,
    backgroundColor: 0x040617,
    autoStart: true,
  });
  appRef.value = app;
  appRef.value.ticker.add(() => {});

  starField = createStarfieldSprites(app, {
    starCount: 2000,
    useParticleContainer: true,
    twinkle: true,
    debug: false,
    debugForceNormalBlend: false,
  });

  if (!starField) return;

  app.stage.addChildAt(starField.layer, 0);

  starTick = (t: any) => starField?.update(t.deltaTime);
  app.ticker.add(starTick);

  window.addEventListener("resize", () => starField?.resize());
});

onBeforeUnmount(() => {
  if (starTick) appRef.value?.ticker.remove(starTick);
  starTick = null;
  starField?.destroy();
  starField = null;
  appRef.value?.destroy(true);
  appRef.value = null;
});
</script>

<style>
canvas {
  width: 100vw;
  height: 100vh;
  display: block;
}

* {
  cursor: grabbing;
}
</style>
