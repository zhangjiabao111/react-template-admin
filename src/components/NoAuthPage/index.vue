<template>
  <div class="no-auth-page">
    <el-result
      icon="warning"
      title="暂无权限"
      sub-title="您没有访问此页面的权限，请联系管理员"
    >
      <template #extra>
        <el-button type="primary" @click="goBack">返回上一页</el-button>
      </template>
    </el-result>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

const goBack = () => {
  router.back();
};
</script>

<style scoped>
.no-auth-page {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
