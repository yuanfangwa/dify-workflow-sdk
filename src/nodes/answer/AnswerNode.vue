<script setup lang="ts">
import BaseNode from '../BaseNode.vue'
import type { AnswerNodeType } from './types'

interface Props {
  id: string
  data: AnswerNodeType & {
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
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </template>

    <template #body>
      <div class="mb-1 px-3 py-1">
        <div v-if="data.answer" class="text-xs text-text-secondary truncate">
          {{ data.answer.substring(0, 50) }}{{ data.answer.length > 50 ? '...' : '' }}
        </div>
        <div v-else class="text-xs text-text-tertiary">
          No response text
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