export type Recipe = {
  id: string
  title: string
  category?: string
  description?: string
  prep_time: string
  portions: string
  ingredients: string
  instructions: string
  display_image: string | null
  created_by?: {
    name: string
    created_at: string
    updated_at: string
  }
  updated_by?: string
  media: string[]
}

export type RecipeFormValues = {
  title: string
  prep_time: string
  portions: string
  category: string
  ingredients: string
  instructions: string
  description: string
  display_image: FileList | null
}

export type RecipesQueryParams = {
  search?: string
  page?: number
  pageSize?: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}
