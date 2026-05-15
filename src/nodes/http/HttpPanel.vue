<script setup lang="ts">
import { ref, watch } from 'vue'
import type { HttpNodeType } from './types'
import { Method, BodyType, AuthorizationType } from './types'

interface Props {
  id: string
  data: HttpNodeType & {
    title: string
    desc?: string
  }
  readonly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false,
})

const emit = defineEmits<{
  'update': [data: Partial<HttpNodeType>]
}>()

const method = ref<Method>(props.data.method || Method.get)
const url = ref(props.data.url || '')
const headers = ref(props.data.headers || '')
const params = ref(props.data.params || '')
const bodyType = ref<BodyType>(props.data.body?.type || BodyType.none)
const sslVerify = ref(props.data.ssl_verify ?? true)

watch(() => props.data.method, (val) => {
  method.value = val || Method.get
})

watch(() => props.data.url, (val) => {
  url.value = val || ''
})

watch(() => props.data.headers, (val) => {
  headers.value = val || ''
})

watch(() => props.data.params, (val) => {
  params.value = val || ''
})

watch(() => props.data.body?.type, (val) => {
  bodyType.value = val || BodyType.none
})

watch(() => props.data.ssl_verify, (val) => {
  sslVerify.value = val ?? true
})

function handleMethodChange(newMethod: Method) {
  method.value = newMethod
  emit('update', { method: method.value, url: url.value })
}

function handleUrlChange(newUrl: string) {
  url.value = newUrl
  emit('update', { method: method.value, url: url.value })
}

function handleHeadersChange(newHeaders: string) {
  headers.value = newHeaders
  emit('update', { headers: headers.value })
}

function handleParamsChange(newParams: string) {
  params.value = newParams
  emit('update', { params: params.value })
}

function handleBodyTypeChange(newType: BodyType) {
  bodyType.value = newType
  emit('update', {
    body: {
      type: bodyType.value,
      data: props.data.body?.data || [],
    },
  })
}

function handleSSLVerifyChange(newValue: boolean) {
  sslVerify.value = newValue
  emit('update', { ssl_verify: sslVerify.value })
}
</script>

<template>
  <div class="http-panel mt-2">
    <div class="space-y-4 px-4 pb-4">
      <!-- Method & URL -->
      <div class="field">
        <label class="field-label">API</label>
        <div class="flex gap-2">
          <select
            v-model="method"
            class="select"
            :disabled="readonly"
            @change="handleMethodChange(method)"
          >
            <option value="get">GET</option>
            <option value="post">POST</option>
            <option value="put">PUT</option>
            <option value="patch">PATCH</option>
            <option value="delete">DELETE</option>
            <option value="head">HEAD</option>
          </select>
          <input
            v-model="url"
            class="input flex-1"
            placeholder="Enter URL..."
            :readonly="readonly"
            @change="handleUrlChange(url)"
          />
        </div>
      </div>

      <!-- Authorization -->
      <div class="field">
        <label class="field-label">Authorization</label>
        <select
          v-model="props.data.authorization.type"
          class="select"
          :disabled="readonly"
          @change="emit('update', { authorization: { ...props.data.authorization, type: $event.target.value as AuthorizationType } })"
        >
          <option value="no-auth">No Auth</option>
          <option value="api-key">API Key</option>
        </select>
      </div>

      <!-- Headers -->
      <div class="field">
        <label class="field-label">Headers</label>
        <textarea
          v-model="headers"
          class="textarea"
          placeholder="Enter headers as JSON or key=value pairs..."
          rows="2"
          :readonly="readonly"
          @change="handleHeadersChange(headers)"
        />
      </div>

      <!-- Params -->
      <div class="field">
        <label class="field-label">Params</label>
        <textarea
          v-model="params"
          class="textarea"
          placeholder="Enter query parameters..."
          rows="2"
          :readonly="readonly"
          @change="handleParamsChange(params)"
        />
      </div>

      <!-- Body -->
      <div class="field">
        <label class="field-label">Body</label>
        <select
          v-model="bodyType"
          class="select"
          :disabled="readonly"
          @change="handleBodyTypeChange(bodyType)"
        >
          <option value="none">None</option>
          <option value="json">JSON</option>
          <option value="raw-text">Raw Text</option>
          <option value="x-www-form-urlencoded">x-www-form-urlencoded</option>
          <option value="form-data">Form Data</option>
          <option value="binary">Binary</option>
        </select>
      </div>

      <!-- SSL Verify -->
      <div class="field">
        <div class="flex items-center gap-2">
          <input
            type="checkbox"
            :checked="sslVerify"
            :disabled="readonly"
            @change="handleSSLVerifyChange(($event.target as HTMLInputElement).checked)"
          />
          <label class="text-sm">Verify SSL</label>
        </div>
      </div>

      <!-- Timeout -->
      <div class="field">
        <label class="field-label">Timeout (seconds)</label>
        <input
          v-model="props.data.timeout.max_read_timeout"
          type="number"
          class="input"
          placeholder="30"
          :readonly="readonly"
          @change="emit('update', {
            timeout: {
              ...props.data.timeout,
              max_read_timeout: parseInt(($event.target as HTMLInputElement).value) || 0,
            }
          })"
        />
      </div>
    </div>

    <!-- Output Variables -->
    <div class="border-t border-gray-200 px-4 py-3">
      <div class="text-xs font-medium text-text-secondary">Output Variables</div>
      <div class="mt-2 space-y-1">
        <div class="text-xs text-text-tertiary">body (string)</div>
        <div class="text-xs text-text-tertiary">status_code (number)</div>
        <div class="text-xs text-text-tertiary">headers (object)</div>
        <div class="text-xs text-text-tertiary">files (Array[File])</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-label {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-color, #374151);
}

.input,
.select,
.textarea {
  padding: 8px 12px;
  border: 1px solid var(--border-color, #e5e7eb);
  border-radius: 6px;
  font-size: 13px;
  background: white;
}

.input:focus,
.select:focus,
.textarea:focus {
  outline: none;
  border-color: var(--color-primary, #3b82f6);
}

.textarea {
  resize: vertical;
  font-family: 'Monaco', 'Consolas', monospace;
}
</style>