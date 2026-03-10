# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).

# Movimentação polvo

Terei uma lógica onde a cada x microsegundos um worker recupere a posição do mouse do usuário e envie para um arquivo que projete
a animação do polvo com GSAP



## GSAP
- Sistema de animação em JS (terei de construir o polvo do zero, utilizando a lib)
- GSAP consegue lidar com as posições e efetuar animações de objetos.
- Defino a layer que a animação funciona (background das seções)



###  ANOTAÇÔES

## Porque ao traçar o mouse para o DevTools e voltar ele nao volta animação?
- As vezes o contexto do Pixi está perdendo o Canva principal.