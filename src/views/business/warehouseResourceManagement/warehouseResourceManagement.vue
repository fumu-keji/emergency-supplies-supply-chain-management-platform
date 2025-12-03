<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <text-component
            id="text_1"
            ref="text_1"
            class="text_1"
            text="仓库管理"
          />
          <flex-component id="flex_3" ref="flex_3" class="flex_3">
            <button-component
              id="button_1"
              ref="button_1"
              class="button_1"
              icon="Plus"
              buttonText="新增仓库"
            />
          </flex-component>
        </flex-component>
        <div id="search_1" class="search_1 search-render-box">
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 70px"> 仓库名称 </span>
            <input-component
              ref="input_1"
              id="input_1"
              class="input_1"
              placeholder="请输入仓库名称"
              style="width: 250px"
              v-model="modelOption.input_1"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 100px"> 仓库类型 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 250px"
              placeholder="请选择类型"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 100px"> 所在区域 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 250px"
              placeholder="请选择区域"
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
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <card-component
              id="card_1"
              class="card_1"
              shadow="always"
              title="仓库地理分布"
              headerColor="#000"
              :headerShow="true"
            >
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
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
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <card-component
              id="card_2"
              class="card_2"
              shadow="always"
              title="仓库列表"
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
                    max-height="530"
                  >
                    <!-- 表格列 -->
                    <el-table-column
                      prop="name"
                      label="仓库名称"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="type"
                      label="类型"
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
                          :configObject="table1CustomData.type.configData"
                          :filterArray="table1CustomData.type.filterData"
                          :columnValue="scope.row.type"
                        />
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="location"
                      label="地理位置"
                      width=""
                      minWidth="150"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="capacity"
                      label="总容量"
                      width=""
                      minWidth="100"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="usageRate"
                      label="使用率"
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
                          :configObject="table1CustomData.usageRate.configData"
                          :filterArray="table1CustomData.usageRate.filterData"
                          :columnValue="scope.row.usageRate"
                        />
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="manager"
                      label="负责人"
                      width=""
                      minWidth="100"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <!-- 操作列 -->
                    <el-table-column
                      label="操作"
                      type="operateButton"
                      width="272"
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
                            buttonText="查看"
                          />
                          <button-component
                            icon=""
                            type="success"
                            :style="{ 'margin-left': '10px' }"
                            plain
                            compSize="default"
                            buttonText="编辑"
                          />
                          <button-component
                            icon=""
                            type="danger"
                            :style="{ 'margin-left': '10px' }"
                            plain
                            compSize="default"
                            buttonText="删除"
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
        </flex-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="新增仓库"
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
              label="仓库名称"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入仓库名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入仓库名称"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="仓库类型"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择仓库类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择仓库类型"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="详细地址"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入详细地址',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入详细地址"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="总容量"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入总容量',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入总容量"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="负责人"
              prop="input_5"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入负责人"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="140px"
              label="联系电话"
              prop="input_6"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入联系电话"
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="600px"
        title="编辑仓库"
        v-model:dialogVisible="dialog2Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_7"
              id="input_7"
              class="input_7"
              label-width="140px"
              label="仓库名称"
              prop="input_7"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入仓库名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入仓库名称"
                  v-model="modelOption.input_7"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="仓库类型"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择仓库类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择仓库类型"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_8"
              id="input_8"
              class="input_8"
              label-width="140px"
              label="详细地址"
              prop="input_8"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入详细地址',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入详细地址"
                  v-model="modelOption.input_8"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_9"
              id="input_9"
              class="input_9"
              label-width="140px"
              label="总容量"
              prop="input_9"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入总容量',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入总容量"
                  v-model="modelOption.input_9"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_10"
              id="input_10"
              class="input_10"
              label-width="140px"
              label="负责人"
              prop="input_10"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入负责人"
                  v-model="modelOption.input_10"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_11"
              id="input_11"
              class="input_11"
              label-width="140px"
              label="联系电话"
              prop="input_11"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入联系电话"
                  v-model="modelOption.input_11"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="800px"
        title="仓库详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog3Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="基本信息"
          :column="2"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <normal-component id="normal_6" ref="normal_6" class="normal_6">
          <text-component
            id="text_2"
            ref="text_2"
            class="text_2"
            text="历史使用率变化"
          />
        </normal-component>
        <custom-1 class="custom_1" />
      </dialog-component>
      <tool-tip-dialog-component
        id="tool_tip_dialog_1"
        ref="tool_tip_dialog_1"
        class="tool_tip_dialog_1"
        width="400px"
        title="删除确认"
        confirmButtonText="删除"
        confirmButtonType="danger"
        dialogText="确认删除该仓库吗？删除前需检查是否存在库存或关联的业务单据。"
        v-model:dialogVisible="toolTipDialog1Flag"
      />
    </normal-component>
  </div>
</template>
<script>
import mixin from "./warehouseResourceManagement";
import mixinConfig from "./warehouseResourceManagementConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "warehouseResourceManagement",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        input_9: "",
        input_5: "",
        input_6: "",
        input_7: "",
        input_8: "",
        select_2: "",
        select_1: "",
        select_4: "",
        select_3: "",
        input_1: "",
        input_2: "",
        input_10: "",
        input_3: "",
        input_11: "",
        input_4: "",
      },
      toolTipDialog1Flag: false,
      dialog3Flag: false,
      descriptions1DescriptionsData: {
        XiangXiDiZhi3: "上海市浦东新区张江高科技园区",
        FuZeRen6: "张三",
        CangKuMingCheng1: "华东一号仓库",
        CangKuLeiXing2: "普通仓库",
        ZongRongLiang4: "10000立方米",
        DangQianShiYongLu5: "65%",
        LianXiDianHua7: "13800138000",
      },
      dialog2Flag: false,
      dialog1Flag: false,
      table1List: [
        {
          usageRate: "medium",
          manager: "张三",
          type: "normal",
          capacity: "10000m³",
          name: "华东一号仓库",
          location: "上海市浦东新区",
          id: "xzGrNg",
        },
        {
          usageRate: "high",
          manager: "李四",
          type: "cold",
          capacity: "8000m³",
          name: "华南二号仓库",
          location: "深圳市南山区",
          id: "faOxmd",
        },
        {
          usageRate: "low",
          manager: "王五",
          type: "danger",
          capacity: "5000m³",
          name: "华北三号仓库",
          location: "北京市朝阳区",
          id: "Igaxjv",
        },
        {
          usageRate: "medium",
          manager: "赵六",
          type: "normal",
          capacity: "12000m³",
          name: "华中四号仓库",
          location: "武汉市洪山区",
          id: "FUvjaS",
        },
        {
          usageRate: "low",
          manager: "钱七",
          type: "cold",
          capacity: "9000m³",
          name: "西南五号仓库",
          location: "成都市高新区",
          id: "PfyWKv",
        },
        {
          usageRate: "high",
          manager: "李四",
          type: "冷藏",
          capacity: "8000m³",
          name: "华南一号仓库",
          location: "广州市天河区",
        },
        {
          usageRate: "low",
          manager: "王五",
          type: "常温",
          capacity: "12000m³",
          name: "华北一号仓库",
          location: "北京市海淀区",
        },
        {
          usageRate: "medium",
          manager: "赵六",
          type: "恒温",
          capacity: "9000m³",
          name: "西南一号仓库",
          location: "成都市武侯区",
        },
        {
          usageRate: "high",
          manager: "孙七",
          type: "冷藏",
          capacity: "7000m³",
          name: "东北一号仓库",
          location: "沈阳市和平区",
        },
        {
          usageRate: "low",
          manager: "周八",
          type: "常温",
          capacity: "11000m³",
          name: "华中一号仓库",
          location: "武汉市江汉区",
        },
        {
          usageRate: "medium",
          manager: "吴九",
          type: "恒温",
          capacity: "9500m³",
          name: "西北一号仓库",
          location: "西安市雁塔区",
        },
        {
          usageRate: "high",
          manager: "郑十",
          type: "冷藏",
          capacity: "8500m³",
          name: "华东二号仓库",
          location: "南京市玄武区",
        },
        {
          usageRate: "low",
          manager: "冯十一",
          type: "常温",
          capacity: "10000m³",
          name: "华南二号仓库",
          location: "深圳市福田区",
        },
        {
          usageRate: "medium",
          manager: "陈十二",
          type: "恒温",
          capacity: "10500m³",
          name: "华北二号仓库",
          location: "天津市南开区",
        },
        {
          usageRate: "high",
          manager: "褚十三",
          type: "冷藏",
          capacity: "7500m³",
          name: "西南二号仓库",
          location: "重庆市渝中区",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 15,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        usageRate: {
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
              tagName: "低",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "low",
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
              tagName: "高",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "high",
            },
          ],
        },
        type: {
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
              tagName: "普通仓库",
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
              tagName: "冷藏仓库",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "cold",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "危险品仓库",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "danger",
            },
          ],
        },
      },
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
      flex-wrap: nowrap;
      flex-direction: column;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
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
      .flex_4 {
        flex-wrap: nowrap;
        flex: 1;
        display: flex;
        gap: 20px;
        width: 100%;
        box-sizing: border-box;
        justify-content: flex-start;
        .normal_2 {
          width: 40%;
          box-sizing: border-box;
          height: 100%;
          .card_1 {
            box-sizing: border-box;
            height: 100%;
            .normal_3 {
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
        .normal_4 {
          width: 60%;
          box-sizing: border-box;
          height: 100%;
          .card_2 {
            box-sizing: border-box;
            height: 100%;
            .normal_5 {
              box-sizing: border-box;
              height: 100%;
              .table_1 {
                padding: 0px 0px 0px 0px;
                box-sizing: border-box;
              }
            }
          }
        }
      }
    }
    .tool_tip_dialog_1 {
      width: 400px;
      box-sizing: border-box;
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
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_6 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 600px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .input_7 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_8 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_9 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_10 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_11 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 800px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .normal_6 {
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
    .text_2 {
      font-size: 16px;
      box-sizing: border-box;
      color: #303133;
      font-weight: bold;
      display: flex;
    }
  }
  .custom_1 {
    width: 100%;
    margin: 10px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 10px;
    height: 300px;
  }
}
</style>
