import type { HttpNodeType } from './types'
import { Method, BodyType, AuthorizationType } from './types'

export const defaultHttpNode: HttpNodeType = {
  variables: [],
  method: Method.get,
  url: '',
  headers: '',
  params: '',
  body: {
    type: BodyType.none,
    data: [],
  },
  authorization: {
    type: AuthorizationType.none,
    config: null,
  },
  ssl_verify: true,
  timeout: {
    max_connect_timeout: 0,
    max_read_timeout: 0,
    max_write_timeout: 0,
  },
  retry_config: {
    retry_enabled: true,
    max_retries: 3,
    retry_interval: 100,
  },
}

export const httpNodeMeta = {
  type: 'http' as const,
  label: 'HTTP Request',
  description: 'Make HTTP requests to external services',
  sort: 1,
}