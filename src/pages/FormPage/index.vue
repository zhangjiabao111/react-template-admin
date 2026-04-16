<template>
  <div class="form-page">
    <el-card>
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
        <el-form-item label="E-mail" prop="email">
          <el-input v-model="formData.email" placeholder="请输入邮箱" />
        </el-form-item>

        <el-form-item label="Password" prop="password">
          <el-input
            v-model="formData.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>

        <el-form-item label="Confirm Password" prop="confirm">
          <el-input
            v-model="formData.confirm"
            type="password"
            placeholder="请确认密码"
            show-password
          />
        </el-form-item>

        <el-form-item label="Nickname" prop="nickname">
          <el-input v-model="formData.nickname" placeholder="请输入昵称" />
        </el-form-item>

        <el-form-item label="Habitual Residence" prop="residence">
          <el-cascader
            v-model="formData.residence"
            :options="residences"
            :props="{ checkStrictly: true }"
            clearable
            placeholder="请选择"
          />
        </el-form-item>

        <el-form-item label="Phone Number" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入手机号">
            <template #prepend>
              <el-select v-model="formData.prefix" style="width: 90px">
                <el-option label="+86" value="86" />
                <el-option label="+87" value="87" />
              </el-select>
            </template>
          </el-input>
        </el-form-item>

        <el-form-item label="Donation" prop="donation">
          <el-input-number
            v-model="formData.donation"
            :min="0"
            :precision="2"
            style="width: 100%"
          >
            <template #suffix>
              <el-select v-model="formData.suffix" style="width: 80px">
                <el-option label="$" value="USD" />
                <el-option label="¥" value="CNY" />
              </el-select>
            </template>
          </el-input-number>
        </el-form-item>

        <el-form-item label="Website" prop="website">
          <el-autocomplete
            v-model="formData.website"
            :fetch-suggestions="querySearch"
            placeholder="请输入网址"
            @select="handleSelect"
          >
          </el-autocomplete>
        </el-form-item>

        <el-form-item label="Intro" prop="intro">
          <el-input
            v-model="formData.intro"
            type="textarea"
            :maxlength="100"
            show-word-limit
            placeholder="请输入简介"
          />
        </el-form-item>

        <el-form-item label="Gender" prop="gender">
          <el-select v-model="formData.gender" placeholder="请选择性别">
            <el-option label="Male" value="male" />
            <el-option label="Female" value="female" />
            <el-option label="Other" value="other" />
          </el-select>
        </el-form-item>

        <el-form-item label="Captcha">
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item prop="captcha">
                <el-input
                  v-model="formData.captcha"
                  placeholder="请输入验证码"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-button style="width: 100%">Get captcha</el-button>
            </el-col>
          </el-row>
        </el-form-item>

        <el-form-item prop="agreement">
          <el-checkbox v-model="formData.agreement">
            I have read the <a href="">agreement</a>
          </el-checkbox>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="onSubmit">Register</el-button>
          <el-button @click="resetForm">Reset</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { ElMessage, type FormInstance, type FormRules, type SelectOption } from "element-plus";

interface FormData {
  email: string;
  password: string;
  confirm: string;
  nickname: string;
  residence: string[];
  phone: string;
  prefix: string;
  donation: number;
  suffix: string;
  website: string;
  intro: string;
  gender: string;
  captcha: string;
  agreement: boolean;
}

const formRef = ref<FormInstance>();

const residences = [
  {
    value: "zhejiang",
    label: "Zhejiang",
    children: [
      {
        value: "hangzhou",
        label: "Hangzhou",
        children: [
          {
            value: "xihu",
            label: "West Lake",
          },
        ],
      },
    ],
  },
  {
    value: "jiangsu",
    label: "Jiangsu",
    children: [
      {
        value: "nanjing",
        label: "Nanjing",
        children: [
          {
            value: "zhonghuamen",
            label: "Zhong Hua Men",
          },
        ],
      },
    ],
  },
];

const formData = reactive<FormData>({
  email: "",
  password: "",
  confirm: "",
  nickname: "",
  residence: ["zhejiang", "hangzhou", "xihu"],
  phone: "",
  prefix: "86",
  donation: 0,
  suffix: "CNY",
  website: "",
  intro: "",
  gender: "",
  captcha: "",
  agreement: false,
});

const validateConfirm = (rule: any, value: string, callback: any) => {
  if (value !== formData.password) {
    callback(new Error("The two passwords that you entered do not match!"));
  } else {
    callback();
  }
};

const validateAgreement = (rule: any, value: boolean, callback: any) => {
  if (!value) {
    callback(new Error("Should accept agreement"));
  } else {
    callback();
  }
};

const rules: FormRules = {
  email: [
    { type: "email", message: "The input is not valid E-mail!", trigger: "blur" },
    { required: true, message: "Please input your E-mail!", trigger: "blur" },
  ],
  password: [{ required: true, message: "Please input your password!", trigger: "blur" }],
  confirm: [
    { required: true, message: "Please confirm your password!", trigger: "blur" },
    { validator: validateConfirm, trigger: "blur" },
  ],
  nickname: [
    {
      required: true,
      message: "Please input your nickname!",
      trigger: "blur",
      whitespace: true,
    },
  ],
  residence: [
    { type: "array", required: true, message: "Please select your habitual residence!" },
  ],
  phone: [{ required: true, message: "Please input your phone number!", trigger: "blur" }],
  donation: [{ required: true, message: "Please input donation amount!", trigger: "blur" }],
  website: [{ required: true, message: "Please input website!", trigger: "blur" }],
  intro: [{ required: true, message: "Please input Intro", trigger: "blur" }],
  gender: [{ required: true, message: "Please select gender!", trigger: "change" }],
  captcha: [{ required: true, message: "Please input the captcha you got!", trigger: "blur" }],
  agreement: [{ validator: validateAgreement, trigger: "change" }],
};

const websites = ["google.com", "baidu.com", "taobao.com"];

const querySearch = (queryString: string, cb: (options: SelectOption[]) => void) => {
  const results = queryString
    ? websites.filter((website) => website.includes(queryString))
    : websites;
  cb(results.map((item) => ({ value: item })));
};

const handleSelect = (item: SelectOption) => {
  console.log("select", item);
};

const onSubmit = () => {
  formRef.value?.validate((valid) => {
    if (valid) {
      ElMessage.success("提交成功！");
      console.log("Received values of form: ", formData);
    } else {
      ElMessage.error("表单验证失败，请检查填写内容");
      return false;
    }
  });
};

const resetForm = () => {
  formRef.value?.resetFields();
};
</script>

<style scoped>
.form-page {
  width: 100%;
}
</style>
