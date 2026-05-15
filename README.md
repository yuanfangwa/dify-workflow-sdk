# @dify/workflow-sdk

Vue 3 SDK for Dify Workflow Editor.

## Install

```bash
npm install @dify/workflow-sdk
```

## Usage

```vue
<script setup>
import { WorkflowEditor } from '@dify/workflow-sdk'
import '@dify/workflow-sdk/dist/dify-workflow-sdk.css'

const workflowDsl = {
  nodes: [],
  edges: [],
}
</script>

<template>
  <WorkflowEditor :dsl="workflowDsl" />
</template>
```

## License

MIT
