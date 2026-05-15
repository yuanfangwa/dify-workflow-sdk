import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Node, Edge } from '@/types'

export type PreviewRunningData = {
  resultTabActive?: boolean
  resultText?: string
  extraContentAndFormData?: Record<string, unknown>
  [key: string]: unknown
}

export type ControlMode = 'pointer' | 'hand'

export type MousePosition = {
  pageX: number
  pageY: number
  elementX: number
  elementY: number
}

export const useEdgeSliceStore = defineStore('edgeSlice', () => {
  const workflowRunningData = ref<PreviewRunningData | null>(null)
  const isListening = ref(false)
  const listeningTriggerType = ref<string | null>(null)
  const listeningTriggerNodeId = ref<string | null>(null)
  const listeningTriggerNodeIds = ref<string[]>([])
  const listeningTriggerIsAll = ref(false)
  const clipboardNodes = ref<Node[]>([])
  const clipboardEdges = ref<Edge[]>([])
  const selection = ref<{ x1: number; y1: number; x2: number; y2: number } | null>(null)
  const bundleNodeSize = ref<{ width: number; height: number } | null>(null)
  const controlMode = ref<ControlMode>('pointer')
  const pendingComment = ref<MousePosition | null>(null)
  const isCommentPlacing = ref(false)
  const isCommentQuickAdd = ref(false)
  const isCommentPreviewHovering = ref(false)
  const mousePosition = ref<MousePosition>({ pageX: 0, pageY: 0, elementX: 0, elementY: 0 })
  const showImportDSLModal = ref(false)
  const fileUploadConfig = ref<Record<string, unknown> | null>(null)

  const setWorkflowRunningData = (data: PreviewRunningData | null) => {
    workflowRunningData.value = data
  }

  const setIsListening = (listening: boolean) => {
    isListening.value = listening
  }

  const setListeningTriggerType = (triggerType: string | null) => {
    listeningTriggerType.value = triggerType
  }

  const setListeningTriggerNodeId = (nodeId: string | null) => {
    listeningTriggerNodeId.value = nodeId
  }

  const setListeningTriggerNodeIds = (nodeIds: string[]) => {
    listeningTriggerNodeIds.value = nodeIds
  }

  const setListeningTriggerIsAll = (isAll: boolean) => {
    listeningTriggerIsAll.value = isAll
  }

  const setClipboardNodes = (nodes: Node[]) => {
    clipboardNodes.value = nodes
  }

  const setClipboardEdges = (edges: Edge[]) => {
    clipboardEdges.value = edges
  }

  const setClipboardData = (data: { nodes: Node[]; edges: Edge[] }) => {
    clipboardNodes.value = data.nodes
    clipboardEdges.value = data.edges
  }

  const setSelection = (sel: typeof selection.value) => {
    selection.value = sel
  }

  const setBundleNodeSize = (size: typeof bundleNodeSize.value) => {
    bundleNodeSize.value = size
  }

  const setControlMode = (mode: ControlMode) => {
    controlMode.value = mode
  }

  const setPendingComment = (pos: MousePosition | null) => {
    pendingComment.value = pos
  }

  const setCommentPlacing = (placing: boolean) => {
    isCommentPlacing.value = placing
  }

  const setCommentQuickAdd = (quickAdd: boolean) => {
    isCommentQuickAdd.value = quickAdd
  }

  const setCommentPreviewHovering = (hovering: boolean) => {
    isCommentPreviewHovering.value = hovering
  }

  const setMousePosition = (pos: MousePosition) => {
    mousePosition.value = pos
  }

  const setShowImportDSLModal = (show: boolean) => {
    showImportDSLModal.value = show
  }

  const setFileUploadConfig = (config: Record<string, unknown> | null) => {
    fileUploadConfig.value = config
  }

  return {
    workflowRunningData,
    isListening,
    listeningTriggerType,
    listeningTriggerNodeId,
    listeningTriggerNodeIds,
    listeningTriggerIsAll,
    clipboardNodes,
    clipboardEdges,
    selection,
    bundleNodeSize,
    controlMode,
    pendingComment,
    isCommentPlacing,
    isCommentQuickAdd,
    isCommentPreviewHovering,
    mousePosition,
    showImportDSLModal,
    fileUploadConfig,
    setWorkflowRunningData,
    setIsListening,
    setListeningTriggerType,
    setListeningTriggerNodeId,
    setListeningTriggerNodeIds,
    setListeningTriggerIsAll,
    setClipboardNodes,
    setClipboardEdges,
    setClipboardData,
    setSelection,
    setBundleNodeSize,
    setControlMode,
    setPendingComment,
    setCommentPlacing,
    setCommentQuickAdd,
    setCommentPreviewHovering,
    setMousePosition,
    setShowImportDSLModal,
    setFileUploadConfig,
  }
})