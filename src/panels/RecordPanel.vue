<script setup lang="ts">
import { computed } from 'vue'
import { useRunSliceStore } from '@/stores'

const runSliceStore = useRunSliceStore()

const status = computed(() => runSliceStore.status)
const results = computed(() => runSliceStore.results)

const formatDuration = (ms?: number) => {
  if (!ms)
    return ''
  if (ms < 1000)
    return `${ms}ms`
  return `${(ms / 1000).toFixed(2)}s`
}

const statusClass = computed(() => {
  switch (status.value) {
    case 'completed':
      return 'text-util-colors-green-green-500'
    case 'failed':
      return 'text-text-destructive'
    case 'running':
    case 'paused':
      return 'text-primary-600'
    default:
      return 'text-text-tertiary'
  }
})

const statusLabel = computed(() => {
  switch (status.value) {
    case 'idle':
      return 'Idle'
    case 'running':
      return 'Running'
    case 'paused':
      return 'Paused'
    case 'stopped':
      return 'Stopped'
    case 'completed':
      return 'Completed'
    case 'failed':
      return 'Failed'
    default:
      return status.value
  }
})
</script>

<template>
  <div class="flex h-full w-[400px] flex-col rounded-l-2xl border border-components-panel-border bg-components-panel-bg shadow-xl">
    <!-- Header -->
    <div class="flex items-center justify-between p-4 pb-0">
      <div class="system-xl-semibold text-text-primary">
        Test Run
      </div>
    </div>

    <!-- Content area -->
    <div class="flex flex-1 flex-col overflow-hidden p-4">
      <!-- Run status -->
      <div
        class="mb-4 rounded-lg border border-components-panel-border bg-components-panel-on-panel-item-bg p-3"
      >
        <div class="mb-2 flex items-center justify-between">
          <span class="text-[13px] font-medium text-text-primary">Status</span>
          <span
            class="text-[13px] font-medium"
            :class="statusClass"
          >
            {{ statusLabel }}
          </span>
        </div>

        <!-- Results list -->
        <div
          v-if="results.size > 0"
          class="mt-3 space-y-2"
        >
          <div
            v-for="[nodeId, result] in results"
            :key="nodeId"
            class="rounded-md border border-components-panel-border-subtle bg-background-default-subtle p-2"
          >
            <div class="flex items-center justify-between">
              <span class="text-[12px] font-medium text-text-secondary">{{ result.nodeId }}</span>
              <span
                class="text-[12px]"
                :class="result.status === 'completed' ? 'text-util-colors-green-green-500' : result.status === 'failed' ? 'text-text-destructive' : 'text-text-tertiary'"
              >
                {{ result.status }}
              </span>
            </div>
            <div
              v-if="result.duration"
              class="mt-1 text-[11px] text-text-tertiary"
            >
              {{ formatDuration(result.duration) }}
            </div>
            <div
              v-if="result.error"
              class="mt-1 text-[11px] text-text-destructive"
            >
              {{ result.error }}
            </div>
          </div>
        </div>
      </div>

      <!-- No run data -->
      <div
        v-if="results.size === 0"
        class="flex flex-1 flex-col items-center justify-center text-text-tertiary"
      >
        <svg class="mb-2 h-10 w-10 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M14.752 11.168l-3.197-2.132A1 1 0 0 0 10 9.87v4.263a1 1 0 0 0 1.555.832l3.197-2.132a1 1 0 0 0 0-1.664z" />
          <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
        </svg>
        <span class="text-[13px]">No run data available</span>
      </div>
    </div>
  </div>
</template>