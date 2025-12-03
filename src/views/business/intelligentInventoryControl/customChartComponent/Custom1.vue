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
    tooltip: {
      trigger: "axis",
    },
    legend: {
      data: ["当前库存", "总容量"],
    },
    xAxis: {
      type: "category",
      data: ["主仓库", "分仓库A", "分仓库B", "分仓库C", "分仓库D"],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "当前库存",
        type: "bar",
        data: [2000, 1500, 800, 1200, 600],
        itemStyle: {
          color: "#1890ff",
        },
      },
      {
        name: "总容量",
        type: "bar",
        data: [2500, 2000, 1000, 1500, 800],
        itemStyle: {
          color: "#52c41a",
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
