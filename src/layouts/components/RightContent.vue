<template>
  <el-space size="20">
    <el-badge :value="12" class="item">
      <el-icon size="24">
        <Bell />
      </el-icon>
    </el-badge>
    <div class="skin">
      <el-button type="primary" :circle="true">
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
    <el-dropdown @command="handleCommand">
      <el-avatar
        src="https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png"
        style="cursor: pointer"
      />
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item command="profile">个人中心</el-dropdown-item>
          <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </el-space>
</template>

<script setup lang="ts">
import { useLoginStore, useGlobalStore } from "@stores/index";
import { useRouter } from "vue-router";
import { debounce } from "@utils/func";
import { Bell, MagicStick } from "@element-plus/icons-vue";

const router = useRouter();
const loginStore = useLoginStore();
const globalStore = useGlobalStore();

const handleCommand = (command: string) => {
  if (command === "logout") {
    loginStore.setUserInfo(null);
    router.push("/login");
  } else if (command === "profile") {
    router.push("/account/center");
  }
};

const handleColorChange = debounce((event: Event) => {
  const target = event.target as HTMLInputElement;
  globalStore.setColor(target.value);
}, 500);
</script>

<style scoped>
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
</style>
