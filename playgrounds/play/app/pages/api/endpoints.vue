<script setup lang="ts">
import { endpoints } from '../../../../endpoints'

const $api = useApi()
const defaultRes = useApiFetch('/profile')
const v2Res = useApiFetch('/profile', { endpoint: 'v2' })

const imperativeData = ref<unknown>(null)
const imperativePending = ref(false)
const imperativeError = ref<string | null>(null)

async function callImperativeV2() {
  imperativePending.value = true
  imperativeError.value = null
  try {
    imperativeData.value = await $api.use('v2')('/profile')
  }
  catch (err) {
    imperativeError.value = err instanceof Error ? err.message : String(err)
  }
  finally {
    imperativePending.value = false
  }
}
</script>

<template>
  <Navbar />

  <div class="p-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
    <Showcase
      title="默认端点"
      description="useApiFetch 未传 endpoint 时走 default 端点 baseURL: /api"
      :state="defaultRes.data.value"
    >
      <UBadge variant="subtle">
        baseURL: {{ endpoints.default?.baseURL }}
      </UBadge>
      <UButton size="sm" variant="outline" @click="defaultRes.refresh()">
        刷新
      </UButton>
    </Showcase>

    <Showcase
      title="切换至 v2 端点"
      description="endpoint 选项指定别名，请求自动改用对应 baseURL"
      :state="v2Res.data.value"
    >
      <UBadge color="secondary" variant="subtle">
        baseURL: {{ endpoints.v2?.baseURL }}
      </UBadge>
      <UButton size="sm" variant="outline" @click="v2Res.refresh()">
        刷新
      </UButton>
    </Showcase>

    <Showcase
      title="命令式调用 $api.use()"
      description="通过 useApi() 获取客户端，再用 use(name) 切换端点"
      :state="imperativeError ? { error: imperativeError } : imperativeData"
    >
      <UButton
        size="sm"
        :loading="imperativePending"
        icon="i-lucide-zap"
        @click="callImperativeV2"
      >
        $api.use('v2')('/profile')
      </UButton>
    </Showcase>

    <Showcase
      title="当前生效配置"
      description="两个示例应用使用相同的端点配置"
      :state="{
        endpoints
      }"
    >
      <p class="text-sm text-muted">
        在 API 配置的 endpoints 注册新别名后即可被 endpoint 选项引用
      </p>
    </Showcase>
  </div>
</template>
