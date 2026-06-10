import client from './client'
import type { Product, ProductsResponse } from '../types/product'

export const getProducts = async (): Promise<ProductsResponse> => {
  return client.get<ProductsResponse>('/products')
}

export const getProductById = async (id: number): Promise<Product> => {
  return client.get<Product>(`/products/${id}`)
}

export const getCategories = async (): Promise<string[]> => {
  return client.get<string[]>('/products/categories')
}

export const searchProduct = async (query: string): Promise<ProductsResponse> => {
  return client.get<ProductsResponse>(`/products/search?q=${query}`)
}