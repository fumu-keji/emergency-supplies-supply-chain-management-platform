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
    color: ["#5470c6", "#91cc75"],
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["实际利润", "预测利润"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: ["10月", "11月", "12月", "1月", "2月", "3月"],
    },
    yAxis: {
      type: "value",
      axisLabel: {
        formatter: "{value} 万",
      },
    },
    series: [
      {
        name: "实际利润",
        type: "line",
        data: [8.9, 9.7, 10.2, null, null, null],
      },
      {
        name: "预测利润",
        type: "line",
        data: [null, null, 10.2, 10.8, 11.3, 11.9],
        lineDashOffset: 5,
        lineStyle: {
          type: "dashed",
        },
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
