<script setup lang="ts">
defineProps<{
  title?: string
  hoverable?: boolean
}>()
</script>

<template>
  <div class="card" :class="{ card: true, 'card--hoverable': hoverable }">
    <div v-if="title || $slots.header" class="card-header">
      <slot name="header">
        {{ title }}
      </slot>
    </div>
    <div class="card-body">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.card--hoverable {
  cursor: pointer;
}
</style>
