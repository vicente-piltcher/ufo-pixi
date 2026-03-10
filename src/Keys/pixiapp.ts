import type { InjectionKey, Ref } from 'vue'
import type { Application } from 'pixi.js'

export const PIXI_UFO_KEY: InjectionKey<Ref<Application | null>> =
  Symbol('PIXI_UFO_KEY')
