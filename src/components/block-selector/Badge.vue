<script setup lang="ts">
defineProps<{
  text: string
  className?: string
}>()
</script>

<template>
  <span
    :class="['inline-flex items-center rounded-md bg-util-colors-blue-blue-500 px-1.5 py-0.5 text-xs font-medium text-white', className]"
  >
    {{ text }}
  </span>
</template>