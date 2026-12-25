<!-- Gene - Dec, 25, 2026: progressive WebP picture wrapper falling back seamlessly to original JPG/PNG -->
<template>
  <picture class="contents">
    <source v-if="webpSrc" :srcset="webpSrc" type="image/webp" />
    <img
      :src="src"
      :alt="alt"
      :loading="loading"
      :decoding="decoding"
      :fetchpriority="fetchpriority"
      :class="imgClass"
      @error="$emit('error', $event)"
    />
  </picture>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    imgClass?: string
    loading?: 'lazy' | 'eager'
    decoding?: 'async' | 'sync' | 'auto'
    fetchpriority?: 'high' | 'low' | 'auto'
  }>(),
  {
    imgClass: 'w-full h-full object-cover',
    loading: 'lazy',
    decoding: 'async',
    fetchpriority: 'auto'
  }
)

defineEmits<{
  (e: 'error', event: Event): void
}>()

const webpSrc = computed(() => {
  if (!props.src || !props.src.startsWith('/images/')) return ''
  if (/logo|favicon/i.test(props.src)) return ''
  if (!/\.(jpe?g|png)$/i.test(props.src)) return ''
  return props.src.replace(/\.(jpe?g|png)$/i, '.webp')
})
</script>
