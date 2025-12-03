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
    color: ["#409EFF", "#67C23A", "#E6A23C", "#F56C6C", "#909399"],
    radar: {
      indicator: [
        {
          name: "物资结构健康度",
          max: 100,
        },
        {
          name: "客户满意度",
          max: 100,
        },
        {
          name: "作业成本控制",
          max: 100,
        },
        {
          name: "人员效能",
          max: 100,
        },
        {
          name: "库存周转率",
          max: 100,
        },
        {
          name: "配送及时率",
          max: 100,
        },
      ],
      radius: "70%",
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: [92, 88, 75, 85, 90, 87],
            name: "当前评分",
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(64, 158, 255, 0.3)",
                },
                {
                  offset: 1,
                  color: "rgba(64, 158, 255, 0.1)",
                },
              ]),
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
