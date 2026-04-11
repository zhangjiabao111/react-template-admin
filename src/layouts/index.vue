<template>
  <el-container class="basic-layout">
    <el-aside :width="sidebarCollapsed ? '64px' : '200px'" class="layout-sider">
      <div class="logo">
        <img src="/logo.png" alt="logo" class="logo-img" />
        <span v-show="!sidebarCollapsed" class="logo-text">Vue Admin</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        :collapse="sidebarCollapsed"
        :unique-opened="true"
        router
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
      >
        <template v-for="item in menuRoutes" :key="item.path">
          <el-menu-item :index="item.path">
            <el-icon><component :is="item.meta?.icon" /></el-icon>
            <span>{{ item.meta?.title }}</span>
          </el-menu-item>
        </template>

        <el-sub-menu index="/account">
          <template #title>
            <el-icon><User /></el-icon>
            <span>个人页</span>
          </template>
          <el-menu-item index="/account/center">
            <el-icon><User /></el-icon>
            <span>个人中心</span>
          </el-menu-item>
          <el-menu-item index="/account/settings">
            <el-icon><Setting /></el-icon>
            <span>个人设置</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>

    <el-container class="layout-main">
      <el-header class="layout-header">
        <div class="header-left">
          <el-icon class="collapse-btn" @click="toggleSidebar">
            <component :is="sidebarCollapsed ? 'Expand' : 'Fold'" />
          </el-icon>
          <span class="title">vue-template-admin</span>
        </div>
        <div class="header-right">
          <RightContent />
        </div>
      </el-header>

      <el-main class="layout-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <keep-alive>
              <component :is="Component" />
            </keep-alive>
          </transition>
        </router-view>
      </el-main>

      <el-footer class="layout-footer"> vue-template-admin ©2024 Created by Jade </el-footer>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useRoute } from 'vue-router'
  import { User, Setting } from '@element-plus/icons-vue'
  import { useGlobalStore } from '@store/global'
  import RightContent from './components/RightContent.vue'
  import { asyncRoutes } from '@config/router'

  const route = useRoute()
  const globalStore = useGlobalStore()

  const sidebarCollapsed = computed(() => globalStore.sidebarCollapsed)
  const activeMenu = computed(() => route.path)

  const menuRoutes = computed(() => {
    const layoutRoute = asyncRoutes.find((r) => r.path === '/')
    const children = layoutRoute?.children || []
    return children.filter((r) => !r.meta?.hidden && !r.path.startsWith('/account'))
  })

  const toggleSidebar = () => {
    globalStore.toggleSidebar()
  }
</script>

<style scoped lang="scss">
  .basic-layout {
    min-height: 100vh;
  }

  .layout-sider {
    background-color: #304156;
    transition: width 0.3s;
    overflow: hidden;

    .logo {
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 16px;
      background-color: #2b3a4d;

      .logo-img {
        width: 32px;
        height: 32px;
      }

      .logo-text {
        margin-left: 12px;
        color: #fff;
        font-size: 18px;
        font-weight: bold;
        white-space: nowrap;
      }
    }

    :deep(.el-menu) {
      border-right: none;
    }
  }

  .layout-main {
    background-color: #f0f2f5;
  }

  .layout-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    background-color: #fff;
    box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);

    .header-left {
      display: flex;
      align-items: center;

      .collapse-btn {
        font-size: 20px;
        cursor: pointer;
        margin-right: 16px;
      }

      .title {
        font-size: 18px;
        font-weight: 600;
      }
    }

    .header-right {
      display: flex;
      align-items: center;
    }
  }

  .layout-content {
    padding: 16px;
    min-height: calc(100vh - 60px - 60px);
  }

  .layout-footer {
    text-align: center;
    color: #909399;
    font-size: 14px;
  }

  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
</style>
