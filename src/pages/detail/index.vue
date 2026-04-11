<template>
  <div class="page-container">
    <el-card>
      <template #header>
        <span>基础详情页</span>
      </template>

      <el-descriptions title="退款申请" :column="3" border>
        <el-descriptions-item label="取货单号">1000000000</el-descriptions-item>
        <el-descriptions-item label="状态">已取货</el-descriptions-item>
        <el-descriptions-item label="销售单号">1234123421</el-descriptions-item>
        <el-descriptions-item label="子订单">3214321432</el-descriptions-item>
      </el-descriptions>

      <el-descriptions title="用户信息" :column="3" border class="margin-top">
        <el-descriptions-item label="用户姓名">付小小</el-descriptions-item>
        <el-descriptions-item label="联系电话">18100000000</el-descriptions-item>
        <el-descriptions-item label="常用快递">菜鸟仓储</el-descriptions-item>
        <el-descriptions-item label="取货地址">浙江省杭州市西湖区万塘路18号</el-descriptions-item>
        <el-descriptions-item label="备注">无</el-descriptions-item>
      </el-descriptions>

      <el-descriptions title="退货商品" :column="1" border class="margin-top">
        <el-descriptions-item>
          <el-table :data="goodsData" border>
            <el-table-column prop="name" label="商品名称" />
            <el-table-column prop="code" label="商品条码" />
            <el-table-column prop="price" label="单价" />
            <el-table-column prop="num" label="数量（件）" />
            <el-table-column prop="amount" label="金额" />
          </el-table>
        </el-descriptions-item>
      </el-descriptions>

      <el-descriptions title="退货进度" :column="1" border class="margin-top">
        <el-descriptions-item>
          <el-steps :active="2" finish-status="success">
            <el-step title="买家申请退款" description="2017-10-01 12:00" />
            <el-step title="卖家同意退款" description="2017-10-02 10:00" />
            <el-step title="买家退货" description="" />
            <el-step title="卖家确认收货" description="" />
            <el-step title="退款成功" description="" />
          </el-steps>
        </el-descriptions-item>
      </el-descriptions>

      <div class="operation">
        <el-button type="primary" @click="handleBack">返回</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goodsData = [
  { name: '矿泉水 550ml', code: '12421432143214321', price: '2.00', num: '1', amount: '2.00' },
  { name: '凉茶 300ml', code: '12421432143214322', price: '3.00', num: '2', amount: '6.00' },
  { name: '好吃的薯片', code: '12421432143214323', price: '7.00', num: '4', amount: '28.00' },
]

const handleBack = () => {
  router.back()
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;

  .margin-top {
    margin-top: 20px;
  }

  .operation {
    margin-top: 30px;
    text-align: center;
  }
}
</style>
