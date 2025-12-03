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
      data: ["入库量", "出库量"],
    },
    xAxis: {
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
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "入库量",
        type: "line",
        data: [200, 180, 220, 190, 240, 210, 260, 230, 250, 220, 280, 240],
        itemStyle: {
          color: "#52c41a",
        },
        smooth: true,
      },
      {
        name: "出库量",
        type: "line",
        data: [180, 160, 190, 170, 200, 180, 220, 200, 210, 190, 230, 200],
        itemStyle: {
          color: "#ff4d4f",
        },
        smooth: true,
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
