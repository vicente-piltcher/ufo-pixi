<template></template>

<script setup lang="ts">
import { inject, type Ref, watch } from "vue";
import { Application, Container, Text, TextStyle } from "pixi.js";
import { PIXI_UFO_KEY } from "../Keys/pixiapp";

type Props = {
  title: string;
  fontSize: number;
  fill?: string;
};

const props = defineProps<Props>();

const app: Ref<Application | null> | undefined = inject(PIXI_UFO_KEY);

if (!app) throw new Error("PIXI_APP_KEY NOT PROVIDED");

const titleLayer = new Container();
titleLayer.zIndex = 1000;

const title = new Text({
  text: props.title,
  style: new TextStyle({
    fontFamily: "Arial",
    fontSize: props.fontSize,
    fontWeight: "700",
    fill: props.fill ?? "#FFFFFF",
    dropShadow: true,
  }),
});

watch(app, (instance) => {
  if (!instance) return;

  instance.stage.addChild(titleLayer);

  title.anchor.set(0.5);
  title.position.set(instance.screen.width / 2, 60);

  // importante: se a tela mudar de tamanho, você precisa reposicionar
  titleLayer.addChild(title);
});
</script>
