<template>
  <div class="no-auth-page">
    <div class="no-auth-content">
      <el-icon :size="100" color="#f56c6c">
        <Lock />
      </el-icon>
      <h2 class="no-auth-title">无访问权限</h2>
      <p class="no-auth-description">抱歉，您没有权限访问此页面</p>
      <el-button type="primary" @click="goBack">返回上一页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useRouter } from 'vue-router'
  import { Lock } from '@element-plus/icons-vue'

  const router = useRouter()

  const goBack = () => {
    router.push('/')
  }
</script>

<style scoped lang="scss">
  .no-auth-page {
    min-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f0f2f5;
  }

  .no-auth-content {
    text-align: center;

    .no-auth-title {
      font-size: 24px;
      color: #303133;
      margin: 20px 0 10px;
    }

    .no-auth-description {
      font-size: 14px;
      color: #909399;
      margin-bottom: 30px;
    }
  }
</style>
