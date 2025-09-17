// src/services/api.ts
import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 15000
})

// add interceptors (auth, error logging) as needed
api.interceptors.response.use(
  r => r,
  err => {
    // you can add logging here
    return Promise.reject(err)
  }
)
