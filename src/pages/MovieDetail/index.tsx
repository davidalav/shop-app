import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useQuery } from '@tanstack/react-query';
import { getMovieById } from '../../api/omdb';
import { addFavorite, removeFavorite } from '../../store/favoritesSlice';

import { ArrowLeftOutlined, HeartOutlined } from '@ant-design/icons';
import { Row, Col, Tag, Rate, Spin, Typography, Button } from 'antd';
import styles from './MovieDetail.module.css';
import type { RootState } from '../../store/store'
import { MovieDetail as MovieDetailType } from '../../types/movie';


const { Title, Paragraph, Text } = Typography;

const MovieDetail = () => {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const favorites = useSelector((state: RootState) => state.favorites.movies)
  const isFavorite = favorites.some(f => f.imdbID === id);
  const isAuth = useSelector((state: RootState) => state.auth.isAuthenticated)

  const { data, isError, isLoading } = useQuery<MovieDetailType>({
  queryKey: ['movie', id],
  queryFn: () => getMovieById(id),
  enabled: !!id
  })

  const handleFavorite = () => {
    if (!isAuth) { navigate('/login'); return }
    if (!data) return  // защита
    if (isFavorite) {
      dispatch(removeFavorite(id))
    } else {
      dispatch(addFavorite(data))
    }
  }

  if (isLoading) return <Spin size="large" style={{ display: 'block', margin: '100px auto' }} />;
  if (isError || !data) return <Title>что то не так</Title>

  return (
    <div className={styles.container}>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate(-1)}
        className={styles.backBtn}
      >
        Назад
      </Button>

      <Row gutter={[32, 32]}>
        <Col xs={24} md={8}>
          <img
            src={data.Poster !== 'N/A' ? data.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
            alt={data.Title}
            className={styles.poster}
          />
        </Col>

        <Col xs={24} md={16}>
          <Title>{data.Title}</Title>
          <Text type="secondary">{data.Year} • {data.Genre} • {data.Runtime}</Text>

          <div className={styles.rating}>
            <Rate disabled defaultValue={Math.round(Number(data.imdbRating ?? '0') / 2)} />
            <Text strong> {data.imdbRating  ?? 'N/A'}/10</Text>
          </div>

          <Paragraph className={styles.plot}>{data.Plot}</Paragraph>

          <div className={styles.info}>
            <p><Text strong>Режиссёр: </Text>{data.Director}</p>
            <p><Text strong>Актёры: </Text>{data.Actors}</p>
            <p><Text strong>Страна: </Text>{data.Country}</p>
            <p><Text strong>Язык: </Text>{data.Language}</p>
          </div>

          <div className={styles.genres}>
            {data.Genre && data.Genre !== 'N/A' && 
            data.Genre.split(', ').map(genre => (
              <Tag key={genre} color="blue">{genre}</Tag>
            ))}
          </div>

          <Button
            type="primary"
            icon={<HeartOutlined />}
            onClick={handleFavorite}
            className={styles.favoriteBtn}
            danger={isFavorite}
          >
            {isAuth && isFavorite ? 'Убрать из избранного' : 'В избранное'}
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default MovieDetail;