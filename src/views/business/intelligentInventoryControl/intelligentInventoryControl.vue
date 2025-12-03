<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <text-component
            id="text_1"
            ref="text_1"
            class="text_1"
            text="库存监控"
          />
          <flex-component id="flex_3" ref="flex_3" class="flex_3">
            <button-component
              id="button_1"
              ref="button_1"
              class="button_1"
              type="success"
              buttonText="快速补货"
            />
            <button-component
              id="button_2"
              ref="button_2"
              class="button_2"
              buttonText="导出报表"
            />
          </flex-component>
        </flex-component>
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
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
                text="仓库总数"
              />
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
                <text-component
                  id="text_3"
                  ref="text_3"
                  class="text_3"
                  text="12"
                />
              </normal-component>
            </normal-component>
          </flex-component>
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="8293837839532070.png"
            />
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="物资种类总数"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="256"
                />
              </normal-component>
            </normal-component>
          </flex-component>
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="8293837839532070.png"
            />
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="低库存预警数"
              />
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
                <text-component
                  id="text_7"
                  ref="text_7"
                  class="text_7"
                  text="8"
                />
              </normal-component>
            </normal-component>
          </flex-component>
        </flex-component>
        <div id="search_1" class="search_1 search-render-box">
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 70px"> 物资名称 </span>
            <input-component
              ref="input_1"
              id="input_1"
              class="input_1"
              placeholder="请输入物资名称"
              style="width: 200px"
              v-model="modelOption.input_1"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 100px"> 仓库 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 200px"
              placeholder="请选择仓库"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 100px"> 物资类别 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 200px"
              placeholder="请选择类别"
              :compReadonly="false"
              v-model="modelOption.select_2"
              :optionItem="select2OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 100px"> 库存状态 </span>
            <select-component
              ref="select_3"
              id="select_3"
              class="select_3"
              style="width: 200px"
              placeholder="请选择状态"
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
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="库存水位分析"
            headerColor="#000"
            :headerShow="true"
          >
            <custom-1 class="custom_1" />
          </card-component>
          <card-component
            id="card_2"
            class="card_2"
            shadow="always"
            title="库存明细"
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
                  'popper-class':
                    'custom-table-tool-tips-default table-tool-tips',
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
                  prop="warehouse"
                  label="仓库"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="material"
                  label="物资名称"
                  width=""
                  minWidth="150"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="category"
                  label="类别"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="currentStock"
                  label="当前库存"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="safeStock"
                  label="安全库存"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="availableStock"
                  label="可用库存"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="status"
                  label="库存状态"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                  <template #default="scope">
                    <component
                      :is="$tableUtils.setTableColumnCompName('tagText')"
                      :style="$tableUtils.setConfigureComponentStyle('center')"
                      :configObject="table1CustomData.status.configData"
                      :filterArray="table1CustomData.status.filterData"
                      :columnValue="scope.row.status"
                    />
                  </template>
                </el-table-column>
                <!-- 操作列 -->
                <el-table-column
                  label="操作"
                  type="operateButton"
                  width="186"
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
                        buttonText="详情"
                      />
                      <button-component
                        icon=""
                        type="success"
                        :style="{ 'margin-left': '10px' }"
                        plain
                        compSize="default"
                        buttonText="补货"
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
            <template #operateButtonBox>
              <button-component
                plain
                type="primary"
                icon=""
                compSize="default"
                buttonText="查看详情"
              />
            </template>
          </card-component>
          <card-component
            id="card_3"
            class="card_3"
            shadow="always"
            title="低库存预警"
            headerColor="#000"
            :headerShow="true"
          >
            <!-- 高级表格 -->
            <div id="table_2" class="table_2 table-render-box">
              <el-table
                class="custom-table-default"
                highlight-current-row
                :data="table2List"
                :tooltip-options="{
                  'popper-class':
                    'custom-table-tool-tips-default table-tool-tips',
                }"
                :style="{ '--lineHeight': '23px' }"
                @select="table2Select"
                @select-all="table2SelectAll"
                :stripe="true"
                :border="true"
                max-height="250"
              >
                <!-- 表格列 -->
                <el-table-column
                  prop="material"
                  label="物资名称"
                  width=""
                  minWidth="150"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="warehouse"
                  label="仓库"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="currentStock"
                  label="当前库存"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="safeStock"
                  label="安全库存"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="shortage"
                  label="缺口数量"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="urgency"
                  label="紧急程度"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                  <template #default="scope">
                    <component
                      :is="$tableUtils.setTableColumnCompName('tagText')"
                      :style="$tableUtils.setConfigureComponentStyle('center')"
                      :configObject="table2CustomData.urgency.configData"
                      :filterArray="table2CustomData.urgency.filterData"
                      :columnValue="scope.row.urgency"
                    />
                  </template>
                </el-table-column>
                <!-- 操作列 -->
                <el-table-column
                  label="操作"
                  type="operateButton"
                  width="150"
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
                        buttonText="补货申请"
                      />
                    </div>
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <template #operateButtonBox>
              <button-component
                plain
                type="danger"
                icon=""
                compSize="default"
                buttonText="批量补货"
              />
            </template>
          </card-component>
        </flex-component>
        <dialog-component
          id="dialog_1"
          class="dialog_1"
          width="600px"
          title="补货申请"
          v-model:dialogVisible="dialog1Flag"
        >
          <!-- 表单组件 -->
          <web-form-component
            id="form_1"
            class="form_1 form-render-box"
            ref="form_1"
            :modelOption="modelOption"
          >
            <template v-slot="{ formDisabled, formReadonly }">
              <web-form-item-component
                ref="input_2"
                id="input_2"
                class="input_2"
                label-width="140px"
                label="物资名称"
                prop="input_2"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请输入物资名称',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <input-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入物资名称"
                    v-model="modelOption.input_2"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="select_4"
                id="select_4"
                class="select_4"
                label-width="140px"
                label="申请仓库"
                prop="select_4"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请选择申请仓库',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <select-component
                    style="width: 100%"
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请选择申请仓库"
                    :compReadonly="false"
                    v-model="modelOption.select_4"
                    :optionItem="select4OptionItemsList"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="input_3"
                id="input_3"
                class="input_3"
                label-width="140px"
                label="申请数量"
                prop="input_3"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请输入申请数量',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <input-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入申请数量"
                    v-model="modelOption.input_3"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="date_picker_1"
                id="date_picker_1"
                class="date_picker_1"
                label-width="140px"
                label="期望到货日期"
                prop="date_picker_1"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请选择期望到货日期',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <date-picker-component
                    style="width: 100%"
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请选择期望到货日期"
                    :editable="true"
                    v-model="modelOption.date_picker_1"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="textarea_1"
                id="textarea_1"
                class="textarea_1"
                label-width="140px"
                label="申请原因"
                prop="textarea_1"
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入申请原因（选填）"
                    v-model="modelOption.textarea_1"
                  />
                </template>
              </web-form-item-component>
            </template>
          </web-form-component>
        </dialog-component>
        <dialog-component
          id="dialog_2"
          class="dialog_2"
          width="800px"
          title="库存详情"
          :confirmButtonVisible="false"
          cancelButtonText="关闭"
          v-model:dialogVisible="dialog2Flag"
        >
          <normal-component id="normal_8" ref="normal_8" class="normal_8">
            <descriptions-component
              id="descriptions_1"
              class="descriptions_1"
              title="物资信息"
              :column="2"
              :descriptionsItem="descriptions1DescriptionsItem"
              :descriptionsData="descriptions1DescriptionsData"
            />
            <normal-component id="normal_9" ref="normal_9" class="normal_9">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="各仓库分布"
              />
              <normal-component
                id="normal_10"
                ref="normal_10"
                class="normal_10"
              >
                <flex-component id="flex_9" ref="flex_9" class="flex_9">
                  <text-component
                    id="text_9"
                    ref="text_9"
                    class="text_9"
                    text="主仓库："
                  />
                  <text-component
                    id="text_10"
                    ref="text_10"
                    class="text_10"
                    text="800吨"
                  />
                </flex-component>
                <flex-component id="flex_10" ref="flex_10" class="flex_10">
                  <text-component
                    id="text_11"
                    ref="text_11"
                    class="text_11"
                    text="分仓库A："
                  />
                  <text-component
                    id="text_12"
                    ref="text_12"
                    class="text_12"
                    text="300吨"
                  />
                </flex-component>
                <flex-component id="flex_11" ref="flex_11" class="flex_11">
                  <text-component
                    id="text_13"
                    ref="text_13"
                    class="text_13"
                    text="分仓库B："
                  />
                  <text-component
                    id="text_14"
                    ref="text_14"
                    class="text_14"
                    text="150吨"
                  />
                </flex-component>
              </normal-component>
            </normal-component>
            <normal-component id="normal_11" ref="normal_11" class="normal_11">
              <text-component
                id="text_15"
                ref="text_15"
                class="text_15"
                text="历史出入库记录"
              />
              <custom-2 class="custom_2" />
            </normal-component>
          </normal-component>
        </dialog-component>
      </flex-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./intelligentInventoryControl";
import mixinConfig from "./intelligentInventoryControlConfig";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "intelligentInventoryControl",
  components: {
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        date_picker_1: "",
        select_4: "",
        select_3: "",
        input_1: "",
        input_2: "",
        input_3: "",
        select_2: "",
        select_1: "",
        textarea_1: "",
      },
      dialog2Flag: false,
      descriptions1DescriptionsData: {
        AnQuanKuCun4: "1,000吨",
        GuiGeXingHao2: "Q235B",
        DangQianZongKuCun3: "1,250吨",
        WuZiMingCheng1: "钢材",
      },
      dialog1Flag: false,
      table2List: [
        {
          safeStock: 1000,
          warehouse: "主仓库",
          material: "钢材",
          urgency: "medium",
          shortage: 200,
          currentStock: 800,
          id: "ZBYjma",
        },
        {
          safeStock: 400,
          warehouse: "分仓库A",
          material: "钢材",
          urgency: "low",
          shortage: 100,
          currentStock: 300,
          id: "EOIFGZ",
        },
        {
          safeStock: 200,
          warehouse: "分仓库B",
          material: "钢板",
          urgency: "low",
          shortage: 50,
          currentStock: 150,
          id: "xHRGUN",
        },
        {
          safeStock: 100,
          warehouse: "分仓库B",
          material: "轴承",
          urgency: "high",
          shortage: 100,
          currentStock: 0,
          id: "jvHFcd",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 0,
      table2Total: 4,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      table2CustomData: {
        urgency: {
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
              tagName: "紧急",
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
              tagName: "一般",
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
              tagName: "较低",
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
      table1List: [
        {
          safeStock: 1000,
          availableStock: 750,
          warehouse: "主仓库",
          material: "钢材",
          currentStock: 800,
          id: "GTuwyh",
          category: "原材料",
          status: "low",
        },
        {
          safeStock: 800,
          availableStock: 1150,
          warehouse: "主仓库",
          material: "水泥",
          currentStock: 1200,
          id: "VRYBwh",
          category: "原材料",
          status: "normal",
        },
        {
          safeStock: 400,
          availableStock: 280,
          warehouse: "分仓库A",
          material: "钢材",
          currentStock: 300,
          id: "SFxpIP",
          category: "原材料",
          status: "low",
        },
        {
          safeStock: 3000,
          availableStock: 4800,
          warehouse: "分仓库A",
          material: "螺丝",
          currentStock: 5000,
          id: "RLlAMC",
          category: "零部件",
          status: "normal",
        },
        {
          safeStock: 200,
          availableStock: 140,
          warehouse: "分仓库B",
          material: "钢板",
          currentStock: 150,
          id: "bkIyEv",
          category: "原材料",
          status: "low",
        },
        {
          safeStock: 100,
          availableStock: 0,
          warehouse: "分仓库B",
          material: "轴承",
          currentStock: 0,
          id: "SiDTwp",
          category: "零部件",
          status: "out",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 6,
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
              tagName: "正常",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "normal",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "低库存",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "low",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "缺货",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "out",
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

    table2Select(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2SelectAll(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2Mounted() {},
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
      overflow-x: hidden;
      overflow-y: hidden;
      flex-wrap: nowrap;
      flex-direction: column;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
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
        .flex_3 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .button_1 {
            box-sizing: border-box;
            margin-left: 0px;
          }
          .button_2 {
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
      }
      .flex_4 {
        margin: 0px 0px 20px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 20px;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .flex_5 {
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
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_2 {
            box-sizing: border-box;
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_3 {
              margin: 4px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 4px;
              .text_3 {
                font-size: 28px;
                box-sizing: border-box;
                color: #1890ff;
                font-weight: bold;
                display: flex;
              }
            }
          }
        }
        .flex_6 {
          padding: 20px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_2 {
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_4 {
            box-sizing: border-box;
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_5 {
              margin: 4px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 4px;
              .text_5 {
                font-size: 28px;
                box-sizing: border-box;
                color: #52c41a;
                font-weight: bold;
                display: flex;
              }
            }
          }
        }
        .flex_7 {
          padding: 20px;
          align-items: center;
          border-radius: 8px;
          flex-wrap: nowrap;
          flex: 1;
          background: linear-gradient(to bottom, #fef2f2, #fee7e7);
          display: flex;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_3 {
            margin-right: 16px;
            width: 48px;
            margin: 0px 16px 0px 0px;
            box-sizing: border-box;
            height: 48px;
          }
          .normal_6 {
            box-sizing: border-box;
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .normal_7 {
              margin: 4px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 4px;
              .text_7 {
                font-size: 28px;
                box-sizing: border-box;
                color: #ff4d4f;
                font-weight: bold;
                display: flex;
              }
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
        .select_3 {
          box-sizing: border-box;
        }
      }
      .flex_8 {
        flex-wrap: nowrap;
        flex-direction: column;
        flex: 1;
        display: flex;
        gap: 20px;
        box-sizing: border-box;
        justify-content: flex-start;
        .card_1 {
          width: 100%;
          box-sizing: border-box;
          flex-shrink: 0;
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: 300px;
          }
        }
        .card_2 {
          width: 100%;
          box-sizing: border-box;
          flex-direction: column;
          flex: 1;
          display: flex;
          .table_1 {
            width: 100%;
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
            flex: 1;
          }
        }
        .card_3 {
          width: 100%;
          box-sizing: border-box;
          flex-shrink: 0;
          .table_2 {
            width: 100%;
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
      }
    }
  }
}
.dialog_1 {
  width: 600px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 800px;
  box-sizing: border-box;
  .normal_8 {
    width: 100%;
    box-sizing: border-box;
    .descriptions_1 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
    .normal_9 {
      margin: 20px 0px 0px 0px;
      box-sizing: border-box;
      margin-top: 20px;
      .text_8 {
        font-size: 16px;
        box-sizing: border-box;
        color: #333333;
        font-weight: bold;
        display: flex;
      }
      .normal_10 {
        margin: 10px 0px 0px 0px;
        box-sizing: border-box;
        margin-top: 10px;
        .flex_9 {
          margin: 0px 0px 8px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 8px;
          justify-content: flex-start;
          .text_9 {
            width: 100px;
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
          .text_10 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
        .flex_10 {
          margin: 0px 0px 8px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 8px;
          justify-content: flex-start;
          .text_11 {
            width: 100px;
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
          .text_12 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
        .flex_11 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_13 {
            width: 100px;
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
          .text_14 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            display: flex;
          }
        }
      }
    }
    .normal_11 {
      margin: 20px 0px 0px 0px;
      box-sizing: border-box;
      margin-top: 20px;
      .text_15 {
        font-size: 16px;
        box-sizing: border-box;
        color: #333333;
        font-weight: bold;
        display: flex;
      }
      .custom_2 {
        width: 100%;
        margin: 10px 0px 0px 0px;
        box-sizing: border-box;
        margin-top: 10px;
        height: 250px;
      }
    }
  }
}
</style>
