<template>
  <div class="account-settings">
    <el-card style="height: 100%">
      <el-tabs v-model="activeTab" tab-position="left">
        <el-tab-pane label="基本设置" name="tab1">
          <div class="tab-content">
            <h3>基本设置</h3>
            <el-form label-width="100px" style="max-width: 500px">
              <el-form-item label="用户名">
                <el-input placeholder="请输入用户名" value="admin" />
              </el-form-item>
              <el-form-item label="邮箱">
                <el-input placeholder="请输入邮箱" value="admin@example.com" />
              </el-form-item>
              <el-form-item label="手机号">
                <el-input placeholder="请输入手机号" value="13800138000" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary">保存</el-button>
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
        <el-tab-pane label="新消息通知" name="tab2">
          <div class="tab-content">
            <h3>新消息通知</h3>
            <el-form label-width="150px" style="max-width: 500px">
              <el-form-item label="系统消息通知">
                <el-switch v-model="notifications.system" />
              </el-form-item>
              <el-form-item label="任务提醒">
                <el-switch v-model="notifications.task" />
              </el-form-item>
              <el-form-item label="邮件通知">
                <el-switch v-model="notifications.email" />
              </el-form-item>
              <el-form-item label="短信通知">
                <el-switch v-model="notifications.sms" />
              </el-form-item>
            </el-form>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";

const activeTab = ref("tab1");

const notifications = reactive({
  system: true,
  task: true,
  email: false,
  sms: false,
});
</script>

<style scoped>
.account-settings {
  width: 100%;
  height: 100%;
}

.tab-content {
  padding: 0 20px;
}

.tab-content h3 {
  margin-bottom: 20px;
  color: #333;
}

:deep(.el-tabs--left .el-tabs__header.is-left) {
  margin-right: 20px;
}
</style>
