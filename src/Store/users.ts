
import axios from 'axios'

const api = 'https://to-dos-api.softclub.tj/api'

export async function getdata() {
  const { data } = await axios.get(api + '/todos')
  return data.data
}

export async function getuser() {
  const { data } = await axios.get(api + '/users')
   console.log(data)
  return data
}

export async function postTodo(user: FormData) {
  const { data } = await axios.post(api + '/todos', user)
  return data
}

export async function editTodo(todo: {
  id: number
  name: string
  description: string
  userId: number
}) {
  const { data } = await axios.put(api + '/todos/' + todo.id, {
    name: todo.name,
    description: todo.description,
    userId: todo.userId
  })
  return data
}

export async function deleteTodo(id: number) {
  const { data } = await axios.delete(api + '/todos/' + id)
  return data
}

export async function toggleTodoStatus(id: number) {
  const { data } = await axios.patch(api + '/todos/' + id + '/status')
  return data
}

export async function addImage({ id, formData }: {
  id: number
  formData: FormData
}) {
  const { data } = await axios.post(api + '/todos/' + id + '/images', formData)
  return data
}

export async function deleteImage(id: number) {
  const { data } = await axios.delete(api + '/todos/images/' + id)
  return data
}
