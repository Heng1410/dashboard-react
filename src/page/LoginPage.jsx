import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Button, Checkbox, Form, Input } from "antd";
import { createUserWithEmailAndPassword } from "firebase/auth";

const LoginPage = () => {
  const { login } = useAuth(); // ✅ FIX
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const onFinish = async (values) => {
    const { username, password } = values;

    if (username === "user" && password === "password") {
      await login({ username });
    } else {
      alert(
        `Invalid username or password\nhint: username: user, password: password`
      );
    }
  };

  return (
    // ✅ FIX: RETURN JSX
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <Form
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item
          label="Username"
          name="username"
          rules={[{ required: true, message: "Please input your username!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item name="remember" valuePropName="checked">
          <Checkbox>Remember me</Checkbox>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default LoginPage;
