<script setup lang="ts">
import { computed } from 'vue'
import BaseNode from '../BaseNode.vue'
import type { ToolNodeType } from './types'

interface Props {
  id: string
  data: ToolNodeType & {
    title: string
    selected?: boolean
    _runningStatus?: string
  }
  selected?: boolean
}

const props = defineProps<Props>()

const hasTool = computed(() => !!props.data.tool_name)
const hasConfigs = computed(() => {
  const keys = Object.keys(props.data.tool_configurations || {})
  return keys.length > 0
})

const showAuthorizationWarning = computed(() => {
  // Simplified check - in real implementation would check provider authorization
  return false
})
</script>

<template>
  <BaseNode v-bind="props">
    <template #icon>
      <div class="node-icon">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </template>

    <template #body>
      <div class="mb-1 px-3 py-1">
        <div v-if="hasTool" class="space-y-0.5">
          <div class="text-xs font-medium text-text-secondary truncate">
            {{ data.tool_label || data.tool_name }}
          </div>
          <div class="text-[10px] text-text-tertiary truncate">
            {{ data.provider_name || 'Unknown provider' }}
          </div>
        </div>
        <div v-else class="text-xs text-text-tertiary">No tool selected</div>

        <!-- Tool Configurations -->
        <div v-if="hasConfigs" class="mt-1 space-y-0.5">
          <div
            v-for="(config, key) in data.tool_configurations"
            :key="key"
            class="flex h-6 items-center justify-between space-x-1 rounded-md bg-workflow-block-parma-bg px-1 text-xs"
          >
            <div class="max-w-[100px] shrink-0 truncate text-xs font-medium uppercase text-text-tertiary">
              {{ key }}
            </div>
            <div class="w-0 grow truncate text-right text-xs text-text-secondary">
              {{ typeof config === 'string' ? config : JSON.stringify(config) }}
            </div>
          </div>
        </div>

        <!-- Authorization Warning -->
        <div
          v-if="showAuthorizationWarning"
          class="mt-1 flex h-6 items-center rounded-md border border-state-warning-active bg-state-warning-hover px-1.5"
        >
          <span class="mr-1 size-[4px] shrink-0 rounded-xs bg-text-warning-secondary"></span>
          <div class="grow truncate text-xs text-text-warning">Authorization Required</div>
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