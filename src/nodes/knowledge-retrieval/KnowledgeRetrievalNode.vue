<script setup lang="ts">
import BaseNode from '../BaseNode.vue'
import type { KnowledgeRetrievalNodeType } from './types'

interface Props {
  id: string
  data: KnowledgeRetrievalNodeType & {
    title: string
    selected?: boolean
    _runningStatus?: string
  }
  selected?: boolean
}

const props = defineProps<Props>()

const hasDatasets = props.data.dataset_ids && props.data.dataset_ids.length > 0
</script>

<template>
  <BaseNode v-bind="props">
    <template #icon>
      <div class="node-icon">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </template>

    <template #body>
      <div class="mb-1 px-3 py-1">
        <div v-if="hasDatasets" class="text-xs text-text-secondary">
          {{ data.dataset_ids.length }} dataset(s)
        </div>
        <div v-else class="text-xs text-text-tertiary">No datasets selected</div>
        <div v-if="data.query_variable_selector?.length" class="mt-1 text-[10px] text-text-tertiary truncate">
          Query: {{ data.query_variable_selector.join('.') }}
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