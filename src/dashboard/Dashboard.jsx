import React, { useState } from "react";
import {
  LaptopOutlined,
  NotificationOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Layout, Menu, Button, Breadcrumb, theme } from "antd";
import TableUser from "../component/TableUser";
import { useAuth } from "../hooks/useAuth";
import SkillComponent from "../component/SkillComponent";
import ProjectComponent from "../component/ProjectComponent";
import SocialMediaComponent from "../component/footer/SocialMediaComponent";

const { Header, Content, Footer, Sider } = Layout;

const Dashboard = () => {
  const { logout } = useAuth();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // State for dynamic sub-menu options
  const [subMenus, setSubMenus] = useState([
    {
      icon: UserOutlined,
      label: "Profile",
      options: [{ key: "sub1-1", label: "User", component: <TableUser /> }],
    },
    {
      icon: LaptopOutlined,
      label: "Body",
      options: [
        { key: "sub2-1", label: "Skills", component: <SkillComponent /> },
        {
          key: "sub2-2",
          label: "Project",
          component: (
            <div>
              <ProjectComponent />
            </div>
          ),
        },
        { key: "sub2-3", label: "Option D", component: <div>Content D</div> },
      ],
    },
    {
      icon: NotificationOutlined,
      label: "Footer",
      options: [
        {
          key: "sub3-1",
          label: "Social Media",
          component: (
            <div>
              <SocialMediaComponent></SocialMediaComponent>
            </div>
          ),
        },
        { key: "sub3-2", label: "Option F", component: <div>Content F</div> },
      ],
    },
  ]);

  // Menu selection & open state
  const [selectedKey, setSelectedKey] = useState(() => {
    return localStorage.getItem("dashboard_selectedKey") || "sub1-1";
  });

  const [openKeys, setOpenKeys] = useState(() => {
    const stored = localStorage.getItem("dashboard_openKeys");
    return stored ? JSON.parse(stored) : ["sub1"];
  });

  // Generate Menu items dynamically
  const items2 = subMenus.map((menu, index) => ({
    key: `sub${index + 1}`,
    icon: React.createElement(menu.icon),
    label: menu.label,
    children: menu.options.map((opt) => ({
      key: opt.key,
      label: opt.label,
    })),
  }));

  // Map key to component dynamically
  const contentMap = {};
  subMenus.forEach((menu) => {
    menu.options.forEach((opt) => {
      contentMap[opt.key] = opt.component;
    });
  });

  return (
    <Layout>
      <Header style={{ display: "flex", alignItems: "center" }}>
        <div className="demo-logo" />
        <Button
          type="primary"
          danger
          onClick={logout}
          style={{ marginLeft: "auto" }}
        >
          Logout
        </Button>
      </Header>

      <div style={{ padding: "0 48px" }}>
        <Breadcrumb
          style={{ margin: "16px 0" }}
          items={[{ title: "Home" }, { title: "Dashboard" }]}
        />

        <Layout
          style={{
            padding: "24px 0",
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Sider style={{ background: colorBgContainer }} width={200}>
            <Menu
              mode="inline"
              selectedKeys={[selectedKey]}
              openKeys={openKeys}
              onOpenChange={(keys) => {
                setOpenKeys(keys);
                localStorage.setItem(
                  "dashboard_openKeys",
                  JSON.stringify(keys)
                );
              }}
              onClick={(e) => {
                setSelectedKey(e.key);
                localStorage.setItem("dashboard_selectedKey", e.key);

                // auto open correct submenu
                const parentKey = e.key.split("-")[0];
                setOpenKeys([parentKey]);
                localStorage.setItem(
                  "dashboard_openKeys",
                  JSON.stringify([parentKey])
                );
              }}
              style={{ height: "100%" }}
              items={items2}
            />
          </Sider>

          <Content style={{ padding: "0 24px", minHeight: 280 }}>
            {contentMap[selectedKey] || <div>Select an option</div>}
          </Content>
        </Layout>
      </div>

      <Footer style={{ textAlign: "center" }}>
        Ant Design ©{new Date().getFullYear()} Created by Ant UED
      </Footer>
    </Layout>
  );
};

export default Dashboard;
