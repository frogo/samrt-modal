import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import '@unocss/reset/tailwind-compat.css'
import 'virtual:uno.css'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

const app = createApp(App)

// 自动注册 components 目录下的所有组件
const components = import.meta.glob('./components/**/index.ts', { eager: true })
Object.entries(components).forEach(([path, module]) => {
  const componentName = path.split('/')[2]
  const component = (module as any).default
  // 检查是否是插件对象（有 install 方法）
  if (component && typeof component.install === 'function') {
    app.use(component)
  } else {
    // 直接注册组件
    app.component(componentName, component)
  }
})

app.use(ElementPlus, {
  locale: zhCn
})
app.use(router)
app.mount('#app')