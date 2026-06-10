import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../../api/products"
import { Card, Col, Rate, Row, Spin, Tag } from "antd"
import styled from "styled-components"
import type { Product } from "../../types/product"
import { useNavigate } from "react-router-dom"

const Catalog = () => {
  const navigate = useNavigate()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts
  })

  if (isLoading) return (
  <LoadingContainer>
    <Spin size="large" />
  </LoadingContainer>
  )
  if (isError) return <p>Что-то пошло не так</p>

  return (
    <Wrapper>
      <PageTitle>Каталог товаров</PageTitle>
      <Row gutter={[24, 24]}>
        {data?.products.map((product: Product) => (
          <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
            <StyledCard
              hoverable
              onClick={() => navigate(`/product/${product.id}`)}
              cover={<ProductImage src={product.thumbnail} alt={product.title} />}
            >
              <Tag color="blue" style={{ marginBottom: 8 }}>{product.category}</Tag>
              <ProductTitle>{product.title}</ProductTitle>
              <PriceRow>
                <Price>${product.price}</Price>
                {product.discountPercentage > 5 && (
                  <Discount>-{Math.round(product.discountPercentage)}%</Discount>
                )}
              </PriceRow>
              <Rate disabled defaultValue={Math.round(product.rating)} style={{ fontSize: 12 }} />
            </StyledCard>
          </Col>
        ))}
      </Row>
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
  z-index: 99999999;
`

const Wrapper = styled.div`
  padding: 32px;
  max-width: 1400px;
  margin: 0 auto;
`

const PageTitle = styled.h1`
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 24px;
  color: #1a1a1a;
`

const StyledCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`

const ProductImage = styled.img`
  height: 200px;
  object-fit: cover;
  width: 100%;
`

const ProductTitle = styled.p`
  font-size: 14px;
  font-weight: 500;
  margin: 4px 0 8px;
  color: #1a1a1a;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
`

const Price = styled.span`
  font-size: 18px;
  font-weight: 700;
  color: #1677ff;
`

const Discount = styled.span`
  background: #ff4d4f;
  color: white;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
`

export default Catalog