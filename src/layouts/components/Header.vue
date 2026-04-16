<template>
  <div class="header-container">
    <div class="header-left">
      <el-text strong class="header-title">
        vue3-template-admin
      </el-text>
    </div>
    <div class="header-right">
      <RightContent />
    </div>
  </div>
</template>

<script setup lang="ts">
import RightContent from "./RightContent.vue";
</script>

<style scoped>
.header-container {
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
}

.header-left {
  display: flex;
  align-items: center;
}

.header-title {
  font-size: 18px;
  color: #333;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
</style>
