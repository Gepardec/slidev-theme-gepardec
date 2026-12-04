<script setup lang="ts">
// Logo assets are bundled via Vite's import pipeline so they resolve correctly
// when this theme is consumed by any parent slide deck.
//
// Both official renderings are mounted and the colour schema tokens in
// styles/layout.css show one of them, so a slide that stays dark on a white
// deck (`gepardec-dark`) gets the negative logo with no prop to pass.
import negativeUrl from '../assets/logo.png'
import positiveUrl from '../assets/logo-positive.png'
</script>

<template>
  <img
    class="gepardec-footer-logo gepardec-footer-logo--negative"
    :src="negativeUrl"
    alt="gepardec — simplify your business"
  />
  <img
    class="gepardec-footer-logo gepardec-footer-logo--positive"
    :src="positiveUrl"
    alt="gepardec"
  />
</template>
