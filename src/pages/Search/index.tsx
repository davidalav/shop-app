import { useState } from 'react';
import { searchMovies } from '../../api/omdb';
import { Input, Row, Col, Card, Spin, Typography, Empty } from 'antd';
import { Link } from 'react-router-dom';
import styles from './Search.module.css';
import { useQuery } from '@tanstack/react-query';

import { Movie } from '../../types/movie';

const { Title } = Typography;
const { Search } = Input;

const SearchPage = () => {

  const [query, setQuery] = useState('')

  const { data = [] as Movie[], isLoading } = useQuery<Movie[]>({
  queryKey: ['search', query],
  queryFn: async () => {
    const response = await searchMovies(query)
    return response.Search || []
  },
  enabled: !!query
  })

  return (
    <div className={styles.container}>
      <Title>Поиск фильмов</Title>
      <Search
        placeholder="Введите название фильма..."
        enterButton="Найти"
        size="large"
        onSearch={(value) => setQuery(value)}
        className={styles.searchInput}
      />

      {isLoading && <Spin size="large" style={{ display: 'block', margin: '40px auto' }} />}

      {isLoading && query && data.length === 0 && (
        <Empty description="Фильмы не найдены" style={{ marginTop: 40 }} />
      )}

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        {data.map(movie => (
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
  );
};

export default SearchPage;