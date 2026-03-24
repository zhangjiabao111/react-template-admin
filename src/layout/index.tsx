import React, { useState, Suspense, useMemo } from "react";
import {
  Outlet,
  useLoaderData,
  useNavigate,
  NonIndexRouteObject,
  useLocation,
  Navigate,
} from "react-router-dom";
import { MenuProps, Layout, Menu, theme, Spin } from "antd";
import HeaderComp from "./components/Header";
import { useLoginStore } from "@stores/index";
import { routes } from "../config/router";
import NoAuthPage from "@components/NoAuthPage";
import "antd/dist/reset.css";

// ==================== 类型定义 ====================
type RouteType = NonIndexRouteObject & {
  title: string;
  icon: React.ReactElement;
};

interface MenuItem {
  key: string;
  icon: React.ReactElement;
  label: string;
  children?: MenuItem[];
}

const { Header, Content, Footer, Sider } = Layout;

// ==================== 组件主体 ====================
const BasicLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { userInfo, _hasHydrated } = useLoginStore();
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  const { isAdmin } = useLoaderData() as any;

  // 从路由配置生成菜单项 - 使用useMemo优化性能
  const menuItems: MenuProps["items"] = useMemo(() => {
    const generateMenu = (routes: RouteType[]): MenuItem[] => {
      return routes
        .filter((item) => item.path !== "*")
        .map((item) => ({
          key: item.index
            ? "/"
            : item.path?.startsWith("/")
            ? item.path
            : `/${item.path}`,
          icon: item.icon,
          label: item.title,
          children: item.children
            ? generateMenu(item.children as RouteType[])
            : undefined,
        }));
    };

    return generateMenu(routes[0].children![0].children as RouteType[]);
  }, []);

  // 计算菜单展开的key
  const openKeys = useMemo(() => {
    const pathSegments = pathname.split("/").filter(Boolean);
    return pathSegments.slice(0, -1).map((_, index) => {
      return "/" + pathSegments.slice(0, index + 1).join("/");
    });
  }, [pathname]);

  // 菜单点击跳转
  const handleMenuClick: MenuProps["onClick"] = ({ key }) => {
    navigate(key);
  };

  // 等待持久化数据恢复，显示loading
  if (!_hasHydrated) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  // 未登录跳转登录页
  if (!userInfo) {
    return <Navigate to="/login" replace={true} />;
  }

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* 左侧侧边栏 */}
      <Sider
        style={{ overflow: "auto", height: "100vh" }}
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        breakpoint="lg"
        collapsedWidth="0"
      >
        {/* Logo区域 */}
        <div
          style={{
            height: 32,
            margin: 16,
            background: "rgba(255, 255, 255, 0.2)",
            borderRadius: 4,
          }}
        />

        {/* 导航菜单 */}
        <Menu
          theme="dark"
          selectedKeys={[pathname]}
          openKeys={openKeys}
          mode="inline"
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>

      {/* 右侧主内容区 */}
      <Layout className="site-layout">
        {/* 头部 */}
        <Header style={{ padding: "0 10px", background: colorBgContainer }}>
          <HeaderComp />
        </Header>

        {/* 内容区域 */}
        <Content
          style={{
            padding: 16,
            overflow: "auto",
            minHeight: "calc(100vh - 128px)",
          }}
        >
          {isAdmin ? (
            <Suspense fallback={<Spin size="large" className="content_spin" />}>
              <Outlet />
            </Suspense>
          ) : (
            <NoAuthPage />
          )}
        </Content>

        {/* 底部 */}
        <Footer style={{ textAlign: "center", padding: "20px 0" }}>
          react template admin ©{new Date().getFullYear()} Created by Jade
        </Footer>
      </Layout>
    </Layout>
  );
};

export default BasicLayout;
