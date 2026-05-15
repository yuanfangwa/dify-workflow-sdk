<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useVueFlow } from '@vue-flow/core'
import { useVariablesSliceStore, usePanelSliceStore } from '@/stores'

const props = defineProps<{
  left?: boolean
  right?: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const variablesSliceStore = useVariablesSliceStore()
const panelSliceStore = usePanelSliceStore()
const { findNode } = useVueFlow()

// Get selected node from vue-flow
const selectedNode = computed(() => {
  const nodes = findNode((n: any) => n.data?.selected)
  return nodes || null
})

const selectedNodeData = computed(() => selectedNode.value?.data || null)

// ResizeObserver for adaptive layout
const containerRef = ref<HTMLDivElement | null>(null)
const rightPanelWidth = ref(0)

const getEntryWidth = (entry: ResizeObserverEntry, element: HTMLElement): number => {
  if (entry.borderBoxSize?.length > 0)
    return entry.borderBoxSize[0]!.inlineSize

  if (entry.contentRect.width > 0)
    return entry.contentRect.width

  return element.getBoundingClientRect().width
}

let animationFrameRef: number | undefined

const updateWidth = (width: number) => {
  if (animationFrameRef)
    cancelAnimationFrame(animationFrameRef)

  animationFrameRef = requestAnimationFrame(() => {
    rightPanelWidth.value = width
    panelSliceStore.setPanelWidth?.(width)
    animationFrameRef = undefined
  })
}

onMounted(() => {
  if (!containerRef.value)
    return

  const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
      if (containerRef.value)
        updateWidth(getEntryWidth(entry, containerRef.value))
    }
  })

  resizeObserver.observe(containerRef.value)

  const initialWidth = containerRef.value.getBoundingClientRect().width
  updateWidth(initialWidth)

  return () => {
    if (animationFrameRef)
      cancelAnimationFrame(animationFrameRef)
    resizeObserver.disconnect()
  }
})

const handleClose = () => {
  emit('close')
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape')
    handleClose()
}

onMounted(() => {
  document.addEventListener('keydown', handleKeyDown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown)
})
</script>

<template>
  <div
    ref="containerRef"
    class="absolute top-14 right-0 bottom-1 z-10 flex outline-hidden"
    tabindex="-1"
  >
    <!-- Left slot - NodePanel when node selected -->
    <slot name="left" />

    <!-- Selected Node Panel -->
    <slot
      v-if="selectedNode && !props.left"
      name="node"
    >
      <div class="relative">
        <!-- Right slot content -->
        <slot name="right" />
      </div>
    </slot>

    <!-- Right panels container -->
    <div
      v-if="!props.left"
      class="relative"
    >
      <slot name="right" />
    </div>
  </div>
</template>