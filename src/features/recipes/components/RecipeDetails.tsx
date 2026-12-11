import { Heading } from '#/components/ui/heading'
import { Link } from '@tanstack/react-router'
import type { Recipe } from '../types'
import { ArrowLeft } from 'lucide-react'
import { Badge } from '#/components/ui/badge'

const RecipeDetails = ({ recipe }: { recipe: Recipe }) => {
  const formatDate = (dateString?: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString()
  }

  return (
    <div className="flex flex-col gap-4">
      <Link to="/oppskrifter" className="flex items-center py-3 sm:py-6 text-sm group">
        <ArrowLeft
          className="inline-block mr-2 group-hover:-translate-x-1 transition-transform"
          size={16}
        />{' '}
        Tilbake til oppskrifter
      </Link>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Heading level="h2">{recipe.title}</Heading>
          <div className="flex gap-2">
            <Badge>{recipe.category}</Badge>
            <p>{recipe.prep_time}</p>
          </div>
          <div className="flex gap-2 text-muted-foreground text-sm">
            <p>Lagt inn av {recipe.created_by?.name}</p>
            <p>{formatDate(recipe.created_by?.created_at)}</p>
          </div>
          {recipe.updated_by && (
            <div className="flex gap-2 text-muted-foreground text-sm">
              <p>Oppdatert av {recipe.updated_by}</p>
              <p>{formatDate(recipe.created_by?.updated_at)}</p>
            </div>
          )}
          <p className="prose font-serif text-foreground">{recipe.description}</p>
        </div>
        <div></div>
      </div>
    </div>
  )
}

export default RecipeDetails
