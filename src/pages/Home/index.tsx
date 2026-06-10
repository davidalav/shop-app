import { searchMovies } from '../../api/omdb';
import { Card, Row, Col, Spin, Typography } from 'antd';
import styles from './Home.module.css';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

const { Title } = Typography;

const Home = () => {

    const {data = { Search: [], totalResults: '0', Response: 'False' }, isError, isLoading} = useQuery({
      queryKey: ['movies','home'],
      queryFn: async () => {
        let response = await searchMovies('2026')
        return response || []
      }
    })

    if(isLoading) return <Spin size="large" style={{ display: 'block', margin: '100px auto' }} />;
    if(isError) return <Title>что то не так</Title>

    return (
        <div className={styles.container}>
      <Title>Фильмы</Title>
      <Row gutter={[16, 16]}>
        {data.Search.map(movie => (
          <Col key={movie.imdbID} xs={24} sm={12} md={8} lg={6}>
            <Link to={`/movie/${movie.imdbID}`}>
              <Card
                hoverable
                cover={
                  <img
                  src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                  alt={movie.Title}
                  className={styles.image}
                  />
                }
                >
                <Card.Meta
                  title={movie.Title}
                  description={movie.Year}
                  />
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </div>
    )
}

export default Home