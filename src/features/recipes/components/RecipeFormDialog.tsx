import { useAppForm } from '@/hooks/form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import type { Recipe } from '../types'
import { useCreateRecipe, useUpdateRecipe } from '../hooks/data-fetching'
import {
  DialogHeader,
  DialogTitle,
  DialogContent,
  DialogFooter,
} from '#/components/ui/dialog'
import { revalidateLogic } from '@tanstack/react-form'
import { useRouteContext } from '@tanstack/react-router'

// Zod schema for recipe validation
const recipeSchema = z.object({
  title: z.string().min(1, 'Gi oppskrifta en tittel'),
  author: z.string().min(1, 'Oppgi en forfatter'),
  prep_time: z.string().min(1, 'Oppgi en tilberedningstid'),
  portions: z.string().min(1, 'Oppgi et antall porsjoner'),
  ingredients: z.string().min(10, 'Oppgi noen ingredienser, minst 10 tegn'),
  instructions: z.string().min(10, 'Oppgi en fremgangsmåte, minst 10 tegn'),
  description: z.string(),
  image: z.string(),
  video: z.string(),
})

type Props = {
  setEditingId: (id: string | null) => void
  onToggleForm: () => void
  initialValues?: Recipe
}
const RecipeFormDialog = ({
  setEditingId,
  onToggleForm,
  initialValues,
}: Props) => {
  const createRecipe = useCreateRecipe()
  const updateRecipe = useUpdateRecipe()

  const { user } = useRouteContext({ from: '__root__' })

  const id = initialValues?.id || null

  console.log(initialValues)

  // Recipe Form
  const recipeForm = useAppForm({
    defaultValues: initialValues || {
      title: '',
      author: user?.name || '',
      prep_time: '',
      portions: '',
      ingredients: '',
      instructions: '',
      description: '',
      image: '',
      video: '',
    },
    validationLogic: revalidateLogic({
      modeAfterSubmission: 'change',
    }),
    validators: {
      onDynamic: recipeSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        const validated = recipeSchema.parse(value)

        if (id) {
          updateRecipe.mutate({ id, data: validated })
          setEditingId(null)
        } else {
          createRecipe.mutate(validated)
        }

        recipeForm.reset()
        onToggleForm()
      } catch (e) {
        console.error('Validation error:', e)
      }
    },
  })

  return (
    <DialogContent className="w-full sm:max-w-xl max-h-[90dvh] flex flex-col gap-6 @container">
      <DialogHeader>
        <DialogTitle>{id ? 'Rediger oppskrift' : 'Ny oppskrift'}</DialogTitle>
      </DialogHeader>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          recipeForm.handleSubmit()
        }}
        className="space-y-6 overflow-y-auto"
      >
        <div className="grid @md:grid-cols-2 gap-6">
          {/* Title Field */}
          <recipeForm.AppField name="title">
            {(field) => (
              <field.Input
                label="Navn på oppskrift"
                placeholder="F.eks. Bestemors eplekake"
              />
            )}
          </recipeForm.AppField>

          {/* Author Field */}
          <recipeForm.AppField name="author">
            {(field) => (
              <field.Input label="Oppskriftsforfatter" placeholder="Navn" />
            )}
          </recipeForm.AppField>

          {/* Cook Time Field */}
          <recipeForm.AppField name="prep_time">
            {(field) => (
              <field.Input
                label="Tilberedningstid"
                placeholder="F.eks. 60 min"
              />
            )}
          </recipeForm.AppField>

          {/* Servings Field */}
          <recipeForm.AppField name="portions">
            {(field) => (
              <field.Input label="Porsjoner" placeholder="F.eks. 6-8" />
            )}
          </recipeForm.AppField>

          {/* Ingredients Field */}
          <div className="col-span-2">
            <recipeForm.AppField name="ingredients">
              {(field) => (
                <field.TextArea
                  label="Ingredienser"
                  placeholder="Skriv hver ingrediens på en ny linje..."
                />
              )}
            </recipeForm.AppField>
          </div>

          {/* Instructions Field */}
          <div className="col-span-2">
            <recipeForm.AppField name="instructions">
              {(field) => (
                <field.TextArea
                  label="Fremgangsmåte"
                  placeholder="Beskriv fremgangsmåten steg for steg..."
                />
              )}
            </recipeForm.AppField>
          </div>

          {/* Description / History Field (Optional) */}
          <div className="col-span-2">
            <recipeForm.AppField name="description">
              {(field) => (
                <field.TextArea
                  label="Historie (valgfritt)"
                  rows={4}
                  placeholder="Del historien bak oppskriften..."
                />
              )}
            </recipeForm.AppField>
          </div>

          {/* Image Field */}
          <recipeForm.AppField name="image">
            {(field) => <field.Input type="file" label="Bilde" />}
          </recipeForm.AppField>

          {/* Video Field */}
          <recipeForm.AppField name="video">
            {(field) => <field.Input type="file" label="Video" />}
          </recipeForm.AppField>
        </div>

        <DialogFooter className="flex gap-3">
          <Button type="submit">{id ? 'Oppdater' : 'Publiser'}</Button>
          <Button
            type="button"
            onClick={() => {
              onToggleForm()
              setEditingId(null)
              recipeForm.reset()
            }}
            variant="secondary"
          >
            Avbryt
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  )
}

export default RecipeFormDialog
