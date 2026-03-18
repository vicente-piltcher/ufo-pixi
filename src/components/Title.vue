<template></template>

<script setup lang="ts">
import { inject, type Ref, watch } from "vue";
import {
  Application,
  BitmapText,
  Container,
  DisplacementFilter,
  Graphics,
  ParticleContainer,
  Sprite,
  Texture,
} from "pixi.js";
import { PIXI_UFO_KEY } from "../Keys/pixiapp";
import { GlitchFilter } from "pixi-filters";

type Props = {
  title: string;
  fill?: string;
};

/* 
TODO:
  - Transição de entrada no titulo fade in(antes do conteúdo)


*/

const props = defineProps<Props>();

const app: Ref<Application | null> | undefined = inject(PIXI_UFO_KEY);

if (!app) throw new Error("PIXI_APP_KEY NOT PROVIDED");

const titleLayer = new Container();
titleLayer.zIndex = 1000;

const title = new BitmapText({
  text: props.title,
  style: {
    fontFamily: "Arial",
    fontWeight: "bolder",
    fontSize: 72,
    fill: "#ffffff",
    align: "center",
  },
});

watch(app, (instance) => {
  if (!instance) return;

  instance.stage.addChild(titleLayer);

  title.anchor.set(0.5);
  if (app.value) {
    title.x = 420;
    title.y = 180;

    const glitch = new GlitchFilter({
      slices: 0,
      offset: 0,
      seed: 47389,
      average: true,
    });

    title.filters = [glitch];
    app.value.stage.addChild(title);

    app.value.ticker.add((ticker) => {
    });
  }

  // importante: se a tela mudar de tamanho, você precisa reposicionar
  titleLayer.addChild(title);
});
</script>
