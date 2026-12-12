
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

export interface Todo {
  id: number
  name: string
  description: string
  isCompleted: boolean
  userId: number
  images: {
    id: number
    url: string
  }[]
}

export interface User {
  id: number
  name: string
}

export interface TodoState {
  Data: Todo[]
  user: User[]
}

const api = 'https://to-dos-api.softclub.tj/api/todos'
const api2 = 'https://to-dos-api.softclub.tj/api/users'

const initialState: TodoState = {
  Data: [],
  user: [],
}

export const getuser = createAsyncThunk('todos/getuser', async () => {
  try {
    const { data } = await axios.get(api2)
    return data
  } catch (error) {
    console.log(error)
    throw error
  }
})

export const getdata = createAsyncThunk('todos/getdata', async () => {
  try {
    const { data } = await axios.get(api)
    return data
  } catch (error) {
    console.log(error)
    throw error
  }
})

export const addData = createAsyncThunk('todos/addData', async (newTodo: FormData, { dispatch }) => {
  try {
    await axios.post(api, newTodo)
    dispatch(getdata())
  } catch (error) {
    console.log(error)
    throw error
  }
})

export const editData = createAsyncThunk('todos/editData',async (todo: { id: number; name: string; description: string; userId: number }, { dispatch }) => {
    try {
     await axios.put(api + '/' + todo.id, todo)
dispatch(getdata())
    } catch (error) {
      console.log(error)
      throw error
    }
  }
)

export const toggleTodoStatus = createAsyncThunk('todos/toggleTodoStatus',async (id: number, { dispatch }) => {
    try {
      await axios.patch(api + '/' + id + '/status')
      dispatch(getdata())
    } catch (error) {
      console.log(error)
      throw error
    }
  }
)

export const deleteData = createAsyncThunk('todos/deleteData', async (id: number, { dispatch }) => {
  try {
    await axios.delete(api + '/' + id)
    dispatch(getdata())
  } catch (error) {
    console.log(error)
    throw error
  }
})

export const addImage = createAsyncThunk('todos/addImage',async ({ id, formData }: { id: number; formData: FormData }, { dispatch }) => {
    try {
      await axios.post(api + '/' + id + '/images', formData)
      dispatch(getdata())
    } catch (error) {
      console.log(error)
      throw error
    }
  }
)

export const deleteImage = createAsyncThunk('todos/deleteImage',async (imageId: number, { dispatch }) => {
    try {
      await axios.delete(api + '/images/' + imageId)
      dispatch(getdata())
    } catch (error) {
      console.log(error)
      throw error
    }
  }
)

export const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getdata.fulfilled, (state, action) => {
        state.Data = action.payload.data
      })
      .addCase(getuser.fulfilled, (state, action) => {
        state.user = action.payload.data
      })
  },
})

export default todoSlice.reducer