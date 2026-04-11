<template>
  <div class="error-page">
    <div class="error-code">401</div>
    <div class="error-message">抱歉，您没有权限访问此页面</div>
    <el-button type="primary" @click="goHome">返回首页</el-button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>

<style lang="scss" scoped>
.error-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;

  .error-code {
    font-size: 120px;
    font-weight: bold;
    color: #e6a23c;
    line-height: 1;
  }

  .error-message {
    font-size: 20px;
    color: #666;
    margin: 20px 0 30px;
  }
}
</style>
