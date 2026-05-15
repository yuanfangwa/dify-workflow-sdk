<script setup lang="ts">
import { computed } from 'vue'
import BaseNode from '../BaseNode.vue'
import type { VariableAssignerNodeType } from './types'

interface Props {
  id: string
  data: VariableAssignerNodeType & {
    title: string
    selected?: boolean
    _runningStatus?: string
  }
  selected?: boolean
}

const props = defineProps<Props>()

const hasVariables = computed(() => {
  if (props.data.advanced_settings?.group_enabled) {
    return props.data.advanced_settings.groups.some(g => g.variables && g.variables.length > 0)
  }
  return props.data.variables && props.data.variables.length > 0
})

const displayGroups = computed(() => {
  if (props.data.advanced_settings?.group_enabled) {
    return props.data.advanced_settings.groups
  }
  return [{
    group_name: props.data.title || 'Variable Assigner',
    output_type: props.data.output_type,
    variables: props.data.variables || [],
  }]
})
</script>

<template>
  <BaseNode v-bind="props">
    <template #icon>
      <div class="node-icon">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M4 7h16M4 12h16M4 17h10" stroke-width="2" stroke-linecap="round" />
        </svg>
      </div>
    </template>

    <template #body>
      <div v-if="hasVariables" class="mb-1 px-3 py-1 space-y-0.5">
        <div
          v-for="group in displayGroups"
          :key="group.group_name"
          class="text-xs"
        >
          <div class="font-medium text-text-secondary">{{ group.group_name }}</div>
          <div v-if="group.variables?.length" class="text-text-tertiary truncate">
            {{ group.variables.length }} variable(s)
          </div>
        </div>
      </div>
      <div v-else class="mb-1 px-3 py-1">
        <div class="text-xs text-text-tertiary">No variables assigned</div>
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