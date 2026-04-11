<template>
  <div class="dashboard">
    <el-row :gutter="20" class="card-row">
      <el-col v-for="item in cardData" :key="item.title" :xs="24" :sm="12" :md="6">
        <el-card shadow="hover" class="stat-card">
          <div class="card-content">
            <div class="card-icon" :style="{ backgroundColor: item.color }">
              <el-icon :size="30"><component :is="item.icon" /></el-icon>
            </div>
            <div class="card-info">
              <div class="card-title">{{ item.title }}</div>
              <div class="card-value">{{ item.value }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="chart-card">
      <template #header>
        <span>访问趋势</span>
      </template>
      <div ref="lineChartRef" class="chart-container"></div>
    </el-card>

    <el-row :gutter="20" class="chart-row">
      <el-col :xs="24" :md="12">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <span>销售统计</span>
          </template>
          <div ref="barChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="12">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <span>分类占比</span>
          </template>
          <div ref="pieChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, reactive } from 'vue'

  const lineChartRef = ref<HTMLElement>()
  const barChartRef = ref<HTMLElement>()
  const pieChartRef = ref<HTMLElement>()

  const cardData = reactive([
    { title: '总用户', value: '8,846', icon: 'User', color: '#409eff' },
    { title: '销售额', value: '¥126,560', icon: 'Money', color: '#67c23a' },
    { title: '订单数', value: '2,234', icon: 'ShoppingCart', color: '#e6a23c' },
    { title: '访问量', value: '56,789', icon: 'TrendCharts', color: '#f56c6c' },
  ])

  const lineChartData = [820, 932, 901, 934, 1290, 1330, 1320]
  const barChartData = [320, 332, 301, 334, 390, 330, 320]
  const pieChartData = [
    { value: 1048, name: '搜索引擎' },
    { value: 735, name: '直接访问' },
    { value: 580, name: '邮件营销' },
    { value: 484, name: '联盟广告' },
    { value: 300, name: '视频广告' },
  ]

  onMounted(() => {
    renderCharts()
  })

  const renderCharts = () => {
    if (lineChartRef.value) {
      lineChartRef.value.innerHTML = `
      <div style="display: flex; align-items: flex-end; height: 200px; gap: 20px; padding: 20px;">
        ${lineChartData
          .map(
            (v) => `
          <div style="flex: 1; background: linear-gradient(to top, #409eff, #79bbff);
                      height: ${v / 15}%; border-radius: 4px 4px 0 0;
                      display: flex; justify-content: center; align-items: flex-end; padding-bottom: 8px;">
            <span style="color: #fff; font-size: 12px;">${v}</span>
          </div>
        `,
          )
          .join('')}
      </div>
    `
    }

    if (barChartRef.value) {
      barChartRef.value.innerHTML = `
      <div style="display: flex; align-items: flex-end; height: 200px; gap: 20px; padding: 20px;">
        ${barChartData
          .map(
            (v) => `
          <div style="flex: 1; background: linear-gradient(to top, #67c23a, #95d475);
                      height: ${v / 4}%; border-radius: 4px 4px 0 0;"></div>
        `,
          )
          .join('')}
      </div>
    `
    }

    if (pieChartRef.value) {
      const total = pieChartData.reduce((sum, item) => sum + item.value, 0)
      pieChartRef.value.innerHTML = `
      <div style="padding: 20px;">
        ${pieChartData
          .map(
            (item) => `
          <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
            <span>${item.name}</span>
            <span>${((item.value / total) * 100).toFixed(1)}%</span>
          </div>
        `,
          )
          .join('')}
      </div>
    `
    }
  }
</script>

<style scoped lang="scss">
  .dashboard {
    .card-row {
      margin-bottom: 20px;
    }

    .stat-card {
      margin-bottom: 20px;

      .card-content {
        display: flex;
        align-items: center;
      }

      .card-icon {
        width: 60px;
        height: 60px;
        border-radius: 8px;
        display: flex;
        justify-content: center;
        align-items: center;
        color: #fff;
      }

      .card-info {
        margin-left: 16px;

        .card-title {
          font-size: 14px;
          color: #909399;
        }

        .card-value {
          font-size: 24px;
          font-weight: 600;
          color: #303133;
          margin-top: 4px;
        }
      }
    }

    .chart-card {
      margin-bottom: 20px;
    }

    .chart-container {
      min-height: 250px;
    }

    .chart-row {
      margin-top: 20px;
    }
  }
</style>
