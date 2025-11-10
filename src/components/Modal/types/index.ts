import type { DialogProps } from 'element-plus'

export interface SmartModalProps extends DialogProps {
  // 扩展的属性
  showClose?: boolean
  fullscreen?: boolean
}

export interface SmartModalEmits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'open'): void
  (e: 'opened'): void
  (e: 'close'): void
  (e: 'closed'): void
} 