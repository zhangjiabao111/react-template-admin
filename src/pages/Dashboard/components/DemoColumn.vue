<template>
  <v-chart class="chart" :option="chartOption" autoresize />
</template>

<script setup lang="ts">
import { ref } from "vue";
import VChart from "vue-echarts";
import { use } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { BarChart } from "echarts/charts";
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
} from "echarts/components";
import type { EChartsOption } from "echarts";

use([CanvasRenderer, BarChart, TitleComponent, TooltipComponent, GridComponent]);

const chartOption = ref<EChartsOption>({
  tooltip: {
    trigger: "axis",
    axisPointer: {
      type: "shadow",
    },
  },
  grid: {
    left: "3%",
    right: "4%",
    bottom: "3%",
    containLabel: true,
  },
  xAxis: {
    type: "category",
    data: [
      "家具家电",
      "粮油副食",
      "生鲜水果",
      "美容洗护",
      "母婴用品",
      "进口食品",
      "食品饮料",
      "家庭清洁",
    ],
    axisLabel: {
      rotate: 30,
      interval: 0,
    },
  },
  yAxis: {
    type: "value",
    name: "销售额",
  },
  series: [
    {
      name: "销售额",
      type: "bar",
      data: [38, 52, 61, 145, 48, 38, 38, 38],
      itemStyle: {
        color: "#409eff",
      },
      label: {
        show: true,
        position: "top",
        color: "#fff",
      },
    },
  ],
});
</script>

<style scoped>
.chart {
  height: 350px;
}
</style>
