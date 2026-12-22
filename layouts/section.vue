<script setup lang="ts">
import GepardecLogo from '../components/GepardecLogo.vue'
import CornerSpots from '../components/CornerSpots.vue'
import CheetahSujet from '../components/CheetahSujet.vue'

withDefaults(
  defineProps<{
    /**
     * Which sujet the divider carries — the master's photographic cheetah, or
     * the ASCII rendering of the same face. Set it per slide in frontmatter:
     * `variant: ascii`.
     */
    variant?: 'cheetah' | 'ascii'
  }>(),
  { variant: 'cheetah' },
)
</script>

<template>
  <div class="gepardec-section gepardec-dark slidev-layout">
    <!-- The master reuses one background for the title slide and the
         "Zwischenfolie", so the placement comes from the shared component. -->
    <CheetahSujet :variant="variant" />

    <div class="section-content gepardec-content">
      <slot />
    </div>

    <CornerSpots />
    <GepardecLogo />
  </div>
</template>

<style scoped>
/* Geometry measured off the corporate "Zwischenfolie": same cheetah sujet and
   text column as the title slide, but with the heading centred vertically. */
.gepardec-section {
  padding: 0;
}

.section-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  /* The bottom padding nudges the optical centre up to the master's baseline. */
  padding: 0 var(--gepardec-margin-x) 0.46rem 33.44%;
}

/* Same headline as the title slide, not the master content headline. */
.section-content :deep(h1) {
  font-size: 5.742rem;
  line-height: 1;
  color: var(--gepardec-yellow);
  font-weight: 400;
  margin: 0;
}

/* Not in the master — an optional second line for decks that want one. */
.section-content :deep(h2) {
  font-size: 3.19rem;
  line-height: 1.1;
  color: var(--gepardec-white);
  font-weight: 400;
  margin: 1.6rem 0 0;
}

.section-content :deep(p) {
  color: var(--gepardec-white);
  font-size: 1.404rem;
  line-height: 1.522;
  margin: 1.2rem 0 0;
}
</style>
