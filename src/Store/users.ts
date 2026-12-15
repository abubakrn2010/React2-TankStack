
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Todo, User } from './usertype'

const api = 'https://to-dos-api.softclub.tj/api'

export const todoApi = createApi({
  reducerPath: 'todo',
  baseQuery: fetchBaseQuery({ baseUrl: api }),

  endpoints: (build) => ({
    getdata: build.query<{ data: Todo[] }, null>({
      query: () => '/todos',
    }),

    getuser: build.query<{ user: User[] }, null>({
      query: () => '/users',
    }),

    addData: build.mutation<null, FormData>({
      query: (newTodo) => ({
        url: '/todos',
        method: 'POST',
        body: newTodo,
      }),
    }),

    editData: build.mutation<null, { id: number; name: string; description: string; userId: number }>({
      query: (todo) => ({
        url: `/todos/${todo.id}`,
        method: 'PUT',
        body: {
          name: todo.name,
          description: todo.description,
          userId: todo.userId,
        },
      }),
    }),

    toggleTodoStatus: build.mutation<null, number>({
      query: (id) => ({
        url: `/todos/${id}/status`,
        method: 'PATCH',
      }),
    }),

    deleteData: build.mutation<null, number>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
    }),

    addImage: build.mutation<null, { id: number; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/todos/${id}/images`,
        method: 'POST',
        body: formData,
      }),
    }),

    deleteImage: build.mutation<null, number>({
      query: (imageId) => ({
        url: `/todos/images/${imageId}`,
        method: 'DELETE',
      }),
    }),
  }),
})

export const { useGetdataQuery, useGetuserQuery, useAddDataMutation, useEditDataMutation, useDeleteDataMutation, useToggleTodoStatusMutation, useAddImageMutation, useDeleteImageMutation,} = todoApi
