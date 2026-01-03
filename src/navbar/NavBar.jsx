import { Layout, Menu, Badge } from "antd";
import { HomeOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";

const { Header } = Layout;

function Navbar({ cartCount }) {
  const location = useLocation();

  const menuItems = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: <Link to="/">Home</Link>,
    },
    {
      key: "/cart",
      icon: <ShoppingCartOutlined />,
      label: (
        <Badge count={cartCount} offset={[5, -5]}>
          <Link to="/cart">Cart</Link>
        </Badge>
      ),
    },
  ];

  return (
    <Header style={{ background: "#fff", padding: "0 24px" }}>
      <div style={{ float: "left", fontWeight: "bold" }}>MyShop</div>

      <Menu
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={menuItems} // ✅ use items instead of children
        style={{ justifyContent: "flex-end" }}
      />
    </Header>
  );
}

export default Navbar;
