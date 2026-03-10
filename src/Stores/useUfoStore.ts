import { defineStore } from "pinia"
import { Graphics } from "pixi.js"
import { ref } from "vue";

export const useUfoStore = defineStore('ufoStore', () => {
  const ufoRef = ref<Graphics | null>(null)

  function setUfo(ufo: Graphics) {
    ufoRef.value = ufo;
  }

  return { ufoRef, setUfo }
})