<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="基础数据管理"
        />
      </flex-component>
      <!-- 选项卡 -->
      <el-tabs
        id="tabs_1"
        class="tabs_1 tabs-render-box default-tabs custom-tabs-default"
        :style="{ '--tabsItemColor': '#303133' }"
        v-model="tabs1ActiveName"
        tab-position="top"
        type=""
      >
        <el-tab-pane name="Cxtjfd" label="物资管理">
          <template v-if="tabs1ActiveName === 'Cxtjfd'">
            <normal-component id="normal_2" ref="normal_2" class="normal_2">
              <div id="search_1" class="search_1 search-render-box">
                <div class="search-item search-item-default">
                  <span class="search-label" style="width: 75px">
                    物资编码
                  </span>
                  <input-component
                    ref="input_1"
                    id="input_1"
                    class="input_1"
                    placeholder="请输入物资编码"
                    style="width: 250px"
                    v-model="modelOption.input_1"
                  />
                </div>
                <div class="search-item search-item-default">
                  <span class="search-label" style="width: 75px">
                    物资名称
                  </span>
                  <input-component
                    ref="input_2"
                    id="input_2"
                    class="input_2"
                    placeholder="请输入物资名称"
                    style="width: 250px"
                    v-model="modelOption.input_2"
                  />
                </div>
                <div class="search-item search-item-default">
                  <span class="search-label" style="width: 75px"> 类别 </span>
                  <select-component
                    ref="select_1"
                    id="select_1"
                    class="select_1"
                    style="width: 250px"
                    placeholder="请选择类别"
                    :compReadonly="false"
                    v-model="modelOption.select_1"
                    :optionItem="select1OptionItemsList"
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
              <card-component
                id="card_1"
                class="card_1"
                shadow="always"
                title="物资目录"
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
                      prop="code"
                      label="物资编码"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="name"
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
                      <template #default="scope">
                        <component
                          :is="$tableUtils.setTableColumnCompName('tagText')"
                          :style="
                            $tableUtils.setConfigureComponentStyle('center')
                          "
                          :configObject="table1CustomData.category.configData"
                          :filterArray="table1CustomData.category.filterData"
                          :columnValue="scope.row.category"
                        />
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="spec"
                      label="规格"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="unit"
                      label="单位"
                      width=""
                      minWidth="80"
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
              </card-component>
            </normal-component>
          </template>
        </el-tab-pane>
        <el-tab-pane name="Prxmkn" label="供应商管理">
          <template v-if="tabs1ActiveName === 'Prxmkn'">
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <div id="search_2" class="search_2 search-render-box">
                <div class="search-item search-item-default">
                  <span class="search-label" style="width: 85px">
                    供应商名称
                  </span>
                  <input-component
                    ref="input_3"
                    id="input_3"
                    class="input_3"
                    placeholder="请输入供应商名称"
                    style="width: 250px"
                    v-model="modelOption.input_3"
                  />
                </div>
                <div class="search-item search-item-default">
                  <span class="search-label" style="width: 75px">
                    合作状态
                  </span>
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
              <card-component
                id="card_2"
                class="card_2"
                shadow="always"
                title="供应商信息"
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
                    max-height="400"
                  >
                    <!-- 表格列 -->
                    <el-table-column
                      prop="name"
                      label="供应商名称"
                      width=""
                      minWidth="150"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="contact"
                      label="联系人"
                      width=""
                      minWidth="100"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="phone"
                      label="联系电话"
                      width=""
                      minWidth="120"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="status"
                      label="合作状态"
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
                          :configObject="table2CustomData.status.configData"
                          :filterArray="table2CustomData.status.filterData"
                          :columnValue="scope.row.status"
                        />
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="rating"
                      label="历史评级"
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
                            type="warning"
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
                    :total="table2Total"
                    v-model:page-size="table2PageSize"
                    :page-sizes="[10, 20, 50, 100]"
                    v-model:current-page="table2PageNumber"
                  >
                  </el-pagination>
                </div>
              </card-component>
            </normal-component>
          </template>
        </el-tab-pane>
        <el-tab-pane name="Hivkwc" label="机构管理">
          <template v-if="tabs1ActiveName === 'Hivkwc'">
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <div id="search_3" class="search_3 search-render-box">
                <div class="search-item search-item-default">
                  <span class="search-label" style="width: 75px">
                    机构名称
                  </span>
                  <input-component
                    ref="input_4"
                    id="input_4"
                    class="input_4"
                    placeholder="请输入机构名称"
                    style="width: 250px"
                    v-model="modelOption.input_4"
                  />
                </div>
                <div class="search-item search-item-default">
                  <span class="search-label" style="width: 75px"> 层级 </span>
                  <select-component
                    ref="select_3"
                    id="select_3"
                    class="select_3"
                    style="width: 250px"
                    placeholder="请选择层级"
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
              <card-component
                id="card_3"
                class="card_3"
                shadow="always"
                title="需求机构"
                headerColor="#000"
                :headerShow="true"
              >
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
                      prop="name"
                      label="机构名称"
                      width=""
                      minWidth="150"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="level"
                      label="层级"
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
                          :configObject="table3CustomData.level.configData"
                          :filterArray="table3CustomData.level.filterData"
                          :columnValue="scope.row.level"
                        />
                      </template>
                    </el-table-column>
                    <el-table-column
                      prop="parent"
                      label="上级机构"
                      width=""
                      minWidth="150"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="contact"
                      label="联系人"
                      width=""
                      minWidth="100"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
                    </el-table-column>
                    <el-table-column
                      prop="address"
                      label="收货地址"
                      width=""
                      minWidth="200"
                      align="center"
                      :fixed="false"
                      :show-overflow-tooltip="true"
                    >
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
                    :total="table3Total"
                    v-model:page-size="table3PageSize"
                    :page-sizes="[10, 20, 50, 100]"
                    v-model:current-page="table3PageNumber"
                  >
                  </el-pagination>
                </div>
              </card-component>
            </normal-component>
          </template>
        </el-tab-pane>
      </el-tabs>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="新增物资"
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
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="物资编码"
              prop="input_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入物资编码',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入物资编码"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="140px"
              label="名称"
              prop="input_6"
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
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="类别"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择类别',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择类别"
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
              label="规格"
              prop="input_7"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入规格（选填）"
                  v-model="modelOption.input_7"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_8"
              id="input_8"
              class="input_8"
              label-width="140px"
              label="单位"
              prop="input_8"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入单位',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入单位"
                  v-model="modelOption.input_8"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_9"
              id="input_9"
              class="input_9"
              label-width="140px"
              label="安全库存"
              prop="input_9"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入安全库存',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入安全库存阈值"
                  v-model="modelOption.input_9"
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
        title="新增供应商"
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
              ref="input_10"
              id="input_10"
              class="input_10"
              label-width="140px"
              label="供应商名称"
              prop="input_10"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入供应商名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入供应商名称"
                  v-model="modelOption.input_10"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_11"
              id="input_11"
              class="input_11"
              label-width="140px"
              label="联系人"
              prop="input_11"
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
                  v-model="modelOption.input_11"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_12"
              id="input_12"
              class="input_12"
              label-width="140px"
              label="联系电话"
              prop="input_12"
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
                  v-model="modelOption.input_12"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="资质文件"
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
                  buttonName="点击上传"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_1"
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
        title="供应商详情"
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
        <divider-component
          id="divider_1"
          class="divider_1"
          dividerValue="资质证书"
          :style="{
            'background-color': '#969799',
          }"
        />
        <normal-component id="normal_5" ref="normal_5" class="normal_5">
          <flex-component id="flex_2" ref="flex_2" class="flex_2">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="营业执照："
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="有效至2025-12-31"
            />
            <tag-component
              id="tag_1"
              ref="tag_1"
              class="tag_1"
              type="warning"
              tagText="30天后到期"
            />
          </flex-component>
          <flex-component id="flex_3" ref="flex_3" class="flex_3">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="ISO认证："
            />
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="有效至2024-10-15"
            />
            <tag-component
              id="tag_2"
              ref="tag_2"
              class="tag_2"
              type="danger"
              tagText="已过期"
            />
          </flex-component>
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="经营许可证："
            />
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text="有效至2026-06-30"
            />
            <tag-component
              id="tag_3"
              ref="tag_3"
              class="tag_3"
              type="success"
              tagText="正常"
            />
          </flex-component>
        </normal-component>
        <divider-component
          id="divider_2"
          class="divider_2"
          dividerValue="历史合作记录"
          :style="{
            'background-color': '#969799',
          }"
        />
      </dialog-component>
      <tool-tip-dialog-component
        id="tool_tip_dialog_1"
        ref="tool_tip_dialog_1"
        class="tool_tip_dialog_1"
        width="400px"
        title="删除确认"
        confirmButtonText="删除"
        confirmButtonType="danger"
        dialogText="确定要删除这条记录吗？删除后将无法恢复。"
        v-model:dialogVisible="toolTipDialog1Flag"
      />
    </normal-component>
  </div>
</template>
<script>
import mixin from "./masterDataManagement";
import mixinConfig from "./masterDataManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "masterDataManagement",
  components: {},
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
        file_upload_1: "[]",
        select_4: "",
        select_3: "",
        input_12: "",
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
        LianXiDianHua3: "13800138000",
        LianXiRen2: "张经理",
        ZhuCeDiZhi6: "北京市朝阳区xxx街道",
        LiShiPingJi5: "",
        HeZuoZhuangTai4: "",
        GongYingShangMingCheng1: "ABC供应商有限公司",
      },
      dialog2Flag: false,
      dialog1Flag: false,
      tabs1ActiveName: "Cxtjfd",
      table3List: [
        {
          parent: "-",
          address: "北京市朝阳区xxx路1号",
          level: "headquarters",
          contact: "总经办",
          name: "集团总部",
          id: "BaMHvK",
        },
        {
          parent: "集团总部",
          address: "北京市海淀区xxx街2号",
          level: "branch",
          contact: "张经理",
          name: "华北分公司",
          id: "GKPBoM",
        },
        {
          parent: "集团总部",
          address: "上海市浦东新区xxx路3号",
          level: "branch",
          contact: "李经理",
          name: "华东分公司",
          id: "anNMfd",
        },
        {
          parent: "华北分公司",
          address: "北京市海淀区xxx街2号",
          level: "department",
          contact: "王主管",
          name: "采购部",
          id: "QOdUwM",
        },
        {
          parent: "华北分公司",
          address: "北京市海淀区xxx街2号",
          level: "department",
          contact: "赵主管",
          name: "仓储部",
          id: "EolayD",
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
              tagName: "总部",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "headquarters",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "分公司",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "branch",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "部门",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "department",
            },
          ],
        },
      },
      table2List: [
        {
          rating: "A",
          phone: "13800138000",
          contact: "张经理",
          name: "ABC供应商有限公司",
          id: "kGzwjN",
          status: "active",
        },
        {
          rating: "B",
          phone: "13900139000",
          contact: "李总",
          name: "XYZ建材集团",
          id: "zrXAlE",
          status: "active",
        },
        {
          rating: "C",
          phone: "13700137000",
          contact: "王主管",
          name: "DEF材料公司",
          id: "JIyrKp",
          status: "paused",
        },
        {
          rating: "A",
          phone: "13600136000",
          contact: "赵经理",
          name: "GHI贸易公司",
          id: "mgLxjR",
          status: "active",
        },
        {
          rating: "C",
          phone: "13500135000",
          contact: "刘总",
          name: "JKL供应商",
          id: "fGcZpF",
          status: "terminated",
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
              tagName: "A级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "A",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "B级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "B",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "C级",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "C",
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
              tagName: "合作中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "active",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已暂停",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "paused",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已终止",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "terminated",
            },
          ],
        },
      },
      table1List: [
        {
          code: "MAT001",
          safeStock: 100,
          spec: "Φ20mm",
          unit: "吨",
          name: "钢材A型",
          id: "rSojdu",
          category: "raw",
        },
        {
          code: "MAT002",
          safeStock: 500,
          spec: "50kg/袋",
          unit: "袋",
          name: "水泥42.5",
          id: "rGinxD",
          category: "raw",
        },
        {
          code: "MAT003",
          safeStock: 20,
          spec: "12m标准",
          unit: "根",
          name: "预制梁",
          id: "HtoCdR",
          category: "semi",
        },
        {
          code: "MAT004",
          safeStock: 50,
          spec: "商品混凝土",
          unit: "立方米",
          name: "混凝土C30",
          id: "JFdliH",
          category: "semi",
        },
        {
          code: "MAT005",
          safeStock: 10,
          spec: "标准型",
          unit: "个",
          name: "钢筋笼",
          id: "YFCVlH",
          category: "finished",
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
        category: {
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
              tagName: "原材料",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "raw",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "半成品",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "semi",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "成品",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "finished",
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
    .tabs_1 {
      width: 100%;
      box-sizing: border-box;
      height: calc(100% - 50px);
      .normal_2 {
        width: 100%;
        padding: 20px;
        box-sizing: border-box;
        height: 100%;
        .search_1 {
          width: 100%;
          padding: 15px 15px 0px 0px;
          background-color: #fff;
          box-sizing: border-box;
          .input_1 {
            box-sizing: border-box;
          }
          .input_2 {
            box-sizing: border-box;
          }
          .select_1 {
            box-sizing: border-box;
          }
        }
        .card_1 {
          margin: 20px 0px 0px 0px;
          overflow-x: hidden;
          overflow-y: hidden;
          width: 100%;
          box-sizing: border-box;
          height: calc(100% - 95px);
          .table_1 {
            width: 100%;
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
      }
      .normal_3 {
        width: 100%;
        padding: 20px;
        box-sizing: border-box;
        .search_2 {
          width: 100%;
          padding: 15px 15px 0px 0px;
          background-color: #fff;
          box-sizing: border-box;
          .input_3 {
            box-sizing: border-box;
          }
          .select_2 {
            box-sizing: border-box;
          }
        }
        .card_2 {
          width: 100%;
          margin: 20px 0px 0px 0px;
          box-sizing: border-box;
          margin-top: 20px;
          .table_2 {
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
          }
        }
      }
      .normal_4 {
        width: 100%;
        padding: 20px;
        box-sizing: border-box;
        .search_3 {
          width: 100%;
          padding: 15px 15px 0px 0px;
          background-color: #fff;
          box-sizing: border-box;
          .input_4 {
            box-sizing: border-box;
          }
          .select_3 {
            box-sizing: border-box;
          }
        }
        .card_3 {
          width: 100%;
          margin: 20px 0px 0px 0px;
          box-sizing: border-box;
          margin-top: 20px;
          .table_3 {
            padding: 0px 0px 0px 0px;
            box-sizing: border-box;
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
    .input_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_6 {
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
    .input_8 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_9 {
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
    .input_10 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_11 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_12 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_1 {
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
  .divider_1 {
    width: 100%;
    margin: 24px 0px 24px 0px;
    box-sizing: border-box;
    height: 1px;
  }
  .normal_5 {
    margin: 0px 0px 20px 0px;
    box-sizing: border-box;
    margin-bottom: 20px;
    .flex_2 {
      margin: 0px 0px 10px 0px;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 10px;
      justify-content: flex-start;
      .text_2 {
        font-size: 14px;
        box-sizing: border-box;
        color: #606266;
        display: flex;
      }
      .text_3 {
        font-size: 14px;
        box-sizing: border-box;
        color: #303133;
        display: flex;
      }
      .tag_1 {
        margin: 0px 0px 0px 10px;
        box-sizing: border-box;
        display: inline-flex;
        margin-left: 10px;
      }
    }
    .flex_3 {
      margin: 0px 0px 10px 0px;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 10px;
      justify-content: flex-start;
      .text_4 {
        font-size: 14px;
        box-sizing: border-box;
        color: #606266;
        display: flex;
      }
      .text_5 {
        font-size: 14px;
        box-sizing: border-box;
        color: #303133;
        display: flex;
      }
      .tag_2 {
        margin: 0px 0px 0px 10px;
        box-sizing: border-box;
        display: inline-flex;
        margin-left: 10px;
      }
    }
    .flex_4 {
      box-sizing: border-box;
      align-items: center;
      flex-wrap: nowrap;
      justify-content: flex-start;
      display: flex;
      .text_6 {
        font-size: 14px;
        box-sizing: border-box;
        color: #606266;
        display: flex;
      }
      .text_7 {
        font-size: 14px;
        box-sizing: border-box;
        color: #303133;
        display: flex;
      }
      .tag_3 {
        margin: 0px 0px 0px 10px;
        box-sizing: border-box;
        display: inline-flex;
        margin-left: 10px;
      }
    }
  }
  .divider_2 {
    width: 100%;
    margin: 24px 0px 24px 0px;
    box-sizing: border-box;
    height: 1px;
  }
}
</style>
