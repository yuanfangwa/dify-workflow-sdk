import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type NodeAnimation = boolean
export type CandidateNode = {
  id: string
  type: string
  position: { x: number; y: number }
  data: Record<string, unknown>
} | null

export type NodeMenuPayload = {
  clientX: number
  clientY: number
  nodeId: string
} | null

export type ConnectingNodePayload = {
  nodeId: string
  nodeType: string
  handleType: string
  handleId: string | null
} | null

export type AssignVariablePopup = {
  nodeId: string
  nodeData: Record<string, unknown>
  variableAssignerNodeId: string
  variableAssignerNodeData: Record<string, unknown>
  variableAssignerNodeHandleId: string
  parentNode?: {
    id: string
    type: string
    position: { x: number; y: number }
    data: Record<string, unknown>
  }
  x: number
  y: number
} | null

export const useNodeSliceStore = defineStore('nodeSlice', () => {
  const checklistItems = ref<Array<{ id: string; text: string; checked: boolean }>>([])
  const showSingleRunPanel = ref(false)
  const nodeAnimation = ref(false)
  const candidateNode = ref<CandidateNode>(null)
  const nodeMenu = ref<NodeMenuPayload>(null)
  const showAssignVariablePopup = ref<AssignVariablePopup>(null)
  const hoveringAssignVariableGroupId = ref<string | null>(null)
  const connectingNodePayload = ref<ConnectingNodePayload>(null)
  const enteringNodePayload = ref<{ nodeId: string; nodeData: Record<string, unknown> } | null>(null)
  const iterTimes = ref(1)
  const loopTimes = ref(1)
  const iterParallelLogMap = ref<Map<string, Map<string, unknown[]>>>(new Map())
  const pendingSingleRun = ref<{ nodeId: string; action: 'run' | 'stop' } | null>(null)

  const setChecklistItems = (items: typeof checklistItems.value) => {
    checklistItems.value = items
  }

  const setShowSingleRunPanel = (show: boolean) => {
    showSingleRunPanel.value = show
  }

  const setNodeAnimation = (animate: boolean) => {
    nodeAnimation.value = animate
  }

  const setCandidateNode = (node: CandidateNode) => {
    candidateNode.value = node
  }

  const setNodeMenu = (menu: NodeMenuPayload) => {
    nodeMenu.value = menu
  }

  const setShowAssignVariablePopup = (popup: AssignVariablePopup) => {
    showAssignVariablePopup.value = popup
  }

  const setHoveringAssignVariableGroupId = (groupId: string | null) => {
    hoveringAssignVariableGroupId.value = groupId
  }

  const setConnectingNodePayload = (payload: ConnectingNodePayload) => {
    connectingNodePayload.value = payload
  }

  const setEnteringNodePayload = (payload: typeof enteringNodePayload.value) => {
    enteringNodePayload.value = payload
  }

  const setIterTimes = (times: number) => {
    iterTimes.value = times
  }

  const setLoopTimes = (times: number) => {
    loopTimes.value = times
  }

  const setIterParallelLogMap = (map: Map<string, Map<string, unknown[]>>) => {
    iterParallelLogMap.value = map
  }

  const setPendingSingleRun = (pending: typeof pendingSingleRun.value) => {
    pendingSingleRun.value = pending
  }

  return {
    checklistItems,
    showSingleRunPanel,
    nodeAnimation,
    candidateNode,
    nodeMenu,
    showAssignVariablePopup,
    hoveringAssignVariableGroupId,
    connectingNodePayload,
    enteringNodePayload,
    iterTimes,
    loopTimes,
    iterParallelLogMap,
    pendingSingleRun,
    setChecklistItems,
    setShowSingleRunPanel,
    setNodeAnimation,
    setCandidateNode,
    setNodeMenu,
    setShowAssignVariablePopup,
    setHoveringAssignVariableGroupId,
    setConnectingNodePayload,
    setEnteringNodePayload,
    setIterTimes,
    setLoopTimes,
    setIterParallelLogMap,
    setPendingSingleRun,
  }
})