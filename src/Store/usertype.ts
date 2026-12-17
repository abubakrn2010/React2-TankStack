export type Todo = {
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