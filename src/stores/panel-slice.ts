import { defineStore } from 'pinia'
import { ref } from 'vue'

type PanelMenuPayload = {
  clientX: number
  clientY: number
} | null

type SelectionMenuPayload = {
  clientX: number
  clientY: number
} | null

type EdgeMenuPayload = {
  clientX: number
  clientY: number
  edgeId: string
} | null

export const usePanelSliceStore = defineStore('panelSlice', () => {
  const panelWidth = ref(420)
  const showFeaturesPanel = ref(false)
  const showWorkflowVersionHistoryPanel = ref(false)
  const showInputsPanel = ref(false)
  const showDebugAndPreviewPanel = ref(false)
  const panelMenu = ref<PanelMenuPayload>(null)
  const selectionMenu = ref<SelectionMenuPayload>(null)
  const edgeMenu = ref<EdgeMenuPayload>(null)
  const showVariableInspectPanel = ref(false)
  const initShowLastRunTab = ref(false)

  const setPanelWidth = (width: number) => {
    panelWidth.value = width
  }

  const setShowFeaturesPanel = (show: boolean) => {
    showFeaturesPanel.value = show
  }

  const setShowWorkflowVersionHistoryPanel = (show: boolean) => {
    showWorkflowVersionHistoryPanel.value = show
  }

  const setShowInputsPanel = (show: boolean) => {
    showInputsPanel.value = show
  }

  const setShowDebugAndPreviewPanel = (show: boolean) => {
    showDebugAndPreviewPanel.value = show
  }

  const hideAllPanels = () => {
    showFeaturesPanel.value = false
    showWorkflowVersionHistoryPanel.value = false
    showInputsPanel.value = false
    showDebugAndPreviewPanel.value = false
  }

  const setPanelMenu = (menu: PanelMenuPayload) => {
    panelMenu.value = menu
  }

  const setSelectionMenu = (menu: SelectionMenuPayload) => {
    selectionMenu.value = menu
  }

  const setEdgeMenu = (menu: EdgeMenuPayload) => {
    edgeMenu.value = menu
  }

  const setShowVariableInspectPanel = (show: boolean) => {
    showVariableInspectPanel.value = show
  }

  const setInitShowLastRunTab = (show: boolean) => {
    initShowLastRunTab.value = show
  }

  return {
    panelWidth,
    showFeaturesPanel,
    showWorkflowVersionHistoryPanel,
    showInputsPanel,
    showDebugAndPreviewPanel,
    panelMenu,
    selectionMenu,
    edgeMenu,
    showVariableInspectPanel,
    initShowLastRunTab,
    setPanelWidth,
    setShowFeaturesPanel,
    setShowWorkflowVersionHistoryPanel,
    setShowInputsPanel,
    setShowDebugAndPreviewPanel,
    hideAllPanels,
    setPanelMenu,
    setSelectionMenu,
    setEdgeMenu,
    setShowVariableInspectPanel,
    setInitShowLastRunTab,
  }
})