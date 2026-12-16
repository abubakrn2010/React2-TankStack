
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Todo, User } from './usertype'

const api = 'https://to-dos-api.softclub.tj/api'

export const todoApi = createApi({
  reducerPath: 'todo',
  baseQuery: fetchBaseQuery({ baseUrl: api }),
  tagTypes: ['todo', 'user'],
  keepUnusedDataFor: 60,

  endpoints: (build) => ({
    getdata: build.query<{ data: Todo[] }, null>({
      query: () => '/todos',
      providesTags: ['todo'],
    }),

    getuser: build.query<{ user: User[] }, null>({
      query: () => '/users',
      providesTags: ['user'],
    }),

    getTodoFull: build.infiniteQuery<{ data: Todo[] }, null, number>({
      infiniteQueryOptions: {
  initialPageParam: 1,
  getNextPageParam: (lastPage, allPages, lastPageParam) => lastPage.data.length > 0 ? lastPageParam + 1 : undefined,
  getPreviousPageParam: (firstPage, allPages, firstPageParam) => firstPageParam > 1 ? firstPageParam - 1 : undefined,
},
      query({ pageParam }) {
        return {
          url: '/todos',
          params: { page: pageParam },
        }
      },
      providesTags: ['todo'],
    }),

    addData: build.mutation<null, FormData>({
      query: (newTodo) => ({
        url: '/todos',
        method: 'POST',
        body: newTodo,
      }),
      invalidatesTags: ['todo'],
    }),

    editData: build.mutation<null, { id: number; name: string; description: string; userId: number }>({
      query: (todo) => ({
        url: `/todos/${todo.id}`,
        method: 'PUT',
        body: { name: todo.name, description: todo.description, userId: todo.userId },
      }),
      invalidatesTags: ['todo'],
    }),

    toggleTodoStatus: build.mutation<null, number>({
      query: (id) => ({
        url: `/todos/${id}/status`,
        method: 'PATCH',
      }),
      invalidatesTags: ['todo'],
    }),

    deleteData: build.mutation<null, number>({
      query: (id) => ({
        url: `/todos/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['todo'],
    }),

    addImage: build.mutation<null, { id: number; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/todos/${id}/images`,
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['todo'],
    }),

    deleteImage: build.mutation<null, number>({
      query: (id) => ({
        url: `/todos/images/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['todo'],
    }),
  }),
})

export const { useGetdataQuery, useGetuserQuery, useGetTodoFullInfiniteQuery, useAddDataMutation, useEditDataMutation, useDeleteDataMutation, useToggleTodoStatusMutation, useAddImageMutation, useDeleteImageMutation } = todoApi
