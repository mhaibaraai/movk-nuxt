import type { InjectionKey, Ref } from 'vue'

export const demoTokenKey: InjectionKey<Ref<string | null>> = Symbol('demoToken')
