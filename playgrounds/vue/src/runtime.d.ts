// 共享示例使用的虚拟模块由 movk:environment 在构建时解析。
declare module '#imports' {
  export { useRoute, useRouter } from 'vue-router'
}

declare module '#components' {
  export { default as UBadge } from '@nuxt/ui/components/Badge.vue'
}
