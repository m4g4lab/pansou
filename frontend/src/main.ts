import { createApp } from 'vue'
import App from './App.vue'

import router from './router'
import 'virtual:uno.css'

import '@/assets/styles/pansou.css'


// 创建应用实例
const app = createApp(App)

// 挂载应用
app.use(router).mount('#app')
