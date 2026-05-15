# dify-workflow-sdk

## 项目说明
将 Dify 可视化工作流编辑器封装为 Vue 3 + Vite 可嵌入 SDK。

## 技术栈
- Vue 3 + TypeScript (Composition API, setup script)
- @vue-flow/core (画布)
- Pinia (状态管理, Setup Store 风格)
- UnoCSS (样式)
- Vite library 模式 (构建)

## 源码参考
Dify React 源码: `/opt/data/home/dify-source/web/app/components/workflow/`

## 关键映射
- ReactFlow → @vue-flow/core
- Zustand + immer → Pinia (Vue 响应式天然替代 immer)
- React hooks → Vue composables
- React.memo/useMemo → Vue computed/ref
- Tailwind CSS → UnoCSS

## 节点开发
每个节点类型遵循统一结构:
```
nodes/{type}/
├── {type}-node.vue      # 画布节点
├── {type}-panel.vue     # 配置面板
├── types.ts             # 类型
├── defaults.ts          # 默认值
├── composables.ts       # composable
└── index.ts             # 注册
```

注册方式: `registerNode({ type, component, panel, defaultData })`

## 优先级
- P0: start, end, llm, code, if-else, answer
- P1: http, variable-assigner, tool, template-transform, knowledge-retrieval
- P2: iteration, loop, parameter-extractor, question-classifier, agent
- P3: human-input, data-source, trigger-*

## 排除模块
collaboration, comment, help-line, shortcuts, note-node, syncing, datasets-detail-store
