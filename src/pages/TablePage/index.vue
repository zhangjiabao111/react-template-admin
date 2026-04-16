<template>
  <div class="table-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>高级表格</span>
          <div>
            <el-button type="primary" @click="handleRefresh">
              <el-icon><Plus /></el-icon>
              新建
            </el-button>
          </div>
        </div>
      </template>

      <el-form :model="searchForm" inline class="search-form">
        <el-form-item label="标题">
          <el-input
            v-model="searchForm.title"
            placeholder="请输入标题"
            clearable
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select
            v-model="searchForm.state"
            placeholder="请选择状态"
            clearable
          >
            <el-option label="未解决" value="open" />
            <el-option label="已解决" value="closed" />
            <el-option label="解决中" value="processing" />
          </el-select>
        </el-form-item>
        <el-form-item label="创建时间">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table
        v-loading="loading"
        :data="tableData"
        border
        stripe
        style="width: 100%"
      >
        <el-table-column type="index" label="序号" width="60" />
        <el-table-column
          prop="title"
          label="标题"
          min-width="200"
          :show-overflow-tooltip="true"
        >
          <template #default="{ row }">
            <el-tooltip :content="row.title" placement="top">
              <span>{{ row.title }}</span>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column prop="state" label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.state)">
              {{ getStatusText(row.state) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="labels" label="标签" min-width="150">
          <template #default="{ row }">
            <el-tag
              v-for="label in row.labels"
              :key="label.name"
              :color="label.color"
              style="margin-right: 4px"
            >
              {{ label.name }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column
          prop="created_at"
          label="创建时间"
          width="180"
          :formatter="formatDate"
        />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row, $index }">
            <el-button type="primary" link @click="handleEdit(row)">
              编辑
            </el-button>
            <el-button type="primary" link @click="handleView(row)">
              查看
            </el-button>
            <el-dropdown @command="(command) => handleCommand(command, row)">
              <span class="el-dropdown-link">
                更多
                <el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="copy">复制</el-dropdown-item>
                  <el-dropdown-item command="delete" divided>删除</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="pagination.total"
        layout="total, sizes, prev, pager, next, jumper"
        style="margin-top: 20px; justify-content: flex-end"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import dayjs from "dayjs";
import { getTable, type TableItem } from "@services/table";
import { Plus, ArrowDown } from "@element-plus/icons-vue";

const loading = ref(false);
const tableData = ref<TableItem[]>([]);

const searchForm = reactive({
  title: "",
  state: "",
  dateRange: [] as string[],
});

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 0,
});

const getStatusType = (state: string) => {
  const map: Record<string, "danger" | "success" | "warning"> = {
    open: "danger",
    closed: "success",
    processing: "warning",
  };
  return map[state] || "info";
};

const getStatusText = (state: string) => {
  const map: Record<string, string> = {
    open: "未解决",
    closed: "已解决",
    processing: "解决中",
  };
  return map[state] || state;
};

const formatDate = (row: TableItem) => {
  return dayjs(row.created_at).format("YYYY-MM-DD HH:mm:ss");
};

const fetchData = async () => {
  loading.value = true;
  try {
    const res = await getTable();
    if (res.code === 200) {
      tableData.value = res.data;
      pagination.total = res.data.length;
    }
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
  ElMessage.success("搜索成功");
  fetchData();
};

const handleReset = () => {
  searchForm.title = "";
  searchForm.state = "";
  searchForm.dateRange = [];
  fetchData();
};

const handleRefresh = () => {
  ElMessage.success("刷新成功");
  fetchData();
};

const handleEdit = (row: TableItem) => {
  ElMessage.info(`编辑: ${row.title}`);
};

const handleView = (row: TableItem) => {
  ElMessage.info(`查看: ${row.title}`);
};

const handleCommand = (command: string, row: TableItem) => {
  if (command === "copy") {
    ElMessage.success(`已复制: ${row.title}`);
  } else if (command === "delete") {
    ElMessageBox.confirm("此操作将永久删除该记录, 是否继续?", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    })
      .then(() => {
        const index = tableData.value.findIndex((item) => item.id === row.id);
        if (index > -1) {
          tableData.value.splice(index, 1);
        }
        ElMessage.success("删除成功!");
      })
      .catch(() => {
        ElMessage.info("已取消删除");
      });
  }
};

const handleSizeChange = () => {
  fetchData();
};

const handleCurrentChange = () => {
  fetchData();
};

onMounted(() => {
  fetchData();
});
</script>

<style scoped>
.table-page {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.search-form {
  margin-bottom: 20px;
}

.el-dropdown-link {
  cursor: pointer;
  color: #409eff;
  display: inline-flex;
  align-items: center;
}
</style>
