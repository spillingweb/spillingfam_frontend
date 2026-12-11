import { Button } from '#/components/ui/button'
import { Card, CardContent } from '#/components/ui/card'
import { Heading } from '#/components/ui/heading'
import { ChefHat, Clock, Edit2, Trash2, Users } from 'lucide-react'
import type { Recipe } from '../types'
import { useDeleteRecipe } from '../hooks/data-fetching'
import { DialogTrigger } from '#/components/ui/dialog'

type Props = {
  recipe: Recipe
  handleEdit: (recipe: any) => void
}

const RecipeItem = ({ recipe, handleEdit }: Props) => {
  const deleteRecipe = useDeleteRecipe()

  const handleDeleteRecipe = (id: string) => {
    if (confirm('Er du sikker på at du vil slette denne oppskriften?')) {
      deleteRecipe.mutate(id)
    }
  }

  return (
    <article>
      <Card className="border-b-4 border-chart-5 hover:shadow-lg transition-all">
        <CardContent className="pt-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <ChefHat className="w-6 h-6 text-primary" />
                <Heading level="h3">{recipe.title}</Heading>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4 uppercase tracking-wide">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {recipe.prep_time}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4" />
                  {recipe.portions} porsjoner
                </span>
                {/* <span>av {recipe.author}</span> */}
              </div>
            </div>
            <div className="flex gap-2">
              <DialogTrigger asChild>
                <Button
                  onClick={() => handleEdit(recipe)}
                  variant="ghost"
                  size="icon-sm"
                  title="Rediger oppskrift"
                >
                  <Edit2 className="w-5 h-5" />
                </Button>
              </DialogTrigger>
              <Button
                onClick={() => handleDeleteRecipe(recipe.id)}
                variant="ghost"
                size="icon-sm"
                title="Slett oppskrift"
              >
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {recipe.description && (
            <div className="bg-chart-5/20 p-4 mb-4 border-l-4 border-chart-5">
              <p className="text-sm text-card-foreground italic">
                {recipe.description}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-2 uppercase tracking-wide text-sm">
                Ingredienser:
              </h4>
              <div className="text-sm text-card-foreground whitespace-pre-line bg-muted p-3 border-l-2 border">
                {recipe.ingredients}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-2 uppercase tracking-wide text-sm">
                Fremgangsmåte:
              </h4>
              <div className="text-sm text-card-foreground whitespace-pre-line bg-muted p-3 border-l-2 border">
                {recipe.instructions}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </article>
  )
}
export default RecipeItem
