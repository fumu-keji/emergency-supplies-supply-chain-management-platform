<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    color: ["#5470c6", "#91cc75", "#fac858"],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        crossStyle: {
          color: "#999",
        },
      },
    },
    legend: {
      data: ["收入", "成本", "利润率"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: [
      {
        type: "category",
        data: [
          "1月",
          "2月",
          "3月",
          "4月",
          "5月",
          "6月",
          "7月",
          "8月",
          "9月",
          "10月",
          "11月",
          "12月",
        ],
        axisPointer: {
          type: "shadow",
        },
      },
    ],
    yAxis: [
      {
        type: "value",
        name: "金额",
        min: 0,
        axisLabel: {
          formatter: "{value} 万",
        },
      },
      {
        type: "value",
        name: "利润率",
        min: 0,
        axisLabel: {
          formatter: "{value} %",
        },
      },
    ],
    series: [
      {
        name: "收入",
        type: "bar",
        data: [
          45.2, 48.6, 52.3, 49.8, 54.2, 58.6, 55.3, 59.7, 62.4, 58.9, 63.2,
          67.8,
        ],
      },
      {
        name: "成本",
        type: "bar",
        data: [
          38.5, 41.2, 44.8, 42.6, 46.3, 49.8, 47.2, 50.6, 52.8, 49.7, 53.5,
          56.9,
        ],
      },
      {
        name: "利润率",
        type: "line",
        yAxisIndex: 1,
        data: [
          14.8, 15.2, 14.3, 14.5, 14.6, 15.0, 14.7, 15.2, 15.4, 15.6, 15.4,
          16.0,
        ],
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
