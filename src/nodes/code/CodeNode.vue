<script setup lang="ts">
import BaseNode from '../BaseNode.vue'
import type { CodeNodeType } from './types'

interface Props {
  id: string
  data: CodeNodeType & {
    title: string
    selected?: boolean
    _runningStatus?: string
  }
  selected?: boolean
}

defineProps<Props>()
</script>

<template>
  <BaseNode v-bind="props">
    <template #icon>
      <div class="node-icon">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </template>

    <template #body>
      <div class="mb-1 px-3 py-1">
        <div class="text-xs text-text-tertiary">
          {{ data.code_language?.toUpperCase() || 'Python' }}
        </div>
        <div v-if="data.code" class="mt-1 text-[10px] text-text-secondary truncate font-mono">
          {{ data.code.substring(0, 30) }}{{ data.code.length > 30 ? '...' : '' }}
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