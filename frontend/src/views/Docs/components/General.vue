<template>
    <div class="api-section">
        <div class="api-header">
            <h2 class="api-title"><i-lucide-book-open-text /> 通用说明</h2>
        </div>

        <div class="api-content">
            <div class="general-info">
                <div class="info-card">
                    <div class="flex items-center mb-5 gap-1">
                        <i-hugeicons-cloud class="text-4xl text-indigo-500" />
                        <h3>支持的网盘类型</h3>
                    </div>
                    <div class="cloud-types">
                        <span v-for="type in cloudTypes" :key="type.id" class="cloud-tag">
                            <span class="cloud-icon">{{ type.icon }}</span>
                            {{ type.name }}
                            <code>{{ type.id }}</code>
                        </span>
                    </div>
                </div>

                <div class="info-card">
                    <div class="flex items-center mb-5 gap-1">
                        <i-hugeicons-flash class="text-4xl" />
                        <h3>性能特性</h3>
                    </div>
                    <ul class="feature-list">
                        <li class="flex items-center gap-1"><i-hugeicons-rocket /> 高性能并发搜索，支持同时搜索多个TG频道和插件</li>
                        <li class="flex items-center gap-1"><i-hugeicons-brain /> 智能排序算法，基于插件等级、时间新鲜度和关键词匹配</li>
                        <li class="flex items-center gap-1"><i-hugeicons-layers-01 /> 分片缓存机制，内存+磁盘双重缓存提升响应速度</li>
                        <li class="flex items-center gap-1"><i-hugeicons-puzzle /> 异步插件系统，"尽快响应，持续处理"的搜索模式</li>
                        <li class="flex items-center gap-1"><i-hugeicons-resources-add /> 自动网盘类型识别和分类展示</li>
                    </ul>
                </div>

                <div class="info-card">
                    <div class="flex items-center mb-5 gap-1">
                        <i-hugeicons-alert-02 class="text-4xl" />
                        <h3>错误处理 </h3>
                    </div>
                    <div class="error-codes">
                        <div class="error-item">
                            <span class="error-code">400</span>
                            <span>参数错误 - 关键词不能为空或参数格式错误</span>
                        </div>
                        <div class="error-item">
                            <span class="error-code">500</span>
                            <span>服务器错误 - 服务内部错误</span>
                        </div>
                        <div class="error-item">
                            <span class="error-code">429</span>
                            <span>请求过频 - 超过限流阈值</span>
                        </div>
                    </div>
                </div>

                <div class="info-card">
                    <div class="flex items-center mb-5 gap-1">
                        <i-hugeicons-idea-01 class="text-4xl" />
                        <h3>使用建议</h3>
                    </div>
                    <div class="tips">
                        <div class="tip-item">
                            <i-hugeicons-target-02 class="tip-icon" />
                            <div>
                                <strong>关键词优化：</strong>使用准确的关键词能获得更好的搜索结果
                            </div>
                        </div>
                        <div class="tip-item">
                            <i-hugeicons-flash class="tip-icon" />
                            <div>
                                <strong>缓存利用：</strong>相同搜索会使用缓存，设置refresh=true可强制获取最新数据
                            </div>
                        </div>
                        <div class="tip-item">
                            <i-hugeicons-refresh class="tip-icon" />
                            <div>
                                <strong>异步模式：</strong>插件搜索采用异步模式，可能会有延迟返回更多结果
                            </div>
                        </div>
                        <div class="tip-item">
                            <i-hugeicons-dashboard-circle-edit class="tip-icon" />
                            <div>
                                <strong>参数调优：</strong>根据需要调整并发数、网盘类型等参数优化搜索效果
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
// 网盘类型配置
const cloudTypes = [
  { id: 'baidu', name: '百度网盘', icon: '🔵' },
  { id: 'aliyun', name: '阿里云盘', icon: '🟠' },
  { id: 'quark', name: '夸克网盘', icon: '🟡' },
  { id: 'tianyi', name: '天翼云盘', icon: '🔴' },
  { id: 'uc', name: 'UC网盘', icon: '🟢' },
  { id: 'mobile', name: '移动云盘', icon: '🔵' },
  { id: '115', name: '115网盘', icon: '🟣' },
  { id: 'pikpak', name: 'PikPak', icon: '🌈' },
  { id: 'xunlei', name: '迅雷网盘', icon: '⚡' },
  { id: '123', name: '123网盘', icon: '🎯' },
  { id: 'magnet', name: '磁力链接', icon: '🧲' },
  { id: 'ed2k', name: '电驴链接', icon: '🔗' }
]

</script>

<style scoped>
.api-section {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--border));
  border-radius: 12px;
  overflow: hidden;
}

.api-header {
  padding: 2rem;
  border-bottom: 1px solid hsl(var(--border));
}

.api-title {
  font-size: 2rem;
  font-weight: 600;
  margin: 0 0 1rem 0;
  color: hsl(var(--foreground));
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.api-content {
  padding: 2rem;
}
/* 通用说明页面样式 */
.general-info {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.info-card {
  background: hsl(var(--background));
  padding: 2rem;
  border: 1px solid hsl(var(--border));
  border-radius: 8px;
}

.info-card h3 {
  /* margin: 0 0 1.5rem 0 */
  font-size: 1.5rem;
  font-weight: 600;
  color: hsl(var(--foreground));
}

.cloud-types {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.cloud-tag {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 0.875rem;
  transition: all 0.2s ease;
}

.cloud-tag:hover {
  background: #e2e8f0;
  border-color: #cbd5e1;
}

.cloud-icon {
  font-size: 1rem;
}

.cloud-tag code {
  background: hsl(var(--background));
  padding: 0.125rem 0.375rem;
  border-radius: 4px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 0.75rem;
}

.feature-list {
  margin: 0;
  padding-left: 1.5rem;
  color: #64748b;
  line-height: 1.8;
}

.feature-list li {
  margin-bottom: 0.75rem;
  line-height: 1.6;
}

.error-codes {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.error-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.error-item:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}

.error-code {
  background: #dc2626;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-weight: 600;
  font-family: 'Monaco', 'Menlo', monospace;
  min-width: 50px;
  text-align: center;
  border: 1px solid #991b1b;
}

.tips {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.tip-item {
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-items: center;
}

.tip-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
  margin-top: 0.125rem;
}

.tip-item strong {
  color: #1d4ed8;
  font-weight: 600;
}
</style>