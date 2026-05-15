import { ref, computed } from 'vue'
import { BLOCKS, START_BLOCKS } from '../constants'
import { TabsEnum, ToolTypeEnum } from '../types'
import type { BlockEnum } from '@/types'

export function useBlocks() {
  return BLOCKS.map((block) => {
    return {
      ...block,
      title: block.title,
    }
  })
}

export function useTabs({
  noBlocks = false,
  noSources = true,
  noTools = true,
  noStart = true,
  defaultActiveTab,
  hasUserInputNode = false,
  forceEnableStartTab = false,
}: {
  noBlocks?: boolean
  noSources?: boolean
  noTools?: boolean
  noStart?: boolean
  defaultActiveTab?: TabsEnum
  hasUserInputNode?: boolean
  forceEnableStartTab?: boolean
}) {
  const shouldShowStartTab = !noStart
  const shouldDisableStartTab = !forceEnableStartTab && hasUserInputNode

  const tabs = computed(() => {
    const tabConfigs = [
      {
        key: TabsEnum.Blocks,
        name: 'Blocks',
        show: !noBlocks,
      },
      {
        key: TabsEnum.Sources,
        name: 'Sources',
        show: !noSources,
      },
      {
        key: TabsEnum.Tools,
        name: 'Tools',
        show: !noTools,
      },
      {
        key: TabsEnum.Start,
        name: 'Start',
        show: shouldShowStartTab,
        disabled: shouldDisableStartTab,
      },
    ].filter(tab => tab.show)

    return tabConfigs
  })

  const getValidTabKey = (targetKey?: TabsEnum) => {
    if (!targetKey)
      return undefined
    const tab = tabs.value.find(tabItem => tabItem.key === targetKey)
    if (!tab || tab.disabled)
      return undefined
    return tab.key
  }

  const initialTab = computed(() => {
    const fallbackTab = tabs.value.find(tab => !tab.disabled)?.key ?? TabsEnum.Blocks
    const preferredDefault = getValidTabKey(defaultActiveTab)
    if (preferredDefault)
      return preferredDefault

    const preferredOrder: TabsEnum[] = []
    if (!noBlocks)
      preferredOrder.push(TabsEnum.Blocks)
    if (!noTools)
      preferredOrder.push(TabsEnum.Tools)
    if (!noSources)
      preferredOrder.push(TabsEnum.Sources)
    if (!noStart)
      preferredOrder.push(TabsEnum.Start)

    for (const tabKey of preferredOrder) {
      const validKey = getValidTabKey(tabKey)
      if (validKey)
        return validKey
    }

    return fallbackTab
  })

  const activeTab = ref(initialTab.value)

  return {
    tabs,
    activeTab,
    setActiveTab: (tab: TabsEnum) => {
      activeTab.value = tab
    },
  }
}

export function useToolTabs(isHideMCPTools?: boolean) {
  const toolTabs = [
    {
      key: ToolTypeEnum.All,
      name: 'All',
    },
    {
      key: ToolTypeEnum.BuiltIn,
      name: 'Built-in',
    },
    {
      key: ToolTypeEnum.Custom,
      name: 'Custom',
    },
    {
      key: ToolTypeEnum.Workflow,
      name: 'Workflow',
    },
  ]

  if (!isHideMCPTools) {
    toolTabs.push({
      key: ToolTypeEnum.MCP,
      name: 'MCP',
    })
  }

  return toolTabs
}

export function useStartBlocks(availableBlocksTypes: BlockEnum[] = [], hideUserInput = false) {
  return computed(() => {
    return START_BLOCKS.filter((block) => {
      if (block.type === 'start' && hideUserInput)
        return false
      return true
    })
  })
}