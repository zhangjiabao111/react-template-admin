<template>
  <el-card shadow="never" class="form-page">
    <template #header>
      <span>注册表单</span>
    </template>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="rules"
      label-width="120px"
      style="max-width: 600px; margin: 0 auto"
    >
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="formData.email" placeholder="请输入邮箱" />
      </el-form-item>

      <el-form-item label="密码" prop="password">
        <el-input
          v-model="formData.password"
          type="password"
          placeholder="请输入密码"
          show-password
        />
      </el-form-item>

      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input
          v-model="formData.confirmPassword"
          type="password"
          placeholder="请再次输入密码"
          show-password
        />
      </el-form-item>

      <el-form-item label="昵称" prop="nickname">
        <el-input v-model="formData.nickname" placeholder="请输入昵称" />
      </el-form-item>

      <el-form-item label="居住地" prop="residence">
        <el-cascader
          v-model="formData.residence"
          :options="residenceOptions"
          placeholder="请选择居住地"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="手机号" prop="phone">
        <el-input v-model="formData.phone" placeholder="请输入手机号">
          <template #prepend>
            <el-select v-model="formData.prefix" style="width: 70px">
              <el-option label="+86" value="86" />
              <el-option label="+87" value="87" />
            </el-select>
          </template>
        </el-input>
      </el-form-item>

      <el-form-item label="捐赠金额" prop="donation">
        <el-input-number v-model="formData.donation" :min="0" style="width: 100%">
          <template #suffix>
            <el-select v-model="formData.currency" style="width: 70px">
              <el-option label="$" value="USD" />
              <el-option label="¥" value="CNY" />
            </el-select>
          </template>
        </el-input-number>
      </el-form-item>

      <el-form-item label="网站" prop="website">
        <el-autocomplete
          v-model="formData.website"
          :fetch-suggestions="querySearch"
          placeholder="请输入网站"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="简介" prop="intro">
        <el-input
          v-model="formData.intro"
          type="textarea"
          :rows="4"
          placeholder="请输入简介"
          show-word-limit
          maxlength="100"
        />
      </el-form-item>

      <el-form-item label="性别" prop="gender">
        <el-select v-model="formData.gender" placeholder="请选择性别" style="width: 100%">
          <el-option label="男" value="male" />
          <el-option label="女" value="female" />
          <el-option label="其他" value="other" />
        </el-select>
      </el-form-item>

      <el-form-item label="验证码" prop="captcha">
        <el-row :gutter="10">
          <el-col :span="16">
            <el-input v-model="formData.captcha" placeholder="请输入验证码" />
          </el-col>
          <el-col :span="8">
            <el-button :disabled="countdown > 0" @click="getCaptcha">
              {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
            </el-button>
          </el-col>
        </el-row>
      </el-form-item>

      <el-form-item prop="agreement">
        <el-checkbox v-model="formData.agreement">
          我已阅读 <el-link type="primary">用户协议</el-link>
        </el-checkbox>
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleSubmit">注册</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
  import { ref, reactive } from 'vue'
  import { ElMessage, type FormInstance, type FormRules } from 'element-plus'

  const formRef = ref<FormInstance>()
  const countdown = ref(0)

  const formData = reactive({
    email: '',
    password: '',
    confirmPassword: '',
    nickname: '',
    residence: [],
    phone: '',
    prefix: '86',
    donation: 0,
    currency: 'CNY',
    website: '',
    intro: '',
    gender: '',
    captcha: '',
    agreement: false,
  })

  const validatePass = (_rule: any, value: string, callback: any) => {
    if (value === '') {
      callback(new Error('请再次输入密码'))
    } else if (value !== formData.password) {
      callback(new Error('两次输入密码不一致'))
    } else {
      callback()
    }
  }

  const validateAgreement = (_rule: any, value: boolean, callback: any) => {
    if (!value) {
      callback(new Error('请阅读并同意用户协议'))
    } else {
      callback()
    }
  }

  const rules: FormRules = {
    email: [
      { required: true, message: '请输入邮箱', trigger: 'blur' },
      { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 6, message: '密码长度不能少于6位', trigger: 'blur' },
    ],
    confirmPassword: [
      { required: true, message: '请再次输入密码', trigger: 'blur' },
      { validator: validatePass, trigger: 'blur' },
    ],
    nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
    residence: [{ required: true, message: '请选择居住地', trigger: 'change' }],
    phone: [
      { required: true, message: '请输入手机号', trigger: 'blur' },
      { pattern: /^1\d{10}$/, message: '手机号格式不正确', trigger: 'blur' },
    ],
    gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
    captcha: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
    agreement: [{ validator: validateAgreement, trigger: 'change' }],
  }

  const residenceOptions = [
    {
      value: 'zhejiang',
      label: '浙江省',
      children: [
        {
          value: 'hangzhou',
          label: '杭州市',
          children: [{ value: 'xihu', label: '西湖区' }],
        },
      ],
    },
    {
      value: 'jiangsu',
      label: '江苏省',
      children: [
        {
          value: 'nanjing',
          label: '南京市',
          children: [{ value: 'xuanwu', label: '玄武区' }],
        },
      ],
    },
  ]

  const querySearch = (queryString: string, cb: any) => {
    const results = queryString
      ? ['.com', '.org', '.net'].map((domain) => ({
          value: queryString + domain,
        }))
      : []
    cb(results)
  }

  const getCaptcha = () => {
    ElMessage.success('验证码已发送: 1234')
    countdown.value = 60
    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)
  }

  const handleSubmit = async () => {
    if (!formRef.value) return
    try {
      await formRef.value.validate()
      ElMessage.success('提交成功')
      console.log('Form data:', formData)
    } catch {
      // 验证失败
    }
  }

  const resetForm = () => {
    formRef.value?.resetFields()
  }
</script>

<style scoped lang="scss">
  .form-page {
    min-height: calc(100vh - 180px);
  }
</style>
