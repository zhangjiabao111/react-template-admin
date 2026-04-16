<template>
  <el-container style="min-height: 100vh">
    <el-aside
      :width="collapsed ? '64px' : '200px'"
      style="overflow: auto; height: 100vh; transition: width 0.3s"
    >
      <div class="logo" />
      <el-menu
        :default-active="activeMenu"
        :default-openeds="defaultOpenKeys"
        :collapse="collapsed"
        :collapse-transition="false"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409EFF"
        router
      >
        <template v-for="item in menuList" :key="item.path">
          <el-menu-item
            v-if="!item.children || item.children.length === 0"
            :index="item.path === 'dashboard' ? '/dashboard' : '/' + item.path"
          >
            <el-icon v-if="item.meta?.icon">
              <component :is="item.meta.icon" />
            </el-icon>
            <template #title>{{ item.meta?.title }}</template>
          </el-menu-item>
          <el-sub-menu
            v-else
            :index="item.path === 'dashboard' ? '/dashboard' : '/' + item.path"
          >
            <template #title>
              <el-icon v-if="item.meta?.icon">
                <component :is="item.meta.icon" />
              </el-icon>
              <span>{{ item.meta?.title }}</span>
            </template>
            <el-menu-item
              v-for="child in item.children"
              :key="child.path"
              :index="`/${item.path}/${child.path}`"
            >
              {{ child.meta?.title }}
            </el-menu-item>
          </el-sub-menu>
        </template>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header style="padding: 0 10px; background: #fff">
        <HeaderComp />
      </el-header>
      <el-main
        style="
          padding: 16px;
          overflow: auto;
          height: calc(100vh - 120px);
          background: #f0f2f5;
        "
      >
        <router-view v-slot="{ Component }">
          <suspense>
            <template #default>
              <component :is="Component" />
            </template>
            <template #fallback>
              <div class="content_spin">
                <el-icon class="is-loading" size="32">
                  <Loading />
                </el-icon>
              </div>
            </template>
          </suspense>
        </router-view>
      </el-main>
      <el-footer style="text-align: center; background: #fff">
        vue3-template-admin ©2024 Created by Jade
      </el-footer>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import { menuRoutes } from "@routers/index";
import HeaderComp from "./components/Header.vue";
import { Loading } from "@element-plus/icons-vue";

const route = useRoute();
const collapsed = ref(false);

const activeMenu = computed(() => route.path);

const defaultOpenKeys = computed(() => {
  const arr = route.path.split("/").slice(0, -1);
  return arr.map((_, index) => "/" + arr.slice(1, index + 1).join("/")).filter(Boolean);
});

const menuList = computed<RouteRecordRaw[]>(() => {
  return menuRoutes.filter((item) => item.path !== "no-auth");
});
</script>

<style scoped>
.logo {
  height: 32px;
  margin: 16px;
  background: rgba(255, 255, 255, 0.2);
}

:deep(.el-menu) {
  border-right: none;
}
</style>
