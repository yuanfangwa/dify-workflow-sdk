<script setup lang="ts">
import { computed } from 'vue'
import BaseNode from '../BaseNode.vue'
import type { EndNodeType } from './types'

interface Props {
  id: string
  data: EndNodeType & {
    title: string
    selected?: boolean
    _runningStatus?: string
  }
  selected?: boolean
}

const props = defineProps<Props>()

const hasOutputs = computed(() => props.data.outputs && props.data.outputs.length > 0)
const filteredOutputs = computed(() => {
  return (props.data.outputs || []).filter((output: any) => {
    return output.value_selector && output.value_selector.length > 0
  })
})
</script>

<template>
  <BaseNode v-bind="props">
    <template #icon>
      <div class="node-icon">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="6" y="6" width="12" height="12" rx="2" stroke-width="2" />
          <path d="M12 10v4M10 12h4" stroke-width="2" stroke-linecap="round" />
        </svg>
      </div>
    </template>

    <template #body>
      <div v-if="filteredOutputs.length > 0" class="mt-2 space-y-1 px-3 py-1">
        <div
          v-for="(output, index) in filteredOutputs"
          :key="index"
          class="flex h-6 items-center rounded-md bg-workflow-block-parma-bg px-2"
        >
          <svg class="mr-1.5 h-3.5 w-3.5 text-text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M4 7h16M4 12h16M4 17h10" stroke-width="2" stroke-linecap="round" />
          </svg>
          <span class="truncate text-xs text-text-secondary">{{ output.variable || 'output' }}</span>
        </div>
      </div>
    </template>
  </BaseNode>
</template>

<style scoped>
.node-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-right: 8px;
  color: var(--text-accent, #6670f0);
}
</style>