<template>
  <div class="header-right">
    <el-badge :value="12" class="notification-badge">
      <el-icon :size="20" class="icon-btn">
        <Bell />
      </el-icon>
    </el-badge>

    <el-tooltip content="主题色" placement="bottom">
      <div class="theme-picker">
        <el-icon :size="20" class="icon-btn">
          <Brush />
        </el-icon>
        <input type="color" :value="primaryColor" class="color-input" @change="handleColorChange" />
      </div>
    </el-tooltip>

    <el-dropdown trigger="click" @command="handleCommand">
      <div class="user-info">
        <el-avatar :size="32" :src="avatar" />
        <span class="username">{{ nickname }}</span>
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
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useRouter } from 'vue-router'
  import { ElMessageBox } from 'element-plus'
  import { useLoginStore } from '@store/login'
  import { useGlobalStore } from '@store/global'

  const router = useRouter()
  const loginStore = useLoginStore()
  const globalStore = useGlobalStore()

  const primaryColor = computed(() => globalStore.primaryColor)
  const nickname = computed(() => loginStore.userInfo?.nickname || '用户')
  const avatar = computed(
    () =>
      loginStore.userInfo?.avatar ||
      'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
  )

  const handleColorChange = (e: Event) => {
    const target = e.target as HTMLInputElement
    globalStore.setPrimaryColor(target.value)
  }

  const handleCommand = async (command: string) => {
    switch (command) {
      case 'center':
        router.push('/account/center')
        break
      case 'settings':
        router.push('/account/settings')
        break
      case 'logout':
        try {
          await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
          loginStore.logout()
          router.push('/login')
        } catch {
          // 用户取消
        }
        break
    }
  }
</script>

<style scoped lang="scss">
  .header-right {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .icon-btn {
    cursor: pointer;
    color: #606266;
    transition: color 0.3s;

    &:hover {
      color: var(--el-color-primary);
    }
  }

  .notification-badge {
    cursor: pointer;
  }

  .theme-picker {
    position: relative;
    cursor: pointer;

    .color-input {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
    }
  }

  .user-info {
    display: flex;
    align-items: center;
    cursor: pointer;

    .username {
      margin-left: 8px;
      font-size: 14px;
      color: #606266;
    }
  }
</style>
