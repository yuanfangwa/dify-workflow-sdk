<script setup lang="ts">
import { computed } from 'vue'
import BaseNode from '../BaseNode.vue'
import type { HttpNodeType } from './types'

interface Props {
  id: string
  data: HttpNodeType & {
    title: string
    selected?: boolean
    _runningStatus?: string
  }
  selected?: boolean
}

const props = defineProps<Props>()

const hasUrl = computed(() => !!props.data.url)
const methodBadgeColor = computed(() => {
  const m = props.data.method?.toLowerCase()
  switch (m) {
    case 'get': return 'bg-green-100 text-green-700'
    case 'post': return 'bg-blue-100 text-blue-700'
    case 'put': return 'bg-yellow-100 text-yellow-700'
    case 'delete': return 'bg-red-100 text-red-700'
    case 'patch': return 'bg-purple-100 text-purple-700'
    default: return 'bg-gray-100 text-gray-700'
  }
})
</script>

<template>
  <BaseNode v-bind="props">
    <template #icon>
      <div class="node-icon">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </template>

    <template #body>
      <div v-if="hasUrl" class="mb-1 px-3 py-1">
        <div class="flex items-center rounded-md bg-workflow-block-parma-bg p-1">
          <div
            class="h-4 shrink-0 rounded-sm bg-components-badge-white-to-dark px-1 text-xs font-semibold uppercase"
            :class="methodBadgeColor"
          >
            {{ data.method }}
          </div>
          <div class="w-0 grow pt-1 pl-1">
            <span class="truncate text-xs text-text-secondary">
              {{ data.url }}
            </span>
          </div>
        </div>
      </div>
      <div v-else class="mb-1 px-3 py-1">
        <div class="text-xs text-text-tertiary">URL not set</div>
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