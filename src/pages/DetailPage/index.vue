<template>
  <div class="detail-page">
    <el-card shadow="never" class="info-card">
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

    <el-card shadow="never" class="info-card">
      <template #header>
        <span>用户信息</span>
      </template>
      <el-descriptions :column="4" border>
        <el-descriptions-item label="用户姓名">付小小</el-descriptions-item>
        <el-descriptions-item label="联系电话">18100000000</el-descriptions-item>
        <el-descriptions-item label="常用快递">菜鸟仓储</el-descriptions-item>
        <el-descriptions-item label="取货地址">浙江省杭州市西湖区万塘路18号</el-descriptions-item>
        <el-descriptions-item label="备注">无</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card shadow="never" class="info-card">
      <template #header>
        <span>商品信息</span>
      </template>
      <el-table :data="productData" border>
        <el-table-column prop="name" label="商品名称" />
        <el-table-column prop="price" label="单价" />
        <el-table-column prop="quantity" label="数量" />
        <el-table-column prop="total" label="小计" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  const productData = ref([
    { name: '商品A', price: '¥100.00', quantity: 2, total: '¥200.00' },
    { name: '商品B', price: '¥200.00', quantity: 1, total: '¥200.00' },
    { name: '商品C', price: '¥50.00', quantity: 3, total: '¥150.00' },
  ])
</script>

<style scoped lang="scss">
  .detail-page {
    .info-card {
      margin-bottom: 20px;
    }
  }
</style>
