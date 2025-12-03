<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="财务效益分析"
        />
      </flex-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="成本构成分析"
          headerColor="#000"
          :headerShow="true"
        >
          <custom-1 class="custom_1" />
        </card-component>
        <card-component
          id="card_3"
          class="card_3"
          shadow="always"
          title="收入成本趋势"
          headerColor="#000"
          :headerShow="true"
        >
          <custom-2 class="custom_2" />
        </card-component>
      </flex-component>
      <card-component
        id="card_4"
        class="card_4"
        shadow="always"
        title="损益预测"
        headerColor="#000"
        :headerShow="true"
      >
        <custom-3 class="custom_3" />
      </card-component>
      <card-component
        id="card_5"
        class="card_5"
        shadow="always"
        title="多维度效益对比"
        headerColor="#000"
        :headerShow="true"
      >
        <!-- 高级表格 -->
        <div id="table_1" class="table_1 table-render-box">
          <el-table
            class="custom-table-default"
            highlight-current-row
            :data="table1List"
            :tooltip-options="{
              'popper-class': 'custom-table-tool-tips-default table-tool-tips',
            }"
            :style="{ '--lineHeight': '23px' }"
            @select="table1Select"
            @select-all="table1SelectAll"
            :stripe="true"
            :border="true"
            max-height="400"
          >
            <!-- 表格列 -->
            <el-table-column
              prop="dimension"
              label="维度"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="revenue"
              label="收入(万元)"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="cost"
              label="成本(万元)"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="profit"
              label="利润(万元)"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="profitRate"
              label="利润率(%)"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
              <template #default="scope">
                <component
                  :is="$tableUtils.setTableColumnCompName('tagText')"
                  :style="$tableUtils.setConfigureComponentStyle('center')"
                  :configObject="table1CustomData.profitRate.configData"
                  :filterArray="table1CustomData.profitRate.filterData"
                  :columnValue="scope.row.profitRate"
                />
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            background
            :popper-class="$setPopperClass('default')"
            layout="total, sizes, prev, pager, next, jumper"
            class="custom-pagination-default"
            :total="table1Total"
            v-model:page-size="table1PageSize"
            :page-sizes="[10, 20, 50, 100]"
            v-model:current-page="table1PageNumber"
          >
          </el-pagination>
        </div>
      </card-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./operationalBenefitAnalysis";
import mixinConfig from "./operationalBenefitAnalysisConfig";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "operationalBenefitAnalysis",
  components: {
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {},
      table1List: [
        {
          cost: "106.5",
          profitRate: "15.2",
          revenue: "125.6",
          id: "NRzCvi",
          dimension: "电子产品",
          profit: "19.1",
        },
        {
          cost: "81.7",
          profitRate: "8.5",
          revenue: "89.3",
          id: "cRblMx",
          dimension: "日用品",
          profit: "7.6",
        },
        {
          cost: "136.8",
          profitRate: "12.8",
          revenue: "156.8",
          id: "ASfpao",
          dimension: "食品饮料",
          profit: "20.0",
        },
        {
          cost: "80.5",
          profitRate: "18.3",
          revenue: "98.5",
          id: "JoOUEL",
          dimension: "服装鞋帽",
          profit: "18.0",
        },
        {
          cost: "69.2",
          profitRate: "6.7",
          revenue: "74.2",
          id: "RcZHWl",
          dimension: "家居用品",
          profit: "5.0",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 5,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        profitRate: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "15.2",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "15.2",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "8.5",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "8.5",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "12.8",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "12.8",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "18.3",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "18.3",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "6.7",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "6.7",
            },
          ],
        },
      },
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {
    table1Select(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1SelectAll(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1Mounted() {},
  },
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .normal_1 {
    padding: 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .flex_2 {
      margin: 0px 0px 20px 0px;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: space-between;
      .text_1 {
        font-size: 24px;
        box-sizing: border-box;
        color: #303133;
        font-weight: bold;
        display: flex;
      }
    }
    .flex_1 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .card_2 {
        box-sizing: border-box;
        flex: 1;
        height: 400px;
        .custom_1 {
          width: 100%;
          box-sizing: border-box;
          height: 100%;
        }
      }
      .card_3 {
        box-sizing: border-box;
        flex: 1;
        height: 400px;
        .custom_2 {
          width: 100%;
          box-sizing: border-box;
          height: 100%;
        }
      }
    }
    .card_4 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 350px;
      .custom_3 {
        width: 100%;
        box-sizing: border-box;
        height: 100%;
      }
    }
    .card_5 {
      box-sizing: border-box;
      .table_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
      }
    }
  }
}
</style>
