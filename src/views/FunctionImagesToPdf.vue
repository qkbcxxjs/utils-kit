<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'

const selectedFiles = ref<File[]>([])
const isDragging = ref(false)

function onFileChange(e: Event) {
  const input = e.target as HTMLInputElement
  if (input.files) {
    selectedFiles.value = Array.from(input.files)
  }
}

function onDragOver(e: DragEvent) {
  e.preventDefault()
  isDragging.value = true
}

function onDragLeave() {
  isDragging.value = false
}

function onDrop(e: DragEvent) {
  e.preventDefault()
  isDragging.value = false
  if (e.dataTransfer?.files) {
    selectedFiles.value = Array.from(e.dataTransfer.files)
  }
}

function clearFiles() {
  selectedFiles.value = []
}

function removeFile(index: number) {
  selectedFiles.value.splice(index, 1)
}
</script>

<template>
  <div class="page container">
    <h1 class="section-title">图片转 PDF</h1>
    <p class="section-subtitle">
      上传多张图片，合并生成一个 PDF 文件
    </p>

    <!-- 上传区域 -->
    <BaseCard class="upload-card">
      <div
        class="upload-zone"
        :class="{ 'upload-zone--dragging': isDragging }"
        @dragover="onDragOver"
        @dragleave="onDragLeave"
        @drop="onDrop"
      >
        <div class="upload-zone__icon">📁</div>
        <p class="upload-zone__text">拖拽图片到此处，或点击下方按钮选择文件</p>
        <p class="upload-zone__hint">支持 JPG、PNG、WebP 格式</p>
        <label class="btn btn-primary upload-zone__btn">
          选择图片
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            hidden
            @change="onFileChange"
          />
        </label>
      </div>
    </BaseCard>

    <!-- 文件列表 -->
    <div v-if="selectedFiles.length > 0" class="file-list">
      <div class="file-list__header flex-between">
        <h3 class="file-list__title">
          已选择 {{ selectedFiles.length }} 个文件
        </h3>
        <BaseButton variant="ghost" size="sm" @click="clearFiles">
          清空
        </BaseButton>
      </div>

      <div class="file-list__items">
        <div
          v-for="(file, index) in selectedFiles"
          :key="file.name + file.lastModified"
          class="file-list__item flex-between"
        >
          <span class="file-list__item-name text-truncate">{{ file.name }}</span>
          <span class="file-list__item-size">{{ (file.size / 1024).toFixed(1) }} KB</span>
          <button class="file-list__item-remove" @click="removeFile(index)">✕</button>
        </div>
      </div>

      <div class="file-list__actions">
        <BaseButton>
          生成 PDF
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding-top: var(--spacing-xl);
  padding-bottom: var(--spacing-3xl);
}

/* ---- 上传区域 ---- */
.upload-card {
  max-width: clamp(560px, calc(640 / 1920 * 100vw), 900px);
  margin: 0 auto var(--spacing-xl);
}

.upload-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--spacing-2xl) var(--spacing-lg);
  border: calc(var(--border-width-base) * 1px) dashed var(--color-border);
  border-radius: var(--radius-lg);
  transition:
    border-color var(--transition-fast),
    background-color var(--transition-fast);
}

.upload-zone--dragging {
  border-color: var(--color-primary);
  background-color: var(--color-primary-light);
}

.upload-zone__icon {
  font-size: clamp(36px, calc(48 / 1920 * 100vw), 64px);
  margin-bottom: var(--spacing-md);
}

.upload-zone__text {
  font-size: var(--font-size-base);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-xs);
}

.upload-zone__hint {
  font-size: var(--font-size-sm);
  color: var(--color-text-tertiary);
  margin-bottom: var(--spacing-lg);
}

.upload-zone__btn {
  cursor: pointer;
}

/* ---- 文件列表 ---- */
.file-list {
  max-width: clamp(560px, calc(640 / 1920 * 100vw), 900px);
  margin: 0 auto;
}

.file-list__header {
  margin-bottom: var(--spacing-sm);
}

.file-list__title {
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
}

.file-list__items {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-lg);
}

.file-list__item {
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  gap: var(--spacing-sm);
}

.file-list__item-name {
  flex: 1;
  font-size: var(--font-size-sm);
}

.file-list__item-size {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  white-space: nowrap;
}

.file-list__item-remove {
  padding: 2px var(--spacing-xs);
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  border-radius: var(--radius-sm);
  transition: color var(--transition-fast);
}
.file-list__item-remove:hover {
  color: var(--color-error);
}

.file-list__actions {
  text-align: center;
}
</style>
