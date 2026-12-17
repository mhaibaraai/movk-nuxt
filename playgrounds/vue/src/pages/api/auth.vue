<script setup lang="ts">
import { demoTokenKey } from '../../session'

const demoToken = inject(demoTokenKey)!

const api = useApi()
const pending = ref(false)
const protectedRes = useApiFetch<{ user: { name: string }, authenticated: boolean }>('/demo/protected', {
  immediate: false,
  toast: false
})

async function toggleLogin() {
  pending.value = true
  protectedRes.clear()
  try {
    if (demoToken.value) {
      await api('/demo/logout', { method: 'POST' })
      demoToken.value = null
    }
    else {
      const result = await api<{ token: string }>('/demo/login', { method: 'POST' })
      demoToken.value = result.token
    }
  }
  finally {
    pending.value = false
  }
}
</script>

<template>
  <Navbar />
  <div class="p-4 flex flex-col gap-4">
    <Showcase title="浏览器认证" description="登录后从内存读取凭据。接口返回 401 时清除凭据。">
      <UButton :loading="pending" @click="toggleLogin">
        {{ demoToken ? '退出登录' : '登录' }}
      </UButton>
    </Showcase>
    <Showcase title="受保护的接口" :state="protectedRes.error.value?.message ?? protectedRes.data.value">
      <UButton :loading="protectedRes.pending.value" @click="protectedRes.execute()">
        检查登录状态
      </UButton>
    </Showcase>
  </div>
</template>
