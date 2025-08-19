<script setup lang="ts">
import type { SearchParams } from '@/api'

const keyword = ref('')
const loading = ref(false)

const emit = defineEmits<{
  (e: 'search', params: SearchParams): void
  (e: 'searchComplete'): void
}>()

const handleSearch = () => {
  if (!keyword.value.trim()) {
    return
  }
  
  loading.value = true
  
  const params: SearchParams = {
    kw: keyword.value,
    res: 'merge',
    src: 'all'
  }
  
  emit('search', params)
  
  // 2秒后重置loading状态
  setTimeout(() => {
    loading.value = false
    // 不再触发searchComplete事件
  }, 2000)
}
</script>

<template>
  <div class="w-full max-w-568px mx-auto">
    <div class="relative w-full">
      <div class="relative flex flex-row items-center w-full">
        <div class="relative w-full">
          <input
            v-model="keyword"
            type="text"
            placeholder="搜索资源、电影、音乐、软件..."
            :disabled="loading"
            @keydown.enter="handleSearch"
            class="flex h-10 outline-none focus:outline-none rounded-md border bg-background px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 w-full text-center pr-12 transition-all duration-300 border-primary/20 hover:border-primary/40 shadow-sm hover:shadow-md focus-visible:shadow-lg focus-visible:ring-primary/30 focus-visible:ring-offset-0 focus-visible:border-primary/60"
          />
          <button
            type="button"
            @click="handleSearch"
            :disabled="loading || !keyword.trim()"
            class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 w-10 absolute right-0 top-0 h-full rounded-l-none transition-all duration-300 border-0 hover:border hover:border-l-0 hover:border-primary/40 hover:bg-primary hover:text-primary-foreground hover:scale-[1.03]"
          >
            <i-lucide-loader v-if="loading" />
            <i-lucide-send v-else />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
