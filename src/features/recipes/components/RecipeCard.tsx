import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import type { Recipe } from '../types'
import { Badge } from '#/components/ui/badge'
import { Link, useNavigate } from '@tanstack/react-router'
import { useProtectedImage } from '../hooks/useProtectedImage'
import { Separator } from '#/components/ui/separator'
import { ArrowRight } from 'lucide-react'

type Props = {
  recipe: Recipe
}

const RecipeCard = ({ recipe }: Props) => {
  const navigate = useNavigate()

  const displayImageUrl = useProtectedImage(
    recipe.display_image ? `/api/recipes/${recipe.id}/display-image` : null,
  )

  return (
    <article>
      <Card
        className="border-b-4 border-chart-5 hover:shadow-lg transition-all group pt-0! cursor-pointer"
        size="sm"
        onClick={() =>
          navigate({
            to: `/oppskrifter/$oppskriftId`,
            params: { oppskriftId: recipe.id },
          })
        }
      >
        {displayImageUrl && (
          <div className="w-full h-48 overflow-hidden">
            <img
              src={displayImageUrl}
              alt={recipe.title}
              className="object-cover mb-4 group-hover:scale-101 transition-all"
            />
          </div>
        )}
        <CardHeader>
          <div className="flex gap-3 items-center">
            <Badge>{recipe.category}</Badge>
            <p>{recipe.prep_time}</p>
          </div>
          <CardTitle>{recipe.title}</CardTitle>
          <CardDescription>{recipe.description}</CardDescription>
        </CardHeader>
        <Separator />

        <CardFooter className="flex justify-between items-center">
          <Link
            to={`/oppskrifter/$oppskriftId`}
            params={{ oppskriftId: recipe.id }}
            aria-label={`Se oppskrift for ${recipe.title}`}
          >
            <p className="text-sm text-muted-foreground group-hover:underline underline-offset-4">
              Se oppskrift
            </p>
          </Link>
          <ArrowRight className="group-hover:translate-x-1 transition-all" />
        </CardFooter>
      </Card>
    </article>
  )
}
export default RecipeCard
