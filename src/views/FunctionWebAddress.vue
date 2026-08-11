<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseCard from '@/components/base/BaseCard.vue'

const inputUrl = ref('')
const encodedUrl = ref('')
const decodedUrl = ref('')

function handleEncode() {
  try {
    encodedUrl.value = encodeURIComponent(inputUrl.value)
  } catch {
    encodedUrl.value = '编码失败，请检查输入内容'
  }
}

function handleDecode() {
  try {
    decodedUrl.value = decodeURIComponent(inputUrl.value)
  } catch {
    decodedUrl.value = '解码失败，请检查输入是否为有效的编码字符串'
  }
}

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text)
}
</script>

<template>
  <div class="page container">
    <h1 class="section-title">网址工具</h1>
    <p class="section-subtitle">
      URL 编码 / 解码工具
    </p>

    <!-- URL 编码解码 -->
    <div class="tool-grid">
      <!-- 编码 -->
      <BaseCard title="URL 编码">
        <div class="tool__body">
          <BaseInput
            v-model="inputUrl"
            placeholder="输入需要编码的文本或网址…"
          />
          <BaseButton
            variant="secondary"
            size="sm"
            @click="handleEncode"
          >
            编码
          </BaseButton>
        </div>
        <div v-if="encodedUrl" class="tool__result">
          <div class="flex-between">
            <span class="tool__result-label">编码结果</span>
            <BaseButton variant="ghost" size="sm" @click="copyToClipboard(encodedUrl)">
              复制
            </BaseButton>
          </div>
          <p class="tool__result-text">{{ encodedUrl }}</p>
        </div>
      </BaseCard>

      <!-- 解码 -->
      <BaseCard title="URL 解码">
        <div class="tool__body">
          <BaseInput
            v-model="inputUrl"
            placeholder="输入需要解码的编码字符串…"
          />
          <BaseButton
            variant="secondary"
            size="sm"
            @click="handleDecode"
          >
            解码
          </BaseButton>
        </div>
        <div v-if="decodedUrl" class="tool__result">
          <div class="flex-between">
            <span class="tool__result-label">解码结果</span>
            <BaseButton variant="ghost" size="sm" @click="copyToClipboard(decodedUrl)">
              复制
            </BaseButton>
          </div>
          <p class="tool__result-text">{{ decodedUrl }}</p>
        </div>
      </BaseCard>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: var(--spacing-xl);
  padding-bottom: var(--spacing-3xl);
}

.tool-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(clamp(320px, calc(400 / 1920 * 100vw), 560px), 1fr));
  gap: var(--spacing-lg);
  max-width: clamp(800px, calc(1000 / 1920 * 100vw), 1400px);
  margin: 0 auto;
}

.tool__body {
  display: flex;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}

.tool__body .input {
  flex: 1;
}

.tool__result {
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
}

.tool__result-label {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-tertiary);
  margin-bottom: var(--spacing-xs);
}

.tool__result-text {
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
  word-break: break-all;
  line-height: var(--line-height-relaxed);
  margin-top: var(--spacing-xs);
}
</style>
