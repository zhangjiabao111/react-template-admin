<template>
  <div class="dashboard">
    <DemoCard />
    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="24" class="chart-card">
        <el-card>
          <template #header>
            <span>折线图</span>
          </template>
          <DemoLine />
        </el-card>
      </el-col>
    </el-row>
    <el-row :gutter="20" style="margin-top: 20px">
      <el-col :span="12" class="chart-card">
        <el-card>
          <template #header>
            <span>柱状图</span>
          </template>
          <DemoColumn />
        </el-card>
      </el-col>
      <el-col :span="12" class="chart-card">
        <el-card>
          <template #header>
            <span>饼图</span>
          </template>
          <DemoPie />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import DemoCard from "./components/DemoCard.vue";
import DemoLine from "./components/DemoLine.vue";
import DemoColumn from "./components/DemoColumn.vue";
import DemoPie from "./components/DemoPie.vue";
</script>

<style scoped>
.chart-card {
  background: white;
}
</style>
