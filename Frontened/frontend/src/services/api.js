
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const checkBackend = async () => {
  const response = await api.get('/')
  return response.data
}

export const predictDisease = async (patientData) => {
  const response = await api.post('/predict', patientData)
  return response.data
}

export default api
