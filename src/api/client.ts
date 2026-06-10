const BASE_URL = import.meta.env.VITE_BASE_URL

const client = {
  get: async <T>(url: string): Promise<T> => {
    const response = await fetch(`${BASE_URL}${url}`)
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }
    return response.json() as Promise<T>
  }
}

export default client;