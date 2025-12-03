<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="运输追踪管理"
        />
      </flex-component>
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <image-component
            id="image_1"
            ref="image_1"
            class="image_1"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="在途运单数"
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="156"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="异常预警数"
            />
            <text-component id="text_5" ref="text_5" class="text_5" text="8" />
          </normal-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="待审核回单数"
            />
            <text-component id="text_7" ref="text_7" class="text_7" text="23" />
          </normal-component>
        </flex-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 55px"> 运单号 </span>
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入运单号"
            style="width: 250px"
            v-model="modelOption.input_1"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 承运商 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 250px"
            placeholder="请选择承运商"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 状态 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 250px"
            placeholder="请选择状态"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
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
      <flex-component id="flex_6" ref="flex_6" class="flex_6">
        <normal-component id="normal_5" ref="normal_5" class="normal_5">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="在途运单列表"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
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
                  max-height="430"
                >
                  <!-- 表格列 -->
                  <el-table-column
                    prop="waybillNo"
                    label="运单号"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="route"
                    label="起止地"
                    width=""
                    minWidth="150"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="carrier"
                    label="承运商"
                    width=""
                    minWidth="100"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="vehicle"
                    label="车辆"
                    width=""
                    minWidth="100"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="eta"
                    label="预计到达"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="status"
                    label="状态"
                    width=""
                    minWidth="100"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                    <template #default="scope">
                      <component
                        :is="$tableUtils.setTableColumnCompName('tagText')"
                        :style="
                          $tableUtils.setConfigureComponentStyle('center')
                        "
                        :configObject="table1CustomData.status.configData"
                        :filterArray="table1CustomData.status.filterData"
                        :columnValue="scope.row.status"
                      />
                    </template>
                  </el-table-column>
                  <!-- 操作列 -->
                  <el-table-column
                    fixed="right"
                    label="操作"
                    type="operateButton"
                    width="258"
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
                          buttonText="查看详情"
                        />
                        <button-component
                          icon=""
                          type="warning"
                          :style="{ 'margin-left': '10px' }"
                          plain
                          compSize="default"
                          buttonText="异常处理"
                        />
                      </div>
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
            </normal-component>
          </card-component>
        </normal-component>
        <normal-component id="normal_7" ref="normal_7" class="normal_7">
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="实时轨迹追踪"
            headerColor="#000"
            :headerShow="true"
          >
            <normal-component id="normal_8" ref="normal_8" class="normal_8">
              <map-component
                id="map_1"
                class="map_1"
                ref="map_1"
                :mapAttribute="map1Mapattribute"
                :baseLayer="map1BaseLayer"
              />
            </normal-component>
          </card-component>
        </normal-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="回单审核"
        cancelButtonText="驳回"
        confirmButtonText="通过"
        v-model:dialogVisible="dialog1Flag"
      >
        <normal-component id="normal_9" ref="normal_9" class="normal_9">
          <image-component
            id="image_4"
            ref="image_4"
            class="image_4"
            fit=""
            src="8305631744229411.png"
          />
          <!-- 表单组件 -->
          <web-form-component
            id="form_1"
            class="form_1 form-render-box"
            ref="form_1"
            :modelOption="modelOption"
          >
            <template v-slot="{ formDisabled, formReadonly }">
              <web-form-item-component
                ref="textarea_1"
                id="textarea_1"
                class="textarea_1"
                label-width="110px"
                label="审核意见"
                prop="textarea_1"
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入审核意见"
                    v-model="modelOption.textarea_1"
                  />
                </template>
              </web-form-item-component>
            </template>
          </web-form-component>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="600px"
        title="异常处理"
        v-model:dialogVisible="dialog2Flag"
      >
        <normal-component id="normal_10" ref="normal_10" class="normal_10">
          <!-- 表单组件 -->
          <web-form-component
            id="form_2"
            class="form_2 form-render-box"
            ref="form_2"
            :modelOption="modelOption"
          >
            <template v-slot="{ formDisabled, formReadonly }">
              <web-form-item-component
                ref="select_3"
                id="select_3"
                class="select_3"
                label-width="110px"
                label="异常类型"
                prop="select_3"
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <select-component
                    style="width: 100%"
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请选择异常类型"
                    :compReadonly="false"
                    v-model="modelOption.select_3"
                    :optionItem="select3OptionItemsList"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="textarea_2"
                id="textarea_2"
                class="textarea_2"
                label-width="110px"
                label="处理措施"
                prop="textarea_2"
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入处理措施"
                    v-model="modelOption.textarea_2"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="textarea_3"
                id="textarea_3"
                class="textarea_3"
                label-width="110px"
                label="处理结果"
                prop="textarea_3"
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入处理结果"
                    v-model="modelOption.textarea_3"
                  />
                </template>
              </web-form-item-component>
            </template>
          </web-form-component>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="800px"
        title="运单详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog3Flag"
      >
        <normal-component id="normal_11" ref="normal_11" class="normal_11">
          <descriptions-component
            id="descriptions_1"
            class="descriptions_1"
            title="基本信息"
            :column="2"
            :descriptionsItem="descriptions1DescriptionsItem"
            :descriptionsData="descriptions1DescriptionsData"
          />
          <divider-component
            id="divider_1"
            class="divider_1"
            dividerValue="运输轨迹"
            :style="{
              'background-color': '#969799',
            }"
          />
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <flex-component id="flex_8" ref="flex_8" class="flex_8">
              <normal-component
                id="normal_12"
                ref="normal_12"
                class="normal_12"
              >
              </normal-component>
              <normal-component
                id="normal_13"
                ref="normal_13"
                class="normal_13"
              >
                <text-component
                  id="text_8"
                  ref="text_8"
                  class="text_8"
                  text="北京市朝阳区"
                />
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="2024-03-15 08:30 发货"
                />
              </normal-component>
            </flex-component>
            <flex-component id="flex_9" ref="flex_9" class="flex_9">
              <normal-component
                id="normal_14"
                ref="normal_14"
                class="normal_14"
              >
              </normal-component>
              <normal-component
                id="normal_15"
                ref="normal_15"
                class="normal_15"
              >
                <text-component
                  id="text_10"
                  ref="text_10"
                  class="text_10"
                  text="天津市西青区"
                />
                <text-component
                  id="text_11"
                  ref="text_11"
                  class="text_11"
                  text="2024-03-15 14:20 通过"
                />
              </normal-component>
            </flex-component>
            <flex-component id="flex_10" ref="flex_10" class="flex_10">
              <normal-component
                id="normal_16"
                ref="normal_16"
                class="normal_16"
              >
              </normal-component>
              <normal-component
                id="normal_17"
                ref="normal_17"
                class="normal_17"
              >
                <text-component
                  id="text_12"
                  ref="text_12"
                  class="text_12"
                  text="江苏省南京市"
                />
                <text-component
                  id="text_13"
                  ref="text_13"
                  class="text_13"
                  text="2024-03-16 02:15 到达"
                />
              </normal-component>
            </flex-component>
            <flex-component id="flex_11" ref="flex_11" class="flex_11">
              <normal-component
                id="normal_18"
                ref="normal_18"
                class="normal_18"
              >
              </normal-component>
              <normal-component
                id="normal_19"
                ref="normal_19"
                class="normal_19"
              >
                <text-component
                  id="text_14"
                  ref="text_14"
                  class="text_14"
                  text="运输中"
                />
                <text-component
                  id="text_15"
                  ref="text_15"
                  class="text_15"
                  text="当前位置：江苏省苏州市"
                />
              </normal-component>
            </flex-component>
          </flex-component>
        </normal-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./inTransitMonitoringManagement";
import mixinConfig from "./inTransitMonitoringManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "inTransitMonitoringManagement",
  components: {},
  data() {
    return {
      modelOption: {
        select_3: "",
        input_1: "",
        select_2: "",
        select_1: "",
        textarea_3: "",
        textarea_1: "",
        textarea_2: "",
      },
      dialog3Flag: false,
      descriptions1DescriptionsData: {
        CheLiangPaiHao5: "京A12345",
        QiShiDi3: "北京市朝阳区",
        YuJiDaoDa8: "2024-03-16 18:00",
        SiJiXingMing6: "张三",
        MuDeDi4: "上海市浦东新区",
        FaHuoShiJian7: "2024-03-15 08:30",
        YunDanHao1: "YD20240315001",
        ChengYunShang2: "顺丰速运",
      },
      dialog2Flag: false,
      dialog1Flag: false,
      map1BaseLayer: {
        terrainNoteUrl:
          "http://t1.tianditu.gov.cn/cta_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseLayerName: "vec",
        terrainBaseUrl:
          "http://t1.tianditu.gov.cn/ter_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorNoteLayerName: "cva",
        imageBaseLayerName: "img",
        imageNoteUrl:
          "http://t1.tianditu.gov.cn/cia_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        vectorBaseUrl:
          "http://t1.tianditu.gov.cn/vec_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        imageNoteLayerName: "cia",
        terrainNoteLayerName: "cta",
        imageBaseUrl:
          "http://t1.tianditu.gov.cn/img_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
        terrainBaseLayerName: "ter",
        vectorNoteUrl:
          "http://t1.tianditu.gov.cn/cva_c/wmts?tk=03dd8495c94ffa92a3f1ffe4ed647be8",
      },
      map1Mapattribute: {
        mapToggleAttr: {
          bottom: 5,
          show: true,
          right: 1,
        },
        defaultZoom: 10,
        maxZoom: 22,
        baseLayerSource: "mapWorld",
        toolBarAttr: {
          area: true,
          length: true,
          draw: true,
          right: 1,
          fullscreen: true,
          top: 5,
          position: true,
        },
        zoomAttr: {
          show: true,
          right: 1,
          top: 60,
        },
        minZoom: 2,
        suffix: "",
        showBaseLayer: true,
        staticImgUrl: "",
        scaleAttr: {
          bottom: 3,
          show: true,
          left: 35,
        },
        baseLayerToken: "03dd8495c94ffa92a3f1ffe4ed647be8",
        defaultCenterPoint: "114.300894,30.594360",
        coordinateAttr: {
          bottom: 5,
          show: true,
          left: 0,
        },
        projection: "EPSG:4490",
      },
      table1List: [
        {
          vehicle: "京A12345",
          carrier: "顺丰速运",
          route: "北京→上海",
          eta: "2024-03-16 18:00",
          id: "vjHitu",
          waybillNo: "YD20240315001",
          status: "transporting",
        },
        {
          vehicle: "粤B67890",
          carrier: "京东物流",
          route: "广州→深圳",
          eta: "2024-03-15 16:30",
          id: "hOXIqY",
          waybillNo: "YD20240315002",
          status: "delayed",
        },
        {
          vehicle: "川C11111",
          carrier: "德邦快递",
          route: "成都→重庆",
          eta: "2024-03-15 20:00",
          id: "VYjSKC",
          waybillNo: "YD20240315003",
          status: "exception",
        },
        {
          vehicle: "浙D22222",
          carrier: "顺丰速运",
          route: "杭州→南京",
          eta: "2024-03-16 12:00",
          id: "oRDlYy",
          waybillNo: "YD20240315004",
          status: "transporting",
        },
        {
          vehicle: "陕E33333",
          carrier: "京东物流",
          route: "西安→郑州",
          eta: "2024-03-16 08:00",
          id: "CBgxpE",
          waybillNo: "YD20240315005",
          status: "transporting",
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
        status: {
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
              tagName: "运输中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "transporting",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "延迟",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "delayed",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "异常",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "exception",
            },
          ],
        },
      },
    };
  },
  created() {},
  watch: {
    dialog1Flag(val) {
      if (!val) {
        this.$refs.form_1.resetFields();
      }
    },
    dialog2Flag(val) {
      if (!val) {
        this.$refs.form_2.resetFields();
      }
    },
  },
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
    }
    .flex_2 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .flex_3 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_1 {
          margin-right: 15px;
          width: 40px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 40px;
        }
        .normal_2 {
          box-sizing: border-box;
          .text_2 {
            font-size: 14px;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
          .text_3 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_4 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #fef2f2, #fee6e6);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_2 {
          margin-right: 15px;
          width: 40px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 40px;
        }
        .normal_3 {
          box-sizing: border-box;
          .text_4 {
            font-size: 14px;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
          .text_5 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_5 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .image_3 {
          margin-right: 15px;
          width: 40px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 40px;
        }
        .normal_4 {
          box-sizing: border-box;
          .text_6 {
            font-size: 14px;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
          .text_7 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
    }
    .search_1 {
      padding: 15px 15px 0px 0px;
      background-color: #fff;
      margin: 0px 0px 20px 0px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      .input_1 {
        box-sizing: border-box;
      }
      .select_1 {
        box-sizing: border-box;
      }
      .select_2 {
        box-sizing: border-box;
      }
    }
    .flex_6 {
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: calc(100% - 250px);
      .normal_5 {
        min-width: 0;
        box-sizing: border-box;
        flex: 1;
        .card_1 {
          width: 100%;
          overflow-x: hidden;
          box-sizing: border-box;
          overflow-y: hidden;
          height: 100%;
          .normal_6 {
            box-sizing: border-box;
            height: 100%;
            .table_1 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
        }
      }
      .normal_7 {
        min-width: 0;
        box-sizing: border-box;
        flex: 1;
        .card_2 {
          width: 100%;
          overflow-x: hidden;
          box-sizing: border-box;
          overflow-y: hidden;
          height: 100%;
          .normal_8 {
            box-sizing: border-box;
            height: 100%;
            .map_1 {
              overflow-x: hidden;
              overflow-y: hidden;
              width: 100%;
              box-sizing: border-box;
              position: relative;
              height: 100%;
            }
          }
        }
      }
    }
  }
}
.dialog_1 {
  width: 600px;
  box-sizing: border-box;
  .normal_9 {
    padding: 20px;
    box-sizing: border-box;
    .image_4 {
      width: 100%;
      box-sizing: border-box;
      height: 300px;
    }
    .form_1 {
      margin: 20px 0px 0px 0px;
      box-sizing: border-box;
      margin-top: 20px;
      .textarea_1 {
        width: 100%;
        box-sizing: border-box;
      }
    }
  }
}
.dialog_2 {
  width: 600px;
  box-sizing: border-box;
  .normal_10 {
    padding: 20px;
    box-sizing: border-box;
    .form_2 {
      box-sizing: border-box;
      .select_3 {
        width: 100%;
        box-sizing: border-box;
      }
      .textarea_2 {
        width: 100%;
        box-sizing: border-box;
      }
      .textarea_3 {
        width: 100%;
        box-sizing: border-box;
      }
    }
  }
}
.dialog_3 {
  width: 800px;
  box-sizing: border-box;
  .normal_11 {
    padding: 20px;
    box-sizing: border-box;
    .descriptions_1 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
    .divider_1 {
      width: 100%;
      margin: 24px 0px 24px 0px;
      box-sizing: border-box;
      height: 1px;
    }
    .flex_7 {
      flex-wrap: nowrap;
      flex-direction: column;
      display: flex;
      gap: 15px;
      box-sizing: border-box;
      justify-content: flex-start;
      .flex_8 {
        box-sizing: border-box;
        align-items: flex-start;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        .normal_12 {
          margin-right: 10px;
          margin: 6px 10px 0px 0px;
          border-radius: 50%;
          background: #409eff;
          width: 10px;
          box-sizing: border-box;
          margin-top: 6px;
          height: 10px;
        }
        .normal_13 {
          box-sizing: border-box;
          .text_8 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_9 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
      }
      .flex_9 {
        box-sizing: border-box;
        align-items: flex-start;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        .normal_14 {
          margin-right: 10px;
          margin: 6px 10px 0px 0px;
          border-radius: 50%;
          background: #67c23a;
          width: 10px;
          box-sizing: border-box;
          margin-top: 6px;
          height: 10px;
        }
        .normal_15 {
          box-sizing: border-box;
          .text_10 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_11 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
      }
      .flex_10 {
        box-sizing: border-box;
        align-items: flex-start;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        .normal_16 {
          margin-right: 10px;
          margin: 6px 10px 0px 0px;
          border-radius: 50%;
          background: #e6a23c;
          width: 10px;
          box-sizing: border-box;
          margin-top: 6px;
          height: 10px;
        }
        .normal_17 {
          box-sizing: border-box;
          .text_12 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_13 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
      }
      .flex_11 {
        box-sizing: border-box;
        align-items: flex-start;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        .normal_18 {
          margin-right: 10px;
          margin: 6px 10px 0px 0px;
          border-radius: 50%;
          background: #909399;
          width: 10px;
          box-sizing: border-box;
          margin-top: 6px;
          height: 10px;
        }
        .normal_19 {
          box-sizing: border-box;
          .text_14 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_15 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
      }
    }
  }
}
</style>
