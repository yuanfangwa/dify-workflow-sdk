<script setup lang="ts">
import { computed } from 'vue'
import { Handle, Position } from '@vue-flow/core'
import type { IfElseNodeType } from './types'

interface Props {
  id: string
  data: IfElseNodeType & {
    title: string
    selected?: boolean
    _runningStatus?: string
  }
  selected?: boolean
}

const props = defineProps<Props>()

const casesLength = computed(() => props.data.cases?.length || 0)

function checkIsConditionSet(condition: any): boolean {
  if (!condition.variable_selector || condition.variable_selector.length === 0)
    return false

  if (condition.comparison_operator === 'empty' || condition.comparison_operator === 'not empty')
    return true

  return condition.value !== undefined && condition.value !== ''
}
</script>

<template>
  <div class="if-else-node">
    <!-- Header -->
    <div class="flex items-center rounded-t-2xl px-3 pt-3 pb-2">
      <div class="node-icon">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
      <span class="node-title">{{ data.title }}</span>
    </div>

    <!-- Cases -->
    <div class="px-3">
      <template v-for="(caseItem, index) in data.cases" :key="caseItem.case_id">
        <div class="relative flex h-6 items-center px-1">
          <div class="flex w-full items-center justify-between">
            <div class="text-[10px] font-semibold text-text-tertiary">
              {{ casesLength > 1 ? `CASE ${index + 1}` : '' }}
            </div>
            <div class="text-[12px] font-semibold text-text-secondary">
              {{ index === 0 ? 'IF' : 'ELIF' }}
            </div>
          </div>
          <!-- True handle -->
          <Handle
            :id="caseItem.case_id"
            type="source"
            :position="Position.Right"
            class="top-1/2! -right-[21px]! -translate-y-1/2!"
          />
        </div>
        <div class="space-y-0.5">
          <div
            v-for="condition in caseItem.conditions"
            :key="condition.id"
            class="relative"
          >
            <div
              v-if="checkIsConditionSet(condition)"
              class="flex h-6 items-center rounded-md bg-workflow-block-parma-bg px-1 text-xs text-text-secondary"
            >
              {{ condition.variable_selector?.[1] || 'var' }}
              {{ condition.comparison_operator || '=' }}
              {{ condition.value }}
            </div>
            <div
              v-else
              class="flex h-6 items-center rounded-md bg-workflow-block-parma-bg px-1 text-xs text-text-secondary"
            >
              Condition not setup
            </div>
            <div
              v-if="index < caseItem.conditions.length - 1"
              class="absolute right-1 bottom-[-10px] z-10 text-[10px] font-medium text-text-accent uppercase"
            >
              {{ caseItem.logical_operator }}
            </div>
          </div>
        </div>
      </template>

      <!-- Else -->
      <div class="relative flex h-6 items-center px-1">
        <div class="w-full text-right text-xs font-semibold text-text-secondary">ELSE</div>
        <Handle
          id="false"
          type="source"
          :position="Position.Right"
          class="top-1/2! -right-[21px]! -translate-y-1/2!"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.if-else-node {
  background: var(--bg-color, white);
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 12px;
  min-width: 200px;
}

.node-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-right: 8px;
  color: var(--text-accent, #6670f0);
}

.node-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color, #374151);
}
</style>