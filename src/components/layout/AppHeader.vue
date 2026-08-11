<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const navItems = [
  { name: '首页', path: '/' },
  { name: '图片转PDF', path: '/images-to-pdf' },
  { name: '网址工具', path: '/web-address' },
] as const

function isActive(path: string): boolean {
  return router.currentRoute.value.path === path
}

function navigate(path: string) {
  router.push(path)
}
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner container">
      <div class="app-header__logo" @click="navigate('/')">
        <span class="app-header__logo-text">Utils Kit</span>
      </div>

      <nav class="app-header__nav">
        <button
          v-for="item in navItems"
          :key="item.path"
          class="app-header__nav-item"
          :class="{ 'app-header__nav-item--active': isActive(item.path) }"
          @click="navigate(item.path)"
        >
          {{ item.name }}
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  background-color: var(--color-bg);
  border-bottom: var(--border-width-thin) solid var(--color-border);
  backdrop-filter: blur(8px);
}

.app-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: clamp(48px, calc(64 / 1920 * 100vw), 80px);
}

.app-header__logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  cursor: pointer;
  user-select: none;
}

.app-header__logo-text {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.app-header__nav {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.app-header__nav-item {
  padding: var(--spacing-xs) var(--spacing-md);
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  border-radius: var(--radius-md);
  transition:
    color var(--transition-fast),
    background-color var(--transition-fast);
}

.app-header__nav-item:hover {
  color: var(--color-primary);
  background-color: var(--color-primary-light);
}

.app-header__nav-item--active {
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
  background-color: var(--color-primary-light);
}
</style>
