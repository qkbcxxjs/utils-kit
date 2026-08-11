<script setup lang="ts">
import { useRouter } from 'vue-router'
import FeatureCard from '@/components/blocks/FeatureCard.vue'

const router = useRouter()

const features = [
  {
    icon: '🖼️',
    title: '图片转 PDF',
    description: '将多张图片合并转换为一个 PDF 文件，支持自定义排序和页面设置。',
    path: '/images-to-pdf',
  },
  {
    icon: '🔗',
    title: '网址工具',
    description: '网址编码解码、短链接生成、二维码生成等常用网址处理工具。',
    path: '/web-address',
  },
]
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="container">
        <h1 class="hero__title">Utils Kit</h1>
        <p class="hero__subtitle">
          轻量、高效的在线工具集，无需后端，即开即用
        </p>
      </div>
    </section>

    <!-- Features -->
    <section class="features container">
      <h2 class="section-title">功能列表</h2>
      <p class="section-subtitle">选择你需要的工具</p>
      <div class="grid-auto">
        <FeatureCard
          v-for="item in features"
          :key="item.path"
          :icon="item.icon"
          :title="item.title"
          :description="item.description"
          @click="router.push(item.path)"
        />
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  padding-bottom: var(--spacing-3xl);
}

/* ---- Hero ---- */
.hero {
  padding: var(--spacing-3xl) 0;
  text-align: center;
  background: linear-gradient(
    135deg,
    var(--color-primary-light) 0%,
    var(--color-bg) 50%
  );
}

.hero__title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin-bottom: var(--spacing-md);
  letter-spacing: -0.02em;
}

.hero__subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-secondary);
  max-width: clamp(480px, calc(600 / 1920 * 100vw), 800px);
  margin: 0 auto;
}

/* ---- Features ---- */
.features {
  padding-top: var(--spacing-3xl);
}
</style>
