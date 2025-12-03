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
    color: [
      "#5470c6",
      "#91cc75",
      "#fac858",
      "#ee6666",
      "#73c0de",
      "#3ba272",
      "#fc8452",
      "#9a60b4",
    ],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
      formatter: function (params) {
        return params[0].name + ": " + params[0].value + "万元";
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
        "总收入",
        "仓储成本",
        "运输成本",
        "人力成本",
        "其他成本",
        "总成本",
        "净利润",
      ],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "成本构成",
        type: "bar",
        data: [
          {
            value: 544.4,
            itemStyle: {
              color: "#5470c6",
            },
          },
          {
            value: -89.5,
            itemStyle: {
              color: "#ee6666",
            },
          },
          {
            value: -125.8,
            itemStyle: {
              color: "#ee6666",
            },
          },
          {
            value: -156.3,
            itemStyle: {
              color: "#ee6666",
            },
          },
          {
            value: -45.2,
            itemStyle: {
              color: "#ee6666",
            },
          },
          {
            value: -416.8,
            itemStyle: {
              color: "#91cc75",
            },
          },
          {
            value: 127.6,
            itemStyle: {
              color: "#fac858",
            },
          },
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
