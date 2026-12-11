import { apiDelete, apiGet, apiPost, apiPut } from '#/lib/api/client'
import { ValidationError } from '#/lib/api/errors'
import type { ApiResponse, SingleApiResponse } from '#/types/laravelResponses'
import type { Recipe } from './types'

const base_url = import.meta.env.VITE_API_URL

// Read all recipes
export async function fetchRecipes(): Promise<ApiResponse<Recipe>> {
  const res = await apiGet(`${base_url}/api/recipes`)

  if (!res.ok) throw new Error('Det oppstod en feil ved henting av oppskrifter')
  const json = await res.json()
  return {
    ...json,
    data: json.data || [],
  }
}

// Search recipes by search term
export async function searchRecipes(
  searchTerm: string
): Promise<ApiResponse<Recipe>> {
  const res = await apiGet(`${base_url}/api/recipes?search=${encodeURIComponent(searchTerm)}`);
  if (!res.ok) throw new Error("Det oppstod en feil ved søk etter oppskrifter");
  const json = await res.json();
  return {
    ...json,
    data: json.data || []
  };
}

// Read a recipe by ID
export async function fetchRecipe(
  id: string,
): Promise<SingleApiResponse<Recipe>> {
  const res = await apiGet(`${base_url}/api/recipes/${id}`)
  if (!res.ok) throw new Error('Det oppstod en feil ved henting av oppskriften')
  const json = await res.json()
  return {
    ...json,
    data: json.data || null,
  }
}

// Create a new recipe
export async function createRecipe(
  data: Partial<Recipe> | FormData,
): Promise<SingleApiResponse<Recipe>> {
  const res = await apiPost(`${base_url}/api/recipes`, data)

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    if (res.status === 422 && errorData.errors) {
      throw new ValidationError(errorData.message, errorData.errors)
    }
    throw new Error(
      errorData.message || 'Det oppstod en feil ved oppretting av oppskriften',
    )
  }

  return res.json()
}

// Update existing recipe
export async function updateRecipe<TData>(
  id: string,
  data: TData | FormData,
): Promise<SingleApiResponse<Recipe>> {
  let res: Response

  if (data instanceof FormData) {
    // Use POST with _method for FormData (Laravel method spoofing)
    data.append('_method', 'PUT')
    res = await apiPost(`${base_url}/api/recipes/${id}`, data)
  } else {
    res = await apiPut(`${base_url}/api/recipes/${id}`, data)
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    if (res.status === 422 && errorData.errors) {
      throw new ValidationError(errorData.message, errorData.errors)
    }
    throw new Error(
      errorData.message || 'Det oppstod en feil ved oppdatering av oppskriften',
    )
  }

  return res.json()
}

// Delete an existing recipe
export async function deleteRecipe(
  id: string,
): Promise<SingleApiResponse<Recipe>> {
  const res = await apiDelete(`${base_url}/api/recipes/${id}`)

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(
      errorData.message || 'Det oppstod en feil ved sletting av oppskriften',
    )
  }

  return res.json()
}
