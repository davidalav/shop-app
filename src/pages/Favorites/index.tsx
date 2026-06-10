import { useSelector, useDispatch } from 'react-redux';
import { removeFavorite } from '../../store/favoritesSlice';
import { Row, Col, Card, Button, Typography, Empty } from 'antd';
import { Link } from 'react-router-dom';
import { HeartFilled } from '@ant-design/icons';
import styles from './Favorites.module.css';
import type { RootState, AppDispatch } from '../../store/store'

const { Title } = Typography;

const Favorites = () => {
  
  const dispatch = useDispatch<AppDispatch>()
  const movies = useSelector((state: RootState) => state.favorites.movies)

  return (
    <div className={styles.container}>
      <Title>Избранное ({movies.length})</Title>

      {movies.length === 0 && (
        <Empty description="Вы ещё не добавили фильмы в избранное" />
      )}

      <Row gutter={[16, 16]}>
        {movies.map(movie => (
          <Col key={movie.imdbID} xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              cover={
                <Link to={`/movie/${movie.imdbID}`}>
                  <img
                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                    alt={movie.Title}
                    className={styles.image}
                  />
                </Link>
              }
              actions={[
                <Button
                  danger
                  icon={<HeartFilled />}
                  onClick={() => dispatch(removeFavorite(movie.imdbID))}
                >
                  Убрать
                </Button>
              ]}
            >
              <Card.Meta
                title={movie.Title}
                description={movie.Year}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Favorites;