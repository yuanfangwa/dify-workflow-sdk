<script setup lang="ts">
import { Controls } from '@vue-flow/controls'

defineProps<{
  showZoom?: boolean
  showFitView?: boolean
  showInteractive?: boolean
}>()
</script>

<template>
  <Controls
    :show-zoom="showZoom !== false"
    :show-fit-view="showFitView !== false"
    :show-interactive="showInteractive !== false"
  />
</template>

<style scoped>
/* Controls styling handled via CSS */
</style>