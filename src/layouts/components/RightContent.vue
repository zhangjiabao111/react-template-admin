<template>
  <div class="right-content">
    <el-badge :value="12" class="header-icon">
      <el-icon class="icon-btn">
        <Bell />
      </el-icon>
    </el-badge>
    <div class="skin">
      <el-button type="primary" :circle="true" size="small">
        <el-icon>
          <MagicStick />
        </el-icon>
      </el-button>
      <input
        type="color"
        class="skin_input"
        :value="globalStore.primaryColor"
        @input="handleColorChange"
      />
    </div>
    <el-dropdown @command="handleCommand" trigger="click">
      <div class="user-info">
        <el-avatar
          :size="32"
          src="https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png"
        />
        <span class="user-name">Admin</span>
        <el-icon class="arrow-icon"><ArrowDown /></el-icon>
      </div>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item command="profile">
            <el-icon><User /></el-icon>
            <span>个人中心</span>
          </el-dropdown-item>
          <el-dropdown-item command="settings">
            <el-icon><Setting /></el-icon>
            <span>个人设置</span>
          </el-dropdown-item>
          <el-dropdown-item command="logout" divided>
            <el-icon><SwitchButton /></el-icon>
            <span>退出登录</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">
import { useLoginStore, useGlobalStore } from "@stores/index";
import { useRouter } from "vue-router";
import { debounce } from "@utils/func";
import { Bell, MagicStick, ArrowDown, User, Setting, SwitchButton } from "@element-plus/icons-vue";

const router = useRouter();
const loginStore = useLoginStore();
const globalStore = useGlobalStore();

const handleCommand = (command: string) => {
  if (command === "logout") {
    loginStore.setUserInfo(null);
    router.push("/login");
  } else if (command === "profile") {
    router.push("/account/center");
  } else if (command === "settings") {
    router.push("/account/settings");
  }
};

const handleColorChange = debounce((event: Event) => {
  const target = event.target as HTMLInputElement;
  globalStore.setColor(target.value);
}, 500);
</script>

<style scoped>
.right-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-icon {
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f7fa;
  }
}

.icon-btn {
  font-size: 20px;
  color: #666;
}

.skin {
  position: relative;
  width: 32px;
  height: 32px;
}

.skin_input {
  width: 32px;
  height: 32px;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  opacity: 0;
  cursor: pointer;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f7fa;
  }
}

.user-name {
  font-size: 14px;
  color: #333;
}

.arrow-icon {
  font-size: 12px;
  color: #999;
  transition: transform 0.2s;
}

:deep(.el-dropdown-menu__item) {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
