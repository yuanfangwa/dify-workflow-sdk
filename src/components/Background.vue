<script setup lang="ts">
defineProps<{
  variant?: 'dots' | 'lines'
  gap?: number
  size?: number
  color?: string
}>()
</script>

<template>
  <Background
    :variant="variant || 'dots'"
    :gap="gap || 20"
    :size="size || 1"
    :color="color || '#E5E7EB'"
  />
</template>