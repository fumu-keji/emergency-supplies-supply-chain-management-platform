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
    color: ["#409EFF"],
    xAxis: {
      type: "category",
      data: [
        "电子产品",
        "服装纺织",
        "食品饮料",
        "家居用品",
        "办公用品",
        "运动器材",
        "图书音像",
        "美妆护肤",
        "母婴用品",
        "汽车配件",
      ],
    },
    yAxis: {
      type: "value",
      name: "满意度得分",
    },
    series: [
      {
        data: [92, 88, 85, 90, 87, 83, 89, 91, 86, 84],
        type: "bar",
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#409EFF",
            },
            {
              offset: 1,
              color: "#79bbff",
            },
          ]),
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
