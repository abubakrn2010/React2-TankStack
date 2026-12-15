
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
