<template>
  <div class="login-container">
    <div class="login-content">
      <div class="login-header">
        <img src="/logo.png" alt="logo" class="logo" />
        <h1 class="title">Vue Template Admin</h1>
        <p class="subtitle">一个轻量级 Vue3 后台管理系统</p>
      </div>

      <el-tabs v-model="loginType" class="login-tabs">
        <el-tab-pane label="账号密码登录" name="account">
          <el-form ref="formRef" :model="loginForm" :rules="loginRules" size="large">
            <el-form-item prop="username">
              <el-input
                v-model="loginForm.username"
                placeholder="用户名: admin or user"
                :prefix-icon="User"
              />
            </el-form-item>
            <el-form-item prop="password">
              <el-input
                v-model="loginForm.password"
                type="password"
                placeholder="密码: 123456"
                :prefix-icon="Lock"
                show-password
                @keyup.enter="handleLogin"
              />
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="手机号登录" name="phone">
          <el-form ref="phoneFormRef" :model="phoneForm" :rules="phoneRules" size="large">
            <el-form-item prop="mobile">
              <el-input v-model="phoneForm.mobile" placeholder="手机号" :prefix-icon="Iphone" />
            </el-form-item>
            <el-form-item prop="captcha">
              <div class="captcha-row">
                <el-input v-model="phoneForm.captcha" placeholder="验证码" :prefix-icon="Key" />
                <el-button :disabled="countdown > 0" @click="getCaptcha">
                  {{ countdown > 0 ? `${countdown}s 后重试` : '获取验证码' }}
                </el-button>
              </div>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>

      <div class="login-options">
        <el-checkbox v-model="autoLogin">自动登录</el-checkbox>
        <el-link type="primary">忘记密码</el-link>
      </div>

      <el-button
        type="primary"
        size="large"
        class="login-btn"
        :loading="loading"
        @click="handleLogin"
      >
        登录
      </el-button>

      <el-divider>
        <span class="divider-text">其他登录方式</span>
      </el-divider>

      <div class="other-login">
        <el-tooltip content="支付宝登录" placement="bottom">
          <div class="login-icon alipay">
            <el-icon :size="20"><Promotion /></el-icon>
          </div>
        </el-tooltip>
        <el-tooltip content="淘宝登录" placement="bottom">
          <div class="login-icon taobao">
            <el-icon :size="20"><ShoppingCart /></el-icon>
          </div>
        </el-tooltip>
        <el-tooltip content="微博登录" placement="bottom">
          <div class="login-icon weibo">
            <el-icon :size="20"><ChatDotRound /></el-icon>
          </div>
        </el-tooltip>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
  import {
    User,
    Lock,
    Iphone,
    Key,
    Promotion,
    ShoppingCart,
    ChatDotRound,
  } from '@element-plus/icons-vue'
  import { useLoginStore } from '@store/login'

  const router = useRouter()
  const route = useRoute()
  const loginStore = useLoginStore()

  const loginType = ref<'account' | 'phone'>('account')
  const loading = ref(false)
  const autoLogin = ref(true)
  const countdown = ref(0)

  const formRef = ref<FormInstance>()
  const phoneFormRef = ref<FormInstance>()

  const loginForm = reactive({
    username: '',
    password: '',
  })

  const phoneForm = reactive({
    mobile: '',
    captcha: '',
  })

  const loginRules: FormRules = {
    username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
    password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  }

  const phoneRules: FormRules = {
    mobile: [
      { required: true, message: '请输入手机号', trigger: 'blur' },
      { pattern: /^1\d{10}$/, message: '手机号格式错误', trigger: 'blur' },
    ],
    captcha: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
  }

  const getCaptcha = () => {
    if (!phoneForm.mobile) {
      ElMessage.warning('请先输入手机号')
      return
    }
    ElMessage.success('验证码已发送: 1234')
    countdown.value = 60
    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)
  }

  const handleLogin = async () => {
    const currentForm = loginType.value === 'account' ? formRef.value : phoneFormRef.value
    if (!currentForm) return

    try {
      await currentForm.validate()
      loading.value = true

      await new Promise((resolve) => setTimeout(resolve, 1000))

      loginStore.setToken('mock-token-12345')
      loginStore.setUserInfo({
        id: 1,
        username: loginType.value === 'account' ? loginForm.username : phoneForm.mobile,
        nickname: loginType.value === 'account' ? loginForm.username : '手机用户',
        role: loginForm.username === 'admin' ? 'admin' : 'user',
      })

      ElMessage.success('登录成功🎉')
      const redirect = (route.query.redirect as string) || '/'
      router.push(redirect)
    } catch {
      // 表单验证失败
    } finally {
      loading.value = false
    }
  }
</script>

<style scoped lang="scss">
  .login-container {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  .login-content {
    width: 400px;
    padding: 40px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  }

  .login-header {
    text-align: center;
    margin-bottom: 30px;

    .logo {
      width: 60px;
      height: 60px;
      margin-bottom: 16px;
    }

    .title {
      font-size: 28px;
      font-weight: 600;
      color: #303133;
      margin: 0 0 8px;
    }

    .subtitle {
      font-size: 14px;
      color: #909399;
      margin: 0;
    }
  }

  .login-tabs {
    :deep(.el-tabs__header) {
      margin-bottom: 24px;
    }

    :deep(.el-tabs__nav-wrap::after) {
      display: none;
    }

    :deep(.el-tabs__active-bar) {
      background-color: var(--el-color-primary);
    }

    :deep(.el-tabs__item) {
      font-size: 16px;
    }
  }

  .captcha-row {
    display: flex;
    gap: 12px;

    .el-input {
      flex: 1;
    }
  }

  .login-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }

  .login-btn {
    width: 100%;
  }

  .divider-text {
    color: #909399;
    font-size: 14px;
  }

  .other-login {
    display: flex;
    justify-content: center;
    gap: 24px;

    .login-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      transition:
        transform 0.3s,
        box-shadow 0.3s;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      }

      &.alipay {
        background: #1677ff;
        color: #fff;
      }

      &.taobao {
        background: #ff6a10;
        color: #fff;
      }

      &.weibo {
        background: #e6162d;
        color: #fff;
      }
    }
  }
</style>
