import axios from 'axios'
import { auth } from './firebase'

const BASE_URL = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:8001'

export const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 30000
})

api.interceptors.request.use(async config => {
  const token = await auth.currentUser?.getIdToken?.()
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`
    }
  }
  return config
})
