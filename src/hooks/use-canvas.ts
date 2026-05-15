import { ref, readonly } from 'vue'
import { useVueFlow } from '@vue-flow/core'
import type { ViewportTransform } from '@vue-flow/core'

const viewport = ref<ViewportTransform>({ x: 0, y: 0, zoom: 1 })

export function useCanvas() {
  const {
    fitView,
    zoomIn,
    zoomOut,
    getViewport,
    setViewport,
    zoomTo,
    findNode,
  } = useVueFlow()

  function updateViewport(vp: ViewportTransform) {
    viewport.value = vp
  }

  function handleMoveEnd(vp: ViewportTransform) {
    viewport.value = vp
    setViewport(vp)
  }

  function fitViewAnimated(options?: { duration?: number }) {
    fitView(options)
  }

  function zoomToLevel(level: number) {
    zoomTo(level)
  }

  function centerOn(nodeId: string) {
    const node = findNode(nodeId)
    if (node) {
      setViewport({ x: -node.position.x, y: -node.position.y, zoom: 1 })
    }
  }

  function panToPosition(x: number, y: number) {
    const current = getViewport()
    setViewport({ x: current.x - x, y: current.y - y, zoom: current.zoom })
  }

  return {
    viewport: readonly(viewport),
    fitView: fitViewAnimated,
    zoomIn,
    zoomOut,
    zoomTo: zoomToLevel,
    centerOn,
    panTo: panToPosition,
    getViewport,
    setViewport,
    updateViewport,
    handleMoveEnd,
  }
}