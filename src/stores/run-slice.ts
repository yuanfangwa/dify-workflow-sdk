import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type RunStatus = 'idle' | 'running' | 'paused' | 'stopped' | 'completed' | 'failed'

export type RunResult = {
  nodeId: string
  status: RunStatus
  inputs?: Record<string, unknown>
  outputs?: Record<string, unknown>
  error?: string
  duration?: number
}

export const useRunSliceStore = defineStore('runSlice', () => {
  const status = ref<RunStatus>('idle')
  const results = ref<Map<string, RunResult>>(new Map())
  const currentNodeId = ref<string | null>(null)
  const isSingleRun = ref(false)
  const showDebugPanel = ref(false)

  const isRunning = computed(() => status.value === 'running')
  const isPaused = computed(() => status.value === 'paused')
  const isIdle = computed(() => status.value === 'idle')

  const setStatus = (s: RunStatus) => {
    status.value = s
  }

  const setCurrentNodeId = (nodeId: string | null) => {
    currentNodeId.value = nodeId
  }

  const setIsSingleRun = (single: boolean) => {
    isSingleRun.value = single
  }

  const setShowDebugPanel = (show: boolean) => {
    showDebugPanel.value = show
  }

  const setNodeResult = (nodeId: string, result: RunResult) => {
    results.value.set(nodeId, result)
  }

  const clearResults = () => {
    results.value.clear()
    status.value = 'idle'
    currentNodeId.value = null
  }

  const getNodeResult = (nodeId: string) => {
    return results.value.get(nodeId)
  }

  return {
    status,
    results,
    currentNodeId,
    isSingleRun,
    showDebugPanel,
    isRunning,
    isPaused,
    isIdle,
    setStatus,
    setCurrentNodeId,
    setIsSingleRun,
    setShowDebugPanel,
    setNodeResult,
    clearResults,
    getNodeResult,
  }
})