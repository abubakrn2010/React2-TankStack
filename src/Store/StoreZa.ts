
import { create } from 'zustand'
import axios from 'axios'

let api = 'https://to-dos-api.softclub.tj/api/todos'
let api2 = 'https://to-dos-api.softclub.tj/api/users'

export const useData = create((set, get) => ({
  Data: [],
  user: [],

  getData: async () => {
    try {
      let { data } = await axios.get(api)
      set(() => ({ Data: data.data }))
    } catch (error) {
      console.log(error)
    }
  },

  getUser: async () => {
    try {
      let { data } = await axios.get(api2)
      set(() => ({ user: data.data }))
    } catch (error) {
      console.log(error)
    }
  },

  deletedData: async (id) => {
    try {
      await axios.delete(api + '/' + id)
      get().getData()
    } catch (error) {
      console.log(error)
    }
  },

  addData: async (newTodo) => {
    try {
      await axios.post(api, newTodo)
      get().getData()
    } catch (error) {
      console.log(error)
    }
  },

  editData: async (todo) => {
    try {
      await axios.put(api + '/' + todo.id, todo)
      get().getData()
    } catch (error) {
      console.log(error)
    }
  },

  toggleTodoStatus: async (id) => {
    try {
      await axios.patch(api + '/' + id + '/status')
      get().getData()
    } catch (error) {
      console.log(error)
    }
  },

  addImage: async (id, formData) => {
    try {
      await axios.post(api + '/' + id + '/images', formData)
      get().getData()
    } catch (error) {
      console.log(error)
    }
  },

  deleteImage: async (imageId) => {
    try {
      await axios.delete(api + '/images/' + imageId)
      get().getData()
    } catch (error) {
      console.log(error)
    }
  }
}))
