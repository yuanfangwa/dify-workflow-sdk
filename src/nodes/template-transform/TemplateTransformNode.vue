<script setup lang="ts">
import BaseNode from '../BaseNode.vue'
import type { TemplateTransformNodeType } from './types'

interface Props {
  id: string
  data: TemplateTransformNodeType & {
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
          <path d="M4 4l8 8 8-8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </template>

    <template #body>
      <div class="mb-1 px-3 py-1">
        <div class="text-xs text-text-secondary font-mono truncate">
          {{ data.template?.substring(0, 40) || 'No template' }}{{ (data.template?.length || 0) > 40 ? '...' : '' }}
        </div>
        <div v-if="data.variables?.length" class="mt-1 text-[10px] text-text-tertiary">
          {{ data.variables.length }} variable(s)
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