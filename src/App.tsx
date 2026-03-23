import React, { Suspense, lazy, useEffect, useState } from "react";
import { ConfigProvider, Spin } from "antd";
import { useGlobalStore, useLoginStore } from "@stores/index";
import zhCN from "antd/locale/zh_CN";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import "antd/dist/reset.css";

dayjs.locale("zh-cn");

const BasicLayout = lazy(() => import("./layout"));

export function authLoader() {
  return { isAdmin: true };
}

// 应用加载守卫 - 确保 Zustand persist 完成后再渲染
const AppContent: React.FC = () => {
  const { primaryColor, _hasHydrated: globalHydrated } = useGlobalStore();
  const { _hasHydrated: loginHydrated } = useLoginStore();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // 等待两个 store 都完成 hydration
    if (globalHydrated && loginHydrated) {
      // 使用 requestAnimationFrame 确保在下一帧渲染，避免闪烁
      requestAnimationFrame(() => {
        setIsReady(true);
      });
    }
  }, [globalHydrated, loginHydrated]);

  // 初始加载时显示 loading（最多显示 300ms，避免长时间白屏）
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isReady) {
        setIsReady(true);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return (
      <div className="app-loading">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: primaryColor,
        },
      }}
    >
      <Suspense fallback={<Spin size="large" className="globa_spin" />}>
        <BasicLayout />
      </Suspense>
    </ConfigProvider>
  );
};

const App: React.FC = () => {
  return <AppContent />;
};

export default App;
