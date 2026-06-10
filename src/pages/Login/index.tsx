import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from '../../store/authSlice';
import { Form, Input, Button, Card, Typography, Alert } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { RootState, AppDispatch } from '../../store/store'
import styles from './Login.module.css';

const { Title } = Typography;

// Тестовый пользователь
const MOCK_USER = {
  email: 'test@test.com',
  password: '123456',
  name: 'Тестовый пользователь'
};

// interface User {
//   email: string
//   name: string
// }

interface FormValues {
  email: string
  password: string
}

const Login = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth)
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogin = (values: FormValues) => {
    if (values.email === MOCK_USER.email && values.password === MOCK_USER.password) {
      dispatch(login({ email: MOCK_USER.email, name: MOCK_USER.name }));
      navigate('/');
    } else {
      setError('Неверный email или пароль');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  // Если уже залогинен
  if (isAuthenticated && user) {
    return (
      <div className={styles.container}>
        <Card className={styles.card}>
          <Title level={3}>Привет, {user.name}!</Title>
          <p>Вы вошли как {user.email}</p>
          <Button danger onClick={handleLogout}>
            Выйти
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <Title level={2} className={styles.title}>Войти</Title>

        {error && <Alert message={error} type="error" style={{ marginBottom: 16 }} />}

        <Form onFinish={handleLogin} layout="vertical">
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Введите email' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Email"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Введите пароль' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Пароль"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              Войти
            </Button>
          </Form.Item>
        </Form>

        <p className={styles.hint}>
          Тест: test@test.com / 123456
        </p>
      </Card>
    </div>
  );
};

export default Login;