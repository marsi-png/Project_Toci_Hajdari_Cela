export interface User {
  id: number
  email: string
  name: string | null
  createdAt: Date
  updatedAt: Date
}

export interface ApiResponse<T> {
  data?: T
  error?: string
}
