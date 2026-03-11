import axios from 'axios'

const TOKEN = 'af1874616430e04cfd4bce30035789907e899fc7c3a1a4bb27254828ff304a77'

export const api = axios.create({
  baseURL: 'https://app.tablecrm.com/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Интерцептор для добавления токена
api.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    token: TOKEN,
  }
  return config
})

// Интерцептор для обработки ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('Ошибка авторизации')
    }
    if (error.response?.status === 429) {
      console.error('Слишком много запросов')
    }
    return Promise.reject(error)
  }
)