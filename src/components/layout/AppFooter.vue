<script setup lang="ts">
</script>

<template>
  <footer class="app-footer">
    <div class="app-footer__inner container">
      <p class="app-footer__copy">&copy; {{ new Date().getFullYear() }} Utils Kit. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background-color: var(--color-bg-secondary);
  border-top: var(--border-width-thin) solid var(--color-border);
}

.app-footer__inner {
  display: flex;
  align-items: center;
  justify-content: center;
  height: clamp(40px, calc(56 / 1920 * 100vw), 72px);
}

.app-footer__copy {
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
}
</style>
