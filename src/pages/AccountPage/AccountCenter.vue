<template>
  <div class="account-center">
    <el-card shadow="never" class="center-card">
      <div class="user-info">
        <el-avatar :size="100" :src="avatar" />
        <h2 class="username">{{ nickname }}</h2>
        <p class="signature">海纳百川，有容乃大</p>
      </div>
      <el-divider />
      <el-row :gutter="20" class="stat-row">
        <el-col :span="8">
          <div class="stat-item">
            <div class="stat-value">256</div>
            <div class="stat-label">文章</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="stat-item">
            <div class="stat-value">1.2k</div>
            <div class="stat-label">关注者</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="stat-item">
            <div class="stat-value">89</div>
            <div class="stat-label">关注</div>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useLoginStore } from '@store/login'

  const loginStore = useLoginStore()

  const nickname = computed(() => loginStore.userInfo?.nickname || '用户')
  const avatar = computed(
    () =>
      loginStore.userInfo?.avatar ||
      'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
  )
</script>

<style scoped lang="scss">
  .account-center {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: calc(100vh - 180px);

    .center-card {
      width: 100%;
      max-width: 500px;
    }

    .user-info {
      text-align: center;
      padding: 20px 0;

      .username {
        margin: 16px 0 8px;
        color: #303133;
      }

      .signature {
        color: #909399;
        margin: 0;
      }
    }

    .stat-row {
      text-align: center;

      .stat-item {
        padding: 10px 0;

        .stat-value {
          font-size: 24px;
          font-weight: 600;
          color: #303133;
        }

        .stat-label {
          font-size: 14px;
          color: #909399;
          margin-top: 4px;
        }
      }
    }
  }
</style>
