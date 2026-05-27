import { http } from './http'

export async function getTodos() {
  const response = await http.get('/')
  return response.data.data
}

export async function createTodo(name) {
  const response = await http.post('/', {
    name,
  })

  return response.data.data
}

export async function updateTodo(id, payload) {
  const response = await http.put(`/${id}`, payload)
  return response.data.data
}

export async function deleteTodo(id) {
  await http.delete(`/${id}`)
}
