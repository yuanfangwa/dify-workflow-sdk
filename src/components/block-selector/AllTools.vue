<script setup lang="ts">
import { ref, computed } from 'vue'
import { BlockEnum } from '@/types'
import type { ToolWithProvider } from '@/types'
import type { ToolDefaultValue } from './types'
import { ToolTypeEnum } from './types'

type Props = {
  searchText: string
  tags: string[]
  onSelect: (type: BlockEnum, tool: ToolDefaultValue) => void
  canNotSelectMultiple?: boolean
  buildInTools?: ToolWithProvider[]
  customTools?: ToolWithProvider[]
  workflowTools?: ToolWithProvider[]
  mcpTools?: ToolWithProvider[]
  isInRAGPipeline?: boolean
  showFeatured?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  buildInTools: () => [],
  customTools: () => [],
  workflowTools: () => [],
  mcpTools: () => [],
  isInRAGPipeline: false,
  showFeatured: false,
})

const activeTab = ref(ToolTypeEnum.All)

const toolTabs = [
  { key: ToolTypeEnum.All, name: 'All' },
  { key: ToolTypeEnum.BuiltIn, name: 'Built-in' },
  { key: ToolTypeEnum.Custom, name: 'Custom' },
  { key: ToolTypeEnum.Workflow, name: 'Workflow' },
  { key: ToolTypeEnum.MCP, name: 'MCP' },
]

const filteredTools = computed(() => {
  const allTools = [...props.buildInTools, ...props.customTools, ...props.workflowTools, ...props.mcpTools]

  let tools: ToolWithProvider[] = []
  if (activeTab.value === ToolTypeEnum.All)
    tools = allTools
  else if (activeTab.value === ToolTypeEnum.BuiltIn)
    tools = props.buildInTools
  else if (activeTab.value === ToolTypeEnum.Custom)
    tools = props.customTools
  else if (activeTab.value === ToolTypeEnum.Workflow)
    tools = props.workflowTools
  else if (activeTab.value === ToolTypeEnum.MCP)
    tools = props.mcpTools

  const search = props.searchText.toLowerCase()
  if (!search)
    return tools.filter(t => t.tools && t.tools.length > 0)

  return tools.filter((tool) => {
    const matchName = tool.name?.toLowerCase().includes(search)
    const matchLabel = (tool as any).label?.toLowerCase().includes(search)
    const matchTools = tool.tools?.some(
      t => t.name?.toLowerCase().includes(search) || (t as any).label?.toLowerCase().includes(search),
    )
    return matchName || matchLabel || matchTools
  })
})

const handleSelect = (tool: any, provider: ToolWithProvider) => {
  const params: Record<string, string> = {}
  if (tool.parameters) {
    tool.parameters.forEach((item: any) => {
      params[item.name] = ''
    })
  }

  props.onSelect(BlockEnum.Tool, {
    provider_id: provider.name,
    provider_type: (provider as any).type || 'built-in',
    provider_name: provider.name,
    tool_name: tool.name,
    tool_label: (tool as any).label || tool.name,
    tool_description: (tool as any).description || '',
    title: (tool as any).label || tool.name,
    is_team_authorization: true,
    paramSchemas: tool.parameters || [],
    params,
    meta: (provider as any).meta,
  })
}
</script>

<template>
  <div class="max-w-[500px]">
    <!-- Tool Type Tabs -->
    <div class="flex items-center justify-between border-b border-divider-subtle px-3">
      <div class="flex h-8 items-center space-x-1">
        <div
          v-for="tab in toolTabs"
          :key="tab.key"
          :class="[
            'flex h-6 cursor-pointer items-center rounded-md px-2 text-xs font-medium',
            activeTab === tab.key
              ? 'bg-state-base-hover-alt text-text-primary'
              : 'text-text-secondary hover:bg-state-base-hover',
          ]"
          @click="activeTab = tab.key"
        >
          {{ tab.name }}
        </div>
      </div>
    </div>

    <!-- Tool List -->
    <div class="flex max-h-[464px] flex-col">
      <div class="flex-1 overflow-y-auto p-1">
        <div v-if="filteredTools.length === 0" class="py-10 text-center text-sm text-text-secondary">
          No tools found
        </div>
        <div v-else>
          <div
            v-for="provider in filteredTools"
            :key="provider.name"
            class="mb-2"
          >
            <div class="px-3 py-1 text-xs font-medium text-text-tertiary">
              {{ (provider as any).label || provider.name }}
            </div>
            <div
              v-for="tool in (provider.tools || [])"
              :key="tool.name"
              class="flex h-8 w-full cursor-pointer items-center rounded-lg px-3 hover:bg-state-base-hover"
              @click="handleSelect(tool, provider)"
            >
              <span class="truncate text-sm text-text-secondary">{{ (tool as any).label || tool.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>