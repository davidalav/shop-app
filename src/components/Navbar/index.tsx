import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import { ShoppingCartOutlined } from '@ant-design/icons'
import { Badge } from 'antd'
import styled from 'styled-components'

const Navbar = () => {
  const location = useLocation()
  const items = useSelector((state: RootState) => state.cart.items)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <Nav>
      <Logo to="/">🛍️ Shop</Logo>
      <NavLinks>
        <NavLink to="/" $active={location.pathname === '/'}>Catalog</NavLink>
        <CartLink to="/cart">
          <Badge count={totalItems} size="small">
            <ShoppingCartOutlined style={{ fontSize: 22 }} />
          </Badge>
        </CartLink>
      </NavLinks>
    </Nav>
  )
}

const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 0 32px;
  height: 64px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  position: sticky;
  top: 0;
  z-index: 100;
`

const Logo = styled(Link)`
  font-size: 20px;
  font-weight: 700;
  color: #1677ff;
  text-decoration: none;
`

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`

const NavLink = styled(Link)<{ $active: boolean }>`
  font-size: 15px;
  font-weight: ${p => p.$active ? '600' : '400'};
  color: ${p => p.$active ? '#1677ff' : '#333'};
  text-decoration: none;

  &:hover {
    color: #1677ff;
  }
`

const CartLink = styled(Link)`
  color: #333;
  display: flex;
  align-items: center;

  &:hover {
    color: #1677ff;
  }
`

export default Navbar
