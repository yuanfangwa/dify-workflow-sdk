import { ref, computed } from 'vue'
import type { BlockEnum } from '@/types'

export interface BlockSelectorState {
  isOpen: boolean
  searchText: string
  activeTab: 'start' | 'blocks' | 'tools' | 'sources'
}

export function useBlockSelector() {
  const isOpen = ref(false)
  const searchText = ref('')
  const activeTab = ref<'start' | 'blocks' | 'tools' | 'sources'>('blocks')

  const open = () => {
    isOpen.value = true
  }

  const close = () => {
    isOpen.value = false
    searchText.value = ''
  }

  const toggle = () => {
    if (isOpen.value) {
      close()
    } else {
      open()
    }
  }

  const setActiveTab = (tab: typeof activeTab.value) => {
    activeTab.value = tab
    searchText.value = ''
  }

  const setSearchText = (text: string) => {
    searchText.value = text
  }

  return {
    isOpen,
    searchText,
    activeTab,
    open,
    close,
    toggle,
    setActiveTab,
    setSearchText,
  }
}