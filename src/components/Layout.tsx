import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BankOutlined,
  ContainerOutlined,
  DollarOutlined,
  HomeOutlined,
  LogoutOutlined,
  ToolOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import {  Layout, Menu, theme, ConfigProvider } from 'antd';
import { logout } from '../services/authService';

const { Content, Sider } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  onClick?: () => void
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    onClick
  } as MenuItem;
}
const baseItems: MenuItem[] = [
    getItem(<Link to="/buildings">Buildings</Link>, '/buildings', <BankOutlined />),
    getItem(<Link to="/locations">Locations</Link>, '/locations', <HomeOutlined />),
    getItem(<Link to="/contracts">Contracts</Link>, '/contracts', <ContainerOutlined />),
    getItem(<Link to="/payments">Payments</Link>, '/payments', <DollarOutlined />),
    getItem(<Link to="/repairs">Repairs</Link>, '/repairs', <ToolOutlined />),
];

const AppLayout: React.FC<React.PropsWithChildren<{}>> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const {
    token: { borderRadiusLG },
  } = theme.useToken();

  const handleMenuClick = ({ key }: { key: React.Key }) => {
    if (key === 'logout') {
      logout();
    }
  };

  const items: MenuItem[] = [
    ...baseItems,
    getItem("Logout", "logout", <LogoutOutlined />),
  ];

  return (
    <ConfigProvider theme={{algorithm:theme.darkAlgorithm}}>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
          <div className="demo-logo-vertical" />
          <Menu theme="dark" selectedKeys={[location.pathname]} mode="inline" items={items} onClick={handleMenuClick}/>
        </Sider>
        <Layout>
          <Content style={{ margin: '0 16px' }}>
            <div
              style={{
                padding: 24,
                minHeight: 360,
                // background: colorBgContainer,
                borderRadius: borderRadiusLG,
              }}
            >
              {children}
            </div>
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default AppLayout;