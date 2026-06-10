import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import type { Movie } from "../types/movie"

interface FavoritesState {
  movies: Movie[]
}

const initialState: FavoritesState = {
  movies: JSON.parse(localStorage.getItem('favorites')!) || []
}

const favoriteSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<Movie>) {
      state.movies.push(action.payload)
      localStorage.setItem('favorites', JSON.stringify(state.movies))
    },
    removeFavorite(state, action: PayloadAction<string>) {
      state.movies = state.movies.filter(
        movie => movie.imdbID !== action.payload
      )
      localStorage.setItem('favorites', JSON.stringify(state.movies))
    }
  }
})

export const { addFavorite, removeFavorite } = favoriteSlice.actions
export default favoriteSlice.reducer