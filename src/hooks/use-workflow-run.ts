import { computed } from 'vue'
import { useRunSliceStore } from '@/stores'
import type { RunStatus, RunResult } from '@/stores/run-slice'

export function useWorkflowRun() {
  const runStore = useRunSliceStore()

  const status = computed(() => runStore.status)
  const isRunning = computed(() => runStore.isRunning)
  const isPaused = computed(() => runStore.isPaused)
  const isIdle = computed(() => runStore.isIdle)
  const currentNodeId = computed(() => runStore.currentNodeId)
  const results = computed(() => runStore.results)
  const showDebugPanel = computed(() => runStore.showDebugPanel)

  function startWorkflow() {
    runStore.setStatus('running')
  }

  function stopWorkflow() {
    runStore.setStatus('stopped')
    runStore.clearResults()
  }

  function pauseWorkflow() {
    runStore.setStatus('paused')
  }

  function resumeWorkflow() {
    runStore.setStatus('running')
  }

  function runNode(nodeId: string) {
    runStore.setIsSingleRun(true)
    runStore.setCurrentNodeId(nodeId)
    runStore.setStatus('running')
  }

  function runFromNode(nodeId: string) {
    runStore.setIsSingleRun(true)
    runStore.setCurrentNodeId(nodeId)
    runStore.setStatus('running')
  }

  function getRunStatus(): RunStatus {
    return runStore.status
  }

  function getRunResults(): Map<string, RunResult> {
    return runStore.results
  }

  function getNodeResult(nodeId: string): RunResult | undefined {
    return runStore.getNodeResult(nodeId)
  }

  function setNodeResult(nodeId: string, result: RunResult) {
    runStore.setNodeResult(nodeId, result)
  }

  function clearResults() {
    runStore.clearResults()
  }

  function setShowDebugPanel(show: boolean) {
    runStore.setShowDebugPanel(show)
  }

  return {
    // State
    status,
    isRunning,
    isPaused,
    isIdle,
    currentNodeId,
    results,
    showDebugPanel,
    // Actions
    startWorkflow,
    stopWorkflow,
    pauseWorkflow,
    resumeWorkflow,
    runNode,
    runFromNode,
    getRunStatus,
    getRunResults,
    getNodeResult,
    setNodeResult,
    clearResults,
    setShowDebugPanel,
  }
}
