import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
})

export const getUsers = async () => {
  const { data } = await api.get('/users')
  return data
}
