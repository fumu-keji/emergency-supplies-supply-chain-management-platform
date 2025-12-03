import { createRouter, createWebHashHistory } from "vue-router";
// 引入模块路由

const routes = [
  {
    path: "/",
    component: () => import("@/components/singleComponent/AsideSkeleton.vue"),
    redirect: { name: "operationMonitoringDashboard" },
    children: [
      {
        path: "operationMonitoringDashboard",
        name: "operationMonitoringDashboard",
        meta: { activeMenuIndex: "operationMonitoringDashboard"},
        component: () => import("@/views/business/operationMonitoringDashboard/operationMonitoringDashboard.vue"),
      },
      {
        path: "operationalQualityAnalysis",
        name: "operationalQualityAnalysis",
        meta: { activeMenuIndex: "operationalQualityAnalysis"},
        component: () => import("@/views/business/operationalQualityAnalysis/operationalQualityAnalysis.vue"),
      },
      {
        path: "operationalBenefitAnalysis",
        name: "operationalBenefitAnalysis",
        meta: { activeMenuIndex: "operationalBenefitAnalysis"},
        component: () => import("@/views/business/operationalBenefitAnalysis/operationalBenefitAnalysis.vue"),
      },
      {
        path: "warehouseResourceManagement",
        name: "warehouseResourceManagement",
        meta: { activeMenuIndex: "warehouseResourceManagement"},
        component: () => import("@/views/business/warehouseResourceManagement/warehouseResourceManagement.vue"),
      },
      {
        path: "intelligentInventoryControl",
        name: "intelligentInventoryControl",
        meta: { activeMenuIndex: "intelligentInventoryControl"},
        component: () => import("@/views/business/intelligentInventoryControl/intelligentInventoryControl.vue"),
      },
      {
        path: "documentProcessManagement",
        name: "documentProcessManagement",
        meta: { activeMenuIndex: "documentProcessManagement"},
        component: () => import("@/views/business/documentProcessManagement/documentProcessManagement.vue"),
      },
      {
        path: "transportResourceScheduling",
        name: "transportResourceScheduling",
        meta: { activeMenuIndex: "transportResourceScheduling"},
        component: () => import("@/views/business/transportResourceScheduling/transportResourceScheduling.vue"),
      },
      {
        path: "inTransitMonitoringManagement",
        name: "inTransitMonitoringManagement",
        meta: { activeMenuIndex: "inTransitMonitoringManagement"},
        component: () => import("@/views/business/inTransitMonitoringManagement/inTransitMonitoringManagement.vue"),
      },
      {
        path: "masterDataManagement",
        name: "masterDataManagement",
        meta: { activeMenuIndex: "masterDataManagement"},
        component: () => import("@/views/business/masterDataManagement/masterDataManagement.vue"),
      },

    ],
  },

];
export const router = createRouter({
    history: createWebHashHistory(),
    routes: routes
});
