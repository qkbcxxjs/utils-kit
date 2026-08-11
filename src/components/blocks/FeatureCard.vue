<script setup lang="ts">
defineProps<{
  icon?: string
  title: string
  description: string
}>()

defineEmits<{
  click: []
}>()
</script>

<template>
  <div class="feature-card" @click="$emit('click')">
    <div v-if="icon" class="feature-card__icon">{{ icon }}</div>
    <h3 class="feature-card__title">{{ title }}</h3>
    <p class="feature-card__desc">{{ description }}</p>
  </div>
</template>

<style scoped>
.feature-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--spacing-xl) var(--spacing-lg);
  background-color: var(--color-bg);
  border: var(--border-width-thin) solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition:
    transform var(--transition-base),
    box-shadow var(--transition-base),
    border-color var(--transition-base);
}

.feature-card:hover {
  transform: translateY(clamp(-2px, calc(-4 / 1920 * 100vw), -6px));
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary);
}

.feature-card__icon {
  width: clamp(48px, calc(64 / 1920 * 100vw), 96px);
  height: clamp(48px, calc(64 / 1920 * 100vw), 96px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(24px, calc(32 / 1920 * 100vw), 48px);
  background-color: var(--color-primary-light);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-md);
}

.feature-card__title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-xs);
  color: var(--color-text-primary);
}

.feature-card__desc {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  line-height: var(--line-height-relaxed);
}
</style>
