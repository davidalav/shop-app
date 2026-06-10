import { useSelector, useDispatch } from "react-redux"
import { decreaseQuantity, increaseQuantity, removeFromCart, clearCart } from '../../store/cartSlice'
import { Button, Empty, Image } from "antd"
import { ClearOutlined, DeleteOutlined } from "@ant-design/icons"
import styled from "styled-components"
import type { AppDispatch, RootState } from '../../store/store'
import Title from "antd/es/typography/Title"
import TextComponent from "antd/es/typography/Text"
import { useNavigate } from "react-router-dom"

const Cart = () => {
  const items = useSelector((state: RootState) => state.cart.items)
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (items.length === 0) return (
    <Wrapper>
      <Empty description="Корзина пуста" />
    </Wrapper>
  )

  return (
    <Wrapper>
      <Header>
        <Title level={2}>Корзина ({items.length})</Title>
        <Button danger icon={<ClearOutlined />} onClick={() => dispatch(clearCart())}>
          Очистить
        </Button>
      </Header>

      <ItemsList>
        {items.map(item => (
          <ItemContainer key={item.id}>
            <Image src={item.images[0]} width={100} height={100} style={{ objectFit: 'cover', borderRadius: 8 }} />
            <ItemInfo>
              <Title level={5}>{item.title}</Title>
              <TextComponent type="secondary">${item.price}</TextComponent>
            </ItemInfo>
            <Actions>
              <QuantityControls>
                <Button size="small" onClick={() => dispatch(decreaseQuantity(item.id))}>-</Button>
                <TextComponent strong>{item.quantity}</TextComponent>
                <Button size="small" onClick={() => dispatch(increaseQuantity(item.id))}>+</Button>
              </QuantityControls>
              <ItemTotal>${(item.price * item.quantity).toFixed(2)}</ItemTotal>
              <Button danger icon={<DeleteOutlined />} onClick={() => dispatch(removeFromCart(item.id))} />
            </Actions>
          </ItemContainer>
        ))}
      </ItemsList>

      <TotalRow>
        <Title level={3}>Итого: ${total.toFixed(2)}</Title>
        <Button type="primary" size="large" onClick={() => navigate('/checkout')}>Оформить заказ</Button>
      </TotalRow>
    </Wrapper>
  )
}

const Wrapper = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 32px;
`

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`

const ItemsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const ItemContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`

const ItemInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

const ItemTotal = styled.span`
  font-weight: 700;
  font-size: 16px;
  color: #1677ff;
  min-width: 70px;
  text-align: right;
`

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
`

export default Cart