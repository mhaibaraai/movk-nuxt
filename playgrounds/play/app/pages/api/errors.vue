<script setup lang="ts">
import type { ApiError, UseApiFetchOptions } from '@movk/nuxt'

function build(url: string, opts: UseApiFetchOptions = {}) {
  return useApiFetch(url, { immediate: false, toast: false, ...opts })
}

const business = build('/demo/errors?type=business')
const http400 = build('/profile?fail=1')
const http422 = build('/demo/errors?type=422')
const http500 = build('/demo/errors?type=500')
const network = build('/demo/errors?type=network')
const timeout = build('/demo/errors?type=slow', { timeout: 500 })

function describeError(err: ApiError | null | undefined) {
  if (!err) return null

  return {
    kind: err.data?.kind,
    httpStatus: err.data?.httpStatus,
    businessCode: err.data?.businessCode,
    requestId: err.data?.requestId,
    status: err.status,
    message: err.message,
    code: err.data?.code,
    endpoint: err.data?.endpoint,
    response: err.data?.response ?? null
  }
}

const cases = [
  {
    name: '业务错误',
    desc: 'HTTP 200 但 code 不在 successCodes 内 → kind 为 business，data.code 保留原始业务码。',
    state: business
  },
  {
    name: 'HTTP 400',
    desc: '后端 createError 返回 400 → kind 为 http，status 为 400。',
    state: http400
  },
  {
    name: 'HTTP 422 校验',
    desc: '后端 createError 携带 data → kind 为 http，data.response 保留服务端补充信息。',
    state: http422
  },
  {
    name: 'HTTP 500',
    desc: '后端抛 500 → kind 为 http；GET 默认不重试，错误只上报一次。',
    state: http500
  },
  {
    name: '网络中断',
    desc: '服务端销毁连接、请求拿不到响应 → kind 为 network。',
    state: network
  },
  {
    name: '请求超时',
    desc: '服务端延迟 2 秒，Nuxt 在 500 毫秒后取消请求。',
    state: timeout
  }
]
</script>

<template>
  <Navbar />

  <div class="p-4 flex flex-col gap-4">
    <p class="text-sm text-muted">
      按 error.data?.kind 查看接口错误分类。Nuxt 取消请求时可能仅返回超时消息。
    </p>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Showcase
        v-for="c in cases"
        :key="c.name"
        :title="c.name"
        :description="c.desc"
        :state="describeError(c.state.error.value)"
      >
        <UButton size="sm" color="error" variant="outline" icon="i-lucide-circle-alert" @click="c.state.execute()">
          触发请求
        </UButton>
      </Showcase>
    </div>
  </div>
</template>
