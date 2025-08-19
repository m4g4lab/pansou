<template>
  <div class="min-w-512px max-w-1200px mx-auto my-0 p-8">
    <div class="text-center mb-12">
      <h1 class="docs-title">PanSou API 文档</h1>
      <p class="docs-subtitle">网盘资源搜索API服务</p>
    </div>

    <!-- API概览 -->
    <div class="api-overview">
      <div class="overview-card">
        <div class="card-icon">
          <i-lucide-search />
        </div>
        <div class="card-content">
          <h3>搜索API</h3>
          <p>强大的网盘资源搜索接口</p>
          <span class="endpoint">/api/search</span>
        </div>
      </div>
      <div class="overview-card">
        <div class="card-icon">
          <i-lucide-heart-plus />
        </div>
        <div class="card-content">
          <h3>健康检查</h3>
          <p>检查服务运行状态</p>
          <span class="endpoint">/api/health</span>
        </div>
      </div>
    </div>

    <!-- 导航选项卡 -->
    <div class="api-tabs">
      <button v-for="t in tabs" :key="t.id" class="flex items-center gap-2 px-4 py-2"
        :class="{ 'border-b-2 border-blue-500 text-blue-600': active === t.id }" @click="active = t.id">
        <span :class="t.icon" />
        {{ t.name }}
      </button>
    </div>
    <KeepAlive>
      <component :is="tabs.find(i => i.id === active)!.comp" />
    </KeepAlive>
  </div>
</template>

<script setup lang="ts">
import General from './components/General.vue'
import HealthCheck from './components/HealthCheck.vue'
import SearchApi from './components/SearchApi.vue'

// 选项卡配置
const tabs = [
  { id: 'search', name: '搜索API', icon: 'i-lucide-search', comp: SearchApi },
  { id: 'health', name: '健康检查', icon: 'i-lucide-heart-plus', comp: HealthCheck },
  { id: 'general', name: '通用说明', icon: 'i-lucide-info', comp: General }
]

// 当前激活的选项卡
const active = ref(tabs[0].id)
</script>

<style scoped>

.docs-header {
  text-align: center;
  margin-bottom: 3rem;
}

.docs-title {
  font-size: 3rem;
  font-weight: 700;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1rem;
}

.docs-subtitle {
  font-size: 1.25rem;
  color: hsl(var(--muted-foreground));
  margin: 0;
}

.api-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.overview-card {
  display: flex;
  align-items: center;
  padding: 2rem;
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 12px;
  transition: all 0.3s ease;
}

.overview-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(37, 99, 235, 0.15);
  border-color: #93c5fd;
}

.card-icon {
  font-size: 3rem;
  margin-right: 1.5rem;
}

.card-content h3 {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
  color: hsl(var(--foreground));
}

.card-content p {
  color: hsl(var(--muted-foreground));
  margin: 0 0 0.75rem 0;
}

.endpoint {
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: hsl(var(--accent-foreground));
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.875rem;
}

.api-tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
  border-bottom: 1px solid hsl(var(--border));
}
</style>