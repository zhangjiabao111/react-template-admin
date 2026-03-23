import React, { useCallback } from "react";
import { Avatar, Dropdown, MenuProps, Button, Input, Badge, Space } from "antd";
import { SkinOutlined, BellOutlined, UserOutlined } from "@ant-design/icons";
import { useLoginStore, useGlobalStore } from "@stores/index";
import { debounce } from "@utils/func";
import styles from "../index.module.scss";

const RightContent: React.FC = () => {
  const { logout } = useLoginStore();
  const { setColor, primaryColor } = useGlobalStore();

  const handleColorChange = useCallback(
    debounce((e: React.ChangeEvent<HTMLInputElement>) => {
      setColor(e.target.value);
    }, 300),
    [setColor]
  );

  const menuItems: MenuProps["items"] = [
    { key: "profile", label: "个人中心", icon: <UserOutlined /> },
    { key: "logout", label: "退出登录", onClick: logout },
  ];

  return (
    <Space size={20}>
      <Badge count={12} size="small">
        <BellOutlined style={{ fontSize: 20, cursor: "pointer" }} />
      </Badge>
      <div className={styles.skin}>
        <Button
          type="primary"
          shape="circle"
          icon={<SkinOutlined />}
          size="small"
        />
        <Input
          type="color"
          className={styles.skin_input}
          defaultValue={primaryColor}
          onChange={handleColorChange}
        />
      </div>
      <Dropdown menu={{ items: menuItems }} placement="bottomRight">
        <Avatar
          src="https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png"
          style={{ cursor: "pointer" }}
        />
      </Dropdown>
    </Space>
  );
};

export default RightContent;
