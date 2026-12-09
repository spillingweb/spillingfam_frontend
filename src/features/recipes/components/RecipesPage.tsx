import { useState } from 'react'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/page-header'
import { SearchInput } from '@/components/ui/search-input'
import { Button } from '@/components/ui/button'
import type { Recipe } from '../types'
import type { PaginatedResponse } from '#/types/laravelResponses'
import { Spinner } from '#/components/ui/spinner'
import RecipeFormDialog from './RecipeFormDialog'
import RecipeItem from './RecipeItem'
import { Dialog, DialogTrigger } from '#/components/ui/dialog'

type Props = {
  responseData?: PaginatedResponse<Recipe>
  isLoading: boolean
  error: unknown
}

const RecipesPage = ({ responseData, isLoading }: Props) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  console.log(editingId)

  const recipes = responseData?.data || []

  const toggleForm = () => {
    if (showForm) {
      setShowForm(!showForm)
      setEditingId(null)
    } else {
      setShowForm(true)
    }
  }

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
      <Dialog open={showForm} onOpenChange={toggleForm}>
        <PageHeader
          title="Familieoppskrifter"
          description="Tradisjonelle oppskrifter bevart gjennom generasjoner"
          action={
            <DialogTrigger asChild>
              <Button
                onClick={() => {
                  setEditingId(null)
                }}
              >
                <Plus className="w-5 h-5" />
                Legg til ny oppskrift
              </Button>
            </DialogTrigger>
          }
        />

        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Søk i oppskrifter..."
        />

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

        {/* Recipe Form */}
        <RecipeFormDialog
          initialValues={
            editingId
              ? recipes.find((r) => r.id === editingId) || undefined
              : undefined
          }
          onToggleForm={toggleForm}
          setEditingId={setEditingId}
        />
      </Dialog>
    </div>
  )
}

export default RecipesPage
