<script setup lang="ts">
import { computed } from 'vue'
import type { GlobalVariable } from '@/types'

const props = defineProps<{
  payload: GlobalVariable
}>()

const typeIcon = computed(() => {
  return props.payload.value_type === 'string' ? 'T' : '#'
})

const typeClass = computed(() => {
  return props.payload.value_type === 'string'
    ? 'bg-primary-600/10 text-primary-600'
    : 'bg-util-colors-teal-teal-700/10 text-util-colors-teal-teal-700'
})
</script>

<template>
  <div
    class="mb-1 rounded-lg border border-components-panel-border-subtle bg-components-panel-on-panel-item-bg px-2.5 py-2 shadow-xs hover:bg-components-panel-on-panel-item-bg-hover"
  >
    <div class="flex items-center justify-between">
      <div class="flex grow items-center gap-1">
        <div
          class="flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-semibold"
          :class="typeClass"
        >
          {{ typeIcon }}
        </div>
        <div class="system-sm-medium text-text-primary">
          <span class="text-text-tertiary">sys.</span>
          {{ payload.name }}
        </div>
        <div class="system-xs-medium rounded-md bg-background-default-subtle px-1.5 py-0.5 text-text-tertiary">
          {{ payload.value_type }}
        </div>
      </div>
    </div>
    <div class="mt-1.5 truncate text-[12px] text-text-tertiary">
      {{ payload.description }}
    </div>
  </div>
</template>