<template>
  <el-container class="layout-container">
    <el-aside :width="isCollapse ? '64px' : '200px'" class="layout-aside">
      <div class="logo">
        <h2 v-show="!isCollapse">Admin</h2>
        <h2 v-show="isCollapse">A</h2>
      </div>
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :unique-opened="true"
        router
      >
        <template v-for="route in menuRoutes" :key="route.path">
          <template v-if="!route.meta?.hidden">
            <el-sub-menu v-if="route.children && route.children.length > 0" :index="route.path">
              <template #title>
                <el-icon><component :is="route.meta?.icon || 'Menu'" /></el-icon>
                <span>{{ route.meta?.title }}</span>
              </template>
              <el-menu-item
                v-for="child in route.children"
                :key="child.path"
                :index="resolvePath(route.path, child.path)"
                v-if="!child.meta?.hidden"
              >
                <el-icon><component :is="child.meta?.icon || 'Menu'" /></el-icon>
                <template #title>{{ child.meta?.title }}</template>
              </el-menu-item>
            </el-sub-menu>
            <el-menu-item v-else :index="route.children && route.children.length > 0 ? resolvePath(route.path, route.children[0].path) : route.path">
              <el-icon><component :is="route.meta?.icon || 'Menu'" /></el-icon>
              <template #title>{{ route.meta?.title }}</template>
            </el-menu-item>
          </template>
        </template>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="layout-header">
        <div class="header-left">
          <el-icon class="collapse-icon" @click="toggleCollapse">
            <Fold v-if="!isCollapse" />
            <Expand v-else />
          </el-icon>
        </div>
        <div class="header-right">
          <el-dropdown @command="handleCommand">
            <div class="user-info">
              <el-avatar :size="32" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
              <span class="username ml-10">{{ userStore.userInfo?.nickname || 'Admin' }}</span>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="center">个人中心</el-dropdown-item>
                <el-dropdown-item command="settings">个人设置</el-dropdown-item>
                <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      <el-main class="layout-main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts" name="Layout">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@store/app'
import { useUserStore } from '@store/user'
import { usePermissionStore } from '@store/permission'
import { Fold, Expand } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()
const permissionStore = usePermissionStore()

const isCollapse = computed(() => !appStore.sidebarOpened)
const menuRoutes = computed(() => permissionStore.routes.filter(r => !r.meta?.hidden))

const activeMenu = computed(() => route.path)

const toggleCollapse = () => {
  appStore.toggleSidebar()
}

const resolvePath = (parent: string, child: string) => {
  if (child.startsWith('/')) return child
  return `${parent}/${child}`.replace(/\/+/g, '/')
}

const handleCommand = (command: string) => {
  if (command === 'logout') {
    ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(async () => {
      await userStore.logout()
      router.push('/login')
      ElMessage.success('退出成功')
    })
  } else if (command === 'center') {
    router.push('/account/center')
  } else if (command === 'settings') {
    router.push('/account/settings')
  }
}
</script>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;

  .layout-aside {
    background-color: #001529;
    transition: width 0.3s;

    .logo {
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 18px;
      font-weight: bold;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    :deep(.el-menu) {
      border-right: none;
      background-color: #001529;

      .el-sub-menu__title,
      .el-menu-item {
        color: rgba(255, 255, 255, 0.65);

        &:hover {
          color: #fff;
          background-color: rgba(255, 255, 255, 0.1);
        }
      }

      .el-menu-item.is-active {
        color: #409eff;
        background-color: rgba(64, 158, 255, 0.2);
      }
    }
  }

  .layout-header {
    background: #fff;
    border-bottom: 1px solid #e8e8e8;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;

    .collapse-icon {
      font-size: 20px;
      cursor: pointer;
    }

    .header-right {
      .user-info {
        display: flex;
        align-items: center;
        cursor: pointer;
      }
    }
  }

  .layout-main {
    background: #f0f2f5;
    overflow: auto;
  }
}
</style>
