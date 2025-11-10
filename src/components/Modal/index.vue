<script lang="ts" setup>
import { computed, ref, withDefaults } from 'vue'
import { Close, FullScreen, Minus } from '@element-plus/icons-vue'
// import { defineComponent } from 'vue'

// const DefaultComponent = defineComponent({
// 	template: '<div>Default Content</div>',
// })

// 定义 Props 接口
interface DialogConfig {
	name?: string // 组件名称
	title?: string // 标题
	confirmLabel?: string // 右下确认按钮文字重写
	cancelLabel?: string // 右下取消按钮文字重写
	percentWidth?: string // 弹窗宽度百分比
	heightVh?: string // 弹窗内部内容高度
	topVh?: string // 距弹窗顶部距离
	draggable?: boolean // 可拖动
	isShowFullscreen?: boolean // 显示全屏按钮
	appendToBody?: boolean // 在 body 下
	closeOnClickModal?: boolean // 点击遮罩关闭
	contentComponent?: any // 组件
	data?: any //  数据
	onConfirm?: (_name: string, _componentInstance: any) => void // 确认回调
	onCancel?: (_name: string, _componentInstance: any) => void // 取消回调
	onBeforeClose?: (_name: string, _componentInstance: any) => void // 关闭前回调
	onUpdate?: (_data: any) => void // 更新回调
}
const defaultName = 'dialog'
const defaultConfig: DialogConfig = {
	name: defaultName,
	title: '默认标题',
	confirmLabel: '确认',
	cancelLabel: '取消',
	percentWidth: '50%',
	heightVh: '50vh',
	topVh: '20vh',
	draggable: true,
	isShowFullscreen: true,
	appendToBody: true,
	closeOnClickModal: true,
	data: null,
}

// 包装 Props
const props = withDefaults(
	defineProps<{
		visible: boolean // 独立的 visible 属性
		config?: Partial<DialogConfig> // 其他配置
	}>(),
	{
		config: () => ({}),
	},
)
// 定义 `refs` 对象，用来存储所有组件实例
const dialogRefs = ref<Record<string, any>>({})
// 合并默认值和传入的配置
const dialogConfig = computed(() => ({
	...defaultConfig,
	...(props.config || {}),
}))

const emit = defineEmits([
	'update:visible',
	'beforeClose',
	'cancel',
	'confirm',
	'update',
])
const fullscreen = ref(false) // 全屏

// 内部控制可见性
const innerVisible = computed({
	get: () => props.visible,
	set: (val: boolean) => emit('update:visible', val),
})
// 清理ref和动态组件
const clearDialogRef = (name: string) => {
	delete dialogRefs.value[name]
}

const handleBeforeClose = () => {
	const name = dialogConfig.value.name || defaultName
	handleEvent('beforeClose')
	clearDialogRef(name)
}
const handleCancel = () => handleEvent('cancel')
const handleConfirm = () => handleEvent('confirm')

const handleEvent = (type: 'confirm' | 'cancel' | 'beforeClose') => {
	// ElMessage.success(props.config.name + type + ', 内部组件')
	console.log(props.config.name + type + ', 内部组件')
	const name = dialogConfig.value.name || defaultName
	const ref = dialogRefs.value[name]
	const callback =
		props.config?.[
			`on${type.charAt(0).toUpperCase() + type.slice(1)}` as keyof DialogConfig
		]

	if (callback) {
		callback(name, ref)
	} else {
		innerVisible.value = false
	}
}

// 在 handleEvent 函数后添加新函数
const handleUpdate = (data: any) => {
	const callback = props.config?.onUpdate
	if (callback) {
		callback(data)
	}
}

defineExpose({
	dialogRefs,
	innerVisible,
})
</script>

<template>
	<el-dialog
		v-model="innerVisible"
		:before-close="handleBeforeClose"
		:title="dialogConfig.title"
		:width="dialogConfig.percentWidth"
		:top="dialogConfig.topVh"
		:draggable="dialogConfig.draggable"
		:fullscreen="fullscreen"
		:close-on-click-modal="dialogConfig.closeOnClickModal"
		:lock-scroll="false"
		:close-on-press-escape="false"
		:append-to-body="dialogConfig.appendToBody"
		class="custom-dialog"
		:show-close="false"
		v-bind="$attrs"
	>
		<template #header="{ close, titleId, titleClass }">
			<slot
				name="header"
				:close="close"
				:title-id="titleId"
				:title-class="titleClass"
			>
				<div class="flex justify-between">
					<h4 :id="titleId" :class="titleClass">{{ dialogConfig.title }}</h4>
					<div>
						<span
							v-if="dialogConfig.isShowFullscreen"
							class="absolute right-40px inline-block h-24px w-24px flex cursor-pointer items-center justify-center rounded-4px hover:bg-gray-200"
							@click="fullscreen = !fullscreen"
						>
							<el-icon v-if="!fullscreen" size="12"><FullScreen /></el-icon>
							<el-icon v-else size="12"><Minus /></el-icon>
						</span>
						<span
							class="absolute right-10px inline-block h-24px w-24px flex cursor-pointer items-center justify-center rounded-4px hover:bg-gray-200"
							@click="close"
						>
							<el-icon size="16"><Close /></el-icon>
						</span>
					</div>
				</div>
			</slot>
		</template>
		<div :style="{ height: dialogConfig.heightVh, overflow: 'auto' }">
			<el-scrollbar style="height: 100%">
				<template #default>
					<template v-if="config.contentComponent && innerVisible">
						<component
							:is="config.contentComponent"
							:ref="(el: any) => (dialogRefs[config.name || defaultName] = el)"
							:data="config.data"
							@update="handleUpdate"
						/>
					</template>
					<template v-else>
						<slot />
					</template>
				</template>
				<!-- <slot name="content" /> -->
			</el-scrollbar>
		</div>
		<template #footer>
			<slot
				name="footer"
				:handle-confirm="handleConfirm"
				:handle-cancel="handleCancel"
				:confirm-label="dialogConfig.confirmLabel"
				:cancel-label="dialogConfig.cancelLabel"
			>
				<el-button
					v-if="dialogConfig.confirmLabel"
					type="primary"
					@click="handleConfirm"
					>{{ dialogConfig.confirmLabel }}</el-button
				>
				<el-button v-if="dialogConfig.cancelLabel" @click="handleCancel">{{
					dialogConfig.cancelLabel
				}}</el-button>
			</slot>
		</template>
	</el-dialog>
</template>
<style lang="less">
.custom-dialog.el-dialog {
	.el-dialog__header {
		margin: 0;
		padding: 10px 20px;
		border-bottom: 1px solid #e5e5e5;
		.el-dialog__title {
			font-weight: bold;
			color: #0b2d58;
			font-size: 16px;
		}
	}
	.el-dialog__body {
		/*padding: 20px;*/
		height: 100%;
	}
	.el-scrollbar .el-scrollbar__wrap .el-scrollbar__view {
		height: 100%;
	}
}
</style>
