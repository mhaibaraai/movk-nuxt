<script setup lang="ts">
import SearchForm from '../../../src/runtime/components/SearchForm.vue'
import { useAutoForm } from '../../../src/runtime/composables/useAutoForm'

const { afz } = useAutoForm()
const schema = afz.object({
  q1: afz.string().optional(),
  q2: afz.string().optional(),
  q3: afz.string().optional(),
  q4: afz.string().optional()
})
</script>

<template>
  <SearchForm :schema="schema" :cols="{ sm: 1, xl: 4 }" />
</template>
