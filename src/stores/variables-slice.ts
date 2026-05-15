import { defineStore } from 'pinia'
import { ref } from 'vue'

export type EnvironmentVariable = {
  id: string
  name: string
  value_type: 'string' | 'number' | 'secret'
  value: any
  description: string
}

export type ConversationVariable = {
  id: string
  name: string
  value_type: string
  value: any
  description: string
}

export const useVariablesSliceStore = defineStore('variablesSlice', () => {
  const showEnvPanel = ref(false)
  const showChatVariablePanel = ref(false)
  const showGlobalVariablePanel = ref(false)
  const environmentVariables = ref<EnvironmentVariable[]>([])
  const envSecrets = ref<Record<string, string>>({})
  const conversationVariables = ref<ConversationVariable[]>([])

  const setShowEnvPanel = (show: boolean) => {
    showEnvPanel.value = show
    if (show) {
      showChatVariablePanel.value = false
      showGlobalVariablePanel.value = false
    }
  }

  const setShowChatVariablePanel = (show: boolean) => {
    showChatVariablePanel.value = show
    if (show) {
      showEnvPanel.value = false
      showGlobalVariablePanel.value = false
    }
  }

  const setShowGlobalVariablePanel = (show: boolean) => {
    showGlobalVariablePanel.value = show
    if (show) {
      showEnvPanel.value = false
      showChatVariablePanel.value = false
    }
  }

  const setEnvironmentVariables = (vars: EnvironmentVariable[]) => {
    environmentVariables.value = vars
  }

  const setEnvSecrets = (secrets: Record<string, string>) => {
    envSecrets.value = secrets
  }

  const setConversationVariables = (vars: ConversationVariable[]) => {
    conversationVariables.value = vars
  }

  return {
    showEnvPanel,
    showChatVariablePanel,
    showGlobalVariablePanel,
    environmentVariables,
    envSecrets,
    conversationVariables,
    setShowEnvPanel,
    setShowChatVariablePanel,
    setShowGlobalVariablePanel,
    setEnvironmentVariables,
    setEnvSecrets,
    setConversationVariables,
  }
})