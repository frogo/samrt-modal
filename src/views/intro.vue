<template>
  <div class="intro-container">
    <el-tabs v-model="activeTab" type="border-card">
      <el-tab-pane label="DEMO 示例" name="demo" class="h-full">
        <div class="demo-container h-full">
          <!-- 基础用法 -->
          <section class="demo-section">
            <h2>基础用法</h2>
            <el-button @click="showBasicModal">打开基础弹窗</el-button>
            <el-button type="text" @click="showBasicCode = !showBasicCode">{{ showBasicCode ? '隐藏代码' : '查看代码' }}</el-button>
            <smart-modal
              :visible="basicModalVisible"
              :config="{ title: '基础弹窗' }"
              @update:visible="basicModalVisible = $event"
            >
              <p>这是一个基础的Modal弹窗示例</p>
              <p>给最外层的div设置height:100%即可继承弹窗设置的高度，弹窗设置的高度是vh单位。例如：heightVh: '50vh'</p>
            </smart-modal>
            <pre v-if="showBasicCode"><code>{{ basicCode }}</code></pre>
          </section>

          <!-- 自定义内容 -->
          <section class="demo-section">
            <h2>自定义内容</h2>
            <el-button @click="showCustomModal">打开自定义内容弹窗</el-button>
            <el-button type="text" @click="showCustomCode = !showCustomCode">{{ showCustomCode ? '隐藏代码' : '查看代码' }}</el-button>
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
            <pre v-if="showCustomCode"><code>{{ customCode }}</code></pre>
          </section>

          <!-- 异步关闭 -->
          <section class="demo-section">
            <h2>异步关闭</h2>
            <el-button @click="showAsyncModal">打开异步关闭弹窗</el-button>
            <el-button type="text" @click="showAsyncCode = !showAsyncCode">{{ showAsyncCode ? '隐藏代码' : '查看代码' }}</el-button>
            <smart-modal
              :visible="asyncModalVisible"
              :config="{ title: '异步关闭', percentWidth: '500px', heightVh: '50vh' }"
              @update:visible="asyncModalVisible = $event"
              :before-close="handleAsyncClose"
            >
              <p>点击关闭按钮将触发异步关闭，需要等待1秒后才会关闭</p>
            </smart-modal>
            <pre v-if="showAsyncCode"><code>{{ asyncCode }}</code></pre>
          </section>


          <!-- 自定义footer按钮 -->
          <section class="demo-section">
            <h2>自定义按钮</h2>
            <el-button @click="showCustomButtonsModal">打开自定义按钮弹窗</el-button>
            <el-button type="text" @click="showCustomButtonsCode = !showCustomButtonsCode">{{ showCustomButtonsCode ? '隐藏代码' : '查看代码' }}</el-button>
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
            <pre v-if="showCustomButtonsCode"><code>{{ customButtonsCode }}</code></pre>
          </section>

          <!-- 嵌套弹窗 -->
          <section class="demo-section">
            <h2>嵌套弹窗</h2>
            <el-button @click="showNestedModal">打开嵌套弹窗</el-button>
            <el-button type="text" @click="showNestedCode = !showNestedCode">{{ showNestedCode ? '隐藏代码' : '查看代码' }}</el-button>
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
            <pre v-if="showNestedCode"><code>{{ nestedCode }}</code></pre>
          </section>


          <!-- 自定义header头部 -->
          <section class="demo-section">
            <h2>自定义头部</h2>
            <el-button @click="showCustomHeaderModal">打开自定义头部弹窗</el-button>
            <el-button type="text" @click="showCustomHeaderCode = !showCustomHeaderCode">{{ showCustomHeaderCode ? '隐藏代码' : '查看代码' }}</el-button>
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
            <pre v-if="showCustomHeaderCode"><code>{{ customHeaderCode }}</code></pre>
          </section>

          <!-- 原生属性示例 -->
          <section class="demo-section">
            <h2>原生属性示例</h2>
            <el-button @click="showNativePropsModal">打开原生属性弹窗</el-button>
            <el-button type="text" @click="showNativePropsCode = !showNativePropsCode">{{ showNativePropsCode ? '隐藏代码' : '查看代码' }}</el-button>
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
            <pre v-if="showNativePropsCode"><code>{{ nativePropsCode }}</code></pre>
          </section>

          <!-- 嵌套业务组件向祖父级别传值 -->
          <section class="demo-section">
            <h2>嵌套业务组件向祖父级别传值</h2>
            <el-button @click="showNestedBusinessModal">打开业务组件弹窗</el-button>
            <el-button type="text" @click="showNestedBusinessCode = !showNestedBusinessCode">{{ showNestedBusinessCode ? '隐藏代码' : '查看代码' }}</el-button>
            <smart-modal
              :visible="nestedBusinessModalVisible"
              :config="{ title: '业务组件示例', percentWidth: '500px', heightVh: '60vh' }"
              @update:visible="nestedBusinessModalVisible = $event"
            >
              <div class="business-form">
                <el-form :model="businessForm">
                  <el-form-item label="名称">
                    <el-input v-model="businessForm.name" />
                  </el-form-item>
                  <el-form-item label="描述">
                    <el-input v-model="businessForm.desc" type="textarea" />
                  </el-form-item>
                </el-form>
                <el-button type="primary" @click="handleBusinessRequest">TEST</el-button>
              </div>
            </smart-modal>
            <pre v-if="showNestedBusinessCode"><code>{{ nestedBusinessCode }}</code></pre>
          </section>

          <!-- 通过配置复用组件 -->
          <section class="demo-section">
            <h2>通过配置复用组件</h2>
            <el-button @click="showConfigModal">打开配置复用组件弹窗</el-button>
            <el-button type="text" @click="showConfigCode = !showConfigCode">{{ showConfigCode ? '隐藏代码' : '查看代码' }}</el-button>
            <smart-modal
              :visible="configModalVisible"
              :config="modalConfig"
              @update:visible="configModalVisible = $event"
            >
              <div class="business-form">
                <el-form :model="configForm">
                  <el-form-item label="名称">
                    <el-input v-model="configForm.name" />
                  </el-form-item>
                  <el-form-item label="描述">
                    <el-input v-model="configForm.desc" type="textarea" />
                  </el-form-item>
                </el-form>
                <el-button type="primary" @click="handleConfigRequest">TEST</el-button>
              </div>
            </smart-modal>
            <pre v-if="showConfigCode"><code>{{ configCode }}</code></pre>
          </section>
        </div>
      </el-tab-pane>
      <el-tab-pane label="使用文档" name="docs">
        <div class="docs-container">
          <div class="markdown-body" v-html="markdownContent"></div>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { SmartModal } from '@/components/Modal'
import { marked } from 'marked'
import { ElMessage } from 'element-plus'

// Reactive variables
const activeTab = ref<string>('demo')
const markdownContent = ref<string>('')

// 基础弹窗
const basicModalVisible = ref<boolean>(false)
const showBasicModal = () => {
  basicModalVisible.value = true
}

// 自定义内容弹窗
const customModalVisible = ref<boolean>(false)
const formData = ref<{ username: string; password: string }>({
  username: '',
  password: ''
})
const showCustomModal = () => {
  customModalVisible.value = true
}

// 异步关闭弹窗
const asyncModalVisible = ref<boolean>(false)
const showAsyncModal = () => {
  asyncModalVisible.value = true
}
const handleAsyncClose = (done: () => void) => {
  setTimeout(() => {
    done()
  }, 1000)
}


// 全屏弹窗
const fullscreenModalVisible = ref<boolean>(false)
const showFullscreenModal = () => {
  fullscreenModalVisible.value = true
}

// 自定义按钮弹窗
const customButtonsModalVisible = ref<boolean>(false)
const showCustomButtonsModal = () => {
  customButtonsModalVisible.value = true
}
const handleCustomConfirm = (name: string, instance: any) => {
  ElMessage.success('点击了确认按钮')
  customButtonsModalVisible.value = false
}

// 嵌套弹窗
const nestedModalVisible = ref<boolean>(false)
const innerModalVisible = ref<boolean>(false)
const showNestedModal = () => {
  nestedModalVisible.value = true
}
const showInnerModal = () => {
  innerModalVisible.value = true
}

// 自定义头部弹窗
const customHeaderModalVisible = ref<boolean>(false)
const showCustomHeaderModal = () => {
  customHeaderModalVisible.value = true
}
const handleCustomAction = () => {
  ElMessage.success('执行了自定义操作')
}

// 原生属性弹窗
const nativePropsModalVisible = ref<boolean>(false)
const showNativePropsModal = () => {
  nativePropsModalVisible.value = true
}

const handleOpened = () => {
  ElMessage.success('弹窗已打开')
}

const handleClosed = () => {
  ElMessage.info('弹窗已关闭')
}

const showBasicCode = ref<boolean>(false)
const basicCode = ref<string>(`<smart-modal\n  :visible=\"basicModalVisible\"\n  :config=\"{ title: '基础弹窗' }\"\n  @update:visible=\"basicModalVisible = $event\"\n>\n  <p>这是一个基础的Modal弹窗示例</p>\n</smart-modal>`)

const showCustomCode = ref<boolean>(false)
const customCode = ref<string>(`<smart-modal\n  :visible=\"customModalVisible\"\n  :config=\"{ title: '自定义内容', percentWidth: '500px', heightVh: '60vh', confirmLabel: '提交', cancelLabel: '取消' }\"\n  @update:visible=\"customModalVisible = $event\"\n  @confirm=\"handleCustomConfirm\"\n>\n  <div class=\"custom-content\">\n    <el-form>\n      <el-form-item label=\"用户名\">\n        <el-input v-model=\"formData.username\" />\n      </el-form-item>\n      <el-form-item label=\"密码\">\n        <el-input v-model=\"formData.password\" type=\"password\" />\n      </el-form-item>\n    </el-form>\n  </div>\n</smart-modal>`)

const showAsyncCode = ref<boolean>(false)
const asyncCode = ref<string>(`<smart-modal\n  :visible=\"asyncModalVisible\"\n  :config=\"{ title: '异步关闭', percentWidth: '500px', heightVh: '50vh' }\"\n  @update:visible=\"asyncModalVisible = $event\"\n  :before-close=\"handleAsyncClose\"\n>\n  <p>点击关闭按钮将触发异步关闭，需要等待1秒后才会关闭</p>\n</smart-modal>\n\n// 处理异步关闭\nconst handleAsyncClose = (done) => {\n  setTimeout(() => {\n    done()\n  }, 1000)\n}`)

const showCustomButtonsCode = ref<boolean>(false)
const customButtonsCode = ref<string>(`<smart-modal\n  :visible=\"customButtonsModalVisible\"\n  :config=\"{ title: '自定义按钮', percentWidth: '50%', heightVh: '50vh', confirmLabel: '', cancelLabel: '' }\"\n  @update:visible=\"customButtonsModalVisible = $event\"\n>\n  <p>这是一个带有自定义按钮的Modal弹窗示例</p>\n  <template #footer>\n    <div class=\"custom-footer\">\n      <el-button @click=\"customButtonsModalVisible = false\">取消</el-button>\n      <el-button type=\"primary\" @click=\"handleCustomConfirm\">确认</el-button>\n    </div>\n  </template>\n</smart-modal>`)

const showNestedCode = ref<boolean>(false)
const nestedCode = ref<string>(`<smart-modal\n  :visible=\"nestedModalVisible\"\n  :config=\"{ title: '外层弹窗', percentWidth: '600px', heightVh: '60vh' }\"\n  @update:visible=\"nestedModalVisible = $event\"\n>\n  <p>这是外层弹窗的内容</p>\n  <el-button @click=\"showInnerModal\">打开内层弹窗</el-button>\n  <smart-modal\n    :visible=\"innerModalVisible\"\n    :config=\"{ title: '内层弹窗', percentWidth: '400px', heightVh: '40vh' }\"\n    @update:visible=\"innerModalVisible = $event\"\n  >\n    <p>这是内层弹窗的内容</p>\n  </smart-modal>\n</smart-modal>`)

const showCustomHeaderCode = ref<boolean>(false)
const customHeaderCode = ref<string>(`<smart-modal\n  :visible=\"customHeaderModalVisible\"\n  :config=\"{ title: '自定义头部', percentWidth: '500px' }\"\n  @update:visible=\"customHeaderModalVisible = $event\"\n>\n  <template #header=\"{ close }\">\n    <div class=\"custom-header\">\n      <h3>自定义标题</h3>\n      <div class=\"header-actions\">\n        <el-button type=\"text\" @click=\"handleCustomAction\">自定义操作</el-button>\n        <el-button type=\"text\" @click=\"close\">关闭</el-button>\n      </div>\n    </div>\n  </template>\n  <p>这是一个带有自定义头部的Modal弹窗示例</p>\n</smart-modal>`)

const showNativePropsCode = ref<boolean>(false)
const nativePropsCode = ref<string>(`<smart-modal\n  :visible=\"nativePropsModalVisible\"\n  :config=\"{ title: '原生属性示例', percentWidth: '500px', heightVh: '50vh' }\"\n  @update:visible=\"nativePropsModalVisible = $event\"\n  :modal-class=\"'custom-modal-class'\"\n  :modal-style=\"{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }\"\n  :destroy-on-close=\"true\"\n  :center=\"true\"\n  :align-center=\"true\"\n  @opened=\"handleOpened\"\n  @closed=\"handleClosed\"\n>\n  <p>这个弹窗展示了如何使用 el-dialog 的原生属性：</p>\n  <ul>\n    <li>modal-class: 自定义遮罩层类名</li>\n    <li>modal-style: 自定义遮罩层样式</li>\n    <li>destroy-on-close: 关闭时销毁内容</li>\n    <li>center: 居中显示</li>\n    <li>align-center: 垂直居中</li>\n    <li>opened/closed 事件</li>\n  </ul>\n</smart-modal>`)

// 嵌套业务组件弹窗
const nestedBusinessModalVisible = ref<boolean>(false)
const businessForm = ref<{ name: string; desc: string }>({
  name: '初始名称',
  desc: '初始描述'
})

const showNestedBusinessModal = () => {
  nestedBusinessModalVisible.value = true
}

// 模拟请求
const mockBusinessRequest = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: {
          ...businessForm.value,
          id: Math.random().toString(36).substr(2, 9),
          createTime: new Date().toISOString(),
        },
      })
    }, 1000)
  })
}

// 处理业务请求
const handleBusinessRequest = async () => {
  try {
    ElMessage.info('正在请求数据...')
    const response: any = await mockBusinessRequest()
    ElMessage.success('数据发送成功: ' + JSON.stringify(response.data))
  } catch (error) {
    ElMessage.error('请求失败')
    console.error(error)
  }
}

const showNestedBusinessCode = ref<boolean>(false)
const nestedBusinessCode = ref<string>(`<smart-modal\n  :visible=\"nestedBusinessModalVisible\"\n  :config=\"{ title: '业务组件示例', percentWidth: '500px', heightVh: '60vh' }\"\n  @update:visible=\"nestedBusinessModalVisible = $event\"\n>\n  <div class=\"business-form\">\n    <el-form :model=\"businessForm\">\n      <el-form-item label=\"名称\">\n        <el-input v-model=\"businessForm.name\" />\n      </el-form-item>\n      <el-form-item label=\"描述\">\n        <el-input v-model=\"businessForm.desc\" type=\"textarea\" />\n      </el-form-item>\n    </el-form>\n    <el-button type=\"primary\" @click=\"handleBusinessRequest\">TEST</el-button>\n  </div>\n</smart-modal>`)

// 配置复用组件弹窗
const configModalVisible = ref<boolean>(false)
const configForm = ref<{ name: string; desc: string }>({
  name: '配置复用名称',
  desc: '配置复用描述'
})

const modalConfig = ref<any>({
  name: 'businessForm',
  title: '配置复用组件示例',
  contentComponent: null, // 不再使用外部组件
  data: {
    name: '配置复用名称',
    desc: '配置复用描述'
  },
  onConfirm: (name: string, instance: any) => {
    ElMessage.success('点击了确认按钮')
    configModalVisible.value = false
  },
  onCancel: () => {
    ElMessage.info('点击了取消按钮')
    configModalVisible.value = false
  },
  onBeforeClose: (name: string, instance: any) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true)
      }, 1000)
    })
  },
  onUpdate: (data: any) => {
    console.log('收到组件数据:', data)
    if (data.close) {
      configModalVisible.value = false
    }
    ElMessage.success('收到组件数据: ' + JSON.stringify(data.data))
  }
})

// 模拟配置请求
const mockConfigRequest = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: {
          ...configForm.value,
          id: Math.random().toString(36).substr(2, 9),
          createTime: new Date().toISOString(),
        },
      })
    }, 1000)
  })
}

// 处理配置请求
const handleConfigRequest = async () => {
  try {
    ElMessage.info('正在请求数据...')
    const response: any = await mockConfigRequest()
    ElMessage.success('数据发送成功: ' + JSON.stringify(response.data))
  } catch (error) {
    ElMessage.error('请求失败')
    console.error(error)
  }
}

const showConfigModal = () => {
  configModalVisible.value = true
}

const showConfigCode = ref<boolean>(false)
const configCode = ref<string>(`// 配置对象
const modalConfig = ref({
  name: 'businessForm',
  title: '配置复用组件示例',
  contentComponent: null, // 不再使用外部组件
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

// 使用配置
<smart-modal
  :visible="configModalVisible"
  :config="modalConfig"
  @update:visible="configModalVisible = $event"
>
  <div class="business-form">
    <el-form :model="configForm">
      <el-form-item label="名称">
        <el-input v-model="configForm.name" />
      </el-form-item>
      <el-form-item label="描述">
        <el-input v-model="configForm.desc" type="textarea" />
      </el-form-item>
    </el-form>
    <el-button type="primary" @click="handleConfigRequest">TEST</el-button>
  </div>
</smart-modal>`)

onMounted(async () => {
  // 加载文档内容
  try {
    const response = await fetch('/smart-modal/README.md')
    const text = await response.text()
    markdownContent.value = marked(text) as string
  } catch (error) {
    console.error('加载文档失败:', error)
  }
})
</script>

<style scoped>
.intro-container {
  padding: 5px;
  height: 100%;
}

.demo-container {
  padding: 20px;
  background-color: #fff;
  border-radius: 4px;
  height: 100%;
  position: relative;
  overflow-y: auto;
}

.demo-section {
  margin-bottom: 30px;
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 4px;
}

.demo-section h2 {
  margin-bottom: 20px;
  font-size: 18px;
  color: #333;
}

.custom-content {
  padding: 20px;
}

.business-form {
  padding: 20px;
}

.business-form .el-form-item {
  margin-bottom: 20px;
}

.business-form .el-button {
  margin-top: 10px;
}

.fullscreen-content {
  padding: 40px;
  text-align: center;
}

.custom-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.confirm-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 20px;
}

.warning-icon {
  font-size: 24px;
  color: #e6a23c;
}

.custom-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.header-actions {
  display: flex;
  gap: 10px;
}

:deep(.el-tabs__content) {
  height: calc(100vh - 120px);
  overflow-y: auto;
}

:deep(.markdown-body) {
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  line-height: 1.8;
  color: #2c3e50;
  font-size: 16px;
}

:deep(.markdown-body h1) {
  font-size: 2.5em;
  margin: 1.5em 0 1em;
  padding: 0.5em 0;
  border-bottom: 3px solid #42b983;
  color: #1a1a1a;
  font-weight: 600;
  letter-spacing: -0.5px;
  position: relative;
}

:deep(.markdown-body h1::before) {
  content: '';
  position: absolute;
  left: -20px;
  top: 0;
  height: 100%;
  width: 4px;
  background: #42b983;
  border-radius: 2px;
}

:deep(.markdown-body h2) {
  font-size: 1.8em;
  margin: 1.5em 0 1em;
  padding: 0.4em 0;
  border-bottom: 2px solid #eaecef;
  color: #1a1a1a;
  font-weight: 600;
  letter-spacing: -0.3px;
  position: relative;
}

:deep(.markdown-body h2::before) {
  content: '';
  position: absolute;
  left: -15px;
  top: 0;
  height: 100%;
  width: 3px;
  background: #42b983;
  border-radius: 2px;
}

:deep(.markdown-body h3) {
  font-size: 1.4em;
  margin: 1.2em 0 0.8em;
  color: #1a1a1a;
  font-weight: 600;
  position: relative;
  padding-left: 15px;
}

:deep(.markdown-body h3::before) {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6px;
  height: 6px;
  background: #42b983;
  border-radius: 50%;
}

:deep(.markdown-body p) {
  margin: 1em 0;
  line-height: 1.8;
  color: #2c3e50;
}

:deep(.markdown-body code) {
  padding: 0.2em 0.4em;
  margin: 0;
  font-size: 0.9em;
  background-color: rgba(66, 185, 131, 0.1);
  border-radius: 4px;
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace;
  color: #476582;
}

:deep(.markdown-body pre) {
  padding: 16px;
  overflow: auto;
  font-size: 0.9em;
  line-height: 1.6;
  background-color: #f8f9fa;
  border-radius: 6px;
  margin: 1em 0;
  border: 1px solid #eaecef;
  position: relative;
}

:deep(.markdown-body pre::before) {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #42b983, #3aa876);
  border-radius: 6px 6px 0 0;
}

:deep(.markdown-body pre code) {
  padding: 0;
  margin: 0;
  background-color: transparent;
  border: 0;
  color: #24292e;
}

:deep(.markdown-body blockquote) {
  padding: 1em 1.5em;
  color: #6a737d;
  border-left: 4px solid #42b983;
  background-color: #f8f9fa;
  border-radius: 0 6px 6px 0;
  margin: 1.5em 0;
  position: relative;
}

:deep(.markdown-body blockquote::before) {
  content: '"';
  position: absolute;
  left: 0.5em;
  top: 0;
  font-size: 3em;
  color: #42b983;
  opacity: 0.2;
  font-family: Georgia, serif;
}

:deep(.markdown-body ul),
:deep(.markdown-body ol) {
  padding-left: 2em;
  margin: 1em 0;
}

:deep(.markdown-body li) {
  margin: 0.5em 0;
  line-height: 1.8;
  position: relative;
}

:deep(.markdown-body ul li::before) {
  content: '';
  position: absolute;
  left: -1.2em;
  top: 0.8em;
  width: 6px;
  height: 6px;
  background: #42b983;
  border-radius: 50%;
}

:deep(.markdown-body table) {
  display: block;
  width: 100%;
  overflow: auto;
  margin: 1.5em 0;
  border-spacing: 0;
  border-collapse: collapse;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

:deep(.markdown-body table th),
:deep(.markdown-body table td) {
  padding: 12px 16px;
  border: 1px solid #eaecef;
}

:deep(.markdown-body table th) {
  background: linear-gradient(to bottom, #f8f9fa, #f1f3f5);
  font-weight: 600;
  color: #2c3e50;
  text-align: left;
}

:deep(.markdown-body table tr) {
  background-color: #fff;
  border-top: 1px solid #eaecef;
  transition: background-color 0.2s ease;
}

:deep(.markdown-body table tr:hover) {
  background-color: #f8f9fa;
}

:deep(.markdown-body table tr:nth-child(2n)) {
  background-color: #f8f9fa;
}

:deep(.markdown-body hr) {
  height: 2px;
  padding: 0;
  margin: 2em 0;
  background: linear-gradient(90deg, transparent, #42b983, transparent);
  border: 0;
}

:deep(.markdown-body img) {
  max-width: 100%;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin: 1.5em 0;
  transition: transform 0.3s ease;
}

:deep(.markdown-body img:hover) {
  transform: translateY(-2px);
}

:deep(.markdown-body a) {
  color: #42b983;
  text-decoration: none;
  transition: all 0.2s ease;
  border-bottom: 1px solid transparent;
}

:deep(.markdown-body a:hover) {
  color: #3aa876;
  border-bottom-color: #3aa876;
}

:deep(.markdown-body strong) {
  font-weight: 600;
  color: #2c3e50;
  padding: 0 0.2em;
}

:deep(.markdown-body em) {
  font-style: italic;
  color: #2c3e50;
}

:deep(.markdown-body del) {
  text-decoration: line-through;
  color: #6a737d;
  opacity: 0.8;
}

:deep(.markdown-body .highlight) {
  margin: 1.5em 0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

:deep(.markdown-body .highlight pre) {
  margin: 0;
  border-radius: 0;
  border: none;
}

:deep(.markdown-body .highlight .pl-s .pl-pds .pl-s1),
:deep(.markdown-body .highlight .pl-sr),
:deep(.markdown-body .highlight .pl-sr .pl-cce),
:deep(.markdown-body .highlight .pl-sr .pl-sre),
:deep(.markdown-body .highlight .pl-sr .pl-sra) {
  color: #032f62;
}

:deep(.markdown-body .highlight .pl-sr .pl-cce) {
  font-weight: bold;
  color: #22863a;
}

:deep(.markdown-body .highlight .pl-mh),
:deep(.markdown-body .highlight .pl-mh .pl-en),
:deep(.markdown-body .highlight .pl-ms) {
  font-weight: bold;
  color: #005cc5;
}

:deep(.markdown-body .highlight .pl-mi) {
  font-style: italic;
  color: #24292e;
}

:deep(.markdown-body .highlight .pl-mb) {
  font-weight: bold;
  color: #24292e;
}

:deep(.markdown-body .highlight .pl-md) {
  color: #b31d28;
  background-color: #ffeef0;
}

:deep(.markdown-body .highlight .pl-mi1) {
  color: #22863a;
  background-color: #f0fff4;
}

:deep(.markdown-body .highlight .pl-mc) {
  color: #e36209;
  background-color: #ffebda;
}

:deep(.markdown-body .highlight .pl-mi2) {
  color: #f6f8fa;
  background-color: #005cc5;
}

:deep(.markdown-body .highlight .pl-mdr) {
  font-weight: bold;
  color: #6f42c1;
}

:deep(.markdown-body .highlight .pl-ba) {
  color: #586069;
}

:deep(.markdown-body .highlight .pl-sg) {
  color: #959da5;
}

:deep(.markdown-body .highlight .pl-corl) {
  text-decoration: underline;
  color: #032f62;
}
</style>
