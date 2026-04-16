<template>
  <div class="login-container">
    <el-row :gutter="20" class="login-row">
      <el-col :xs="24" :sm="12" :md="12" class="login-left">
        <div class="login-activity">
          <h2>活动标题，可配置图片</h2>
          <p>活动介绍说明文字</p>
          <el-button size="large" class="activity-btn">去看看</el-button>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="12" class="login-right">
        <div class="login-form-wrapper">
          <h1 class="login-title">vue3-template-admin</h1>
          <p class="login-subtitle">一个轻量级 Vue3 后台管理系统</p>
          
          <el-tabs v-model="loginType" class="login-tabs">
            <el-tab-pane label="账号密码登录" name="account">
              <el-form
                ref="loginFormRef"
                :model="loginForm"
                :rules="loginRules"
                class="login-form"
              >
                <el-form-item prop="username">
                  <el-input
                    v-model="loginForm.username"
                    placeholder="用户名: admin or user"
                    size="large"
                  >
                    <template #prefix>
                      <el-icon class="el-input__icon"><User /></el-icon>
                    </template>
                  </el-input>
                </el-form-item>
                <el-form-item prop="password">
                  <el-input
                    v-model="loginForm.password"
                    type="password"
                    placeholder="密码: 123456"
                    size="large"
                    show-password
                  >
                    <template #prefix>
                      <el-icon class="el-input__icon"><Lock /></el-icon>
                    </template>
                  </el-input>
                </el-form-item>
                <el-form-item>
                  <el-checkbox v-model="loginForm.autoLogin">自动登录</el-checkbox>
                  <a style="float: right">忘记密码</a>
                </el-form-item>
                <el-form-item>
                  <el-button
                    type="primary"
                    size="large"
                    :loading="loading"
                    class="login-btn"
                    @click="handleLogin"
                  >
                    登录
                  </el-button>
                </el-form-item>
              </el-form>
            </el-tab-pane>
            <el-tab-pane label="手机号登录" name="phone">
              <el-form
                ref="phoneFormRef"
                :model="phoneForm"
                :rules="phoneRules"
                class="login-form"
              >
                <el-form-item prop="mobile">
                  <el-input
                    v-model="phoneForm.mobile"
                    placeholder="手机号"
                    size="large"
                  >
                    <template #prefix>
                      <el-icon class="el-input__icon"><Phone /></el-icon>
                    </template>
                  </el-input>
                </el-form-item>
                <el-form-item prop="captcha">
                  <el-row :gutter="10">
                    <el-col :span="16">
                      <el-input
                        v-model="phoneForm.captcha"
                        placeholder="请输入验证码"
                        size="large"
                      >
                        <template #prefix>
                          <el-icon class="el-input__icon"><Lock /></el-icon>
                        </template>
                      </el-input>
                    </el-col>
                    <el-col :span="8">
                      <el-button
                        :disabled="countdown > 0"
                        size="large"
                        style="width: 100%"
                        @click="getCaptcha"
                      >
                        {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
                      </el-button>
                    </el-col>
                  </el-row>
                </el-form-item>
                <el-form-item>
                  <el-button
                    type="primary"
                    size="large"
                    :loading="loading"
                    class="login-btn"
                    @click="handlePhoneLogin"
                  >
                    登录
                  </el-button>
                </el-form-item>
              </el-form>
            </el-tab-pane>
          </el-tabs>

          <div class="login-other">
            <el-divider content-position="center">
              <span style="color: #ccc; font-weight: normal; font-size: 14px">
                其他登录方式
              </span>
            </el-divider>
            <el-space size="24" justify="center">
              <div class="login-icon">
                <el-icon size="18" color="#1677FF"><Wallet /></el-icon>
              </div>
              <div class="login-icon">
                <el-icon size="18" color="#FF6A10"><Goods /></el-icon>
              </div>
              <div class="login-icon">
                <el-icon size="18" color="#333"><ChatDotRound /></el-icon>
              </div>
            </el-space>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { useLoginStore } from "@stores/index";
import { ElMessage, type FormInstance, type FormRules } from "element-plus";
import { User, Lock, Phone, Wallet, Goods, ChatDotRound } from "@element-plus/icons-vue";

const router = useRouter();
const loginStore = useLoginStore();

const loginType = ref("account");
const loading = ref(false);
const countdown = ref(0);

const loginFormRef = ref<FormInstance>();
const phoneFormRef = ref<FormInstance>();

const loginForm = reactive({
  username: "",
  password: "",
  autoLogin: false,
});

const phoneForm = reactive({
  mobile: "",
  captcha: "",
});

const loginRules: FormRules = {
  username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
};

const phoneRules: FormRules = {
  mobile: [
    { required: true, message: "请输入手机号", trigger: "blur" },
    { pattern: /^1\d{10}$/, message: "手机号格式错误", trigger: "blur" },
  ],
  captcha: [{ required: true, message: "请输入验证码", trigger: "blur" }],
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const handleLogin = async () => {
  if (!loginFormRef.value) return;
  await loginFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      await delay(1000);
      ElMessage.success("登录成功🎉🎉🎉");
      loginStore.setUserInfo(loginForm);
      router.replace("/");
      loading.value = false;
    }
  });
};

const handlePhoneLogin = async () => {
  if (!phoneFormRef.value) return;
  await phoneFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      await delay(1000);
      ElMessage.success("登录成功🎉🎉🎉");
      loginStore.setUserInfo(phoneForm);
      router.replace("/");
      loading.value = false;
    }
  });
};

const getCaptcha = () => {
  ElMessage.success("获取验证码成功！验证码为：1234");
  countdown.value = 60;
  const timer = setInterval(() => {
    countdown.value--;
    if (countdown.value <= 0) {
      clearInterval(timer);
    }
  }, 1000);
};
</script>

<style scoped lang="scss">
.login-container {
  min-height: 100vh;
  background-color: #f0f2f5;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-row {
  width: 100%;
  max-width: 1000px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.login-left {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-activity {
  text-align: center;
  color: #fff;
  padding: 40px;

  h2 {
    font-size: 28px;
    margin-bottom: 16px;
  }

  p {
    font-size: 16px;
    opacity: 0.9;
    margin-bottom: 32px;
  }
}

.activity-btn {
  border-radius: 20px;
  background: #fff;
  color: #667eea;
  border: none;
  width: 120px;
}

.login-right {
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-form-wrapper {
  width: 100%;
  max-width: 360px;
  padding: 40px;
}

.login-title {
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 8px;
  color: #333;
}

.login-subtitle {
  text-align: center;
  color: #999;
  margin-bottom: 32px;
}

.login-tabs {
  :deep(.el-tabs__header) {
    margin-bottom: 24px;
  }

  :deep(.el-tabs__nav-wrap) {
    margin-bottom: 0;
  }

  :deep(.el-tabs__item) {
    font-size: 16px;
  }
}

.login-form {
  .login-btn {
    width: 100%;
  }
}

.login-other {
  margin-top: 32px;
}

.login-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid #d4d8dd;
  border-radius: 50%;
  cursor: pointer;

  &:hover {
    border-color: #409eff;
  }
}
</style>
