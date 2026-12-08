import { useAppForm } from '@/hooks/form'
import { z } from 'zod'
import { useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { Recipe } from '../types'
import { useCreateRecipe, useUpdateRecipe } from '../hooks/data-fetching'

// Zod schema for recipe validation
const recipeSchema = z.object({
  title: z.string().min(1, 'Tittel er påkrevd'),
  author: z.string().min(1, 'Forfatter er påkrevd'),
  prep_time: z.string().min(1, 'Tilberedningstid er påkrevd'),
  portions: z.string().min(1, 'Porsjoner er påkrevd'),
  ingredients: z.string().min(10, 'Ingredienser er påkrevd'),
  instructions: z.string().min(10, 'Fremgangsmåte er påkrevd'),
  description: z.string().optional(),
})

type Props = {
  editingId: string | null
  setEditingId: (id: string | null) => void
  recipes: Recipe[]
  setShowForm: (show: boolean) => void
}
const NewRecipeForm = ({
  editingId,
  setEditingId,
  recipes,
  setShowForm,
}: Props) => {
  const createRecipe = useCreateRecipe()
  const updateRecipe = useUpdateRecipe()

  // Recipe Form
  const recipeForm = useAppForm({
    defaultValues: {
      title: '',
      author: '',
      prep_time: '',
      portions: '',
      ingredients: '',
      instructions: '',
      description: '',
    },
    onSubmit: async ({ value }) => {
      try {
        const validated = recipeSchema.parse(value)

        if (editingId) {
          updateRecipe.mutate({ id: editingId, data: validated })
          setEditingId(null)
        } else {
          createRecipe.mutate(validated)
        }

        recipeForm.reset()
        setShowForm(false)
      } catch (e) {
        console.error('Validation error:', e)
      }
    },
  })

  // Update form when editing
  useEffect(() => {
    if (editingId) {
      const recipe = recipes.find((r) => r.id === editingId)
      if (recipe) {
        recipeForm.setFieldValue('title', recipe.title)
        recipeForm.setFieldValue('author', recipe.author)
        recipeForm.setFieldValue('prep_time', recipe.prep_time)
        recipeForm.setFieldValue('portions', recipe.portions)
        recipeForm.setFieldValue('ingredients', recipe.ingredients)
        recipeForm.setFieldValue('instructions', recipe.instructions)
        recipeForm.setFieldValue('description', recipe.description || '')
      }
    }
  }, [editingId])

  return (
    <Card className="border-l-8 border-primary mb-8">
      <CardHeader>
        <CardTitle className="uppercase tracking-wide">
          {editingId ? 'Rediger oppskrift' : 'Ny oppskrift'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            recipeForm.handleSubmit()
          }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title Field */}
            <recipeForm.AppField
              name="title"
              validators={{
                onChange: ({ value }) => {
                  if (!value) return 'Tittel er påkrevd'
                  return undefined
                },
              }}
            >
              {(field) => (
                <field.Input
                  label="Navn på oppskrift"
                  placeholder="F.eks. Bestemors eplekake"
                />
              )}
            </recipeForm.AppField>

            {/* Author Field */}
            <recipeForm.AppField
              name="author"
              validators={{
                onChange: ({ value }) => {
                  if (!value) return 'Forfatter er påkrevd'
                  return undefined
                },
              }}
            >
              {(field) => (
                <field.Input label="Oppskriftsforfatter" placeholder="Navn" />
              )}
            </recipeForm.AppField>

            {/* Cook Time Field */}
            <recipeForm.AppField
              name="prep_time"
              validators={{
                onChange: ({ value }) => {
                  if (!value) return 'Tilberedningstid er påkrevd'
                  return undefined
                },
              }}
            >
              {(field) => (
                <field.Input
                  label="Tilberedningstid"
                  placeholder="F.eks. 60 min"
                />
              )}
            </recipeForm.AppField>

            {/* Servings Field */}
            <recipeForm.AppField
              name="portions"
              validators={{
                onChange: ({ value }) => {
                  if (!value) return 'Porsjoner er påkrevd'
                  return undefined
                },
              }}
            >
              {(field) => (
                <field.Input label="Porsjoner" placeholder="F.eks. 6-8" />
              )}
            </recipeForm.AppField>
          </div>

          {/* Ingredients Field */}
          <recipeForm.AppField
            name="ingredients"
            validators={{
              onChange: ({ value }) => {
                if (!value) return 'Ingredienser er påkrevd'
                if (value.length < 10)
                  return 'Ingredienser må være minst 10 tegn'
                return undefined
              },
            }}
          >
            {(field) => (
              <field.TextArea
                label="Ingredienser"
                rows={6}
                placeholder="Skriv hver ingrediens på en ny linje..."
              />
            )}
          </recipeForm.AppField>

          {/* Instructions Field */}
          <recipeForm.AppField
            name="instructions"
            validators={{
              onChange: ({ value }) => {
                if (!value) return 'Fremgangsmåte er påkrevd'
                if (value.length < 10)
                  return 'Fremgangsmåte må være minst 10 tegn'
                return undefined
              },
            }}
          >
            {(field) => (
              <field.TextArea
                label="Fremgangsmåte"
                rows={8}
                placeholder="Beskriv fremgangsmåten steg for steg..."
              />
            )}
          </recipeForm.AppField>

          {/* Description Field (Optional) */}
          <recipeForm.AppField name="description">
            {(field) => (
              <field.TextArea
                label="Beskrivelse (valgfritt)"
                rows={4}
                placeholder="Del historien bak oppskriften..."
              />
            )}
          </recipeForm.AppField>

          <div className="flex gap-3">
            <Button type="submit">{editingId ? 'Oppdater' : 'Publiser'}</Button>
            <Button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditingId(null)
                recipeForm.reset()
              }}
              variant="secondary"
            >
              Avbryt
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default NewRecipeForm
