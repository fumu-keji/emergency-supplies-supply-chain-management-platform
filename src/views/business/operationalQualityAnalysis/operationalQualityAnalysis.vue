<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="供应链运营质量评估"
        />
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <date-range-picker-component
            ref="date_range_picker_1"
            id="date_range_picker_1"
            class="date_range_picker_1"
            :isFormOrSearch="false"
            :editable="true"
            v-model:value="modelOption.date_range_picker_1"
          />
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            placeholder="请选择分析维度"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </flex-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 40px"> 仓库 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 150px"
            placeholder="请选择仓库"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 80px"> 物资类别 </span>
          <select-component
            ref="select_3"
            id="select_3"
            class="select_3"
            style="width: 150px"
            placeholder="请选择类别"
            :compReadonly="false"
            v-model="modelOption.select_3"
            :optionItem="select3OptionItemsList"
          />
        </div>
        <div class="search-button-box default">
          <button-component
            compSize="default"
            type="primary"
            icon="Search"
            buttonText="查询"
          />
          <button-component
            :plain="true"
            compSize="default"
            type="default"
            icon="Refresh"
            buttonText="重置"
          />
        </div>
      </div>
      <flex-component id="flex_5" ref="flex_5" class="flex_5">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="综合质量评分"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <custom-1 class="custom_1" />
          </normal-component>
        </card-component>
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="客户满意度分析"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <custom-2 class="custom_2" />
          </normal-component>
        </card-component>
      </flex-component>
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <card-component
            id="card_3"
            class="card_3"
            shadow="always"
            title="作业成本分析"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <custom-3 class="custom_3" />
            </normal-component>
          </card-component>
        </flex-component>
        <card-component
          id="card_4"
          class="card_4"
          shadow="always"
          title="人员效能分析"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <!-- 高级表格 -->
            <div id="table_1" class="table_1 table-render-box">
              <el-table
                class="custom-table-default"
                highlight-current-row
                :data="table1List"
                :tooltip-options="{
                  'popper-class':
                    'custom-table-tool-tips-default table-tool-tips',
                }"
                :style="{ '--lineHeight': '23px' }"
                @select="table1Select"
                @select-all="table1SelectAll"
                :stripe="true"
                :border="true"
                max-height="350"
              >
                <!-- 表格列 -->
                <el-table-column
                  prop="warehouse"
                  label="仓库"
                  width=""
                  minWidth="80"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="orders"
                  label="人均处理订单数"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="efficiency"
                  label="拣货效率(件/小时)"
                  width=""
                  minWidth="110"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="accuracy"
                  label="准确率"
                  width=""
                  minWidth="80"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                  <template #default="scope">
                    <component
                      :is="$tableUtils.setTableColumnCompName('tagText')"
                      :style="$tableUtils.setConfigureComponentStyle('center')"
                      :configObject="table1CustomData.accuracy.configData"
                      :filterArray="table1CustomData.accuracy.filterData"
                      :columnValue="scope.row.accuracy"
                    />
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </normal-component>
        </card-component>
      </flex-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./operationalQualityAnalysis";
import mixinConfig from "./operationalQualityAnalysisConfig";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "operationalQualityAnalysis",
  components: {
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_3: "",
        select_2: "",
        select_1: "",
        date_range_picker_1: "",
      },
      table1List: [
        {
          efficiency: 85,
          accuracy: "99.5%",
          warehouse: "北京仓",
          orders: 125,
          id: "WLafnR",
        },
        {
          efficiency: 92,
          accuracy: "98.8%",
          warehouse: "上海仓",
          orders: 142,
          id: "ZbhzQd",
        },
        {
          efficiency: 78,
          accuracy: "97.2%",
          warehouse: "广州仓",
          orders: 118,
          id: "efwiQt",
        },
        {
          efficiency: 88,
          accuracy: "99.1%",
          warehouse: "深圳仓",
          orders: 135,
          id: "dCYXMc",
        },
        {
          efficiency: 72,
          accuracy: "96.5%",
          warehouse: "成都仓",
          orders: 98,
          id: "PyxnDK",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 0,
      table1Total: 5,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        accuracy: {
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
              tagName: "99.5%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "99.5%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "98.8%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "98.8%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "97.2%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "97.2%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "99.1%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "99.1%",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "96.5%",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "96.5%",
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
    .flex_1 {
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
      .flex_2 {
        box-sizing: border-box;
        align-items: center;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        :deep(.date_range_picker_1) {
          margin-right: 10px;
          margin: 0px 10px 0px 0px;
          box-sizing: border-box;
        }
        .select_1 {
          width: 150px;
          box-sizing: border-box;
        }
      }
    }
    .search_1 {
      padding: 15px 15px 15px 0px;
      background-color: rgba(255, 255, 255, 1);
      margin: 0px 0px 20px 0px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      .select_2 {
        box-sizing: border-box;
      }
      .select_3 {
        box-sizing: border-box;
      }
    }
    .flex_5 {
      align-content: flex-start;
      overflow-x: auto;
      overflow-y: hidden;
      align-items: flex-start;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      .card_1 {
        margin: 0px 0px 20px 0px;
        overflow-x: hidden;
        overflow-y: hidden;
        width: 50%;
        box-sizing: border-box;
        margin-bottom: 20px;
        height: 400px;
        .normal_2 {
          width: 100%;
          box-sizing: border-box;
          height: 100%;
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_2 {
        margin: 0px 0px 20px 0px;
        overflow-x: hidden;
        overflow-y: hidden;
        flex: 1;
        width: 50%;
        box-sizing: border-box;
        margin-bottom: 20px;
        height: 400px;
        .normal_3 {
          width: 100%;
          box-sizing: border-box;
          height: 100%;
          .custom_2 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
    .flex_3 {
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: 450px;
      .flex_4 {
        margin-right: 20px;
        margin: 0px 20px 0px 0px;
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        width: 60%;
        box-sizing: border-box;
        justify-content: flex-start;
        .card_3 {
          flex: 1;
          box-sizing: border-box;
          .normal_4 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
            .custom_3 {
              width: 100%;
              box-sizing: border-box;
              height: 100%;
            }
          }
        }
      }
      .card_4 {
        width: calc(40% - 20px);
        box-sizing: border-box;
        height: 100%;
        .normal_5 {
          width: 100%;
          box-sizing: border-box;
          height: calc(100% - 55px);
          .table_1 {
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
      }
    }
  }
}
</style>
