<template>
  <div class="table-page">
    <el-card shadow="never">
      <template #header>
        <div class="card-header">
          <span>高级表格</span>
          <div class="header-actions">
            <el-button type="primary" :icon="Plus" @click="handleAdd">新建</el-button>
            <el-dropdown>
              <el-button :icon="More" />
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item>导出数据</el-dropdown-item>
                  <el-dropdown-item>批量删除</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </div>
      </template>

      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="标题">
          <el-input v-model="searchForm.title" placeholder="请输入标题" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.state" placeholder="请选择状态" clearable>
            <el-option label="未解决" value="open" />
            <el-option label="已解决" value="closed" />
            <el-option label="解决中" value="processing" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="-"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="resetSearch">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table v-loading="loading" :data="tableData" stripe border>
        <el-table-column type="index" label="#" width="60" />
        <el-table-column prop="title" label="标题" min-width="200" show-overflow-tooltip />
        <el-table-column prop="state" label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="getStateType(row.state)">{{ getStateText(row.state) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="labels" label="标签" width="200">
          <template #default="{ row }">
            <el-tag
              v-for="label in row.labels"
              :key="label.name"
              :style="{ backgroundColor: label.color, color: '#fff', marginRight: '4px' }"
              size="small"
            >
              {{ label.name }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="创建时间" width="180">
          <template #default="{ row }">
            {{ formatDate(row.created_at) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
            <el-button type="primary" link @click="handleView(row)">查看</el-button>
            <el-dropdown @command="(cmd: string) => handleCommand(cmd, row)">
              <el-button type="primary" link>
                更多<el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="copy">复制</el-dropdown-item>
                  <el-dropdown-item command="delete">删除</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="pagination.total"
        layout="total, sizes, prev, pager, next, jumper"
        class="pagination"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive, onMounted } from 'vue'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { Plus, More, ArrowDown } from '@element-plus/icons-vue'
  import { getTableData } from '@services/table'
  import { formatDateTime } from '@utils/func'

  interface TableItem {
    id: string
    title: string
    state: string
    labels: { name: string; color: string }[]
    created_at: string
  }

  const loading = ref(false)
  const tableData = ref<TableItem[]>([])

  const searchForm = reactive({
    title: '',
    state: '',
    dateRange: [] as string[],
  })

  const pagination = reactive({
    page: 1,
    pageSize: 10,
    total: 0,
  })

  const fetchData = async () => {
    loading.value = true
    try {
      const res = await getTableData()
      tableData.value = res.data
      pagination.total = res.data.length
    } finally {
      loading.value = false
    }
  }

  onMounted(() => {
    fetchData()
  })

  const getStateType = (state: string) => {
    const map: Record<string, string> = {
      open: 'danger',
      closed: 'success',
      processing: 'warning',
    }
    return map[state] || 'info'
  }

  const getStateText = (state: string) => {
    const map: Record<string, string> = {
      open: '未解决',
      closed: '已解决',
      processing: '解决中',
    }
    return map[state] || state
  }

  const formatDate = (date: string) => {
    return formatDateTime(date, 'YYYY-MM-DD HH:mm')
  }

  const handleSearch = () => {
    fetchData()
  }

  const resetSearch = () => {
    searchForm.title = ''
    searchForm.state = ''
    searchForm.dateRange = []
    fetchData()
  }

  const handleAdd = () => {
    ElMessage.info('新建功能')
  }

  const handleEdit = (row: TableItem) => {
    ElMessage.info(`编辑: ${row.title}`)
  }

  const handleView = (row: TableItem) => {
    ElMessage.info(`查看: ${row.title}`)
  }

  const handleCommand = (command: string, _row: TableItem) => {
    if (command === 'delete') {
      ElMessageBox.confirm('确定要删除这条数据吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        ElMessage.success('删除成功')
        fetchData()
      })
    } else if (command === 'copy') {
      ElMessage.success('复制成功')
    }
  }

  const handleSizeChange = () => {
    fetchData()
  }

  const handleCurrentChange = () => {
    fetchData()
  }
</script>

<style scoped lang="scss">
  .table-page {
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .search-form {
      margin-bottom: 20px;
    }

    .pagination {
      margin-top: 20px;
      justify-content: flex-end;
    }
  }
</style>
