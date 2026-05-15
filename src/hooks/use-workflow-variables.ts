import { computed } from 'vue'
import { useVariablesSliceStore } from '@/stores'
import type { EnvironmentVariable, ConversationVariable } from '@/stores/variables-slice'
import type { GlobalVariable } from '@/types'

export function useWorkflowVariables() {
  const variablesStore = useVariablesSliceStore()

  const environmentVariables = computed(() => variablesStore.environmentVariables)
  const conversationVariables = computed(() => variablesStore.conversationVariables)
  const showEnvPanel = computed(() => variablesStore.showEnvPanel)
  const showChatVariablePanel = computed(() => variablesStore.showChatVariablePanel)
  const showGlobalVariablePanel = computed(() => variablesStore.showGlobalVariablePanel)

  function getVariables() {
    return {
      environmentVariables: environmentVariables.value,
      conversationVariables: conversationVariables.value,
    }
  }

  function setVariables(vars: {
    environmentVariables?: EnvironmentVariable[]
    conversationVariables?: ConversationVariable[]
  }) {
    if (vars.environmentVariables)
      variablesStore.setEnvironmentVariables(vars.environmentVariables)
    if (vars.conversationVariables) {
      const converted = vars.conversationVariables.map(v => ({
        id: v.id,
        name: v.name,
        value_type: (v as any).value_type || 'string',
        value: (v as any).value || '',
        description: (v as any).description || '',
      }))
      variablesStore.setConversationVariables(converted)
    }
  }

  function addEnvironmentVariable(variable: EnvironmentVariable) {
    variablesStore.setEnvironmentVariables([
      ...environmentVariables.value,
      variable,
    ])
  }

  function removeEnvironmentVariable(variableId: string) {
    variablesStore.setEnvironmentVariables(
      environmentVariables.value.filter(v => v.id !== variableId),
    )
  }

  function updateEnvironmentVariable(variableId: string, updates: Partial<EnvironmentVariable>) {
    variablesStore.setEnvironmentVariables(
      environmentVariables.value.map(v =>
        v.id === variableId ? { ...v, ...updates } : v,
      ),
    )
  }

  function addConversationVariable(variable: ConversationVariable) {
    variablesStore.setConversationVariables([
      ...conversationVariables.value,
      variable,
    ])
  }

  function removeConversationVariable(variableId: string) {
    variablesStore.setConversationVariables(
      conversationVariables.value.filter(v => v.id !== variableId),
    )
  }

  function updateConversationVariable(variableId: string, updates: Partial<ConversationVariable>) {
    variablesStore.setConversationVariables(
      conversationVariables.value.map(v =>
        v.id === variableId ? { ...v, ...updates } : v,
      ),
    )
  }

  function getGlobalVars(): GlobalVariable[] {
    return environmentVariables.value
      .filter(v => !(v as any).secret)
      .map(v => ({
        name: v.name,
        value_type: v.value_type,
        description: v.description || '',
      }))
  }

  function getSystemVars(): string[] {
    return ['sys', 'workflow', 'conversation', 'user']
  }

  function toggleEnvPanel(show: boolean) {
    variablesStore.setShowEnvPanel(show)
  }

  function toggleChatVariablePanel(show: boolean) {
    variablesStore.setShowChatVariablePanel(show)
  }

  function toggleGlobalVariablePanel(show: boolean) {
    variablesStore.setShowGlobalVariablePanel(show)
  }

  return {
    environmentVariables,
    conversationVariables,
    showEnvPanel,
    showChatVariablePanel,
    showGlobalVariablePanel,
    getVariables,
    setVariables,
    addEnvironmentVariable,
    removeEnvironmentVariable,
    updateEnvironmentVariable,
    addConversationVariable,
    removeConversationVariable,
    updateConversationVariable,
    getGlobalVars,
    getSystemVars,
    toggleEnvPanel,
    toggleChatVariablePanel,
    toggleGlobalVariablePanel,
  }
}