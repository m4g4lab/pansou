<template>
    <!-- 健康检查API文档 -->
    <div class="api-section">
        <div class="api-header">
            <h2 class="api-title"><i-lucide-heart-plus /> 健康检查API</h2>
            <div class="api-methods">
                <span class="method-badge get">GET</span>
                <span class="endpoint-url">/api/health</span>
            </div>
        </div>

        <div class="api-content">
            <!-- 接口说明 -->
            <div class="desc-section">
                <h3 class="section-title"><i-lucide-info /> 接口说明</h3>
                <p class="api-description">检查API服务是否正常运行，返回服务状态、可用频道列表和插件信息。</p>
            </div>

            <!-- 在线调试 -->
            <div class="debug-section">
                <h3 class="section-title"><i-lucide-hammer /> 在线调试</h3>
                <div class="debug-form">
                    <div class="form-actions">
                        <button @click="testHealthAPI" class="test-button" :disabled="healthLoading">
                            <i-lucide-loader v-if="healthLoading" class="button-icon" />
                            <i-lucide-send v-else class="button-icon" />
                            {{ healthLoading ? '请求中...' : '发送请求' }}
                        </button>
                    </div>
                </div>

                <!-- 请求预览 -->
                <div class="request-preview">
                    <h4>请求预览:</h4>
                    <div class="code-block">
                        <pre><code>GET /api/health</code></pre>
                        <button @click="copyToClipboard('GET /api/health')" class="copy-btn"><i-lucide-copy /></button>
                    </div>
                </div>

                <!-- 响应结果 -->
                <div v-if="healthResponse" class="response-section">
                    <h4>响应结果:</h4>
                    <div class="response-status" :class="healthResponse.success ? 'success' : 'error'">
                        <span class="status-icon">{{ healthResponse.success ? '✅' : '❌' }}</span>
                        <span>{{ healthResponse.success ? '请求成功' : '请求失败' }}</span>
                        <span class="status-code">{{ healthResponse.status }}</span>
                    </div>
                    <div class="code-block response-body">
                        <pre><code>{{ JSON.stringify(healthResponse.data, null, 2) }}</code></pre>
                        <button @click="copyToClipboard(JSON.stringify(healthResponse.data, null, 2))"
                            class="copy-btn">📋</button>
                    </div>
                </div>

            </div>

            <!-- 响应字段说明 -->
            <div class="response-fields">
                <h3 class="section-title"><i-lucide-egg /> 响应字段</h3>
                <div class="params-table">
                    <div class="param-header">
                        <span>字段名</span>
                        <span>类型</span>
                        <span>描述</span>
                    </div>
                    <div class="param-row" v-for="field in healthResponseFields" :key="field.name">
                        <span class="param-name">{{ field.name }}</span>
                        <span class="param-type">{{ field.type }}</span>
                        <span class="param-desc">{{ field.description }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import axios from 'axios'

// 健康检查响应字段
const healthResponseFields = [
    { name: 'status', type: 'string', description: '服务状态，"ok"表示正常' },
    { name: 'plugins_enabled', type: 'boolean', description: '插件是否启用' },
    { name: 'plugin_count', type: 'number', description: '可用插件数量' },
    { name: 'plugins', type: 'string[]', description: '可用插件列表' },
    { name: 'channels', type: 'string[]', description: '配置的频道列表' }
]

const healthLoading = ref(false)

const healthResponse = ref<any>(null)


// 测试健康检查API
const testHealthAPI = async () => {
    healthLoading.value = true
    healthResponse.value = null

    try {
        const response = await axios.get('/api/health')
        healthResponse.value = {
            success: true,
            status: response.status,
            data: response.data
        }
    } catch (error: any) {
        healthResponse.value = {
            success: false,
            status: error.response?.status || 0,
            data: error.response?.data || { message: error.message }
        }
    } finally {
        healthLoading.value = false
    }
}

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    // 创建临时的成功提示
    const toast = document.createElement('div')
    toast.textContent = '✅ 已复制到剪贴板!'
    toast.style.cssText = `
      position: fixed
      top: 20px
      right: 20px
      background: #059669
      color: white
      padding: 12px 20px
      border-radius: 8px
      z-index: 10000
      font-size: 14px
      font-weight: 500
      box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3)
      animation: slideIn 0.3s ease-out
    `

    // 添加CSS动画
    if (!document.querySelector('#toast-styles')) {
      const style = document.createElement('style')
      style.id = 'toast-styles'
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%) opacity: 0 }
          to { transform: translateX(0) opacity: 1 }
        }
        @keyframes slideOut {
          from { transform: translateX(0) opacity: 1 }
          to { transform: translateX(100%) opacity: 0 }
        }
      `
      document.head.appendChild(style)
    }

    document.body.appendChild(toast)

    // 3秒后移除
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease-out'
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast)
        }
      }, 300)
    }, 3000)
  } catch (err) {
    console.error('复制失败:', err)
    alert('复制失败，请手动复制')
  }
}

</script>

<style scoped>
.api-docs {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
}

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

.tab-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 1.5rem;
    background: none;
    border: none;
    border-bottom: 2px solid transparent;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 500;
    color: hsl(var(--muted-foreground));
    transition: all 0.2s ease;
}

.tab-button:hover {
    color: hsl(var(--foreground));
}

.tab-button.tab-active {
    color: #2563eb;
    border-bottom-color: #2563eb;
    background: rgba(37, 99, 235, 0.05);
}

.tab-icon {
    font-size: 1.25rem;
}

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

.api-methods {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
}

.method-badge {
    padding: 0.5rem 1rem;
    border-radius: 6px;
    font-weight: 600;
    font-size: 0.875rem;
    text-transform: uppercase;
}

.method-badge.post {
    background: #059669;
    color: white;
    border: 1px solid #065f46;
}

.method-badge.get {
    background: #2563eb;
    color: white;
    border: 1px solid #1e40af;
}

.endpoint-url {
    font-family: 'Monaco', 'Menlo', monospace;
    background: hsl(var(--background));
    padding: 0.5rem 1rem;
    border-radius: 6px;
    border: 1px solid hsl(var(--border));
}

.api-content {
    padding: 2rem;
}

.section-title {
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0 0 1.5rem 0;
    color: hsl(var(--foreground));
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.params-section {
    margin-bottom: 3rem;
}

.params-table {
    background: hsl(var(--background));
    border: 1px solid hsl(var(--border));
    border-radius: 8px;
    overflow: hidden;
}

.param-header {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 2fr;
    gap: 1rem;
    padding: 1rem;
    font-weight: 600;
    border-bottom: 1px solid hsl(var(--border));
}

.param-row {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 2fr;
    gap: 1rem;
    padding: 1rem;
    border-bottom: 1px solid hsl(var(--border));
    align-items: center;
}

.param-row:last-child {
    border-bottom: none;
}

.param-name {
    font-family: 'Monaco', 'Menlo', monospace;
    font-weight: 600;
    color: #1d4ed8;
}

.param-type {
    font-family: 'Monaco', 'Menlo', monospace;
    color: hsl(var(--muted-foreground));
    font-size: 0.875rem;
}

.param-required.required {
    color: #ef4444;
    font-weight: 600;
}

.param-desc {
    color: hsl(var(--muted-foreground));
}

.debug-section {
    margin-bottom: 3rem;
}

.debug-form {
    background: hsl(var(--background));
    padding: 2rem;
    border: 1px solid hsl(var(--border));
    border-radius: 8px;
    margin-bottom: 2rem;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: hsl(var(--foreground));
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
}

.form-input,
.form-select,
.form-textarea {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid hsl(var(--border));
    border-radius: 6px;
    background: hsl(var(--background));
    color: hsl(var(--foreground));
    font-size: 1rem;
    transition: border-color 0.2s ease;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
}

.form-textarea {
    min-height: 100px;
    resize: vertical;
    font-family: 'Monaco', 'Menlo', monospace;
}

.form-checkbox {
    transform: scale(1.2);
}

.form-actions {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
}

.test-button,
.clear-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
}

.test-button {
    background: #2563eb;
    color: white;
    border: 1px solid #1d4ed8;
}

.test-button:hover:not(:disabled) {
    background: #2563eb;
    transform: translateY(-1px);
    box-shadow: 0 4px 8px rgba(29, 78, 216, 0.3);
}

.test-button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.clear-button {
    background: hsl(var(--secondary));
    color: hsl(var(--secondary-foreground));
}

.clear-button:hover {
    background: hsl(var(--secondary) / 0.8);
}

.button-icon {
    font-size: 1.125rem;
}

.request-preview,
.response-section {
    margin-bottom: 2rem;
}

.request-preview h4,
.response-section h4 {
    margin: 0 0 1rem 0;
    font-weight: 600;
    color: hsl(var(--foreground));
}

.code-block {
    position: relative;
    background: hsl(var(--background));
    border: 1px solid hsl(var(--border));
    border-radius: 8px;
    overflow: hidden;
}

.code-block pre {
    margin: 0;
    padding: 1.5rem;
    overflow-x: auto;
}

.code-block code {
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 0.875rem;
    line-height: 1.5;
    color: hsl(var(--foreground));
}

.copy-btn {
    position: absolute;
    top: 1rem;
    right: 1rem;
    border: 1px solid hsl(var(--border));
    border-radius: 4px;
    padding: 0.5rem;
    cursor: pointer;
    font-size: 0.875rem;
    transition: all 0.2s ease;
}

.copy-btn:hover {
    background: hsl(var(--accent) / 0.8);
}

.response-section {
    border-top: 1px solid hsl(var(--border));
    padding-top: 2rem;
}

.response-status {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem;
    border-radius: 6px;
    margin-bottom: 1rem;
    font-weight: 600;
}

.response-status.success {
    background: #dcfdf7;
    color: #065f46;
    border: 1px solid #059669;
}

.response-status.error {
    background: #fef2f2;
    color: #991b1b;
    border: 1px solid #dc2626;
}

.status-icon {
    font-size: 1.25rem;
}

.status-code {
    background: hsl(var(--background));
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-family: 'Monaco', 'Menlo', monospace;
    font-size: 0.875rem;
    margin-left: auto;
}

.response-body {
    max-height: 500px;
    overflow-y: auto;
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

.desc-section {
    margin-bottom: 3rem;
}

.api-description {
    font-size: 1.125rem;
    line-height: 1.6;
    color: hsl(var(--muted-foreground));
    margin: 0;
}

.response-fields {
    margin-bottom: 3rem;
}

.field-notes {
    margin-top: 2rem;
    padding: 1.5rem;
    background: hsl(var(--background));
    border: 1px solid hsl(var(--border));
    border-radius: 8px;
}

.field-notes h4 {
    margin: 0 0 1rem 0;
    font-size: 1.125rem;
    font-weight: 600;
    color: hsl(var(--foreground));
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.notes-list {
    margin: 0;
    padding-left: 1.5rem;
    color: hsl(var(--muted-foreground));
    line-height: 1.7;
}

.notes-list li {
    margin-bottom: 0.75rem;
    line-height: 1.6;
}

.notes-list strong {
    color: #1d4ed8;
    font-weight: 600;
}

/* 响应字段表格样式 */
.response-header {
    grid-template-columns: 1.5fr 1fr 2fr !important;
}

.response-row {
    grid-template-columns: 1.5fr 1fr 2fr !important;
}

/* 条件字段样式 */
.conditional-field {
    position: relative;
    transition: all 0.3s ease;
}

.conditional-field label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
}

.field-status {
    font-size: 0.75rem;
    color: #2563eb;
    background: rgba(37, 99, 235, 0.1);
    padding: 0.125rem 0.5rem;
    border-radius: 12px;
    border: 1px solid #93c5fd;
    font-weight: 500;
}

.hint-icon {
    font-size: 0.875rem;
    opacity: 0.8;
}

.hint-text {
    font-size: 0.75rem;
    color: #64748b;
    font-style: italic;
}

.conditional-field .form-input {
    border-left: 3px solid #2563eb;
    transition: all 0.2s ease;
}

.conditional-field .form-input:focus {
    border-left-color: #1d4ed8;
    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
}

/* 进入和退出动画 */
.conditional-field {
    animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* 响应式设计 */
@media (max-width: 768px) {
    .api-docs {
        padding: 1rem;
    }

    .docs-title {
        font-size: 2rem;
    }

    .param-header,

    .param-row {
        grid-template-columns: 1fr;
        gap: 0.5rem;
    }

    .param-header span,

    .param-row span {
        padding: 0.25rem 0;
    }

    .response-header,

    .response-row {
        grid-template-columns: 1fr !important;
    }

    .form-row {
        grid-template-columns: 1fr;
        gap: 1rem;
    }

    .form-actions {
        flex-direction: column;
    }

    .cloud-types {
        gap: 0.5rem;
    }

    .cloud-tag {
        font-size: 0.8rem;
        padding: 0.375rem 0.75rem;
    }

    .hint-text {
        font-size: 0.7rem;
    }

    .field-status {
        font-size: 0.7rem;
        padding: 0.0625rem 0.375rem;
    }

    .api-header {
        padding: 1.5rem;
    }

    .api-content {
        padding: 1.5rem;
    }
}
</style>