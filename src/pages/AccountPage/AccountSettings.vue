<template>
  <div class="account-settings">
    <el-card shadow="never">
      <el-tabs v-model="activeTab" tab-position="left" class="settings-tabs">
        <el-tab-pane label="基本设置" name="basic">
          <el-form :model="basicForm" label-width="100px" style="max-width: 500px">
            <el-form-item label="头像">
              <el-avatar :size="80" :src="basicForm.avatar" />
              <el-button type="primary" link style="margin-left: 16px">更换头像</el-button>
            </el-form-item>
            <el-form-item label="昵称">
              <el-input v-model="basicForm.nickname" />
            </el-form-item>
            <el-form-item label="邮箱">
              <el-input v-model="basicForm.email" />
            </el-form-item>
            <el-form-item label="个人简介">
              <el-input v-model="basicForm.bio" type="textarea" :rows="4" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary">保存修改</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="安全设置" name="security">
          <el-form :model="securityForm" label-width="100px" style="max-width: 500px">
            <el-form-item label="当前密码">
              <el-input v-model="securityForm.oldPassword" type="password" show-password />
            </el-form-item>
            <el-form-item label="新密码">
              <el-input v-model="securityForm.newPassword" type="password" show-password />
            </el-form-item>
            <el-form-item label="确认密码">
              <el-input v-model="securityForm.confirmPassword" type="password" show-password />
            </el-form-item>
            <el-form-item>
              <el-button type="primary">更新密码</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="新消息通知" name="notification">
          <el-form label-width="150px" style="max-width: 500px">
            <el-form-item label="系统消息">
              <el-switch v-model="notificationSettings.system" />
            </el-form-item>
            <el-form-item label="评论通知">
              <el-switch v-model="notificationSettings.comment" />
            </el-form-item>
            <el-form-item label="关注通知">
              <el-switch v-model="notificationSettings.follow" />
            </el-form-item>
            <el-form-item label="点赞通知">
              <el-switch v-model="notificationSettings.like" />
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive } from 'vue'

  const activeTab = ref('basic')

  const basicForm = reactive({
    avatar: 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png',
    nickname: '管理员',
    email: 'admin@example.com',
    bio: '',
  })

  const securityForm = reactive({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const notificationSettings = reactive({
    system: true,
    comment: true,
    follow: false,
    like: true,
  })
</script>

<style scoped lang="scss">
  .account-settings {
    .settings-tabs {
      min-height: 400px;

      :deep(.el-tabs__content) {
        padding: 20px;
      }
    }
  }
</style>
