import { ref, reactive } from 'vue'

interface UseTableOptions {
  api: (params: any) => Promise<any>
  params?: Record<string, any>
  immediate?: boolean
}

export function useTable(options: UseTableOptions) {
  const { api, params = {}, immediate = true } = options

  const loading = ref(false)
  const data = ref<any[]>([])
  const total = ref(0)

  const queryParams = reactive({
    page: 1,
    size: 10,
    ...params,
  })

  const getList = async () => {
    loading.value = true
    try {
      const res = await api(queryParams)
      data.value = res.list || res.rows || []
      total.value = res.total || 0
    } catch (error) {
      console.error('Get table data error:', error)
    } finally {
      loading.value = false
    }
  }

  const handleQuery = () => {
    queryParams.page = 1
    getList()
  }

  const resetQuery = () => {
    Object.keys(params).forEach((key) => {
      ;(queryParams as any)[key] = params[key]
    })
    queryParams.page = 1
    getList()
  }

  const handleSizeChange = (val: number) => {
    queryParams.size = val
    getList()
  }

  const handleCurrentChange = (val: number) => {
    queryParams.page = val
    getList()
  }

  if (immediate) {
    getList()
  }

  return {
    loading,
    data,
    total,
    queryParams,
    getList,
    handleQuery,
    resetQuery,
    handleSizeChange,
    handleCurrentChange,
  }
}
