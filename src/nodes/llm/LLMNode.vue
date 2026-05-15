<script setup lang="ts">
import { computed } from 'vue'
import BaseNode from '../BaseNode.vue'
import type { LLMNodeType } from './types'

interface Props {
  id: string
  data: LLMNodeType & {
    title: string
    selected?: boolean
    _runningStatus?: string
  }
  selected?: boolean
}

const props = defineProps<Props>()

const hasModel = computed(() => props.data.model?.provider && props.data.model?.name)
const promptText = computed(() => {
  const template = props.data.prompt_template
  if (Array.isArray(template)) {
    return template.map((t) => t.text).join('\n')
  }
  return template?.text || ''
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
      <div v-if="hasModel" class="mb-1 px-3 py-1">
        <div class="text-xs text-text-secondary">
          {{ props.data.model.provider }} / {{ props.data.model.name }}
        </div>
        <div v-if="promptText" class="mt-1 text-[10px] text-text-tertiary truncate">
          {{ promptText.substring(0, 50) }}{{ promptText.length > 50 ? '...' : '' }}
        </div>
      </div>
      <div v-else class="mb-1 px-3 py-1">
        <div class="text-xs text-text-tertiary">Model not set</div>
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