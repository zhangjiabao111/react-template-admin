<template>
  <div class="dashboard-container">
    <!-- 统计卡片 -->
    <el-row :gutter="20">
      <el-col :xs="24" :sm="12" :lg="6" v-for="item in statistics" :key="item.title">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon" :style="{ background: item.color }">
              <el-icon :size="32" color="#fff">
                <component :is="item.icon" />
              </el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-title">{{ item.title }}</div>
              <div class="stat-value">{{ item.value }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 图表区域 -->
    <el-row :gutter="20" class="chart-row">
      <el-col :span="24">
        <el-card shadow="hover">
          <template #header>
            <span>访问趋势</span>
          </template>
          <div class="chart-placeholder">
            <div class="mock-chart line-chart">
              <div class="chart-title">折线图区域</div>
              <div class="chart-content">
                <div
                  v-for="i in 7"
                  :key="i"
                  class="bar-item"
                  :style="{ height: `${Math.random() * 60 + 20}%` }"
                ></div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="chart-row">
      <el-col :xs="24" :lg="12">
        <el-card shadow="hover">
          <template #header>
            <span>分类统计</span>
          </template>
          <div class="chart-placeholder">
            <div class="mock-chart column-chart">
              <div class="chart-title">柱状图区域</div>
              <div class="chart-content">
                <div
                  v-for="i in 5"
                  :key="i"
                  class="bar-item"
                  :style="{ height: `${Math.random() * 70 + 30}%` }"
                ></div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="12">
        <el-card shadow="hover">
          <template #header>
            <span>占比分析</span>
          </template>
          <div class="chart-placeholder">
            <div class="mock-chart pie-chart">
              <div class="chart-title">饼图区域</div>
              <div class="pie-content">
                <div
                  class="pie-circle"
                  :style="{
                    background: `conic-gradient(#409EFF 0deg 120deg, #67C23A 120deg 240deg, #E6A23C 240deg 360deg)`,
                  }"
                ></div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const statistics = ref([
  { title: '总访问量', value: '102,400', icon: 'View', color: '#409EFF' },
  { title: '用户数', value: '8,846', icon: 'UserFilled', color: '#67C23A' },
  { title: '订单数', value: '9,680', icon: 'ShoppingCartFull', color: '#E6A23C' },
  { title: '销售额', value: '¥ 126,560', icon: 'Money', color: '#F56C6C' },
])
</script>

<style scoped lang="scss">
.dashboard-container {
  padding: 20px;

  .stat-card {
    margin-bottom: 20px;

    .stat-content {
      display: flex;
      align-items: center;

      .stat-icon {
        width: 64px;
        height: 64px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 16px;
      }

      .stat-info {
        .stat-title {
          font-size: 14px;
          color: #909399;
          margin-bottom: 8px;
        }

        .stat-value {
          font-size: 24px;
          font-weight: bold;
          color: #303133;
        }
      }
    }
  }

  .chart-row {
    margin-top: 0;
    margin-bottom: 20px;
  }

  .chart-placeholder {
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;

    .mock-chart {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .chart-title {
        font-size: 14px;
        color: #909399;
        margin-bottom: 20px;
      }

      .chart-content {
        display: flex;
        align-items: flex-end;
        gap: 20px;
        height: 200px;
        padding: 0 40px;

        .bar-item {
          width: 40px;
          background: linear-gradient(to top, #409eff, #79bbff);
          border-radius: 4px 4px 0 0;
          transition: height 0.3s;
        }
      }
    }

    .pie-content {
      .pie-circle {
        width: 150px;
        height: 150px;
        border-radius: 50%;
      }
    }
  }
}
</style>
