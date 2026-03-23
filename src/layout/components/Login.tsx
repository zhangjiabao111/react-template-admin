import React, { useState, useCallback } from "react";
import {
  AlipayOutlined,
  LockOutlined,
  MobileOutlined,
  TaobaoOutlined,
  UserOutlined,
  WeiboOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import {
  LoginFormPage,
  ProFormCaptcha,
  ProFormCheckbox,
  ProFormText,
} from "@ant-design/pro-components";
import { Button, Divider, message, Space, Tabs } from "antd";
import { useLoginStore } from "@stores/index";
import { delay } from "@utils/func";

type LoginType = "phone" | "account";

const ICON_STYLE: React.CSSProperties = {
  color: "rgba(0, 0, 0, 0.2)",
  fontSize: 18,
  verticalAlign: "middle",
  cursor: "pointer",
};

const SOCIAL_ICONS = [
  { icon: AlipayOutlined, color: "#1677FF" },
  { icon: TaobaoOutlined, color: "#FF6A10" },
  { icon: WeiboOutlined, color: "#333333" },
];

const Login: React.FC = () => {
  const [loginType, setLoginType] = useState<LoginType>("account");
  const { setUserInfo } = useLoginStore();
  const navigate = useNavigate();

  const handleFinish = useCallback(
    async (values: Record<string, any>) => {
      await delay(1000);
      message.success("登录成功🎉🎉🎉");
      setUserInfo(values);
      navigate("/", { replace: true });
    },
    [setUserInfo, navigate]
  );

  const accountFields = (
    <>
      <ProFormText
        name="username"
        fieldProps={{ size: "large", prefix: <UserOutlined /> }}
        placeholder="用户名: admin or user"
        rules={[{ required: true, message: "请输入用户名!" }]}
      />
      <ProFormText.Password
        name="password"
        fieldProps={{ size: "large", prefix: <LockOutlined /> }}
        placeholder="密码: 123456"
        rules={[{ required: true, message: "请输入密码！" }]}
      />
    </>
  );

  const phoneFields = (
    <>
      <ProFormText
        name="mobile"
        fieldProps={{ size: "large", prefix: <MobileOutlined /> }}
        placeholder="手机号"
        rules={[
          { required: true, message: "请输入手机号！" },
          { pattern: /^1\d{10}$/, message: "手机号格式错误！" },
        ]}
      />
      <ProFormCaptcha
        name="captcha"
        fieldProps={{ size: "large", prefix: <LockOutlined /> }}
        captchaProps={{ size: "large" }}
        placeholder="请输入验证码"
        captchaTextRender={(timing, count) =>
          timing ? `${count} 获取验证码` : "获取验证码"
        }
        rules={[{ required: true, message: "请输入验证码！" }]}
        onGetCaptcha={() => message.success("获取验证码成功！验证码为：1234")}
      />
    </>
  );

  return (
    <div style={{ backgroundColor: "white", height: "100vh" }}>
      <LoginFormPage
        backgroundImageUrl="https://gw.alipayobjects.com/zos/rmsportal/FfdJeJRQWjEeGTpqgBKj.png"
        onFinish={handleFinish}
        title="react-template-admin"
        subTitle="一个轻量级 React 后台管理系统"
        activityConfig={{
          style: {
            boxShadow: "0px 0px 8px rgba(0, 0, 0, 0.2)",
            color: "#fff",
            borderRadius: 8,
            backgroundColor: "#1677FF",
          },
          title: "活动标题，可配置图片",
          subTitle: "活动介绍说明文字",
          action: (
            <Button
              size="large"
              style={{
                borderRadius: 20,
                background: "#fff",
                color: "#1677FF",
                width: 120,
              }}
            >
              去看看
            </Button>
          ),
        }}
        actions={
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            <Divider plain>
              <span
                style={{ color: "#CCC", fontWeight: "normal", fontSize: 14 }}
              >
                其他登录方式
              </span>
            </Divider>
            <Space align="center" size={24}>
              {SOCIAL_ICONS.map(({ icon: Icon, color }, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: 40,
                    width: 40,
                    border: "1px solid #D4D8DD",
                    borderRadius: "50%",
                  }}
                >
                  <Icon style={{ ...ICON_STYLE, color }} />
                </div>
              ))}
            </Space>
          </div>
        }
      >
        <Tabs
          centered
          activeKey={loginType}
          onChange={(key) => setLoginType(key as LoginType)}
        >
          <Tabs.TabPane key="account" tab="账号密码登录" />
          <Tabs.TabPane key="phone" tab="手机号登录" />
        </Tabs>
        {loginType === "account" ? accountFields : phoneFields}
        <div style={{ marginBlockEnd: 24 }}>
          <ProFormCheckbox noStyle name="autoLogin">
            自动登录
          </ProFormCheckbox>
          <a style={{ float: "right" }}>忘记密码</a>
        </div>
      </LoginFormPage>
    </div>
  );
};

export default Login;
