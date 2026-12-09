export type Recipe = {
  id: string
  title: string
  author: string
  prep_time: string
  portions: string
  ingredients: string
  instructions: string
  description?: string
  image?: string
  video?: string
}

export type RecipesQueryParams = {
  search?: string
  page?: number
  pageSize?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}
