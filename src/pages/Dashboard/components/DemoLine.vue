<template>
  <v-chart class="chart" :option="chartOption" autoresize />
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import VChart from "vue-echarts";
import { use } from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { LineChart } from "echarts/charts";
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
} from "echarts/components";
import type { EChartsOption } from "echarts";

use([
  CanvasRenderer,
  LineChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
]);

const chartOption = ref<EChartsOption>({
  tooltip: {
    trigger: "axis",
  },
  legend: {
    data: ["广告", "直播", "视频"],
  },
  grid: {
    left: "3%",
    right: "4%",
    bottom: "3%",
    containLabel: true,
  },
  xAxis: {
    type: "category",
    boundaryGap: false,
    data: ["2012", "2013", "2014", "2015", "2016", "2017", "2018"],
  },
  yAxis: {
    type: "value",
    axisLabel: {
      formatter: (value: number) => {
        return value.toString().replace(/\d{1,3}(?=(\d{3})+$)/g, (s) => s + ",");
      },
    },
  },
  color: ["#1979C9", "#D62A0D", "#FAA219"],
  series: [
    {
      name: "广告",
      type: "line",
      stack: "Total",
      data: [120, 132, 101, 134, 90, 230, 210],
    },
    {
      name: "直播",
      type: "line",
      stack: "Total",
      data: [220, 182, 191, 234, 290, 330, 310],
    },
    {
      name: "视频",
      type: "line",
      stack: "Total",
      data: [150, 232, 201, 154, 190, 330, 410],
    },
  ],
});

onMounted(async () => {
  try {
    const response = await fetch(
      "https://gw.alipayobjects.com/os/bmw-prod/55424a73-7cb8-4f79-b60d-3ab627ac5698.json"
    );
    const data = await response.json();
    if (data && data.length > 0) {
      const categories = [...new Set(data.map((item: any) => item.category))];
      const years = [...new Set(data.map((item: any) => item.year))].sort();
      
      chartOption.value.legend = {
        data: categories,
      };
      chartOption.value.xAxis = {
        type: "category",
        boundaryGap: false,
        data: years,
      };
      chartOption.value.series = categories.map((category: string) => ({
        name: category,
        type: "line",
        stack: "Total",
        data: years.map((year: string) => {
          const item = data.find((d: any) => d.year === year && d.category === category);
          return item ? item.value : 0;
        }),
      }));
    }
  } catch (error) {
    console.log("fetch data failed", error);
  }
});
</script>

<style scoped>
.chart {
  height: 300px;
}
</style>
