import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button, Menu, Typography } from 'antd';
import { HeartOutlined, HomeOutlined, LogoutOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice.js';
import styles from './Navbar.module.css'

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector(state => state.auth);

   const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  const { Title } = Typography;

  const items = [
    { key: '/',          icon: <HomeOutlined />,   label: <Link to="/">Главная</Link> },
    { key: '/search',    icon: <SearchOutlined />,  label: <Link to="/search">Поиск</Link> },
    { key: '/favorites', icon: <HeartOutlined />,   label: <Link to="/favorites">Избранное</Link> },
    !isAuthenticated
      ? { key: '/login', icon: <UserOutlined />, label: <Link to="/login">Войти</Link> }
      : { key: 'user',   icon: <UserOutlined />, label: user.name, disabled: true }
  ];

  return (
    <div className={styles.navBarCont}>
      <Title level={3} style={{paddingTop: 20, color: 'orange'}}>R&D</Title>
      <Menu
      mode="horizontal"
      selectedKeys={[location.pathname]}
      items={items}
      style={{ position: 'sticky', top: 0, zIndex: 100, gap: 20, fontSize: 16 }}
      />
      {isAuthenticated && (
        <Button
          icon={<LogoutOutlined />}
          onClick={handleLogout}
          style={{ margin: '0 16px' }}
        >
          Выйти
        </Button>
      )}
    </div>
  );
};

export default Navbar;