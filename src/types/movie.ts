// Базовый фильм — в списке поиска
export interface Movie {
  imdbID: string
  Title: string
  Year: string
  Poster: string
}

// Детальный фильм — на странице фильма
export interface MovieDetail extends Movie {
  Plot: string
  Director: string
  Actors: string
  Genre: string
  Runtime: string
  Country: string
  Language: string
  imdbRating: string
}

export interface SearchResponse {
  Search: Movie[]
  totalResults: string
  Response: string
}