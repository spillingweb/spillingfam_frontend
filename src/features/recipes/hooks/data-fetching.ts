import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationOptions,
  type UseQueryOptions,
} from '@tanstack/react-query'
import type { Recipe } from '../types'
import {
  createRecipe,
  deleteRecipe,
  fetchRecipe,
  fetchRecipes,
  searchRecipes,
  updateRecipe,
} from '../api'
import type {
  PaginatedResponse,
  SingleApiResponse,
} from '#/types/laravelResponses'
import toast from 'react-hot-toast'

// ============================================================
// QUERY OPTIONS - Para usar con loaders de TanStack Router
// ============================================================

/**
 * Query options to fetch the list of recipes with pagination and filters
 * @param params Search, pagination, and sorting parameters
 */
export const recipesQueryOptions = () =>
  queryOptions({
    queryKey: ['recipes'],
    queryFn: () => fetchRecipes(),
    staleTime: 1000 * 60 * 60 * 24, // 24 horas
  })

/**
 * Query options para obtener un recipe específico por ID
 * @param id ID del recipe a obtener
 */
export const recipeQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ['recipes', id],
    queryFn: () => fetchRecipe(id),
    staleTime: 10 * 60 * 1000,
  })

/**
 * Query options para buscar recipes por término de búsqueda
 * @param searchTerm Término de búsqueda
 */
export const recipeSearchQueryOptions = (searchTerm: string) =>
  queryOptions({
    queryKey: ['recipe-search', searchTerm],
    queryFn: () => searchRecipes(searchTerm),
    staleTime: 10 * 60 * 1000,
  })

// ============================================================
// QUERY HOOKS - To get data
// ============================================================

/**
 * Hook to fetch recipes with pagination, search, and sorting
 * @param params Query parameters (page, pageSize, search, sortBy, sortOrder)
 * @param options Additional React Query options
 * @returns Query with paginated recipe data
 */
export const useRecipes = (
  options?: Omit<
    UseQueryOptions<PaginatedResponse<Recipe>>,
    'queryKey' | 'queryFn'
  >,
) => {
  return useQuery({
    ...recipesQueryOptions(),
    ...options,
  } as UseQueryOptions<PaginatedResponse<Recipe>>)
}

// ============================================================
// MUTATION HOOKS - To edit data
// ============================================================

/**
 * Hook to create a new recipe
 * @param options Additional React Query options (onSuccess, onError, etc.)
 * @returns Mutation to create recipe
 */
export const useCreateRecipe = (
  options?: Omit<
    UseMutationOptions<
      SingleApiResponse<Recipe>,
      Error,
      Partial<Recipe> | FormData
    >,
    'mutationFn'
  >,
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createRecipe,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] })
      toast.success(response.message || 'Oppskrift opprettet')
    },
    ...options,
  })
}

/**
 * Hook to update an existing recipe
 * @param options Additional React Query options (onSuccess, onError, etc.)
 * @returns Mutation to update recipe
 */
export const useUpdateRecipe = <TData = Partial<Recipe>>(
  options?: Omit<
    UseMutationOptions<
      SingleApiResponse<Recipe>,
      Error,
      { id: string; data: TData | FormData }
    >,
    'mutationFn'
  >,
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TData | FormData }) =>
      updateRecipe(id, data),
    onSuccess: (response, variables) => {
      // Update the specific recipe cache with the new data
      queryClient.setQueryData(['recipes', variables.id], response)

      // Refetch the recipes list to ensure table is updated
      queryClient.refetchQueries({ queryKey: ['recipes'], exact: false })

      toast.success(response.message || 'Oppskrift oppdatert')
    },
    ...options,
  })
}

/**
 * Hook to delete an existing recipe
 * @param options Additional React Query options (onSuccess, onError, etc.)
 * @returns Mutation to delete recipe
 */
export const useDeleteRecipe = (
  options?: Omit<
    UseMutationOptions<SingleApiResponse<Recipe>, Error, string>,
    'mutationFn'
  >,
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteRecipe(id),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] })
      toast.success(response.message || 'Oppskrift slettet')
    },
    ...options,
  })
}
