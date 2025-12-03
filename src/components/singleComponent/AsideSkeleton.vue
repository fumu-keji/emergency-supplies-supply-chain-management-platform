<template>
  <div class="skeleton-container">
    <!-- 头部布局盒子 -->
    <div class="header-box" :style="topStyle">
      <!-- 头部内容 -->
      <div class="header-left">
        <img
          class="header-logo"
          src=""
        />
        <div class="header-title" title="应急物资供应链管理平台">
          应急物资供应链管理平台
        </div>
      </div>
      <!-- 用户信息内容 -->
      <div class="header-right">
        <el-popover
          popper-class="user-popover"
          placement="bottom"
          trigger="hover"
        >
          <!-- 下拉展示的内容 -->
          <div class="user-operate-box">
            <div class="operate-item" @click="editPassword()">
              <i class="fmy-openLock" />
              <span>修改密码</span>
            </div>
          </div>
          <!-- 用户图像显示 -->
          <template #reference>
            <el-avatar
              :size="30"
              :icon="UserFilled"
              fit="contain"
              type="picture"
              class="cursors"
            />
          </template>
        </el-popover>
        <span class="user-name">{{ realName }}</span>
        <span class="split">|</span>
        <el-icon class="logout" @click="logOut"><SwitchButton /></el-icon>
      </div>
    </div>
    <!-- 主区域内容 -->
    <div class="main-box" :style="mainStyle">
      <!-- 侧边内容 -->
      <div :style="asideStyle" class="aside-box">
        <el-scrollbar class="aside-scrollbar">
          <el-menu
            class="aside-menu"
            menu-trigger="click"
            :default-active="activeNav"
            @select="handleSelect"
          >
            <template v-for="item in menuList">
              <!-- 一级菜单 -->
              <el-sub-menu
                v-if="item.children.length"
                :index="String(item.label || item.id)"
                :key="item.id"
                :teleported="false"
              >
                <template #title>
                  <i :class="`title-icon ${item.icon}`" />
                  <span class="title-text">
                    {{ item.alias || item.name }}
                  </span>
                </template>
                <template v-for="childItem in item.children">
                  <!-- 三级菜单 -->
                  <el-sub-menu
                    v-if="childItem.children.length"
                    :index="String(childItem.label || childItem.id)"
                    :key="childItem.id"
                    :teleported="false"
                  >
                    <template #title>
                      <i :class="`title-icon ${childItem.icon}`" />
                      <span class="title-text">
                        {{ childItem.alias || childItem.name }}
                      </span>
                    </template>
                    <el-menu-item
                      v-for="childrenItem in childItem.children"
                      :key="childrenItem.id"
                      :index="String(childrenItem.label || childrenItem.pageId)"
                    >
                      <template #title>
                        <i :class="`title-icon ${childItem.icon}`"></i>
                        <span class="title-text">
                          {{ childrenItem.alias || childrenItem.name }}
                        </span>
                      </template>
                    </el-menu-item>
                  </el-sub-menu>
                  <!-- 二级菜单 -->
                  <el-menu-item
                    v-else
                    :key="childItem.id + 1"
                    :index="String(childItem.label || childItem.pageId)"
                  >
                    <template #title>
                      <i :class="`title-icon ${childItem.icon}`"></i>
                      <span class="title-text">
                        {{ childItem.alias || childItem.name }}
                      </span>
                    </template>
                  </el-menu-item>
                </template>
              </el-sub-menu>
              <!-- 一级菜单 -->
              <el-menu-item
                v-else
                :key="item.id + 1"
                :index="String(item.label || item.pageId)"
              >
                <template #title>
                  <i :class="`title-icon ${item.icon}`"></i>
                  <span class="title-text">
                    {{ item.alias || item.name }}
                  </span>
                </template>
              </el-menu-item>
            </template>
          </el-menu>
        </el-scrollbar>
      </div>
      <div class="content-box" :style="containerStyle">
        <router-view v-if="permissionFlag" />
        <el-empty v-else :image="loadingUrl" :image-size="200" description=" ">
          <el-button :loading="true" plain> 加载中... </el-button>
        </el-empty>
      </div>
    </div>
    <!-- 用户修改密码 -->
    <base-page-dialog
      width="600px"
      title="修改密码"
      v-model:dialogVisible="resetPasswordData.dialogShow"
      :confirmLoading="resetPasswordData.loadingConfirm"
      @confirm="resetPasswordSubmit"
      @cancel="resetPasswordData.dialogShow = false"
    >
      <el-form
        v-if="resetPasswordData.dialogShow"
        ref="resetPasswordFormRef"
        label-width="90"
        :model="resetPasswordData.param"
        :rules="resetPasswordRules"
      >
        <el-form-item label="原密码" prop="oldPassword">
          <el-input
            show-password
            type="password"
            placeholder="请输入原密码"
            v-model="resetPasswordData.param.oldPassword"
          />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input
            type="password"
            placeholder="请输入新密码"
            v-model="resetPasswordData.param.newPassword"
          />
        </el-form-item>
        <el-form-item label="确认密码" prop="checkPassword">
          <el-input
            type="password"
            placeholder="请确认密码"
            v-model="resetPasswordData.param.checkPassword"
          />
        </el-form-item>
      </el-form>
    </base-page-dialog>
  </div>
</template>

<script setup>
import { computed, getCurrentInstance, onMounted, ref, watch, reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import { UserFilled } from "@element-plus/icons-vue";
const { proxy } = getCurrentInstance();
const router = useRouter();
const route = useRoute();
// 登录用户名
const realName = computed(() => {
  return proxy.$getUserInfoItem("realName") || "未登录";
});
// 页面加载的布局image
const loadingUrl = computed(() => {
  return require("@/assets/image/noData.png");
});
// 各布局样式
const topStyle = computed(()=> {
  return {
    width: "100%",
    height: "60px"
  };
});
const mainStyle = computed(() => {
  return {
    width: "100%",
    height: "calc(100% - 60px)"
  };
});
const asideStyle = computed(() => {
  return {
    width: "200px",
    height: "100%"
  };
});
const containerStyle = computed(() => {
  return {
    width: "calc(100% - 200px)",
    height: "100%"
  };
});
// 选中的菜单
let activeNav = ref(null);
// 基础数据
let menuList = ref([]);
let permissionFlag = ref(false);
// 监听路由改变跳转无权限页面
watch(() => route.name, () => {
  if (!route.name) {
    router.push({ name: "Login" });
    return;
  }
  permissionFlag.value = false;
  if (!findMenuPermission(menuList.value) && route.name !== "Login") {
    router.push({ name: "NoPermission" });
  } else {
    permissionFlag.value = true;
  }
  // 设置当前页面的选中菜单
  setCurrentActiveMenu();
});
// 初始化加载
onMounted(() => {
  initData();
});
// 初始化菜单数据
function initData() {
  if (route.query.token) {
    proxy.$setUserInfoItem("Authentication", route.query.token);
  }
  if (route.query.userName) {
    proxy.$setUserInfoItem("userName", route.query.userName);
  }
  if (route.query.realName) {
    proxy.$setUserInfoItem("realName", route.query.realName);
  }
  // 设置当前页面的选中菜单
  setCurrentActiveMenu();
  setMenuStyle();
  getMenuList();
}
function setMenuStyle() {
  document.body.style.setProperty("--headerBackgroundColor", "#305bff");
  document.body.style.setProperty("--headerTextColor", "#ffffff");
  document.body.style.setProperty("--menuBackgroundColor", "#305bff");
  document.body.style.setProperty("--menuTextColor", "#ffffff");
  document.body.style.setProperty("--menuBorderColor", "#305bff");
  document.body.style.setProperty("--menuHoverBackgroundColor", "#6785ff");
  document.body.style.setProperty("--menuHoverTextColor", "#ffffff");
  document.body.style.setProperty("--menuActiveBackgroundColor", "#4a6dfd");
  document.body.style.setProperty("--menuActiveTextColor", "#ffffff");
  document.body.style.setProperty("--menuTextFontSize", "15px");
  document.body.style.setProperty("--menuIconFontSize", "calc(15px + 2px)");
  document.body.style.setProperty("--menuItemHeight", "40px");
  document.body.style.setProperty("--subMenuItemHeight", "32px");
}
function getMenuList() {
  menuList.value = [{"icon":"menu-histogram","pid":0,"label":"operationMonitoringDashboard","pageId":8333159229816870,"pageName":"运营监控看板","children":[],"name":"运营监控看板","alias":"运营监控看板","id":8333159229817446},{"icon":"menu-measure","pid":0,"children":[{"pid":8333159229817478,"label":"operationalQualityAnalysis","pageId":8333159229816934,"pageName":"经营质量分析","children":[],"name":"经营质量分析","alias":"经营质量分析","id":8333159229817510},{"pid":8333159229817478,"label":"operationalBenefitAnalysis","pageId":8333159229816998,"pageName":"经营效益分析","children":[],"name":"经营效益分析","alias":"经营效益分析","id":8333159229817542}],"name":"经营分析","alias":"经营分析","id":8333159229817478},{"icon":"menu-bankCard","pid":0,"children":[{"pid":8333159229817574,"label":"warehouseResourceManagement","pageId":8333159229817062,"pageName":"仓库资源管理","children":[],"name":"仓库资源管理","alias":"仓库资源管理","id":8333159229817606},{"pid":8333159229817574,"label":"intelligentInventoryControl","pageId":8333159229817126,"pageName":"智能库存管控","children":[],"name":"智能库存管控","alias":"智能库存管控","id":8333159229817638}],"name":"仓储管理","alias":"仓储管理","id":8333159229817574},{"icon":"menu-folder","pid":0,"children":[{"pid":8333159229817670,"label":"documentProcessManagement","pageId":8333159229817190,"pageName":"单据全流程管理","children":[],"name":"单据全流程管理","alias":"单据全流程管理","id":8333159229817702}],"name":"业务管理","alias":"业务管理","id":8333159229817670},{"icon":"menu-tasksShow","pid":0,"children":[{"pid":8333159229817734,"label":"transportResourceScheduling","pageId":8333159229817254,"pageName":"运输资源调度","children":[],"name":"运输资源调度","alias":"运输资源调度","id":8333159229817766},{"pid":8333159229817734,"label":"inTransitMonitoringManagement","pageId":8333159229817318,"pageName":"在途监控管理","children":[],"name":"在途监控管理","alias":"在途监控管理","id":8333159229817798}],"name":"运输管理","alias":"运输管理","id":8333159229817734},{"icon":"menu-application","pid":0,"children":[{"pid":8333159229817830,"label":"masterDataManagement","pageId":8333159229817382,"pageName":"主数据管理","children":[],"name":"主数据管理","alias":"主数据管理","id":8333159229817862}],"name":"基础数据","alias":"基础数据","id":8333159229817830}];
  permissionFlag.value = true;
  // 默认路由的跳转
  if (route.path === "/") {
    router.push({ name: findChildRouteLabel(menuList.value[0]) });
    return;
  }
}
// 找到第一个菜单
function findChildRouteLabel(menu) {
  if (menu.children.length === 0) {
    return menu.label;
  } else {
    return findChildRouteLabel(menu.children[0]);
  }
}
// 查找当前路由是否拥有菜单权限
function findMenuPermission(menu) {
  for (let i = 0; i < menu.length; i++) {
    if (menu[i].label === route.meta.activeMenuIndex) {
      return true;
    }
    if (route.meta.associatedMenu && route.meta.associatedMenu.find(n => n === menu[i].label)) {
      return true;
    }
    if (findMenuPermission(menu[i].children)) {
      return true;
    }
  }
  return false;
}
// 用户退出登录
function logOut() {
  proxy.$loadingConfirm("确定要退出登录吗？", "提示", (done, instance) => {
    proxy.$getDataAxios.userLogOut().then(() => {
      proxy.$clearUserInfo();
      router.push("./Login");
    }).catch(err => {
      proxy.$getDataAxios.notifyError(err);
    }).finally(() => {
      instance.confirmButtonLoading = false;
      done();
    });
  });
}
// 顶部,侧边菜单切换
function handleSelect(label) {
  if (route.name === label) {
    return;
  }
  router.push({ name: label });
}
// 设置当前页面的选中菜单
function setCurrentActiveMenu() {
  // 获取所有 query 参数的值
  const queryValues = Object.values(route.query || {});
  // 如果没有 query 参数，直接选中 activeMenuIndex
  if (!queryValues.length) {
    activeNav.value = route.meta.activeMenuIndex;
    return;
  }
  // 枚举所有 query 参数，判断 menuList 是否有对应的 label 或 pageId
  let found = false;
  for (const val of queryValues) {
    if (findMenuItem(menuList.value, val)) {
      activeNav.value = val;
      found = true;
      break;
    }
  }
  // 如果都没有匹配到，选中 activeMenuIndex
  if (!found) {
    activeNav.value = route.meta.activeMenuIndex;
  }
}
// 递归查找 menuList 是否有 label 或 pageId 匹配 value
function findMenuItem(menu, value) {
  for (const item of menu) {
    if (String(item.label) === String(value)) {
      return true;
    }
    if (item.children && item.children.length) {
      if (findMenuItem(item.children, value)) {
        return true;
      }
    }
  }
  return false;
}
/**
 * 修改密码
 */
// 修改密码弹窗
const resetPasswordData = reactive({
  loadingConfirm: false,
  dialogShow: false,
  userId: "",
  param: {
    oldPassword: "",
    newPassword: "",
    checkPassword: ""
  },
});
const validatePassword = (rule, value, callback) => {
  if (value === "") {
    callback(new Error("请输入密码"));
  } else if (value.length < 8) {
    callback(new Error("密码长度至少为8位"));
  } else if (!/^(?:(?=.*[a-zA-Z])(?=.*\d)|(?=.*[a-zA-Z])(?=.*[\W_])|(?=.*\d)(?=.*[\W_])).+$/.test(value)) {
    callback(new Error("密码必须包含字母、符号或数字中的至少两种"));
  } else {
    callback();
  }
};
const validateConfirmPassword = (rule, value, callback) => {
  if (value === "") {
    callback(new Error("请再次输入密码"));
  } else if (value !== resetPasswordData.param.newPassword) {
    callback(new Error("两次输入密码不一致!"));
  } else {
    callback();
  }
};
const validateNewPassword = (rule, value, callback) => {
  if (value === resetPasswordData.param.oldPassword) {
    callback(new Error("原密码和新密码不能一致!"));
  } else {
    callback();
  }
};
const resetPasswordRules = reactive({
  oldPassword: [{ required: true, message: "请输入原密码", trigger: ["blur", "change"] }],
  newPassword: [
    { required: true, message: "请输入新密码", trigger: ["blur", "change"] },
    { validator: validatePassword, trigger: ["blur", "change"] },
    { validator: validateNewPassword, trigger: ["blur", "change"] }
  ],
  checkPassword: [
    { required: true, message: "请确认密码", trigger: ["blur", "change"] },
    { validator: validateConfirmPassword, trigger: ["blur", "change"] },
    { validator: validatePassword, trigger: ["blur", "change"] },
  ]
});
const resetPasswordFormRef = ref(null);
function editPassword() {
  resetPasswordData.dialogShow = true;
}
function resetPasswordSubmit() {
  resetPasswordFormRef.value.validate(valid => {
    if (valid) {
      resetPasswordData.loadingConfirm = true;
      const param = {
        newPassword: proxy.$secretUtil.Encrypt(resetPasswordData.param.newPassword),
        oldPassword: proxy.$secretUtil.Encrypt(resetPasswordData.param.oldPassword),
      };
      proxy.$getDataAxios.editUserPassword(param).then(res => {
        resetPasswordData.dialogShow = false;
        proxy.$message.success("密码修改成功，请重新登录");
        proxy.$clearUserInfo();
        router.push("./Login");
      }).catch(err => {
        proxy.$getDataAxios.notifyError(err);
      }).finally(() => {
        resetPasswordData.loadingConfirm = false;
      });
    } else {
      return false;
    }
  });
}
</script>
<style lang="less" scoped>
.skeleton-container {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  width: 100%;
  height: 100%;
}
.header-box {
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 30px;
  border-bottom: 1px solid var(--menuBorderColor);
  background-color: var(--headerBackgroundColor);
  box-sizing: border-box;
  .header-left {
    display: flex;
    align-items: center;
    height: 100%;
    padding: 4px 80px 4px 0;
    box-sizing: border-box;
    font-size: 22px;
    color: var(--headerTextColor);
    .header-logo {
      height: 100%;
      object-fit: contain;
      padding-right: 16px;
    }
    .header-title {
      max-width: 360px;
      text-wrap: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    }
  }
  .header-right {
    position: absolute;
    right: 30px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    color: var(--headerTextColor);
    .user-name {
      display: inline-block;
      margin-left: 10px;
      font-size: 16px;
    }
    .split {
      margin: 0 10px;
    }
    .logout {
      font-size: 18px;
      cursor: pointer;
    }
  }
}
.main-box {
  display: flex;
  align-items: center;
  background-color: #ffffff;
  .aside-box {
    transition: width 0.2s;
    .aside-scrollbar {
      background-color: var(--menuBackgroundColor);
      :deep(.el-scrollbar__view) {
        height: 100%;
      }
    }
  }
  .aside-menu {
    width: 100%;
    height: 100%;
    border-right: 1px solid var(--menuBorderColor);
    background-color: var(--menuBackgroundColor) !important;
    box-sizing: border-box;
    overflow: auto;
    padding: 4px 8px;
    > li {
      margin-bottom: 8px;
      &:first-child {
        margin-top: 8px;
      }
    }
    .title-icon {
      margin-right: 5px;
      font-size: var(--menuIconFontSize);
    }
    .title-text {
      font-size: var(--menuTextFontSize);
    }
    :deep(.el-menu) {
      background-color: transparent;
      > li {
        margin-bottom: 8px;
        &:first-child {
          margin-top: 8px;
        }
      }
    }
    :deep(.el-menu-item) {
      border: none !important;
      background-color: var(--menuBackgroundColor) !important;
      color: var(--menuTextColor) !important;
      border-radius: 4px;
      height: var(--menuItemHeight);
      line-height: var(--menuItemHeight);
      &:hover {
        background-color: var(--menuHoverBackgroundColor) !important;
        color: var(--menuHoverTextColor) !important;
      }
      &.is-active {
        background-color: var(--menuActiveBackgroundColor) !important;
        color: var(--menuActiveTextColor) !important;
      }
    }
    :deep(.el-sub-menu) {
      border: none !important;
      .el-sub-menu__title {
        background-color: var(--menuBackgroundColor) !important;
        color: var(--menuTextColor) !important;
        border-radius: 4px;
        height: var(--menuItemHeight);
        line-height: var(--menuItemHeight);
        &:hover {
          background-color: var(--menuHoverBackgroundColor) !important;
          color: var(--menuHoverTextColor) !important;
        }
      }
      .el-sub-menu__icon-arrow {
        font-size: 17px !important;
        margin-top: -9px !important;
      }
    }
  }
  .content-box {
    overflow: auto;
    :deep(.el-empty) {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
<style lang="less">
.user-popover {
  width: 120px !important;
  padding: 0 !important;
  box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.07) !important;
  border-radius: 6px !important;
  border: 1px solid #ebebeb !important;
  box-sizing: border-box;
  .user-operate-box {
    margin-top: 10px;
    width: 100%;
    .operate-item {
      display: flex;
      align-items: center;
      width: 100%;
      height: 35px;
      line-height: 35px;
      padding: 0 0 0 15px;
      color: #2f2e3f;
      cursor: pointer;
      transition: all 0.2s;
      box-sizing: border-box;
      &:last-child {
        margin-bottom: 8px;
      }
      &:hover {
        transition: all 0.2s;
        background: #e8f2ff;
        color: #1778ff;
      }
      i {
        font-size: 16px;
        margin-right: 8px;
      }
      span {
        font-size: 15px;
      }
    }
  }
}
</style>