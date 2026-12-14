import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { SearchInput } from '@/components/ui/search-input'
import { Button } from '@/components/ui/button'
import type { Recipe } from '../types'
import type { PaginatedResponse } from '#/types/laravelResponses'
import { Spinner } from '#/components/ui/spinner'
import RecipeFormDialog from './RecipeFormDialog'
import RecipeCard from './RecipeCard'
import { Dialog, DialogTrigger } from '#/components/ui/dialog'

type Props = {
  responseData?: PaginatedResponse<Recipe>
  isLoading: boolean
  error: unknown
}

const RecipesPage = ({ responseData, isLoading }: Props) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [showForm, setShowForm] = useState(false)

  const recipes = responseData?.data || []

  const toggleForm = () => {
    if (showForm) {
      setShowForm(!showForm)
    } else {
      setShowForm(true)
    }
  }

  // Filter recipes by search query
  const displayedRecipes = recipes.filter((recipe) => {
    if (!searchQuery) return true
    return (
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.ingredients.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (recipe.category?.toLowerCase().includes(searchQuery.toLowerCase()) ??
        false)
    )
  })

  return (
    <div className="space-y-8">
      <PageHeader
        title="Familieoppskrifter"
        description="Tradisjonelle oppskrifter bevart gjennom generasjoner"
        action={
          <Dialog open={showForm} onOpenChange={toggleForm}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-5 h-5" />
                Legg til ny oppskrift
              </Button>
            </DialogTrigger>
            <RecipeFormDialog onToggleForm={toggleForm} />
          </Dialog>
        }
      />

      <SearchInput
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Søk i oppskrifter..."
      />

      {/* Loading spinner */}
      {isLoading && (
        <div className="col-span-2 text-center py-12 flex flex-col gap-10 justify-center items-center">
          <Spinner className="h-15 w-15" strokeWidth={1} /> Laster inn
          oppskrifter...
        </div>
      )}

      {/* Recipes Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 w-full">
        {!isLoading && displayedRecipes.length === 0 ? (
          <div className="col-span-full text-center py-12 text-muted-foreground">
            <p>Ingen oppskrifter funnet</p>
          </div>
        ) : (
          displayedRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        )}
      </div>
    </div>
  )
}

export default RecipesPage
