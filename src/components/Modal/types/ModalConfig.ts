// src/types/ModalConfig.ts
export interface ModalConfig {
	name?: string // 组件名字，用来ref组件获取组件的方法属性
	contentComponent?: any // 组件，必须
	data?: any // 组件数据
	title?: string // 弹窗标题
	draggable?: boolean // 是否拖动
	isShowFullscreen?: boolean // 是否显示全屏按钮
	confirmLabel?: string // 确认按钮文字 value为空不显示，无key是默认文字
	cancelLabel?: string // 取消按钮文字 value为空不显示，无key是默认文字
	percentWidth?: string // 宽度百分比
	heightVh?: string // 高度Vh
	closeOnClickModal?: boolean // 点击遮罩关闭
	onConfirm?: Function // 确认按钮回调
	onCancel?: Function // 取消按钮回调
	onBeforeClose?: Function // 关闭弹窗回调
	onUpdate?: Function // 更新回调
}
