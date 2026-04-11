<template>
  <div class="navbar">
    <div class="left-menu">
      <el-icon class="hamburger" @click="toggleSidebar">
        <Fold v-if="!isCollapse" />
        <Expand v-else />
      </el-icon>
      <Breadcrumb />
    </div>

    <div class="right-menu">
      <el-tooltip content="全屏" effect="dark" placement="bottom">
        <el-icon class="right-menu-item" @click="toggleFullScreen">
          <FullScreen />
        </el-icon>
      </el-tooltip>

      <el-dropdown class="right-menu-item" trigger="click" @command="handleLanguage">
        <span class="el-dropdown-link">
          <el-icon><Globe /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="zh-CN" :disabled="currentLanguage === 'zh-CN'"
              >中文</el-dropdown-item
            >
            <el-dropdown-item command="en-US" :disabled="currentLanguage === 'en-US'"
              >English</el-dropdown-item
            >
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <el-dropdown class="avatar-container" trigger="click" @command="handleCommand">
        <div class="avatar-wrapper">
          <el-avatar :size="32" :src="userInfo?.avatar || defaultAvatar" />
          <span class="user-name">{{ userInfo?.nickname || userInfo?.username }}</span>
          <el-icon><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <router-link to="/account/center">
              <el-dropdown-item>个人中心</el-dropdown-item>
            </router-link>
            <router-link to="/account/settings">
              <el-dropdown-item>个人设置</el-dropdown-item>
            </router-link>
            <el-dropdown-item divided command="logout">
              <span style="display: block">退出登录</span>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ElMessageBox } from 'element-plus'
import { useUserStore } from '@/store/modules/user'
import { useThemeStore } from '@/store/modules/theme'
import Breadcrumb from './Breadcrumb.vue'

const userStore = useUserStore()
const themeStore = useThemeStore()

const isCollapse = computed(() => themeStore.sidebarCollapsed)
const userInfo = computed(() => userStore.userInfo)
const currentLanguage = computed(() => themeStore.language)

const defaultAvatar = 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif'

const toggleSidebar = () => {
  themeStore.toggleSidebar()
}

const toggleFullScreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    }
  }
}

const handleLanguage = (lang: string) => {
  themeStore.setLanguage(lang)
  location.reload()
}

const handleCommand = (command: string) => {
  if (command === 'logout') {
    ElMessageBox.confirm('确定注销并退出系统吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      userStore.logout()
    })
  }
}
</script>

<style scoped lang="scss">
.navbar {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;

  .left-menu {
    display: flex;
    align-items: center;

    .hamburger {
      font-size: 20px;
      cursor: pointer;
      margin-right: 15px;

      &:hover {
        color: var(--el-color-primary);
      }
    }
  }

  .right-menu {
    display: flex;
    align-items: center;

    .right-menu-item {
      font-size: 18px;
      color: #5a5e66;
      margin-right: 20px;
      cursor: pointer;

      &:hover {
        color: var(--el-color-primary);
      }
    }

    .avatar-container {
      cursor: pointer;

      .avatar-wrapper {
        display: flex;
        align-items: center;

        .user-name {
          margin: 0 8px;
          font-size: 14px;
          color: #606266;
        }
      }
    }
  }
}
</style>
