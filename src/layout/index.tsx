import React, { useState, Suspense, useMemo, useCallback, memo } from "react";
import {
  Outlet,
  useLoaderData,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";
import { MenuProps, Layout, Menu, theme, Spin } from "antd";
import HeaderComp from "./components/Header";
import { useLoginStore } from "@stores/index";
import { routes, CustomRouteObject } from "../config/router";
import NoAuthPage from "@components/NoAuthPage";
import "antd/dist/reset.css";

const { Header, Content, Footer, Sider } = Layout;

// 缓存菜单项转换结果，避免每次渲染重新计算
let cachedMenuItems: MenuProps["items"] = null;

const transformRoutesToMenuItems = (
  routeList: CustomRouteObject[]
): MenuProps["items"] => {
  if (cachedMenuItems) return cachedMenuItems;

  cachedMenuItems = routeList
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
        ? transformRoutesToMenuItems(item.children)
        : undefined,
    }));

  return cachedMenuItems;
};

const getOpenKeys = (pathname: string): string[] => {
  const segments = pathname.split("/").filter(Boolean);
  return segments.map(
    (_, index) => "/" + segments.slice(0, index + 1).join("/")
  );
};

// 使用 memo 优化 Sider 组件，避免不必要的重渲染
const Sidebar = memo<{
  collapsed: boolean;
  onCollapse: (value: boolean) => void;
  pathname: string;
  onMenuClick: MenuProps["onClick"];
}>(({ collapsed, onCollapse, pathname, onMenuClick }) => {
  const [menuOpenKeys, setMenuOpenKeys] = useState<string[]>([]);

  const menuItems = useMemo(() => {
    const mainRoutes = routes[0].children?.[0].children as CustomRouteObject[];
    return transformRoutesToMenuItems(mainRoutes);
  }, []);

  // 计算当前应该展开的菜单项
  const computedOpenKeys = useMemo(() => {
    const keys = getOpenKeys(pathname);
    // 合并用户手动展开的菜单和当前路径对应的菜单
    return Array.from(new Set([...keys, ...menuOpenKeys]));
  }, [pathname, menuOpenKeys]);

  const handleOpenChange = useCallback((keys: string[]) => {
    setMenuOpenKeys(keys);
  }, []);

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      style={{
        overflow: "auto",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          height: 32,
          margin: 16,
          background: "rgba(255, 255, 255, 0.2)",
        }}
      />
      <Menu
        theme="dark"
        selectedKeys={[pathname]}
        openKeys={computedOpenKeys}
        mode="inline"
        items={menuItems}
        onClick={onMenuClick}
        onOpenChange={handleOpenChange}
        style={{ borderRight: 0 }}
      />
    </Sider>
  );
});

Sidebar.displayName = "Sidebar";

// 使用 memo 优化 Content 组件
const MainContent = memo<{
  collapsed: boolean;
  isAdmin: boolean;
  colorBgContainer: string;
}>(({ collapsed, isAdmin, colorBgContainer }) => {
  return (
    <Layout
      className="site-layout"
      style={{
        marginLeft: collapsed ? 80 : 200,
        transition: "margin-left 0.2s",
        minHeight: "100vh",
      }}
    >
      <Header
        style={{
          padding: "0 10px",
          background: colorBgContainer,
          position: "sticky",
          top: 0,
          zIndex: 99,
        }}
      >
        <HeaderComp />
      </Header>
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
      <Footer style={{ textAlign: "center" }}>
        React Template Admin ©2023 Created by Jade
      </Footer>
    </Layout>
  );
});

MainContent.displayName = "MainContent";

const BasicLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { userInfo } = useLoginStore();
  const { isAdmin } = useLoaderData() as { isAdmin: boolean };

  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const handleMenuClick = useCallback<MenuProps["onClick"]>(
    ({ key }) => navigate(key),
    [navigate]
  );

  const handleCollapse = useCallback((value: boolean) => {
    setCollapsed(value);
  }, []);

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout style={{ minHeight: "100vh" }} hasSider>
      <Sidebar
        collapsed={collapsed}
        onCollapse={handleCollapse}
        pathname={pathname}
        onMenuClick={handleMenuClick}
      />
      <MainContent
        collapsed={collapsed}
        isAdmin={isAdmin}
        colorBgContainer={colorBgContainer}
      />
    </Layout>
  );
};

export default BasicLayout;
