import axios from 'axios'
import type { MovieDetail, SearchResponse } from '../types/movie'

const API_KEY = import.meta.env.VITE_API_KEY as string
const BASE_URL = import.meta.env.VITE_BASE_URL as string

const api = axios.create({
  baseURL: BASE_URL,
  params: { apikey: API_KEY }
})

export const searchMovies = async (query: string): Promise<SearchResponse> => {
  try {
    const response = await api.get<SearchResponse>('/', { params: { s: query } })
    return response.data
  } catch (error) {
    console.error(error)
    return { Search: [], totalResults: '0', Response: 'False' }
  }
}

export const getMovieById = async (id: string): Promise<MovieDetail> => {
  try {
    const response = await api.get<MovieDetail>('/', { params: { i: id, plot: 'full' } })
    return response.data
  } catch (error) {
    console.error(error)
    return {} as MovieDetail
  }
}

export const getNewMovies = async (): Promise<SearchResponse> => {
  try {
    const currentYear = new Date().getFullYear()
    const response = await api.get<SearchResponse>('/', {
      params: { s: 'movie', type: 'movie', y: currentYear }
    })
    return response.data
  } catch (error) {
    console.error(error)
    return { Search: [], totalResults: '0', Response: 'False' }
  }
}