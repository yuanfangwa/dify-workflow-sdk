<script setup lang="ts">
import { computed } from 'vue'
import { BlockEnum } from '@/types'
import type { ToolWithProvider } from '@/types'
import type { DataSourceDefaultValue } from './types'
import { DEFAULT_FILE_EXTENSIONS_IN_LOCAL_FILE_DATA_SOURCE } from './constants'

type Props = {
  searchText: string
  onSelect: (type: BlockEnum, value: DataSourceDefaultValue) => void
  dataSources: ToolWithProvider[]
}

const props = defineProps<Props>()

const filteredDatasources = computed(() => {
  if (!props.searchText)
    return props.dataSources.filter(toolWithProvider => (toolWithProvider.tools as any[])?.length > 0)

  const search = props.searchText.toLowerCase()
  return props.dataSources.filter((toolWithProvider) => {
    const matchName = (toolWithProvider.name as string)?.toLowerCase().includes(search)
    const matchTools = (toolWithProvider.tools as any[])?.some(
      tool => (tool.name as string)?.toLowerCase().includes(search) || (tool as any).label?.toLowerCase().includes(search),
    )
    return matchName || matchTools
  })
})

const handleSelect = (_: BlockEnum, toolDefaultValue: any) => {
  let defaultValue: DataSourceDefaultValue = {
    plugin_id: toolDefaultValue?.provider_id,
    provider_type: toolDefaultValue?.provider_type || 'datasource',
    provider_name: toolDefaultValue?.provider_name || '',
    datasource_name: toolDefaultValue?.tool_name || '',
    datasource_label: toolDefaultValue?.tool_label || '',
    title: toolDefaultValue?.title || '',
    plugin_unique_identifier: toolDefaultValue?.plugin_unique_identifier || '',
  }

  // Update defaultValue with fileExtensions if this is the local file data source
  if (toolDefaultValue?.provider_id === 'langgenius/file' && toolDefaultValue?.provider_name === 'file') {
    defaultValue = {
      ...defaultValue,
      fileExtensions: DEFAULT_FILE_EXTENSIONS_IN_LOCAL_FILE_DATA_SOURCE,
    }
  }

  props.onSelect(BlockEnum.DataSource, defaultValue)
}
</script>

<template>
  <div class="w-[400px] max-w-full min-w-0">
    <div class="max-h-[464px] overflow-x-hidden overflow-y-auto p-1">
      <div v-if="filteredDatasources.length === 0" class="py-10 text-center text-sm text-text-secondary">
        No data sources found
      </div>
      <div v-else>
        <div
          v-for="provider in filteredDatasources"
          :key="provider.name"
          class="mb-2"
        >
          <div class="px-3 py-1 text-xs font-medium text-text-tertiary">
            {{ (provider as any).label || provider.name }}
          </div>
          <div
            v-for="tool in (provider.tools as any[] || [])"
            :key="tool.name"
            class="flex h-8 w-full cursor-pointer items-center rounded-lg px-3 hover:bg-state-base-hover"
            @click="handleSelect(BlockEnum.DataSource, tool)"
          >
            <span class="truncate text-sm text-text-secondary">{{ (tool as any).label || tool.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>