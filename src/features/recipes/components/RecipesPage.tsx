import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { SearchInput } from '@/components/ui/search-input'
import { Button } from '@/components/ui/button'
import type { Recipe } from '../types'
import type { PaginatedResponse } from '#/types/laravelResponses'
import { Spinner } from '#/components/ui/spinner'
import NewRecipeForm from './NewRecipeForm'
import RecipeItem from './RecipeItem'

type Props = {
  responseData?: PaginatedResponse<Recipe>
  isLoading: boolean
  error: unknown
}

const RecipesPage = ({ responseData, isLoading }: Props) => {
  const recipes = responseData?.data || []

  const [searchQuery, setSearchQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const handleEdit = (recipe: Recipe) => {
    setEditingId(recipe.id)
    setShowForm(true)
  }

  // Filter recipes by search query
  const displayedRecipes = recipes.filter((recipe) => {
    if (!searchQuery) return true
    return (
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.ingredients.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.author.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  return (
    <div className="space-y-8">
      <PageHeader
        title="Familieoppskrifter"
        description="Tradisjonelle oppskrifter bevart gjennom generasjoner"
        action={
          <Button
            onClick={() => {
              setShowForm(!showForm)
              setEditingId(null)
            }}
          >
            <Plus className="w-5 h-5" />
            Legg til ny oppskrift
          </Button>
        }
      />

      <SearchInput
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Søk i oppskrifter..."
      />

      {/* Recipe Form */}
      {showForm && (
        <NewRecipeForm
          editingId={editingId}
          setEditingId={setEditingId}
          recipes={recipes}
          setShowForm={setShowForm}
        />
      )}

      {/* Loading spinner */}
      {isLoading && (
        <div className="col-span-2 text-center py-12">
          <Spinner /> Laster inn oppskrifter...
        </div>
      )}

      {/* Recipes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {displayedRecipes.length === 0 ? (
          <div className="col-span-2 text-center py-12 text-muted-foreground">
            <p>Ingen oppskrifter funnet</p>
          </div>
        ) : (
          displayedRecipes.map((recipe) => (
            <RecipeItem
              key={recipe.id}
              recipe={recipe}
              handleEdit={handleEdit}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default RecipesPage
