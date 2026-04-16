<template>
  <el-row justify="space-between" align="middle" style="height: 100%">
    <el-col>
      <el-text strong style="font-size: 18px">
        vue3-template-admin
      </el-text>
    </el-col>
    <el-col>
      <RightContent />
    </el-col>
  </el-row>
</template>

<script setup lang="ts">
import RightContent from "./RightContent.vue";
</script>
