<template>
  <el-row :gutter="20">
    <el-col :xs="12" :sm="12" :md="6" :lg="6">
      <el-card shadow="hover" class="stat-card">
        <div class="stat-content">
          <img
            class="stat-icon"
            src="https://gw.alipayobjects.com/mdn/rms_7bc6d8/afts/img/A*dr_0RKvVzVwAAAAAAAAAAABkARQnAQ"
            alt="icon"
          />
          <div>
            <div class="stat-title">支付金额</div>
            <div class="stat-value">2176</div>
          </div>
        </div>
      </el-card>
    </el-col>
    <el-col :xs="12" :sm="12" :md="6" :lg="6">
      <el-card shadow="hover" class="stat-card">
        <div class="stat-content">
          <img
            class="stat-icon"
            src="https://gw.alipayobjects.com/mdn/rms_7bc6d8/afts/img/A*-jVKQJgA1UgAAAAAAAAAAABkARQnAQ"
            alt="icon"
          />
          <div>
            <div class="stat-title">访客数</div>
            <div class="stat-value">475</div>
          </div>
        </div>
      </el-card>
    </el-col>
    <el-col :xs="12" :sm="12" :md="6" :lg="6">
      <el-card shadow="hover" class="stat-card">
        <div class="stat-content">
          <img
            class="stat-icon"
            src="https://gw.alipayobjects.com/mdn/rms_7bc6d8/afts/img/A*FPlYQoTNlBEAAAAAAAAAAABkARQnAQ"
            alt="icon"
          />
          <div>
            <div class="stat-title">成功订单数</div>
            <div class="stat-value">87</div>
          </div>
        </div>
      </el-card>
    </el-col>
    <el-col :xs="12" :sm="12" :md="6" :lg="6">
      <el-card shadow="hover" class="stat-card">
        <div class="stat-content">
          <img
            class="stat-icon"
            src="https://gw.alipayobjects.com/mdn/rms_7bc6d8/afts/img/A*pUkAQpefcx8AAAAAAAAAAABkARQnAQ"
            alt="icon"
          />
          <div>
            <div class="stat-title">浏览量</div>
            <div class="stat-value">1754</div>
          </div>
        </div>
      </el-card>
    </el-col>
  </el-row>
</template>

<script setup lang="ts"></script>

<style scoped>
.stat-card {
  :deep(.el-card__body) {
    padding: 20px;
  }
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  display: block;
  width: 42px;
  height: 42px;
}

.stat-title {
  color: #666;
  font-size: 14px;
  margin-bottom: 8px;
}

.stat-value {
  color: #333;
  font-size: 24px;
  font-weight: bold;
}
</style>
