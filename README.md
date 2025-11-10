# Smart Modal 组件

在日常开发中，弹窗组件是我们使用频率极高的UI组件。虽然Element Plus已经提供了成熟且便捷的弹窗解决方案，但在实际业务开发中，我们仍然需要进一步提炼和封装，以建立统一的开发标准，提升团队协作效率。Smart Modal 是一款基于 Element Plus 构建的增强型弹窗组件，采用模块化设计理念，将弹窗的头部、内容区域和底部操作区进行统一封装。组件提供了丰富的插槽（slot）机制，让开发者能够灵活定制各个区域的内容。通过简洁的配置接口，开发者仅需设置几项核心属性即可快速集成使用，大大降低了开发复杂度。相比原生组件，Smart Modal 不仅功能更加丰富完善，还显著提升了用户交互体验。

## ✨ 特性

- 🎯 **基础弹窗展示** - 简单易用的基础弹窗功能
- 🎨 **自定义内容** - 支持表单、列表等复杂内容
- ⏱️ **异步关闭** - 支持异步操作后关闭弹窗
- 📏 **灵活尺寸** - 支持百分比、像素等多种宽度设置
- 🎛️ **自定义按钮** - 可自定义确认、取消按钮文字
- 🖥️ **全屏模式** - 支持全屏显示
- 🖱️ **拖拽功能** - 支持拖拽移动弹窗
- 🔗 **嵌套弹窗** - 支持弹窗内嵌套其他弹窗
- 🎪 **自定义头部** - 支持自定义头部内容和操作
- 🔧 **原生属性透传** - 支持所有 Element Plus Dialog 属性
- 📱 **响应式设计** - 适配不同屏幕尺寸

## 📦 安装

### 标准安装

```bash
# 使用 npm
npm install @smart-city-platform/smart-modal

# 使用 yarn
yarn add @smart-city-platform/smart-modal

# 使用 pnpm （推荐）
pnpm add @smart-city-platform/smart-modal
```

### 私有仓库安装

如果通过标准方式无法下载，请使用以下方式：

**直接安装：**
```bash
npm install @smart-city-platform/smart-modal --registry=https://depend.iflytek.com/artifactory/api/npm/npm-repo/
```

**配置 .npmrc：**
如果项目中已存在 .npmrc 文件，请添加以下配置：
```
@smart-city-platform:registry=https://depend.iflytek.com/artifactory/api/npm/npm-repo/
```

## 🔧 组件注册

### 全局注册

在项目的入口文件（如 main.ts）中注册组件：

**基础依赖(必需）**
```javascript
import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

const app = createApp(App)
// 注册 Element Plus
app.use(ElementPlus)
app.mount('#app')
```

**SmartModal组件引入**

```javascript
import { SmartModal } from '@smart-city-platform/smart-modal'
import '@smart-city-platform/smart-modal/dist/smart-modal.css'

app.component('SmartModal', SmartModal)
```

**亦可**
```javascript
import SmartModal from '@smart-city-platform/smart-modal'
import '@smart-city-platform/smart-modal/dist/smart-modal.css'

app.use(SmartModal)
```

### 局部注册

```vue
<template>
  <div>
    <smart-modal
      :visible="modalVisible"
      :config="{ title: '示例弹窗' }"
      @update:visible="modalVisible = $event"
    >
      <p>弹窗内容</p>
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'

const modalVisible = ref(false)
</script>
```

### 完整项目配置示例

**main.ts 完整配置：**
```javascript
import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { SmartModal } from '@smart-city-platform/smart-modal'
import '@smart-city-platform/smart-modal/dist/smart-modal.css'

const app = createApp(App)

// 注册 Element Plus
app.use(ElementPlus)

// 注册 SmartModal 组件
app.component('SmartModal', SmartModal)

app.mount('#app')
```

**Vue 3 + TypeScript 项目配置：**
```typescript
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { SmartModal } from '@smart-city-platform/smart-modal'
import '@smart-city-platform/smart-modal/dist/smart-modal.css'

const app = createApp(App)

app.use(ElementPlus)
app.component('SmartModal', SmartModal)
app.mount('#app')
```

**Vite 项目配置：**
```javascript
// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  }
})
```

## 📋 依赖说明

### 必需依赖

- **Vue 3.x** - 组件基于 Vue 3 Composition API 开发
- **Element Plus** - UI 组件库，提供 Dialog 基础组件
- **TypeScript** - 推荐使用，提供完整的类型支持

### 可选依赖

- **@element-plus/icons-vue** - Element Plus 图标库（用于全屏、关闭等图标）
- **Vite** - 推荐使用 Vite 作为构建工具
- **Vue Router** - 如果需要在路由中使用组件

### 版本兼容性

| Smart Modal | Vue | Element Plus | Node.js |
|-------------|-----|--------------|---------|
| 1.1.0+      | 3.0+ | 2.0+        | 16.0+   |

## 🚀 快速开始

### 基础用法

```vue
<template>
  <div>
    <el-button @click="showModal">打开弹窗</el-button>
    
    <smart-modal
      :visible="modalVisible"
      :config="{ title: '基础弹窗' }"
      @update:visible="modalVisible = $event"
    >
      <p>这是一个基础的Modal弹窗示例</p>
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'

const modalVisible = ref(false)

const showModal = () => {
  modalVisible.value = true
}
</script>
```

## 📋 API 文档

### Props

| 属性名 | 说明 | 类型 | 默认值 |
|--------|------|------|--------|
| visible | 是否显示弹窗 | boolean | false |
| config | 弹窗配置对象 | DialogConfig | - |

### DialogConfig 配置项

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| name | 弹窗名称 | string | 'dialog' |
| title | 标题 | string | '默认标题' |
| confirmLabel | 确认按钮文字 | string | '确认' |
| cancelLabel | 取消按钮文字 | string | '取消' |
| percentWidth | 弹窗宽度 | string | '50%' |
| heightVh | 弹窗高度 | string | '50vh' |
| topVh | 距顶部距离 | string | '20vh' |
| draggable | 是否可拖拽 | boolean | true |
| isShowFullscreen | 是否显示全屏按钮 | boolean | true |
| appendToBody | 是否添加到 body | boolean | true |
| closeOnClickModal | 点击遮罩是否关闭 | boolean | true |
| contentComponent | 内容组件 | Component | - |
| data | 传入数据 | any | null |
| onConfirm | 确认回调 | function | - |
| onCancel | 取消回调 | function | - |
| onBeforeClose | 关闭前回调 | function | - |
| onUpdate | 更新回调 | function | - |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:visible | 更新显示状态 | (visible: boolean) |
| confirm | 点击确认按钮 | (name: string, instance: any) |
| cancel | 点击取消按钮 | (name: string, instance: any) |
| beforeClose | 关闭前回调 | (name: string, instance: any) |
| update | 更新数据 | (data: any) |

### Slots

| 插槽名 | 说明 | 作用域参数 |
|--------|------|------------|
| default | 默认内容 | - |
| header | 自定义头部 | { close, titleId, titleClass } |
| footer | 自定义底部 | { handleConfirm, handleCancel, confirmLabel, cancelLabel } |

## 💡 使用示例

### 1. 基础用法

```vue
<template>
  <div>
    <el-button @click="showBasicModal">打开基础弹窗</el-button>
    
    <smart-modal
      :visible="basicModalVisible"
      :config="{ title: '基础弹窗' }"
      @update:visible="basicModalVisible = $event"
    >
      <p>这是一个基础的Modal弹窗示例</p>
      <p>给最外层的div设置height:100%即可继承弹窗设置的高度，弹窗设置的高度是vh单位。例如：heightVh: '50vh'</p>
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'

const basicModalVisible = ref(false)
const showBasicModal = () => {
  basicModalVisible.value = true
}
</script>
```

### 2. 自定义内容

```vue
<template>
  <div>
    <el-button @click="showCustomModal">打开自定义内容弹窗</el-button>
    
    <smart-modal
      :visible="customModalVisible"
      :config="{ title: '自定义内容', percentWidth: '500px', heightVh: '60vh', confirmLabel: '提交', cancelLabel: '取消' }"
      @update:visible="customModalVisible = $event"
      @confirm="handleCustomConfirm"
    >
      <div class="custom-content">
        <el-form>
          <el-form-item label="用户名">
            <el-input v-model="formData.username" />
          </el-form-item>
          <el-form-item label="密码">
            <el-input v-model="formData.password" type="password" />
          </el-form-item>
        </el-form>
      </div>
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'
import { ElMessage } from 'element-plus'

const customModalVisible = ref(false)
const formData = ref({
  username: '',
  password: ''
})

const showCustomModal = () => {
  customModalVisible.value = true
}

const handleCustomConfirm = (name, instance) => {
  ElMessage.success('点击了确认按钮')
  customModalVisible.value = false
}
</script>
```

### 3. 异步关闭

```vue
<template>
  <div>
    <el-button @click="showAsyncModal">打开异步关闭弹窗</el-button>
    
    <smart-modal
      :visible="asyncModalVisible"
      :config="{ title: '异步关闭', percentWidth: '500px', heightVh: '50vh' }"
      @update:visible="asyncModalVisible = $event"
      :before-close="handleAsyncClose"
    >
      <p>点击关闭按钮将触发异步关闭，需要等待1秒后才会关闭</p>
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'

const asyncModalVisible = ref(false)
const showAsyncModal = () => {
  asyncModalVisible.value = true
}

const handleAsyncClose = (done) => {
  setTimeout(() => {
    done()
  }, 1000)
}
</script>
```

### 4. 自定义按钮

```vue
<template>
  <div>
    <el-button @click="showCustomButtonsModal">打开自定义按钮弹窗</el-button>
    
    <smart-modal
      :visible="customButtonsModalVisible"
      :config="{ title: '自定义按钮', percentWidth: '50%', heightVh: '50vh', confirmLabel: '', cancelLabel: '' }"
      @update:visible="customButtonsModalVisible = $event"
    >
      <p>这是一个带有自定义按钮的Modal弹窗示例</p>
      <template #footer>
        <div class="custom-footer">
          <el-button @click="customButtonsModalVisible = false">取消</el-button>
          <el-button type="primary" @click="handleCustomConfirm">确认</el-button>
        </div>
      </template>
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'
import { ElMessage } from 'element-plus'

const customButtonsModalVisible = ref(false)
const showCustomButtonsModal = () => {
  customButtonsModalVisible.value = true
}

const handleCustomConfirm = (name, instance) => {
  ElMessage.success('点击了确认按钮')
  customButtonsModalVisible.value = false
}
</script>
```

### 5. 嵌套弹窗

```vue
<template>
  <div>
    <el-button @click="showNestedModal">打开嵌套弹窗</el-button>
    
    <smart-modal
      :visible="nestedModalVisible"
      :config="{ title: '外层弹窗', percentWidth: '600px', heightVh: '60vh' }"
      @update:visible="nestedModalVisible = $event"
    >
      <p>这是外层弹窗的内容</p>
      <el-button @click="showInnerModal">打开内层弹窗</el-button>
      <smart-modal
        :visible="innerModalVisible"
        :config="{ title: '内层弹窗', percentWidth: '400px', heightVh: '40vh' }"
        @update:visible="innerModalVisible = $event"
      >
        <p>这是内层弹窗的内容</p>
      </smart-modal>
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'

const nestedModalVisible = ref(false)
const innerModalVisible = ref(false)

const showNestedModal = () => {
  nestedModalVisible.value = true
}

const showInnerModal = () => {
  innerModalVisible.value = true
}
</script>
```

### 6. 自定义头部

```vue
<template>
  <div>
    <el-button @click="showCustomHeaderModal">打开自定义头部弹窗</el-button>
    
    <smart-modal
      :visible="customHeaderModalVisible"
      :config="{ title: '自定义头部', percentWidth: '500px' }"
      @update:visible="customHeaderModalVisible = $event"
    >
      <template #header="{ close }">
        <div class="custom-header">
          <h3>自定义标题</h3>
          <div class="header-actions">
            <el-button type="text" @click="handleCustomAction">自定义操作</el-button>
            <el-button type="text" @click="close">关闭</el-button>
          </div>
        </div>
      </template>
      <p>这是一个带有自定义头部的Modal弹窗示例</p>
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'
import { ElMessage } from 'element-plus'

const customHeaderModalVisible = ref(false)
const showCustomHeaderModal = () => {
  customHeaderModalVisible.value = true
}

const handleCustomAction = () => {
  ElMessage.success('执行了自定义操作')
}
</script>
```

### 7. 原生属性示例

```vue
<template>
  <div>
    <el-button @click="showNativePropsModal">打开原生属性弹窗</el-button>
    
    <smart-modal
      :visible="nativePropsModalVisible"
      :config="{ title: '原生属性示例', percentWidth: '500px', heightVh: '50vh' }"
      @update:visible="nativePropsModalVisible = $event"
      :modal-class="'custom-modal-class'"
      :modal-style="{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }"
      :destroy-on-close="true"
      :center="true"
      :align-center="true"
      @opened="handleOpened"
      @closed="handleClosed"
    >
      <p>这个弹窗展示了如何使用 el-dialog 的原生属性：</p>
      <ul>
        <li>modal-class: 自定义遮罩层类名</li>
        <li>modal-style: 自定义遮罩层样式</li>
        <li>destroy-on-close: 关闭时销毁内容</li>
        <li>center: 居中显示</li>
        <li>align-center: 垂直居中</li>
        <li>opened/closed 事件</li>
      </ul>
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'
import { ElMessage } from 'element-plus'

const nativePropsModalVisible = ref(false)
const showNativePropsModal = () => {
  nativePropsModalVisible.value = true
}

const handleOpened = () => {
  ElMessage.success('弹窗已打开')
}

const handleClosed = () => {
  ElMessage.info('弹窗已关闭')
}
</script>
```

### 8. 嵌套业务组件

```vue
<template>
  <div>
    <el-button @click="showNestedBusinessModal">打开业务组件弹窗</el-button>
    
    <smart-modal
      :visible="nestedBusinessModalVisible"
      :config="{ title: '业务组件示例', percentWidth: '500px', heightVh: '60vh' }"
      @update:visible="nestedBusinessModalVisible = $event"
    >
      <dialog2
        :data="businessFormData"
        @update="handleBusinessUpdate"
      />
    </smart-modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'
import { ElMessage } from 'element-plus'
import Dialog2 from './dialog2.vue'

const nestedBusinessModalVisible = ref(false)
const businessFormData = ref({
  name: '初始名称',
  desc: '初始描述'
})

const showNestedBusinessModal = () => {
  nestedBusinessModalVisible.value = true
}

const handleBusinessUpdate = (data) => {
  console.log('收到业务组件数据:', data)
  if (data.close) {
    nestedBusinessModalVisible.value = false
  }
  ElMessage.success('收到业务组件数据: ' + JSON.stringify(data.data))
}
</script>
```

### 9. 通过配置复用组件

```vue
<template>
  <div>
    <el-button @click="showConfigModal">打开配置复用组件弹窗</el-button>
    
    <smart-modal
      :visible="configModalVisible"
      :config="modalConfig"
      @update:visible="configModalVisible = $event"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SmartModal } from '@smart-city-platform/smart-modal'
import { ElMessage } from 'element-plus'
import Dialog2 from './dialog2.vue'

const configModalVisible = ref(false)
const modalConfig = ref({
  name: 'dialog2',
  title: '配置复用组件示例',
  contentComponent: Dialog2,
  data: {
    name: '配置复用名称',
    desc: '配置复用描述'
  },
  onConfirm: (name, instance) => {
    ElMessage.success('点击了确认按钮')
    configModalVisible.value = false
  },
  onCancel: () => {
    ElMessage.info('点击了取消按钮')
    configModalVisible.value = false
  },
  onBeforeClose: (name, instance) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true)
      }, 1000)
    })
  },
  onUpdate: (data) => {
    console.log('收到组件数据:', data)
    if (data.close) {
      configModalVisible.value = false
    }
    ElMessage.success('收到组件数据: ' + JSON.stringify(data.data))
  }
})

const showConfigModal = () => {
  configModalVisible.value = true
}
</script>
```

## 🔧 原生属性支持

组件支持透传所有 Element Plus Dialog 的原生属性，例如：

- `modal-class`: 自定义遮罩层类名
- `modal-style`: 自定义遮罩层样式
- `destroy-on-close`: 关闭时销毁内容
- `center`: 居中显示
- `align-center`: 垂直居中
- `lock-scroll`: 是否锁定背景滚动
- `close-on-press-escape`: 是否可以通过按下 ESC 关闭
- `show-close`: 是否显示关闭按钮
- `fullscreen`: 是否为全屏
- `custom-class`: 自定义类名

## ⚠️ 注意事项

1. **依赖要求**: 组件依赖 Element Plus，请确保项目中已安装
2. **状态控制**: 建议使用 `v-model` 或 `:visible` 控制弹窗的显示状态
3. **内容自定义**: 可以通过 slot 自定义弹窗内容
4. **属性透传**: 支持所有 Element Plus Modal 组件的属性
5. **组件通信**: 使用 `contentComponent` 时，组件需要实现 `update` 事件来更新数据
6. **异步关闭**: 异步关闭时，需要在 `beforeClose` 回调中手动关闭弹窗
7. **高度设置**: 给最外层的div设置 `height:100%` 即可继承弹窗设置的高度，弹窗设置的高度是vh单位

## 🎯 最佳实践

### 1. 组件复用
通过 `contentComponent` 配置可以实现组件的复用，减少重复代码：

```javascript
const modalConfig = {
  name: 'userForm',
  title: '用户信息',
  contentComponent: UserForm,
  data: userData,
  onConfirm: handleUserSubmit,
  onCancel: handleUserCancel
}
```

### 2. 异步操作
在异步操作中使用 `onBeforeClose` 回调：

```javascript
const handleAsyncClose = (done) => {
  // 执行异步操作
  saveData().then(() => {
    done() // 操作完成后关闭弹窗
  })
}
```

### 3. 嵌套弹窗
对于嵌套弹窗，建议在外层弹窗设置 `appendToBody: true`：

```javascript
const config = {
  title: '外层弹窗',
  appendToBody: true, // 确保内层弹窗正确显示
  // ... 其他配置
}
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来帮助改进这个项目。

## 📞 支持

如果您在使用过程中遇到问题，请通过以下方式获取帮助：

- 提交 Issue: [GitHub Issues](https://github.com/frogo/smart-modal/issues)
- 查看文档: [项目文档](https://github.com/frogo/smart-modal#readme)