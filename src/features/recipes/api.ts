import { apiDelete, apiGet, apiPost, apiPut } from "#/lib/api/client";
import type { ApiResponse, SingleApiResponse } from "#/types/laravelResponses";
import type { Recipe } from "./types";

const base_url = import.meta.env.VITE_API_URL;

// Read recipes with pagination, sorting, and search filters
export async function fetchRecipes(): Promise<ApiResponse<Recipe>> {

  const res = await apiGet(`${base_url}/api/recipes`);
  
  if (!res.ok) throw new Error("Error fetching recipes");
  const json = await res.json();
  return {
    ...json,
    data: json.data || []
  };
}

// // Buscar recipes por término de búsqueda
// export async function searchRecipes(
//   searchTerm: string
// ): Promise<PaginatedResponse<Recipe>> {
//   const res = await apiGet(`${base_url}/recipes/buscar?q=${encodeURIComponent(searchTerm)}`);
//   if (!res.ok) throw new Error("Error al buscar recipes");
//   const json = await res.json();
//   return {
//     ...json,
//     data: json.data?.map(transformClienteResponse) || []
//   };
// }

// // Leer un cliente por ID
// export async function fetchCliente(id: string): Promise<SingleApiResponse<Cliente>> {
//   const res = await apiGet(`${base_url}/clientes/${id}`);
//   if (!res.ok) throw new Error("Error al obtener cliente");
//   const json = await res.json();
//   return {
//     ...json,
//     data: json.data ? transformClienteResponse(json.data) : null
//   };
// }

// Create a new recipe
export async function createRecipe(
  data: Partial<Recipe> | FormData
): Promise<SingleApiResponse<Recipe>> {
  const res = await apiPost(`${base_url}/api/recipes`, data);

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    if (res.status === 422 && errorData.errors) {
      throw new Error(errorData.message || "Error creating the recipe");
    }
    throw new Error(errorData.message || "Error creating the recipe");
  }

  return res.json();
}

// Update existing recipe 
export async function updateRecipe<TData>(
  id: string,
  data: TData | FormData
): Promise<SingleApiResponse<Recipe>> {
  let res: Response;

  if (data instanceof FormData) {
    // Use POST with _method for FormData (Laravel method spoofing)
    data.append("_method", "PUT");
    res = await apiPost(`${base_url}/api/recipes/${id}`, data);
  } else {
    res = await apiPut(`${base_url}/api/recipes/${id}`, data);
  }

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    if (res.status === 422 && errorData.errors) {
      throw new Error(errorData.message || "Error updating the recipe");
    }
    throw new Error(errorData.message || "Error updating the recipe");
  }

  return res.json();
}

// Delete an existing recipe
export async function deleteRecipe(id: string): Promise<SingleApiResponse<Recipe>> {
  const res = await apiDelete(`${base_url}/api/recipes/${id}`);

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Error deleting the recipe");
  }

  return res.json();
}