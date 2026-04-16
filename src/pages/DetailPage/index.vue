<template>
  <div class="detail-page">
    <el-card shadow="hover" style="margin-bottom: 20px">
      <template #header>
        <span>退款申请</span>
      </template>
      <el-descriptions :column="4" border>
        <el-descriptions-item label="取货单号">1000000000</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag type="success">已取货</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="销售单号">1234123421</el-descriptions-item>
        <el-descriptions-item label="子订单">3214321432</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card shadow="hover">
      <template #header>
        <span>用户信息</span>
      </template>
      <el-descriptions :column="4" border>
        <el-descriptions-item label="用户姓名">付小小</el-descriptions-item>
        <el-descriptions-item label="联系电话">18100000000</el-descriptions-item>
        <el-descriptions-item label="常用快递">菜鸟仓储</el-descriptions-item>
        <el-descriptions-item label="取货地址">浙江省杭州市西湖区万塘路18号</el-descriptions-item>
        <el-descriptions-item label="备注" :span="4">无</el-descriptions-item>
      </el-descriptions>
    </el-card>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.detail-page {
  width: 100%;
}
</style>
