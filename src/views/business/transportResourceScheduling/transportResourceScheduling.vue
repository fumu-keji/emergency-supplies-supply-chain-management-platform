<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="运力资源管理"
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
              text="可用承运商数"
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
              text="空闲车辆数"
            />
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="342"
            />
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
              text="待分配任务数"
            />
            <text-component id="text_7" ref="text_7" class="text_7" text="28" />
          </normal-component>
        </flex-component>
      </flex-component>
      <normal-component id="normal_5" ref="normal_5" class="normal_5">
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="搜索承运商/车辆"
            v-model="modelOption.input_1"
          />
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            placeholder="承运商状态"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            placeholder="车辆状态"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            buttonText="查询"
          />
          <button-component
            id="button_2"
            ref="button_2"
            class="button_2"
            type=""
            buttonText="重置"
            :plain="true"
          />
          <normal-component id="normal_6" ref="normal_6" class="normal_6">
          </normal-component>
          <button-component
            id="button_3"
            ref="button_3"
            class="button_3"
            type="success"
            buttonText="新增承运商"
          />
          <button-component
            id="button_4"
            ref="button_4"
            class="button_4"
            type="warning"
            buttonText="新增车辆"
          />
        </flex-component>
      </normal-component>
      <card-component
        id="card_1"
        class="card_1"
        shadow="always"
        title="运力资源管理"
        headerColor="#000"
        :headerShow="true"
      >
        <!-- 选项卡 -->
        <el-tabs
          id="tabs_1"
          class="tabs_1 tabs-render-box default-tabs custom-tabs-default"
          :style="{ '--tabsItemColor': '#303133' }"
          v-model="tabs1ActiveName"
          tab-position="top"
          type=""
        >
          <el-tab-pane name="Jwyrrx" label="待分配任务">
            <template v-if="tabs1ActiveName === 'Jwyrrx'">
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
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
                      prop="taskNo"
                      label="任务编号"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="origin"
                      label="起点"
                      width=""
                      minWidth="150"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="destination"
                      label="终点"
                      width=""
                      minWidth="150"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="weight"
                      label="货物重量(吨)"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="priority"
                      label="优先级"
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
                          :configObject="table1CustomData.priority.configData"
                          :filterArray="table1CustomData.priority.filterData"
                          :columnValue="scope.row.priority"
                        />
                      </template>
                    </el-table-column>
                    <!-- 操作列 -->
                    <el-table-column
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
                            buttonText="智能推荐"
                          />
                          <button-component
                            icon=""
                            type="success"
                            :style="{ 'margin-left': '10px' }"
                            plain
                            compSize="default"
                            buttonText="手动分配"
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
            </template>
          </el-tab-pane>
          <el-tab-pane name="Vamjoh" label="承运商管理">
            <template v-if="tabs1ActiveName === 'Vamjoh'">
              <normal-component id="normal_8" ref="normal_8" class="normal_8">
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
                    max-height="400"
                  >
                    <!-- 表格列 -->
                    <el-table-column
                      prop="name"
                      label="公司名称"
                      width=""
                      minWidth="180"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="contact"
                      label="联系人"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="phone"
                      label="联系电话"
                      width=""
                      minWidth="150"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="vehicleCount"
                      label="合作车辆数"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="rating"
                      label="服务评分"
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
                          :configObject="table2CustomData.rating.configData"
                          :filterArray="table2CustomData.rating.filterData"
                          :columnValue="scope.row.rating"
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
                            buttonText="编辑"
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
                    :total="table2Total"
                    v-model:page-size="table2PageSize"
                    :page-sizes="[10, 20, 50, 100]"
                    v-model:current-page="table2PageNumber"
                  >
                  </el-pagination>
                </div>
              </normal-component>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Zlvbjn" label="车辆管理">
            <template v-if="tabs1ActiveName === 'Zlvbjn'">
              <normal-component id="normal_9" ref="normal_9" class="normal_9">
                <!-- 高级表格 -->
                <div id="table_3" class="table_3 table-render-box">
                  <el-table
                    class="custom-table-default"
                    highlight-current-row
                    :data="table3List"
                    :tooltip-options="{
                      'popper-class':
                        'custom-table-tool-tips-default table-tool-tips',
                    }"
                    :style="{ '--lineHeight': '23px' }"
                    @select="table3Select"
                    @select-all="table3SelectAll"
                    :stripe="true"
                    :border="true"
                    max-height="400"
                  >
                    <!-- 表格列 -->
                    <el-table-column
                      prop="plateNo"
                      label="车牌号"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="carrier"
                      label="所属承运商"
                      width=""
                      minWidth="180"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="type"
                      label="车型"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="capacity"
                      label="核载(吨)"
                      width=""
                      minWidth="100"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="status"
                      label="当前状态"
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
                          :configObject="table3CustomData.status.configData"
                          :filterArray="table3CustomData.status.filterData"
                          :columnValue="scope.row.status"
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
                            buttonText="编辑"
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
                    :total="table3Total"
                    v-model:page-size="table3PageSize"
                    :page-sizes="[10, 20, 50, 100]"
                    v-model:current-page="table3PageNumber"
                  >
                  </el-pagination>
                </div>
              </normal-component>
            </template>
          </el-tab-pane>
        </el-tabs>
      </card-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="新增承运商"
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
              label="公司名称"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入公司名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入公司名称"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="联系人"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入联系人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入联系人"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="联系电话"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入联系电话',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入联系电话"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="服务区域"
              prop="input_5"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入服务区域"
                  v-model="modelOption.input_5"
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
        title="新增车辆"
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
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="140px"
              label="车牌号"
              prop="input_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入车牌号',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入车牌号"
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="所属承运商"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择承运商',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择承运商"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="车型"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择车型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择车型"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_7"
              id="input_7"
              class="input_7"
              label-width="140px"
              label="核载"
              prop="input_7"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入核载',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入核载(吨)"
                  v-model="modelOption.input_7"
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
        title="任务分配"
        v-model:dialogVisible="dialog3Flag"
      >
        <normal-component id="normal_10" ref="normal_10" class="normal_10">
          <descriptions-component
            id="descriptions_1"
            class="descriptions_1"
            title="任务详情"
            :column="2"
            :descriptionsItem="descriptions1DescriptionsItem"
            :descriptionsData="descriptions1DescriptionsData"
          />
        </normal-component>
        <text-component
          id="text_8"
          ref="text_8"
          class="text_8"
          text="系统推荐方案"
        />
        <!-- 高级表格 -->
        <div id="table_4" class="table_4 table-render-box">
          <el-table
            class="custom-table-default"
            highlight-current-row
            :data="table4List"
            :tooltip-options="{
              'popper-class': 'custom-table-tool-tips-default table-tool-tips',
            }"
            :style="{ '--lineHeight': '23px' }"
            @select="table4Select"
            @select-all="table4SelectAll"
            :stripe="true"
            :border="true"
            max-height="300"
          >
            <!-- 表格列 -->
            <el-table-column
              prop="carrier"
              label="承运商"
              width=""
              minWidth="150"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="plateNo"
              label="车牌号"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="type"
              label="车型"
              width=""
              minWidth="100"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="distance"
              label="距离(km)"
              width=""
              minWidth="100"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="score"
              label="匹配度"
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
                  :configObject="table4CustomData.score.configData"
                  :filterArray="table4CustomData.score.filterData"
                  :columnValue="scope.row.score"
                />
              </template>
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
                    buttonText="选择"
                  />
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./transportResourceScheduling";
import mixinConfig from "./transportResourceSchedulingConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "transportResourceScheduling",
  components: {},
  data() {
    return {
      modelOption: {
        select_4: "",
        input_5: "",
        input_6: "",
        select_3: "",
        input_7: "",
        input_1: "",
        input_2: "",
        input_3: "",
        select_2: "",
        input_4: "",
        select_1: "",
      },
      dialog3Flag: false,
      table4List: [
        {
          distance: 5.2,
          plateNo: "京A12345",
          type: "大型货车",
          score: 95,
          carrier: "顺丰速运有限公司",
          id: "IoypzV",
        },
        {
          distance: 8.7,
          plateNo: "京B54321",
          type: "中型货车",
          score: 88,
          carrier: "京东物流集团",
          id: "WKITDo",
        },
        {
          distance: 12.3,
          plateNo: "京C98765",
          type: "大型货车",
          score: 82,
          carrier: "中通快递股份有限公司",
          id: "JSzUZX",
        },
      ],
      table4TableRow: {},
      table4PageNumber: 1,
      table4PageSize: 0,
      table4Total: 3,
      table4Selected: [],
      table4SortField: "",
      table4SortType: "",
      table4CustomData: {
        score: {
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
              tagName: "",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "",
            },
          ],
        },
      },
      descriptions1DescriptionsData: {
        RenWuBianHao1: "T202401001",
        ZhongDian4: "上海市浦东新区",
        YouXianJi2: "高",
        HuoWuZhongLiang5: "15.5吨",
        YaoQiuSongDaShiJian6: "2024-01-05 18:00",
        QiDian3: "北京市朝阳区",
      },
      dialog2Flag: false,
      dialog1Flag: false,
      tabs1ActiveName: "Jwyrrx",
      table3List: [
        {
          plateNo: "京A12345",
          type: "大型货车",
          capacity: 20,
          carrier: "顺丰速运有限公司",
          id: "qejOGA",
          status: "idle",
        },
        {
          plateNo: "沪B67890",
          type: "中型货车",
          capacity: 15,
          carrier: "京东物流集团",
          id: "VcyZiN",
          status: "transit",
        },
        {
          plateNo: "粤C11111",
          type: "小型货车",
          capacity: 8,
          carrier: "中通快递股份有限公司",
          id: "gmewVz",
          status: "idle",
        },
        {
          plateNo: "苏D22222",
          type: "大型货车",
          capacity: 25,
          carrier: "圆通速递有限公司",
          id: "xleZzN",
          status: "idle",
        },
        {
          plateNo: "浙E33333",
          type: "中型货车",
          capacity: 12,
          carrier: "韵达快递股份有限公司",
          id: "xlbeMG",
          status: "transit",
        },
      ],
      table3TableRow: {},
      table3PageNumber: 1,
      table3PageSize: 10,
      table3Total: 5,
      table3Selected: [],
      table3SortField: "",
      table3SortType: "",
      table3CustomData: {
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
              tagName: "空闲",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "idle",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "在途",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "transit",
            },
          ],
        },
      },
      table2List: [
        {
          rating: 4.8,
          vehicleCount: 45,
          phone: "13800138001",
          contact: "张经理",
          name: "顺丰速运有限公司",
          id: "tkZWaT",
        },
        {
          rating: 4.6,
          vehicleCount: 62,
          phone: "13900139001",
          contact: "李总",
          name: "京东物流集团",
          id: "DruPzy",
        },
        {
          rating: 4.2,
          vehicleCount: 38,
          phone: "13700137001",
          contact: "王主管",
          name: "中通快递股份有限公司",
          id: "vUDjuo",
        },
        {
          rating: 3.9,
          vehicleCount: 29,
          phone: "13600136001",
          contact: "赵经理",
          name: "圆通速递有限公司",
          id: "sUrnhy",
        },
        {
          rating: 4.1,
          vehicleCount: 35,
          phone: "13500135001",
          contact: "刘总",
          name: "韵达快递股份有限公司",
          id: "PEoLTf",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 10,
      table2Total: 5,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      table2CustomData: {
        rating: {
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
              tagName: "优秀",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "良好",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "一般",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "",
            },
          ],
        },
      },
      table1List: [
        {
          origin: "北京市朝阳区",
          destination: "上海市浦东新区",
          weight: 15.5,
          priority: "high",
          taskNo: "T202401001",
          id: "aHepbG",
        },
        {
          origin: "深圳市南山区",
          destination: "广州市天河区",
          weight: 8.2,
          priority: "medium",
          taskNo: "T202401002",
          id: "ASUWHt",
        },
        {
          origin: "成都市高新区",
          destination: "重庆市渝北区",
          weight: 12.8,
          priority: "low",
          taskNo: "T202401003",
          id: "VthANZ",
        },
        {
          origin: "杭州市西湖区",
          destination: "南京市鼓楼区",
          weight: 6.5,
          priority: "medium",
          taskNo: "T202401004",
          id: "ukYDKs",
        },
        {
          origin: "武汉市江汉区",
          destination: "长沙市岳麓区",
          weight: 10.3,
          priority: "high",
          taskNo: "T202401005",
          id: "QMkUdO",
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
        priority: {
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
              tagType: "success",
              text: "",
              value: "low",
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

    table3Select(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3SelectAll(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3Mounted() {},

    table4Select(eventParam) {
      this.table4Selected.length = 0;
      eventParam.forEach((item) => {
        this.table4Selected.push(item);
      });
    },

    table4SelectAll(eventParam) {
      this.table4Selected.length = 0;
      eventParam.forEach((item) => {
        this.table4Selected.push(item);
      });
    },

    table4Mounted() {},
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
            display: block;
          }
          .text_3 {
            font-size: 28px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: block;
          }
        }
      }
      .flex_4 {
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
        .normal_3 {
          box-sizing: border-box;
          .text_4 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: block;
          }
          .text_5 {
            font-size: 28px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: block;
          }
        }
      }
      .flex_5 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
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
        .normal_4 {
          box-sizing: border-box;
          .text_6 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: block;
          }
          .text_7 {
            font-size: 28px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: block;
          }
        }
      }
    }
    .normal_5 {
      padding: 20px 20px 20px 0px;
      margin: 0px 0px 20px 0px;
      border-radius: 8px;
      background: #fff;
      box-sizing: border-box;
      margin-bottom: 20px;
      .flex_6 {
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        gap: 20px;
        box-sizing: border-box;
        justify-content: flex-start;
        .input_1 {
          width: 250px;
          box-sizing: border-box;
        }
        .select_1 {
          width: 150px;
          box-sizing: border-box;
        }
        .select_2 {
          width: 150px;
          box-sizing: border-box;
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: 0px;
        }
        .button_2 {
          box-sizing: border-box;
          margin-left: 0px;
        }
        .normal_6 {
          flex: 1;
          box-sizing: border-box;
        }
        .button_3 {
          box-sizing: border-box;
          margin-left: 0px;
        }
        .button_4 {
          box-sizing: border-box;
          margin-left: 0px;
        }
      }
    }
    .card_1 {
      width: 100%;
      box-sizing: border-box;
      height: calc(100% - 280px);
      .tabs_1 {
        box-sizing: border-box;
        height: 100%;
        .normal_7 {
          width: 100%;
          padding: 15px;
          box-sizing: border-box;
          .table_1 {
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
        .normal_8 {
          width: 100%;
          padding: 15px;
          box-sizing: border-box;
          .table_2 {
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
        .normal_9 {
          width: 100%;
          padding: 15px;
          box-sizing: border-box;
          .table_3 {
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
  }
}
.dialog_2 {
  width: 600px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .input_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_7 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 800px;
  box-sizing: border-box;
  .normal_10 {
    padding: 20px;
    margin: 0px 0px 20px 0px;
    border-radius: 8px;
    background: #f8fafc;
    box-sizing: border-box;
    margin-bottom: 20px;
    .descriptions_1 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
  .text_8 {
    margin: 0px 0px 15px 0px;
    color: #333333;
    display: block;
    box-sizing: border-box;
    font-size: 14px;
    margin-bottom: 15px;
    font-weight: bold;
  }
  .table_4 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
}
</style>
