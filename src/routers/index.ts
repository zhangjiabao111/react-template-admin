import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import { useLoginStore } from "@stores/index";
import type { Component } from "vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "Login",
    component: (): Promise<Component> => import("@layouts/components/Login.vue"),
    meta: { title: "登录" },
  },
  {
    path: "/",
    name: "Layout",
    component: (): Promise<Component> => import("@layouts/index.vue"),
    redirect: "/dashboard",
    children: [
      {
        path: "dashboard",
        name: "Dashboard",
        component: (): Promise<Component> => import("@pages/Dashboard/index.vue"),
        meta: { title: "Dashboard", icon: "Odometer" },
      },
      {
        path: "form",
        name: "FormPage",
        component: (): Promise<Component> => import("@pages/FormPage/index.vue"),
        meta: { title: "表单页", icon: "Edit" },
      },
      {
        path: "table",
        name: "TablePage",
        component: (): Promise<Component> => import("@pages/TablePage/index.vue"),
        meta: { title: "列表页", icon: "Grid" },
      },
      {
        path: "detail",
        name: "DetailPage",
        component: (): Promise<Component> => import("@pages/DetailPage/index.vue"),
        meta: { title: "详情页", icon: "List" },
      },
      {
        path: "account",
        name: "Account",
        redirect: "/account/center",
        meta: { title: "个人页", icon: "User" },
        children: [
          {
            path: "center",
            name: "AccountCenter",
            component: (): Promise<Component> => import("@pages/AccountPage/AccountCenter.vue"),
            meta: { title: "个人中心" },
          },
          {
            path: "settings",
            name: "AccountSettings",
            component: (): Promise<Component> => import("@pages/AccountPage/AccountSettings.vue"),
            meta: { title: "个人设置" },
          },
        ],
      },
      {
        path: "no-auth",
        name: "NoAuthPage",
        component: (): Promise<Component> => import("@components/NoAuthPage/index.vue"),
        meta: { title: "无权限" },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "ErrorPage",
    component: (): Promise<Component> => import("@components/ErrorPage/index.vue"),
    meta: { title: "404" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _from, next) => {
  document.title = (to.meta.title as string) || "vue3-template-admin";
  const loginStore = useLoginStore();
  
  if (to.path === "/login") {
    if (loginStore.userInfo) {
      next("/");
    } else {
      next();
    }
  } else {
    if (loginStore.userInfo) {
      next();
    } else {
      next("/login");
    }
  }
});

export default router;

export const menuRoutes = routes.find((r) => r.path === "/")?.children?.filter(
  (r) => r.path !== "no-auth" && !r.path.startsWith(":")
) || [];
