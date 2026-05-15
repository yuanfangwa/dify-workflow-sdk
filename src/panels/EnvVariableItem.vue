<script setup lang="ts">
import { computed } from 'vue'
import type { EnvironmentVariable } from '@/types'
import { useVariablesSliceStore } from '@/stores'

const props = defineProps<{
  env: EnvironmentVariable
}>()

const emit = defineEmits<{
  edit: [env: EnvironmentVariable]
  delete: [env: EnvironmentVariable]
}>()

const variablesSliceStore = useVariablesSliceStore()

const displayValue = computed(() => {
  const secrets = variablesSliceStore.envSecrets
  if (props.env.value_type === 'secret' && secrets[props.env.id]) {
    return secrets[props.env.id]
  }
  return props.env.value
})

const typeLabel = computed(() => {
  return props.env.value_type.charAt(0).toUpperCase() + props.env.value_type.slice(1)
})
</script>

<template>
  <div
    class="group mb-1 rounded-lg border border-components-panel-border-subtle bg-components-panel-on-panel-item-bg shadow-xs hover:bg-components-panel-on-panel-item-bg-hover"
  >
    <div class="px-2.5 py-2">
      <div class="flex items-center justify-between">
        <div class="flex grow items-center gap-1">
          <svg class="h-4 w-4 text-util-colors-violet-violet-600" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <div class="system-sm-medium text-text-primary">{{ env.name }}</div>
          <div class="system-xs-medium rounded-md bg-background-default-subtle px-1.5 py-0.5 text-text-tertiary">
            {{ typeLabel }}
          </div>
          <svg
            v-if="env.value_type === 'secret'"
            class="h-3 w-3 text-text-tertiary"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 1a5 5 0 0 0-5 5v4H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V12a2 2 0 0 0-2-2h-1V6a5 5 0 0 0-5-5zm3 9H9V6a3 3 0 1 1 6 0v4z" />
          </svg>
        </div>
        <div class="flex shrink-0 items-center gap-1 text-text-tertiary">
          <div
            class="cursor-pointer rounded-lg p-1 hover:bg-state-base-hover hover:text-text-secondary"
            @click="emit('edit', env)"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </div>
          <div
            class="cursor-pointer rounded-lg p-1 hover:bg-state-destructive-hover hover:text-text-destructive"
            @click="emit('delete', env)"
          >
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </div>
        </div>
      </div>
      <div class="truncate text-[12px] text-text-tertiary font-mono">
        {{ displayValue }}
      </div>
    </div>
    <template v-if="env.description">
      <div class="h-[0.5px] bg-divider-subtle" />
      <div class="rounded-br-[8px] rounded-bl-[8px] bg-background-default-subtle px-2.5 py-2 group-hover:bg-transparent">
        <div class="truncate text-[12px] text-text-tertiary">
          {{ env.description }}
        </div>
      </div>
    </template>
  </div>
</template>