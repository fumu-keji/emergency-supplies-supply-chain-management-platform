<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <text-component
            id="text_1"
            ref="text_1"
            class="text_1"
            text="业务单据管理"
          />
          <flex-component id="flex_3" ref="flex_3" class="flex_3">
            <input-component
              ref="input_1"
              id="input_1"
              class="input_1"
              placeholder="按单据标题/编号搜索"
              v-model="modelOption.input_1"
            />
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              placeholder="单据类型"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              placeholder="紧急等级"
              :compReadonly="false"
              v-model="modelOption.select_2"
              :optionItem="select2OptionItemsList"
            />
            <select-component
              ref="select_3"
              id="select_3"
              class="select_3"
              placeholder="状态"
              :compReadonly="false"
              v-model="modelOption.select_3"
              :optionItem="select3OptionItemsList"
            />
            <button-component
              id="button_1"
              ref="button_1"
              class="button_1"
              buttonText="查询"
            />
          </flex-component>
        </flex-component>
        <normal-component id="normal_2" ref="normal_2" class="normal_2">
          <card-component
            id="card_1"
            class="card_1"
            shadow="always"
            title="单据列表"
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
                max-height="630"
              >
                <!-- 表格列 -->
                <el-table-column
                  prop="type"
                  label="单据类型"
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
                      :configObject="table1CustomData.type.configData"
                      :filterArray="table1CustomData.type.filterData"
                      :columnValue="scope.row.type"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="code"
                  label="单据编号"
                  width=""
                  minWidth="150"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="title"
                  label="标题"
                  width=""
                  minWidth="200"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="urgency"
                  label="紧急等级"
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
                      :configObject="table1CustomData.urgency.configData"
                      :filterArray="table1CustomData.urgency.filterData"
                      :columnValue="scope.row.urgency"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="status"
                  label="当前状态"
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
                      :configObject="table1CustomData.status.configData"
                      :filterArray="table1CustomData.status.filterData"
                      :columnValue="scope.row.status"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  prop="creator"
                  label="创建人"
                  width=""
                  minWidth="100"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <el-table-column
                  prop="createTime"
                  label="创建时间"
                  width=""
                  minWidth="160"
                  align="center"
                  :fixed="false"
                  :show-overflow-tooltip="true"
                >
                </el-table-column>
                <!-- 操作列 -->
                <el-table-column
                  label="操作"
                  type="operateButton"
                  width="200"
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
                        buttonText="审批"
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
          </card-component>
        </normal-component>
        <dialog-component
          id="dialog_1"
          class="dialog_1"
          width="600px"
          title=""
          confirmButtonText="提交"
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
                label="标题"
                prop="input_2"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请输入标题',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <input-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入单据标题"
                    v-model="modelOption.input_2"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="select_4"
                id="select_4"
                class="select_4"
                label-width="140px"
                label="紧急等级"
                prop="select_4"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请选择紧急等级',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <select-component
                    style="width: 100%"
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请选择紧急等级"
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
                label="供应商"
                prop="input_3"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请输入供应商',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <input-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入供应商名称"
                    v-model="modelOption.input_3"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="textarea_1"
                id="textarea_1"
                class="textarea_1"
                label-width="140px"
                label="物资明细"
                prop="textarea_1"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请输入物资明细',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入物资明细"
                    v-model="modelOption.textarea_1"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="input_4"
                id="input_4"
                class="input_4"
                label-width="140px"
                label="需求机构"
                prop="input_4"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请输入需求机构',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <input-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入需求机构"
                    v-model="modelOption.input_4"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="textarea_2"
                id="textarea_2"
                class="textarea_2"
                label-width="140px"
                label="需求物资"
                prop="textarea_2"
                required
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
                :rules="[
                  {
                    trigger: ['blur', 'change'],
                    message: '请输入需求物资',
                    required: true,
                  },
                ]"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <textarea-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    placeholder="请输入需求物资"
                    v-model="modelOption.textarea_2"
                  />
                </template>
              </web-form-item-component>
              <web-form-item-component
                ref="file_upload_1"
                id="file_upload_1"
                class="file_upload_1"
                label-width="140px"
                label="附件"
                prop="file_upload_1"
                :formDisabled="formDisabled"
                :formReadonly="formReadonly"
              >
                <template v-slot="{ formItemDisabled, formItemReadonly }">
                  <file-button-upload-component
                    :formItemReadonly="formItemReadonly"
                    :formItemDisabled="formItemDisabled"
                    buttonType="primary"
                    :plain="true"
                    buttonName="上传附件"
                    :limitTypeArray="[]"
                    v-model:staticFiles="modelOption.file_upload_1"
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
          title="审批单据"
          :cancelButtonVisible="false"
          :confirmButtonVisible="false"
          v-model:dialogVisible="dialog2Flag"
        >
          <descriptions-component
            id="descriptions_1"
            class="descriptions_1"
            title="单据信息"
            :column="2"
            :descriptionsItem="descriptions1DescriptionsItem"
            :descriptionsData="descriptions1DescriptionsData"
          />
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="审批意见"
            />
            <textarea-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              placeholder="请输入审批意见"
              v-model="modelOption.textarea_3"
            />
          </normal-component>
        </dialog-component>
        <dialog-component
          id="dialog_3"
          class="dialog_3"
          width="700px"
          title="单据详情"
          :confirmButtonVisible="false"
          cancelButtonText="关闭"
          v-model:dialogVisible="dialog3Flag"
        >
          <descriptions-component
            id="descriptions_2"
            class="descriptions_2"
            title="基本信息"
            :column="2"
            :descriptionsItem="descriptions2DescriptionsItem"
            :descriptionsData="descriptions2DescriptionsData"
          />
          <divider-component
            id="divider_1"
            class="divider_1"
            contentPosition="center"
            :style="{
              'background-color': '#969799',
            }"
          />
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="审批历史"
            />
          </flex-component>
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <flex-component id="flex_5" ref="flex_5" class="flex_5">
              <avatar-component
                id="avatar_1"
                class="avatar_1"
                type="picture"
                fit="cover"
                typeValue="8290554823573539.png"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <flex-component id="flex_6" ref="flex_6" class="flex_6">
                  <text-component
                    id="text_4"
                    ref="text_4"
                    class="text_4"
                    text="张三"
                  />
                  <text-component
                    id="text_5"
                    ref="text_5"
                    class="text_5"
                    text="2024-01-15 10:30"
                  />
                </flex-component>
                <text-component
                  id="text_6"
                  ref="text_6"
                  class="text_6"
                  text="提交审批"
                />
              </normal-component>
            </flex-component>
            <flex-component id="flex_7" ref="flex_7" class="flex_7">
              <avatar-component
                id="avatar_2"
                class="avatar_2"
                type="picture"
                fit="cover"
                typeValue="8290554823573539.png"
              />
              <normal-component id="normal_6" ref="normal_6" class="normal_6">
                <flex-component id="flex_8" ref="flex_8" class="flex_8">
                  <text-component
                    id="text_7"
                    ref="text_7"
                    class="text_7"
                    text="李四"
                  />
                  <text-component
                    id="text_8"
                    ref="text_8"
                    class="text_8"
                    text="2024-01-15 14:20"
                  />
                </flex-component>
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="审批通过：物资清单符合要求，同意采购"
                />
              </normal-component>
            </flex-component>
          </normal-component>
        </dialog-component>
      </flex-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./documentProcessManagement";
import mixinConfig from "./documentProcessManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "documentProcessManagement",
  components: {},
  data() {
    return {
      modelOption: {
        file_upload_1: "[]",
        select_4: "",
        select_3: "",
        input_1: "",
        input_2: "",
        input_3: "",
        select_2: "",
        input_4: "",
        select_1: "",
        textarea_3: "",
        textarea_1: "",
        textarea_2: "",
      },
      dialog3Flag: false,
      descriptions2DescriptionsData: {
        JinJiDengJi4: "",
        DangQianZhuangTai5: "",
        DanJuLeiXing2: "",
      },
      dialog2Flag: false,
      descriptions1DescriptionsData: {
        JinJiDengJi4: "",
        DanJuLeiXing2: "",
      },
      dialog1Flag: false,
      table1List: [
        {
          creator: "张三",
          code: "CG202401001",
          type: "purchase",
          title: "办公用品采购申请",
          urgency: "urgent",
          createTime: "2024-01-15 09:30",
          id: "KQrMWE",
          status: "approving",
        },
        {
          creator: "李四",
          code: "XQ202401002",
          type: "requirement",
          title: "Q1季度物资需求计划",
          urgency: "high",
          createTime: "2024-01-14 14:20",
          id: "ecjvpa",
          status: "approved",
        },
        {
          creator: "王五",
          code: "DB202401003",
          type: "transfer",
          title: "仓库间物资调拨",
          urgency: "normal",
          createTime: "2024-01-13 16:45",
          id: "ZOyFGn",
          status: "completed",
        },
        {
          creator: "赵六",
          code: "CG202401004",
          type: "purchase",
          title: "设备维护配件采购",
          urgency: "high",
          createTime: "2024-01-12 11:15",
          id: "ibLzHk",
          status: "rejected",
        },
        {
          creator: "钱七",
          code: "XQ202401005",
          type: "requirement",
          title: "紧急物资需求申请",
          urgency: "urgent",
          createTime: "2024-01-11 08:50",
          id: "rOgcXn",
          status: "draft",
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
              tagName: "采购订单",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "purchase",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "需求计划",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "requirement",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "调拨指令",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "transfer",
            },
          ],
        },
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
              tagName: "特急",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "urgent",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "紧急",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "high",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "普通",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "normal",
            },
          ],
        },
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
              tagName: "草稿",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "draft",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "审批中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "approving",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已通过",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "approved",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已驳回",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "rejected",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已完成",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "completed",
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
          .input_1 {
            width: 260px;
            box-sizing: border-box;
          }
          .select_1 {
            width: 140px;
            margin: 0px 0px 0px 10px;
            box-sizing: border-box;
            margin-left: 10px;
          }
          .select_2 {
            width: 120px;
            margin: 0px 0px 0px 10px;
            box-sizing: border-box;
            margin-left: 10px;
          }
          .select_3 {
            width: 120px;
            margin: 0px 0px 0px 10px;
            box-sizing: border-box;
            margin-left: 10px;
          }
          .button_1 {
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
      }
      .normal_2 {
        width: 100%;
        box-sizing: border-box;
        flex: 1;
        .card_1 {
          width: 100%;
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
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 600px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .normal_3 {
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
    .text_2 {
      font-size: 14px;
      box-sizing: border-box;
      color: #333333;
      display: flex;
    }
    .textarea_3 {
      margin: 10px 0px 0px 0px;
      box-sizing: border-box;
      margin-top: 10px;
    }
  }
}
.dialog_3 {
  width: 700px;
  box-sizing: border-box;
  .descriptions_2 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .divider_1 {
    width: 100%;
    margin: 24px 0px 24px 0px;
    box-sizing: border-box;
    height: 1px;
  }
  .flex_4 {
    margin: 0px 0px 15px 0px;
    align-items: center;
    flex-wrap: nowrap;
    display: flex;
    box-sizing: border-box;
    margin-bottom: 15px;
    justify-content: flex-start;
    .text_3 {
      font-size: 14px;
      box-sizing: border-box;
      color: #333333;
      font-weight: bold;
      display: flex;
    }
  }
  .normal_4 {
    padding: 15px;
    background-color: #f8fafc;
    box-sizing: border-box;
    border-radius: 6px;
    .flex_5 {
      margin: 0px 0px 15px 0px;
      align-items: flex-start;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 15px;
      justify-content: flex-start;
      .avatar_1 {
        box-sizing: border-box;
      }
      .normal_5 {
        margin: 0px 0px 0px 12px;
        box-sizing: border-box;
        flex: 1;
        margin-left: 12px;
        .flex_6 {
          margin: 0px 0px 5px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 5px;
          justify-content: flex-start;
          .text_4 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            font-weight: bold;
            display: flex;
          }
          .text_5 {
            margin: 0px 0px 0px 10px;
            color: #909399;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .text_6 {
          font-size: 14px;
          box-sizing: border-box;
          color: #606266;
          display: flex;
        }
      }
    }
    .flex_7 {
      margin: 0px 0px 15px 0px;
      align-items: flex-start;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 15px;
      justify-content: flex-start;
      .avatar_2 {
        box-sizing: border-box;
      }
      .normal_6 {
        margin: 0px 0px 0px 12px;
        box-sizing: border-box;
        flex: 1;
        margin-left: 12px;
        .flex_8 {
          margin: 0px 0px 5px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 5px;
          justify-content: flex-start;
          .text_7 {
            font-size: 14px;
            box-sizing: border-box;
            color: #333333;
            font-weight: bold;
            display: flex;
          }
          .text_8 {
            margin: 0px 0px 0px 10px;
            color: #909399;
            display: flex;
            font-size: 12px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .text_9 {
          font-size: 14px;
          box-sizing: border-box;
          color: #606266;
          display: flex;
        }
      }
    }
  }
}
</style>
