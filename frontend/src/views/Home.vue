<script setup lang="ts">
import { type SearchParams, search } from '@/api'
import type { MergedResults, SearchResponse } from '@/types'

// 搜索状态
const loading = ref(false)
const searchResults = reactive<{
    total: number
    mergedResults: MergedResults
}>({
    total: 0,
    mergedResults: {}
})

// 搜索时间
const searchTime = ref<number | undefined>(undefined)

// 后台更新状态
const isUpdating = ref(false)
const updateCount = ref(0)
const updateTimer = ref<number | null>(null)
const secondSearchTimeout = ref<number | null>(null)
const thirdSearchTimeout = ref<number | null>(null)
const lastSearchParams = ref<SearchParams | null>(null)

// 是否已经执行过搜索
const hasSearched = ref(false)
// 是否正在进行后台搜索（包括初始搜索和后续更新）
const isActivelySearching = ref(false)

// 处理搜索
const handleSearch = async (params: SearchParams) => {
    // 停止之前的更新
    stopUpdate()

    // 标记已执行搜索和正在搜索
    hasSearched.value = true
    isActivelySearching.value = true

    // 重置状态
    loading.value = true

    // 清空之前的搜索结果
    searchResults.total = 0
    searchResults.mergedResults = {}
    searchTime.value = undefined

    // 保存搜索参数
    lastSearchParams.value = { ...params }

    const startTime = Date.now()

    try {
        // 创建TG源搜索参数
        const tgParams: SearchParams = {
            ...params,
            src: 'tg'
        }

        // 创建ALL源搜索参数
        const allParams: SearchParams = {
            ...params,
            src: 'all'
        }

        // 先发起TG源搜索请求
        search(tgParams)
            .then(tgResponse => {

                if (tgResponse && tgResponse.total !== undefined) {
                    // 使用TG的搜索结果进行显示
                    updateSearchResults(tgResponse)
                    searchTime.value = Date.now() - startTime
                    // TG搜索完成后，关闭加载状态
                    loading.value = false

                    // TG搜索完成后，再发起第一次ALL源搜索
                    search(allParams)
                        .then(allResponse => {

                            // 记录第一次ALL搜索完成时间
                            const firstAllSearchCompleteTime = Date.now()

                            // 如果ALL源结果比当前结果更多，则更新显示
                            if (allResponse && allResponse.total >= searchResults.total) {
                                updateSearchResults(allResponse)
                            }

                            // 开始第二次ALL源搜索
                            startSecondAllSearch(firstAllSearchCompleteTime)
                        })
                        .catch(error => {
                            console.error('第一次ALL搜索出错:', error)

                            // 即使第一次ALL搜索失败，也继续进行第二次搜索
                            startSecondAllSearch(Date.now())
                        })
                } else {
                    console.error('TG搜索结果格式不正确:', tgResponse)
                    loading.value = false

                    // 即使TG搜索失败，也尝试ALL源搜索
                    search(allParams)
                        .then(allResponse => {

                            if (allResponse && allResponse.total !== undefined) {
                                updateSearchResults(allResponse)
                                const firstAllSearchCompleteTime = Date.now()
                                startSecondAllSearch(firstAllSearchCompleteTime)
                            }
                        })
                        .catch(error => {
                            console.error('第一次ALL搜索出错:', error)
                            isActivelySearching.value = false
                        })
                }
            })
            .catch(error => {
                console.error('TG搜索出错:', error)
                loading.value = false

                // TG搜索出错时，尝试ALL源搜索
                search(allParams)
                    .then(allResponse => {

                        if (allResponse && allResponse.total !== undefined) {
                            updateSearchResults(allResponse)
                            const firstAllSearchCompleteTime = Date.now()
                            startSecondAllSearch(firstAllSearchCompleteTime)
                        }
                    })
                    .catch(error => {
                        console.error('第一次ALL搜索出错:', error)
                        isActivelySearching.value = false
                    })
            })

        // 设置一个超时，确保即使搜索很慢，UI也不会一直处于加载状态
        setTimeout(() => {
            if (loading.value) {
                loading.value = false
            }
        }, 5000) // 5秒后如果还在加载，则关闭加载状态

    } catch (error) {
        console.error('搜索初始化出错:', error)
        loading.value = false
        isActivelySearching.value = false
    }
}

// 搜索完成处理
const handleSearchComplete = () => {
    // 只处理UI相关的状态，不影响搜索流程
}

// 更新搜索结果
const updateSearchResults = (response: SearchResponse) => {
    if (!response) return

    searchResults.total = response.total || 0

    if (response.merged_by_type) {
        searchResults.mergedResults = { ...response.merged_by_type }
    } else {
        console.warn('搜索结果中没有merged_by_type字段')
        searchResults.mergedResults = {}
    }
}

// 开始第二次ALL源搜索
const startSecondAllSearch = (firstAllSearchCompleteTime: number) => {
    if (!lastSearchParams.value) return

    isUpdating.value = true
    isActivelySearching.value = true
    updateCount.value = 1

    // 创建ALL源搜索参数
    const allParams: SearchParams = {
        ...lastSearchParams.value,
        src: 'all'
    }

    // 计算需要等待的时间，确保与第一次ALL搜索至少间隔2秒
    const currentTime = Date.now()
    const timeElapsedSinceFirstAllSearch = currentTime - firstAllSearchCompleteTime
    const delayForSecondSearch = Math.max(0, 2000 - timeElapsedSinceFirstAllSearch)

    // 执行第二次ALL搜索
    const executeSecondAllSearch = async () => {
        if (!lastSearchParams.value) {
            stopUpdate()
            return
        }

        try {
            const response = await search(allParams)

            // 更新结果
            if (response && response.total >= searchResults.total) {
                updateSearchResults(response)
            }

            // 记录第二次ALL搜索完成时间
            const secondAllSearchCompleteTime = Date.now()

            // 开始第三次ALL源搜索
            startThirdAllSearch(secondAllSearchCompleteTime)
        } catch (error) {
            console.error('第二次ALL搜索出错:', error)
            stopUpdate()
        }
    }

    // 设置定时器，在适当的时间执行第二次ALL搜索
    secondSearchTimeout.value = window.setTimeout(executeSecondAllSearch, delayForSecondSearch)
}

// 开始第三次ALL源搜索
const startThirdAllSearch = (secondAllSearchCompleteTime: number) => {
    if (!lastSearchParams.value) return

    updateCount.value = 2

    // 创建ALL源搜索参数
    const allParams: SearchParams = {
        ...lastSearchParams.value,
        src: 'all'
    }

    // 计算需要等待的时间，确保与第二次ALL搜索至少间隔3秒
    const currentTime = Date.now()
    const timeElapsedSinceSecondAllSearch = currentTime - secondAllSearchCompleteTime
    const delayForThirdSearch = Math.max(0, 3000 - timeElapsedSinceSecondAllSearch)

    // 执行第三次ALL搜索
    const executeThirdAllSearch = async () => {
        if (!lastSearchParams.value) {
            stopUpdate()
            return
        }

        try {
            const response = await search(allParams)

            // 更新结果
            if (response && response.total >= searchResults.total) {
                updateSearchResults(response)
            }
        } catch (error) {
            console.error('第三次ALL搜索出错:', error)
        } finally {
            // 完成所有搜索，停止更新
            stopUpdate()
        }
    }

    // 设置定时器，在适当的时间执行第三次ALL搜索
    thirdSearchTimeout.value = window.setTimeout(executeThirdAllSearch, delayForThirdSearch)
}

// 停止后台更新
const stopUpdate = () => {
    // 清除所有定时器
    if (updateTimer.value) {
        clearInterval(updateTimer.value)
        updateTimer.value = null
    }

    if (secondSearchTimeout.value) {
        clearTimeout(secondSearchTimeout.value)
        secondSearchTimeout.value = null
    }

    if (thirdSearchTimeout.value) {
        clearTimeout(thirdSearchTimeout.value)
        thirdSearchTimeout.value = null
    }

    // 标记搜索已结束
    isUpdating.value = false
    isActivelySearching.value = false
}


// 组件卸载时清除定时器
onMounted(() => {
    // App组件已挂载
})

onUnmounted(() => {
    // 确保在组件卸载时清理所有定时器
    stopUpdate()
})
</script>

<template>
    <div class="min-h-screen min-w-512px max-w-1200px mx-auto bg-background text-foreground transition-colors duration-300 flex flex-col">
        <!-- 主要内容区域 -->
        <main class="w-full mx-auto px-4 py-8 flex-1">
            <!-- 搜索页面 -->
            <div class="w-full">
                <!-- 搜索表单 -->
                <div class="mb-6">
                    <SearchForm @search="handleSearch" @search-complete="handleSearchComplete" />
                </div>

                <!-- 搜索统计 -->
                <div v-if="hasSearched || loading" class="mb-6">
                    <SearchStats :total="searchResults.total || 0" :mergedResults="searchResults.mergedResults || {}"
                        :loading="loading" :searchTime="searchTime" :isUpdating="isUpdating"
                        :updateCount="updateCount" />
                </div>

                <!-- 加载状态 -->
                <div v-if="loading" class="card p-6">
                    <div class="space-y-3">
                        <div class="h-4 bg-muted rounded animate-pulse"></div>
                        <div class="h-4 bg-muted rounded animate-pulse w-3/4"></div>
                        <div class="h-4 bg-muted rounded animate-pulse w-1/2"></div>
                        <div class="h-4 bg-muted rounded animate-pulse w-2/3"></div>
                        <div class="h-4 bg-muted rounded animate-pulse"></div>
                    </div>
                </div>

                <!-- 搜索结果 -->
                <div v-else>
                    <ResultTabs :mergedResults="searchResults.mergedResults || {}" :loading="loading"
                        :hasSearched="hasSearched" :isActivelySearching="isActivelySearching" />
                </div>
            </div>

        </main>
    </div>
</template>
