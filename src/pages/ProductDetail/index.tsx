import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../../api/products";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Rate, Spin, Tag, Typography } from "antd";
import { ArrowLeftOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/cartSlice'
import type { AppDispatch } from '../../store/store'
import TextComponent from 'antd/es/typography/Text'
import styled from "styled-components";

const ProductDetail = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { Title, Paragraph } = Typography

  const { data, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProductById(Number(id))
  })

  if (isLoading) return (
  <LoadingContainer>
    <Spin size="large" />
  </LoadingContainer>
  )
  
  if (isError) return <p>Что-то пошло не так</p>

  return (
    <Wrapper>
      <BackButton
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate(-1)}
      >
        Назад
      </BackButton>

      <Content>
        <ImageWrapper>
          <ProductImage src={data?.images[0]} alt={data?.title} />
        </ImageWrapper>

        <DetailContainer>
          <Title level={2}>{data?.title}</Title>
          <Tag color="blue">{data?.category}</Tag>

          <Rate disabled defaultValue={Math.round(data?.rating ?? 0)} />

          <PriceRow>
            <Price>${data?.price}</Price>
            {data?.discountPercentage && (
              <Discount>-{Math.round(data.discountPercentage)}%</Discount>
            )}
          </PriceRow>

          <Paragraph type="secondary">{data?.description}</Paragraph>

          <StockText type={data?.stock && data.stock > 10 ? 'success' : 'danger'}>
            {data?.stock ? `В наличии: ${data.stock} шт.` : 'Нет в наличии'}
          </StockText>

          <AddToCartButton
            type="primary"
            size="large"
            icon={<ShoppingCartOutlined />}
            onClick={() => data && dispatch(addToCart(data))}
          >
            В корзину
          </AddToCartButton>
        </DetailContainer>
      </Content>
    </Wrapper>
  )
}

const LoadingContainer = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
`

const Wrapper = styled.div`
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto;
`

const BackButton = styled(Button)`
  margin-bottom: 24px;
`

const Content = styled.div`
  display: flex;
  gap: 48px;
  align-items: flex-start;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const ImageWrapper = styled.div`
  background: #f5f5f5;
  border-radius: 12px;
  padding: 24px;
  flex-shrink: 0;
`

const ProductImage = styled.img`
  width: 400px;
  height: 400px;
  object-fit: contain;

  @media (max-width: 768px) {
    width: 100%;
    height: 300px;
  }
`

const DetailContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
`

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

const Price = styled.span`
  font-size: 32px;
  font-weight: 700;
  color: #1677ff;
`

const Discount = styled.span`
  background: #ff4d4f;
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
`

const StockText = styled(TextComponent)`
  font-size: 14px;
`

const AddToCartButton = styled(Button)`
  width: 100%;
  height: 48px;
  font-size: 16px;
`

export default ProductDetail;