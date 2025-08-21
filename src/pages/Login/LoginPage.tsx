
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../services/authService';
import { ConfigProvider, theme, Form, Input, Button } from 'antd';
import './LoginPage.css';

const LoginPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    setError(null);
    try {
      await login(values.username, values.password);
      navigate('/buildings'); // Redirect to a protected page after successful login
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <ConfigProvider theme={{
      algorithm: theme.darkAlgorithm,
    }}>
      <div className="login-page">
        <div className="login-container">
          <h2 className="login-title">Login</h2>
          <Form
            name="login"
            className="login-form"
            initialValues={{ remember: true }}
            onFinish={onFinish}
          >
            <Form.Item
              name="username"
              rules={[{ required: true, message: 'Please input your Username!' }]}
            >
              <Input placeholder="Username" />
            </Form.Item>
            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please input your Password!' }]}
            >
              <Input.Password placeholder="Password" />
            </Form.Item>

            {error && <p className="login-error">{error}</p>}

            <Form.Item>
              <Button type="primary" htmlType="submit" className="login-form-button">
                Log in
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default LoginPage;
