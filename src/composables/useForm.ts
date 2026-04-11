import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

interface UseFormOptions<T> {
  initialValues: T
  rules?: FormRules
  submitApi: (values: T) => Promise<any>
  successMsg?: string
  callback?: () => void
}

export function useForm<T extends Record<string, any>>(options: UseFormOptions<T>) {
  const { initialValues, rules = {}, submitApi, successMsg = '操作成功', callback } = options

  const formRef = ref<FormInstance>()
  const loading = ref(false)
  const form = reactive<T>({ ...initialValues })

  const resetForm = () => {
    Object.keys(initialValues).forEach((key) => {
      ;(form as any)[key] = initialValues[key]
    })
    formRef.value?.resetFields()
  }

  const submitForm = async () => {
    if (!formRef.value) return

    const valid = await formRef.value.validate().catch(() => false)
    if (!valid) return

    loading.value = true
    try {
      await submitApi(form)
      ElMessage.success(successMsg)
      callback?.()
    } catch (error) {
      console.error('Form submit error:', error)
    } finally {
      loading.value = false
    }
  }

  return {
    formRef,
    loading,
    form,
    rules,
    resetForm,
    submitForm,
  }
}
