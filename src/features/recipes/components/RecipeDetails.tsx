import { Heading } from '#/components/ui/heading'
import { Link } from '@tanstack/react-router'
import type { Recipe } from '../types'
import { ArrowLeft, Pencil, Trash } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { useProtectedImage } from '../hooks/useProtectedImage'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { useState } from 'react'
import { Checkbox } from '#/components/ui/checkbox'
import { Field, FieldLabel } from '#/components/ui/field'
import { Button } from '#/components/ui/button'

const RecipeDetails = ({ recipe }: { recipe: Recipe }) => {
  const [checked, setChecked] = useState<{ key: number; value: boolean }[]>([])

  const isChecked = (index: number) =>
    checked.some((item) => item.key === index && item.value)

  const onCheckedChange = (index: number, value: boolean) => {
    setChecked((prev) => {
      const existing = prev.find((item) => item.key === index)
      if (existing) {
        return prev.map((item) =>
          item.key === index ? { ...item, value } : item,
        )
      }
      return [...prev, { key: index, value }]
    })
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString()
  }

  const displayImageUrl = useProtectedImage(
    recipe.display_image ? `/api/recipes/${recipe.id}/display-image` : null,
  )

  return (
    <div className="flex flex-col gap-4">
      <Link
        to="/oppskrifter"
        className="flex items-center py-3 sm:py-6 text-sm group"
      >
        <ArrowLeft
          className="inline-block mr-2 group-hover:-translate-x-1 transition-transform"
          size={16}
        />{' '}
        Tilbake til oppskrifter
      </Link>
      <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-6">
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
          </div>

          <p className="prose text-foreground">{recipe.description}</p>

          {/* Display image on small screens */}
          {displayImageUrl && (
            <img
              src={displayImageUrl}
              alt={recipe.title}
              className="w-full h-auto md:hidden"
            />
          )}

          {/* Ingredients */}
          <Card className="sticky top-28">
            <CardHeader>
              <CardTitle>Ingredienser</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-2 text-base">
                {recipe.ingredients.split('\n').map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-10">
          {displayImageUrl && (
            <img
              src={displayImageUrl}
              alt={recipe.title}
              className="w-full h-auto hidden md:block"
            />
          )}

          {/* Instructions */}
          <div className="prose text-foreground flex flex-col">
            <Heading level="h3">Slik gjør du</Heading>
            <div className="flex flex-col gap-3">
              {recipe.instructions.split('\n').map((step, index) => (
                <Field
                  key={index}
                  orientation="horizontal"
                  className="items-baseline gap-3"
                >
                  <Checkbox
                    id={`step-${index}`}
                    checked={isChecked(index)}
                    onCheckedChange={(value) =>
                      onCheckedChange(index, value as boolean)
                    }
                    aria-label={`Step ${index + 1} done`}
                    className=""
                  />
                  <FieldLabel className="text-base!" htmlFor={`step-${index}`}>
                    {step}
                  </FieldLabel>
                </Field>
              ))}
            </div>
          </div>

          {/* Edit and delete button */}
          <div className="flex gap-2 w-full justify-end">
            <Button variant="outline">
              <Pencil />
              Rediger oppskrift
            </Button>
            <Button variant="destructive">
              <Trash /> Slett oppskrift
            </Button>
          </div>
        </div>

        {/* Comments section */}
        <div className="flex flex-col gap-4">
          <Heading level="h3">Kommentarer</Heading>
          {/* Render comments here */}
        </div>
      </div>
    </div>
  )
}

export default RecipeDetails
