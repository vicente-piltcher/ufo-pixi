<template>
  <PixiUfoCanva :appKey="PIXI_UFO_KEY">
    <Ufo/>
    <Title title="Vicente Piltcher" ></Title>
  </PixiUfoCanva>
</template>

<script setup lang="ts">
  import PixiUfoCanva from './components/PixiUfoCanva.vue'
  import Ufo from './components/UFO.vue'
  import Title from './components/Title.vue'
  import { PIXI_UFO_KEY } from "./Keys/pixiapp.ts";


</script>
