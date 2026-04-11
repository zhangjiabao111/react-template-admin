<template>
  <div class="page-container">
    <el-card>
      <el-tabs tab-position="left" v-model="activeTab" class="settings-tabs">
        <el-tab-pane label="基本设置" name="base">
          <h3>基本设置</h3>
          <el-form :model="baseForm" label-width="100px" class="settings-form">
            <el-form-item label="昵称">
              <el-input v-model="baseForm.nickname" />
            </el-form-item>
            <el-form-item label="个人简介">
              <el-input v-model="baseForm.signature" type="textarea" :rows="4" />
            </el-form-item>
            <el-form-item label="邮箱">
              <el-input v-model="baseForm.email" />
            </el-form-item>
            <el-form-item label="手机号">
              <el-input v-model="baseForm.phone" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveBase">保存</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="安全设置" name="security">
          <h3>安全设置</h3>
          <div class="security-list">
            <div class="security-item">
              <div class="security-info">
                <div class="security-title">账户密码</div>
                <div class="security-desc">当前密码强度：强</div>
              </div>
              <el-button link type="primary" @click="showPasswordDialog = true">修改</el-button>
            </div>
            <el-divider />
            <div class="security-item">
              <div class="security-info">
                <div class="security-title">密保手机</div>
                <div class="security-desc">已绑定手机：138****8293</div>
              </div>
              <el-button link type="primary">修改</el-button>
            </div>
            <el-divider />
            <div class="security-item">
              <div class="security-info">
                <div class="security-title">密保邮箱</div>
                <div class="security-desc">已绑定邮箱：ant***sign.com</div>
              </div>
              <el-button link type="primary">修改</el-button>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="新消息通知" name="notification">
          <h3>新消息通知</h3>
          <div class="notification-list">
            <div class="notification-item">
              <div class="notification-info">
                <div class="notification-title">账户密码</div>
                <div class="notification-desc">其他用户的消息将以站内信的形式通知</div>
              </div>
              <el-switch v-model="notification.account" />
            </div>
            <el-divider />
            <div class="notification-item">
              <div class="notification-info">
                <div class="notification-title">系统消息</div>
                <div class="notification-desc">系统消息将以站内信的形式通知</div>
              </div>
              <el-switch v-model="notification.system" />
            </div>
            <el-divider />
            <div class="notification-item">
              <div class="notification-info">
                <div class="notification-title">待办任务</div>
                <div class="notification-desc">待办任务将以站内信的形式通知</div>
              </div>
              <el-switch v-model="notification.todo" />
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 修改密码对话框 -->
    <el-dialog v-model="showPasswordDialog" title="修改密码" width="500px">
      <el-form
        :model="passwordForm"
        :rules="passwordRules"
        ref="passwordFormRef"
        label-width="100px"
      >
        <el-form-item label="原密码" prop="oldPassword">
          <el-input v-model="passwordForm.oldPassword" type="password" show-password />
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input v-model="passwordForm.newPassword" type="password" show-password />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showPasswordDialog = false">取消</el-button>
        <el-button type="primary" @click="savePassword">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const activeTab = ref('base')
const showPasswordDialog = ref(false)
const passwordFormRef = ref<FormInstance>()

const baseForm = reactive({
  nickname: 'Serati Ma',
  signature: '海纳百川，有容乃大',
  email: 'antdesign@alipay.com',
  phone: '13800138000',
})

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const passwordRules: FormRules = {
  oldPassword: [{ required: true, message: '请输入原密码', trigger: 'blur' }],
  newPassword: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== passwordForm.newPassword) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur',
    },
  ],
}

const notification = reactive({
  account: true,
  system: true,
  todo: false,
})

const saveBase = () => {
  ElMessage.success('保存成功')
}

const savePassword = async () => {
  if (!passwordFormRef.value) return
  await passwordFormRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success('密码修改成功')
      showPasswordDialog.value = false
      passwordForm.oldPassword = ''
      passwordForm.newPassword = ''
      passwordForm.confirmPassword = ''
    }
  })
}
</script>

<style scoped lang="scss">
.page-container {
  padding: 20px;

  .settings-tabs {
    :deep(.el-tabs__content) {
      padding: 20px;
    }

    h3 {
      margin-bottom: 20px;
      font-size: 20px;
      font-weight: 500;
    }

    .settings-form {
      max-width: 500px;
    }

    .security-list,
    .notification-list {
      .security-item,
      .notification-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;

        .security-info,
        .notification-info {
          .security-title,
          .notification-title {
            font-size: 14px;
            color: #303133;
            margin-bottom: 4px;
          }

          .security-desc,
          .notification-desc {
            font-size: 12px;
            color: #909399;
          }
        }
      }
    }
  }
}
</style>
