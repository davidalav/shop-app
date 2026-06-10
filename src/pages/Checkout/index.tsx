import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../../store/store"
import { clearCart } from "../../store/cartSlice"
import { useState } from "react"
import styled from "styled-components"
import {Form} from "antd"
import TextComponent from "antd/es/typography/Text"
import { Button, Image, Input, Modal, Typography } from "antd"

interface CheckoutForm {
  firstName: string
  lastName: string
  email: string
  address: string
  city: string
  zip: string
}

const Checkout = () => {
  const items = useSelector((state: RootState) => state.cart.items)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const dispatch = useDispatch<AppDispatch>()
  
  const { Title } = Typography
  const [ open, setOpen ] = useState<boolean>(false)

  const onSubmit = () => {
    dispatch(clearCart())
    setOpen(true)
  }

  return (
      <Content>
        <ProductContent>
          <ItemsList>
            {items.map(item => (
              <ItemContainer key={item.id}>
                <Image src={item.images[0]} width={100} height={100} style={{ objectFit: 'cover', borderRadius: 8 }} />
                <ItemInfo>
                  <Title level={5}>{item.title}</Title>
                  <TextComponent type="secondary">${item.price}</TextComponent>
                </ItemInfo>
              </ItemContainer>
            ))}
          </ItemsList>
          <TotalRow>
            <Title level={3}>Итого: ${total.toFixed(2)}</Title>
          </TotalRow>
        </ProductContent>

        <Form
          name="basic"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          style={{ maxWidth: 600 }}
          initialValues={{ remember: true }}
          onFinish={onSubmit}
          onFinishFailed={() => alert('Error')}
          autoComplete="off"
        >
          <Form.Item<CheckoutForm>
            label="First Name"
            name="firstName"
            rules={[{ required: true, message: 'Please input your first name!' }]}
          >
          <Input />
          </Form.Item>

          <Form.Item<CheckoutForm>
            label="LastName"
            name="lastName"
            rules={[{ required: true, message: 'Please input your last name!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item<CheckoutForm>
            label="Email"
            name="email"
            rules={[{ required: true, message: 'Please input your email!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item<CheckoutForm>
            label="Address"
            name="address"
            rules={[{ required: true, message: 'Please input your address!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item<CheckoutForm>
            label="City"
            name="city"
            rules={[{ required: true, message: 'Please input your city!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item<CheckoutForm>
            label="Zip"
            name="zip"
            rules={[{ required: true, message: 'Please input your zip!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label={null}>
            <Button type="primary" htmlType="submit">
              Оформить
            </Button>
          </Form.Item>
        </Form>
        <Modal open={open} footer={null} onCancel={() => setOpen(false)}>
            <Title>Ваш заказ оформлен</Title>
        </Modal>
      </Content>
  )
}

const Content = styled.div`
  display: flex;
  justify-content: space-around;
  padding-top: 20px;
`
const ProductContent = styled.div`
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

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
`

export default Checkout;