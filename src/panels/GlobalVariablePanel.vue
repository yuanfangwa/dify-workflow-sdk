<script setup lang="ts">
import { computed } from 'vue'
import type { GlobalVariable } from '@/types'
import GlobalVariablePanelItem from './GlobalVariablePanelItem.vue'

const props = defineProps<{
  variables?: GlobalVariable[]
}>()

const emit = defineEmits<{
  close: []
}>()

// Default system variables
const defaultVariables = computed<GlobalVariable[]>(() => {
  return [
    {
      name: 'user_id',
      value_type: 'string',
      description: 'User identifier',
    },
    {
      name: 'app_id',
      value_type: 'string',
      description: 'Application ID',
    },
    {
      name: 'workflow_id',
      value_type: 'string',
      description: 'Workflow ID',
    },
    {
      name: 'workflow_run_id',
      value_type: 'string',
      description: 'Workflow Run ID',
    },
    {
      name: 'conversation_id',
      value_type: 'string',
      description: 'Conversation ID (chat mode only)',
    },
    {
      name: 'dialog_count',
      value_type: 'number',
      description: 'Dialog count (chat mode only)',
    },
    {
      name: 'timestamp',
      value_type: 'integer',
      description: 'Trigger timestamp',
    },
  ]
})

const variableList = computed(() => props.variables || defaultVariables.value)

const handleClose = () => {
  emit('close')
}
</script>

<template>
  <div
    class="relative flex h-full w-[420px] flex-col rounded-l-2xl border border-components-panel-border bg-components-panel-bg-alt"
  >
    <!-- Header -->
    <div class="flex shrink-0 items-center justify-between p-4 pb-0">
      <div class="system-xl-semibold text-text-primary">
        Global Variables
      </div>
      <div
        class="flex h-6 w-6 cursor-pointer items-center justify-center"
        @click="handleClose"
      >
        <svg class="h-4 w-4 text-text-tertiary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </div>
    </div>

    <!-- Description -->
    <div class="shrink-0 px-4 py-1 text-[13px] text-text-tertiary">
      System variables available across the workflow
    </div>

    <!-- Variables list -->
    <div class="mt-4 grow overflow-y-auto rounded-b-2xl px-4">
      <GlobalVariablePanelItem
        v-for="variable in variableList"
        :key="variable.name"
        :payload="variable"
      />
    </div>
  </div>
</template>