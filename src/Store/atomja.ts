const api = 'https://to-dos-api.softclub.tj/api/todos'
const api2 = 'https://to-dos-api.softclub.tj/api/users'

import axios from 'axios'
import { atom } from 'jotai'
import { atomWithRefresh } from 'jotai/utils'

export const getDataAtom = atomWithRefresh(async () => {
  try {
    const { data } = await axios.get(api)
    return data
  } catch (error) {
    console.error(error)
  }
})

export const getUserAtom = atomWithRefresh(async () => {
  try {
    const { data } = await axios.get(api2)
    return data
  } catch (error) {
    console.error(error)
  }
})

export const addDataAtom = atom(null, async (get, set, newTodo: FormData) => {
  try {
    await axios.post(api, newTodo)
  } catch (error) {
    console.error(error)
  }
})

export const editDataAtom = atom(null, async (get, set, todo: { id: number; name: string; description: string; userId: number }) => {
  try {
    await axios.put(api + '/' + todo.id, todo)
  } catch (error) {
    console.error(error)
  }
})

export const toggleTodoStatusAtom = atom(null, async (get, set, id: number) => {
  try {
    await axios.patch(api + '/' + id + '/status')
  } catch (error) {
    console.error(error)
  }
})

export const deleteDataAtom = atom(null, async (get, set, id: number) => {
  try {
    await axios.delete(api + '/' + id)
  } catch (error) {
    console.error(error)
  }
})


export const addImageAtom = atom(null, async (get, set, value: { id: number; formdata: FormData }) => {
  try {
    await axios.post(api + '/' + value.id + '/images', value.formdata)
  } catch (error) {
    console.error(error)
  }
})

export const deleteImageAtom = atom(null, async (get, set, imageId: number) => {
  try {
    await axios.delete(api + '/images/' + imageId)
  } catch (error) {
    console.error(error)
  }
})
