<script setup lang="ts">
defineProps<{
  modelValue?: string
  placeholder?: string
  type?: 'text' | 'password' | 'email' | 'number'
  disabled?: boolean
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <input
    :value="modelValue"
    :type="type ?? 'text'"
    :placeholder="placeholder"
    :disabled="disabled"
    class="input"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
