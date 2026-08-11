<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}>()

defineEmits<{
  click: [e: MouseEvent]
}>()
</script>

<template>
  <button
    :class="[
      'btn',
      `btn-${variant ?? 'primary'}`,
      { [`btn-${size}`]: size && size !== 'md' },
    ]"
    :disabled="disabled"
    :type="type ?? 'button'"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>
