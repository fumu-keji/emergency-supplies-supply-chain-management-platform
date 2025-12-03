<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <normal-component id="normal_2" ref="normal_2" class="normal_2">
          <text-component
            id="text_1"
            ref="text_1"
            class="text_1"
            text="运营监控看板"
          />
        </normal-component>
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            icon="Refresh"
            buttonText="刷新"
          />
        </flex-component>
      </flex-component>
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <normal-component id="normal_3" ref="normal_3" class="normal_3">
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_3"
                ref="text_3"
                class="text_3"
                text="总仓库数"
              />
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="156"
              />
            </normal-component>
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="8293837581582374.png"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_5" ref="normal_5" class="normal_5">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="总库存价值"
              />
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="￥8,456万"
              />
            </normal-component>
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="8293837839532070.png"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_7" ref="normal_7" class="normal_7">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <normal-component id="normal_8" ref="normal_8" class="normal_8">
              <text-component
                id="text_7"
                ref="text_7"
                class="text_7"
                text="在途运单数"
              />
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="3,247"
              />
            </normal-component>
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="8293837581582374.png"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_9" ref="normal_9" class="normal_9">
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <normal-component id="normal_10" ref="normal_10" class="normal_10">
              <text-component
                id="text_9"
                ref="text_9"
                class="text_9"
                text="今日完成配送"
              />
              <text-component
                id="text_10"
                ref="text_10"
                class="text_10"
                text="892"
              />
            </normal-component>
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="8293837839532070.png"
            />
          </flex-component>
        </normal-component>
      </flex-component>
      <flex-component id="flex_8" ref="flex_8" class="flex_8">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="库存周转率趋势"
          headerColor="#000"
          :headerShow="true"
        >
          <custom-1 class="custom_1" />
        </card-component>
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="仓库库存分布"
          headerColor="#000"
          :headerShow="true"
        >
          <custom-2 class="custom_2" />
        </card-component>
      </flex-component>
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="异常事件列表"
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
            max-height="270"
          >
            <!-- 表格列 -->
            <el-table-column
              prop="type"
              label="事件类型"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="level"
              label="级别"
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
                  :configObject="table1CustomData.level.configData"
                  :filterArray="table1CustomData.level.filterData"
                  :columnValue="scope.row.level"
                />
              </template>
            </el-table-column>
            <el-table-column
              prop="description"
              label="描述"
              width=""
              minWidth="200"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="time"
              label="发生时间"
              width=""
              minWidth="150"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <!-- 操作列 -->
            <el-table-column
              label="操作"
              type="operateButton"
              width="120"
              align="left"
            >
              <template #default="scope">
                <div class="operate-box operate-box-left">
                  <button-component
                    icon=""
                    type="primary"
                    :style="{ 'margin-left': '0px' }"
                    plain
                    compSize="default"
                    buttonText="处理"
                  />
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </card-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./operationMonitoringDashboard";
import mixinConfig from "./operationMonitoringDashboardConfig";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "operationMonitoringDashboard",
  components: {
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_1: "",
      },
      table1List: [
        {
          level: "high",
          description: "北京仓库A类物资库存低于安全阈值",
          type: "库存不足",
          time: "2024-01-15 13:45",
          id: "VuKpFt",
        },
        {
          level: "medium",
          description: "订单SO2024011005运输时间超过预期",
          type: "运输超时",
          time: "2024-01-15 12:30",
          id: "auNSkz",
        },
        {
          level: "high",
          description: "客户订单PO2024010802未按时交付",
          type: "订单逾期",
          time: "2024-01-15 11:20",
          id: "kPtAZV",
        },
        {
          level: "low",
          description: "上海仓库3号货架传感器异常",
          type: "设备故障",
          time: "2024-01-15 10:15",
          id: "aZLzil",
        },
        {
          level: "medium",
          description: "广州仓库B类物资库存低于安全阈值",
          type: "库存不足",
          time: "2024-01-15 09:30",
          id: "TIjWEX",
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
        level: {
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
              tagName: "高",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "high",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "medium",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "低",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "low",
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
      .normal_2 {
        box-sizing: border-box;
        .text_1 {
          font-size: 24px;
          box-sizing: border-box;
          color: #303133;
          font-weight: bold;
          display: flex;
        }
      }
      .flex_2 {
        box-sizing: border-box;
        align-items: center;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        .select_1 {
          width: 150px;
          overflow-x: hidden;
          box-sizing: border-box;
          overflow-y: hidden;
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
    }
    .flex_3 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .normal_3 {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        box-sizing: border-box;
        .flex_4 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_4 {
            box-sizing: border-box;
            .text_3 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_4 {
              margin: 8px 0px 0px 0px;
              color: #303133;
              display: block;
              box-sizing: border-box;
              font-size: 28px;
              font-weight: bold;
              margin-top: 8px;
            }
          }
          .image_1 {
            width: 48px;
            box-sizing: border-box;
            height: 48px;
          }
        }
      }
      .normal_5 {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        box-sizing: border-box;
        .flex_5 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_6 {
            box-sizing: border-box;
            .text_5 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_6 {
              margin: 8px 0px 0px 0px;
              color: #303133;
              display: block;
              box-sizing: border-box;
              font-size: 28px;
              font-weight: bold;
              margin-top: 8px;
            }
          }
          .image_2 {
            width: 48px;
            box-sizing: border-box;
            height: 48px;
          }
        }
      }
      .normal_7 {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        box-sizing: border-box;
        .flex_6 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_8 {
            box-sizing: border-box;
            .text_7 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_8 {
              margin: 8px 0px 0px 0px;
              color: #303133;
              display: block;
              box-sizing: border-box;
              font-size: 28px;
              font-weight: bold;
              margin-top: 8px;
            }
          }
          .image_3 {
            width: 48px;
            box-sizing: border-box;
            height: 48px;
          }
        }
      }
      .normal_9 {
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 20px;
        border-radius: 8px;
        flex: 1;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        box-sizing: border-box;
        .flex_7 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_10 {
            box-sizing: border-box;
            .text_9 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_10 {
              margin: 8px 0px 0px 0px;
              color: #303133;
              display: block;
              box-sizing: border-box;
              font-size: 28px;
              font-weight: bold;
              margin-top: 8px;
            }
          }
          .image_4 {
            width: 48px;
            box-sizing: border-box;
            height: 48px;
          }
        }
      }
    }
    .flex_8 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .card_1 {
        box-sizing: border-box;
        flex: 1;
        height: 400px;
        .custom_1 {
          width: 100%;
          box-sizing: border-box;
          height: 100%;
        }
      }
      .card_2 {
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
    .card_3 {
      width: 100%;
      overflow-x: hidden;
      box-sizing: border-box;
      overflow-y: hidden;
      .table_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
      }
    }
  }
}
</style>
