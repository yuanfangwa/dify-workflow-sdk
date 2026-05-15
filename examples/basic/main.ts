import { createApp } from 'vue'
import { WorkflowEditor, pinia } from '../../src'
import '../../src/styles/global.css'

const app = createApp({
  components: { WorkflowEditor },
  template: `
    <WorkflowEditor
      :dsl="dsl"
      @change="onChange"
    />
  `,
  setup() {
    const dsl = {
      nodes: [
        {
          id: 'start-1',
          type: 'start',
          data: { label: 'Start' },
          position: { x: 250, y: 50 },
        },
        {
          id: 'end-1',
          type: 'end',
          data: { label: 'End' },
          position: { x: 250, y: 300 },
        },
      ],
      edges: [
        {
          id: 'e1',
          source: 'start-1',
          target: 'end-1',
        },
      ],
    }

    function onChange(newDsl: any) {
      console.log('DSL changed:', newDsl)
    }

    return { dsl, onChange }
  },
})

app.use(pinia)
app.mount('#app')