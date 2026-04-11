<template>
  <el-container class="layout-container">
    <!-- 侧边栏 -->
    <el-aside :width="isCollapse ? '64px' : '210px'" class="sidebar">
      <div class="logo">
        <img src="/vite.svg" alt="logo" />
        <span v-show="!isCollapse">Vue Admin</span>
      </div>
      <SidebarMenu />
    </el-aside>

    <el-container>
      <!-- 头部 -->
      <el-header class="header">
        <Navbar />
      </el-header>

      <!-- 主内容区 -->
      <el-main class="main-content">
        <AppMain />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useThemeStore } from '@/store/modules/theme'
import SidebarMenu from './components/SidebarMenu.vue'
import Navbar from './components/Navbar.vue'
import AppMain from './components/AppMain.vue'

const themeStore = useThemeStore()
const isCollapse = computed(() => themeStore.sidebarCollapsed)
</script>

<style scoped lang="scss">
.layout-container {
  height: 100vh;
}

.sidebar {
  background-color: #304156;
  transition: width 0.3s;

  .logo {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 18px;
    font-weight: bold;
    border-bottom: 1px solid #1f2d3d;

    img {
      width: 32px;
      height: 32px;
      margin-right: 8px;
    }

    span {
      white-space: nowrap;
    }
  }
}

.header {
  background-color: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  padding: 0;
  height: 60px;
}

.main-content {
  background-color: #f0f2f5;
  padding: 0;
  overflow: hidden;
}
</style>
