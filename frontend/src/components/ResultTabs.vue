<script setup lang="ts">
import type { MergedResultItem, MergedResults } from '@/types'
import { getDiskTypeName } from '@/utils/diskTypes'

const props = defineProps<{
  mergedResults: MergedResults
  loading: boolean
  hasSearched: boolean
  isActivelySearching: boolean
}>()

// 当前激活的标签
const activeTab = ref('')
// 当前标签页的数据
const currentTabData = ref<MergedResultItem[]>([])
// 虚拟列表显示的数据
const visibleItems = ref<MergedResultItem[]>([])
// 每次加载的数量
const PAGE_SIZE = 20
// 当前加载的页码
const currentPage = ref(1)

// 计算所有可用的网盘类型
const diskTypes = computed(() => {
  return Object.keys(props.mergedResults || {}).sort()
})

// 判断是否有搜索结果
const hasResults = computed(() => {
  return diskTypes.value.length > 0
})

// 判断是否显示空状态（无结果且已完成搜索）
const showEmptyState = computed(() => {
  return !hasResults.value && props.hasSearched && !props.isActivelySearching
})

// 判断是否显示搜索中状态（无结果但正在搜索）
const showSearchingState = computed(() => {
  return !hasResults.value && props.hasSearched && props.isActivelySearching
})

// 判断是否显示初始状态（未搜索）
const showInitialState = computed(() => {
  return !hasResults.value && !props.hasSearched
})

// 监听结果变化，智能选择标签
watch(
  () => props.mergedResults,
  (newVal) => {
    if (newVal && Object.keys(newVal).length > 0) {
      nextTick(() => {
        // 如果当前没有选中标签，或者当前选中的标签在新数据中不存在，则选择第一个标签
        const availableTypes = Object.keys(newVal)
        if (!activeTab.value || !availableTypes.includes(activeTab.value)) {
          activeTab.value = availableTypes[0] || ''
        }
        updateCurrentTabData()
      })
    } else {
      // 当没有结果时，清空当前数据
      activeTab.value = ''
      currentTabData.value = []
      visibleItems.value = []
    }
  },
  { immediate: true, deep: true }
)

// 监听标签页切换
watch(
  () => activeTab.value,
  () => {
    currentPage.value = 1
    updateCurrentTabData()
  }
)

// 更新当前标签页数据
const updateCurrentTabData = () => {
  if (!activeTab.value || !props.mergedResults[activeTab.value]) {
    currentTabData.value = []
    visibleItems.value = []
    return
  }

  currentTabData.value = props.mergedResults[activeTab.value] || []
  loadMoreItems()
}

// 加载更多数据
const loadMoreItems = () => {
  const start = 0
  const end = currentPage.value * PAGE_SIZE
  visibleItems.value = currentTabData.value.slice(start, end)
}

// 处理滚动加载更多
const handleScroll = (e: Event) => {
  const target = e.target as HTMLElement
  const scrollBottom = target.scrollHeight - target.scrollTop - target.clientHeight

  // 当滚动到底部100px时，加载更多数据
  if (scrollBottom < 100 && visibleItems.value.length < currentTabData.value.length) {
    currentPage.value++
    loadMoreItems()
  }
}

// 打开链接
const openLink = (url: string) => {
  window.open(url, '_blank')
}

// 仅复制密码
const copyPassword = (password: string, event: Event) => {
  // 阻止事件冒泡，避免触发父元素的点击事件
  event.stopPropagation()

  const target = event.target as HTMLElement
  const passwordElement = target.closest('.result-password') as HTMLElement

  navigator.clipboard.writeText(password)
    .then(() => {
      // 在密码位置显示复制成功提示
      if (passwordElement) {
        const originalHTML = passwordElement.innerHTML
        passwordElement.innerHTML = `<span class="copy-success">复制成功</span>`
        passwordElement.classList.add('copied')

        // 2秒后恢复原始内容
        setTimeout(() => {
          passwordElement.innerHTML = originalHTML
          passwordElement.classList.remove('copied')
        }, 2000)
      }
    })
    .catch(() => {
      // 复制失败时显示提示
      if (passwordElement) {
        const originalHTML = passwordElement.innerHTML
        passwordElement.innerHTML = `<span class="copy-error">复制失败</span>`
        passwordElement.classList.add('copy-failed')

        // 2秒后恢复原始内容
        setTimeout(() => {
          passwordElement.innerHTML = originalHTML
          passwordElement.classList.remove('copy-failed')
        }, 2000)
      }
    })
}

// 格式化日期时间
const formatDateTime = (dateTimeStr?: string) => {
  if (!dateTimeStr) {return ''}

  try {
    const date = new Date(dateTimeStr)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    })
  } catch (e) {
    return dateTimeStr
  }
}

// 获取网盘类型中文名称
const getDiskName = (type: string) => {
  return getDiskTypeName(type)
}

</script>

<template>
  <div class="w-full">
    <!-- 初始状态 -->
    <div v-if="showInitialState"
      class="flex flex-col items-center justify-center p-12 px-4 text-center bg-white rounded-lg shadow-sm">
      <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i-lucide-search />
      </div>
      <p class="text-lg font-medium text-gray-600 mb-2">输入关键词开始搜索</p>
    </div>

    <!-- 搜索中状态 -->
    <div v-else-if="showSearchingState"
      class="flex flex-col items-center justify-center p-12 px-4 text-center bg-white rounded-lg shadow-sm">
      <div class="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center mb-4">
        <div class="w-8 h-8 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
      <p class="text-lg font-medium text-gray-600 mb-2">正在搜索资源中...</p>
      <p class="text-sm text-gray-500">资源搜索可能需要一些时间，请耐心等待</p>
    </div>

    <!-- 搜索无结果状态 -->
    <div v-else-if="showEmptyState"
      class="flex flex-col items-center justify-center p-12 px-4 text-center bg-white rounded-lg shadow-sm">
      <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i-hugeicons-sad-01 />
      </div>
      <p class="text-lg font-medium text-gray-600 mb-2">未找到相关资源</p>
      <p class="text-sm text-gray-500">请尝试其他关键词</p>
    </div>

    <!-- 搜索结果 -->
    <div v-else-if="hasResults" class="bg-white rounded-lg shadow-sm overflow-hidden">
      <!-- 标签页 -->
      <div class="flex overflow-x-auto border-b border-gray-200 bg-gray-50 px-4">
        <button v-for="type in diskTypes" :key="type" class="tab-button" :class="{ active: activeTab === type }"
          @click="activeTab = type">
          {{ getDiskName(type) }} ({{ mergedResults[type]?.length || 0 }})
        </button>
      </div>

      <!-- 内容区域 -->
      <div class="min-h-[300px]">
        <div v-if="!currentTabData.length" class="px-4 py-12 text-center text-gray-500">
          <p>暂无数据</p>
        </div>

        <div v-else class="max-h-[600px] overflow-y-auto p-4 md:max-h-[500px] md:p-2" @scroll="handleScroll">
          <div v-for="(item, index) in visibleItems" :key="index"
            class="p-3 border-b border-gray-100 transition-colors duration-200 ease-in-out hover:bg-gray-50 md:px-2 md:py-3">
            <div
              class="flex flex-col items-start justify-between w-full flex-wrap gap-x-4 gap-y-1 md:flex-row md:items-center md:justify-between">
              <div class="text-[0.95rem] font-medium text-gray-900 truncate flex-1" :title="item.note">
                {{ item.note }}
              </div>
              <div v-if="item.source || item.datetime" class="flex items-center flex-shrink-0">
                <span v-if="item.source"
                  class="text-xs text-blue-500 font-medium bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200 md:text-[0.6875rem] md:px-1 md:py-[0.125rem]">
                  {{ item.source }}
                </span>
                <span v-if="item.source && item.datetime" class="text-xs text-gray-400 mx-1.5">
                  ·
                </span>
                <span v-if="item.datetime" class="text-xs text-gray-500">
                  {{ formatDateTime(item.datetime) }}
                </span>
              </div>
            </div>

            <!-- 第二行：链接和提取码 -->
            <div class="flex justify-between items-center space-y-2">
              <div class="text-sm text-blue-500 truncate cursor-pointer flex-1 hover:underline"
                @click="openLink(item.url)">{{ item.url }}</div>
              <div v-if="item.password" class="result-password" @click="copyPassword(item.password, $event)">
                提取码: <span class="text-emerald-500 font-medium">{{ item.password }}</span>
              </div>
            </div>
          </div>

          <div v-if="visibleItems.length < currentTabData.length"
            class="flex items-center justify-center gap-2 p-4 text-gray-500 text-sm">
            <div class="w-4 h-4 border-2 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
            <span>加载更多...</span>
          </div>
        </div>
      </div>

      <!-- 持续搜索提示 -->
      <div v-if="isActivelySearching"
        class="flex items-center justify-center gap-2 px-3 py-3 bg-sky-50 text-blue-500 text-sm border-t border-gray-200">
        <div class="w-4 h-4 border-2 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
        <span>正在持续搜索更多资源...</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tab-button {
  padding: 0.75rem 1rem;
  white-space: nowrap;
  font-size: 0.875rem;
  color: #4b5563;
  background: transparent;
  border: none;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
}

.tab-button:hover {
  color: #3b82f6;
}

.tab-button.active {
  color: #3b82f6;
  font-weight: 500;
}

.tab-button.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #3b82f6;
}

/* 桌面端：数据来源与标题同行 */
.result-meta.desktop-only {
  display: flex;
  align-items: center;
  margin-left: 0.75rem;
  white-space: nowrap;
  flex-shrink: 0;
}

/* 移动端：数据来源单独一行 */
.result-meta.mobile-only {
  display: none;
  align-items: center;
  margin-top: 0.375rem;
  margin-bottom: 0.25rem;
}

/* 响应式显示控制 */
@media (max-width: 768px) {
  .desktop-only {
    display: none !important
  }

  .mobile-only {
    display: flex !important
  }
}

.result-password {
  font-size: 0.75rem;
  color: #6b7280;
  margin-left: 0.75rem;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s ease;
}

.result-password:hover {
  color: #4b5563;
}

.result-password.copied {
  color: #10b981;
  background-color: #ecfdf5;
  padding: 0.25rem 0.5rem;
  border-radius: 0.375rem;
}

.result-password.copy-failed {
  color: #ef4444;
  background-color: #fef2f2;
  padding: 0.25rem 0.5rem;
  border-radius: 0.375rem;
}

.copy-success {
  color: #10b981;
  font-weight: 500;
}

.copy-error {
  color: #ef4444;
  font-weight: 500;
}


@keyframes spin {
  to {
    transform: rotate(360deg)
  }
}

@media (max-width: 768px) {
  .tab-button {
    padding: 0.5rem 0.75rem;
    font-size: 0.75rem;
  }
}
</style>