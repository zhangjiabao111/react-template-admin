<template>
  <div class="account-center">
    <el-card style="height: 100%">
      <div class="user-info">
        <el-avatar :size="100" :src="avatarUrl" />
        <h2 class="user-name">vue3-template-admin</h2>
        <p class="user-desc">海纳百川，有容乃大</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
const avatarUrl =
  "https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png";
</script>

<style scoped>
.account-center {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
}

.user-name {
  font-size: 24px;
  font-weight: bold;
  margin: 20px 0 10px 0;
  color: #333;
}

.user-desc {
  font-size: 16px;
  color: #666;
  margin: 0;
}
</style>
