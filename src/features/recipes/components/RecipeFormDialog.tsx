import { useAppForm } from '@/hooks/form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import type { Recipe, RecipeFormValues } from '../types'
import { useCreateRecipe, useUpdateRecipe } from '../hooks/data-fetching'
import {
  DialogHeader,
  DialogTitle,
  DialogContent,
  DialogFooter,
} from '#/components/ui/dialog'
import { revalidateLogic } from '@tanstack/react-form'
import { handleApiError } from '#/lib/api/errors'

// Zod schema for recipe validation
const recipeSchema = z.object({
  title: z.string().min(1, 'Gi oppskrifta en tittel'),
  prep_time: z.string().min(1, 'Oppgi en tilberedningstid'),
  portions: z.string().min(1, 'Oppgi et antall porsjoner'),
  category: z.string().min(1, 'Oppgi en kategori'),
  ingredients: z.string().min(10, 'Oppgi noen ingredienser, minst 10 tegn'),
  instructions: z.string().min(10, 'Oppgi en fremgangsmåte, minst 10 tegn'),
  description: z.string(),
  display_image: z
    .custom<FileList | null>(
      (value) =>
        value === null ||
        (typeof FileList !== 'undefined' && value instanceof FileList),
      'Ugyldig bildefil',
    )
    .nullable(),

  // video: z.string(),
})

type Props = {
  onToggleForm: () => void
  initialValues?: Recipe
}
const RecipeFormDialog = ({ onToggleForm, initialValues }: Props) => {
  const createRecipe = useCreateRecipe()
  const updateRecipe = useUpdateRecipe()

  const id = initialValues?.id || null

  const defaultValues: RecipeFormValues = {
    title: initialValues?.title || '',
    prep_time: initialValues?.prep_time || '',
    portions: initialValues?.portions || '',
    category: initialValues?.category || '',
    ingredients: initialValues?.ingredients || '',
    instructions: initialValues?.instructions || '',
    description: initialValues?.description || '',
    display_image: null,
    // video: '',
  }

  const handleSuccess = () => {
    onToggleForm()
    recipeForm.reset()
  }

  // Recipe Form
  const recipeForm = useAppForm({
    defaultValues,
    validationLogic: revalidateLogic({
      modeAfterSubmission: 'change',
    }),
    validators: {
      onDynamic: recipeSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        const validated = recipeSchema.parse(value)
        const formData = new FormData()

        formData.append('title', validated.title)
        formData.append('prep_time', validated.prep_time)
        formData.append('portions', validated.portions)
        formData.append('category', validated.category)
        formData.append('ingredients', validated.ingredients)
        formData.append('instructions', validated.instructions)
        formData.append('description', validated.description)

        if (validated.display_image) {
          formData.append('display_image', validated.display_image[0])
        }

        if (id) {
          await updateRecipe.mutateAsync(
            { id, data: formData },
            { onSuccess: handleSuccess },
          )
        } else {
          await createRecipe.mutateAsync(formData, {
            onSuccess: handleSuccess,
          })
        }
      } catch (error) {
        handleApiError(error, {
          form: recipeForm,
          defaultMessage: id
            ? 'Feil ved oppdatering av oppskriften.'
            : 'Feil ved oppretting av oppskriften.',
        })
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

          {/* Category Field */}
          <recipeForm.AppField name="category">
            {(field) => (
              <field.Select
              label="Kategori"
                options={[
                  'Dessert',
                  'Bakst',
                  'Middag',
                  'Tilbehør',
                  'Drikke',
                ].map((cat) => ({ value: cat, label: cat }))}
              />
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
          <recipeForm.AppField name="display_image">
            {(field) => <field.FileInput label="Bilde" accept="image/*" />}
          </recipeForm.AppField>

          {/* Video Field */}
          {/* <recipeForm.AppField name="video">
            {(field) => <field.Input type="file" label="Video" />}
          </recipeForm.AppField> */}
        </div>

        <DialogFooter className="flex gap-3">
          <Button type="submit">{id ? 'Oppdater' : 'Publiser'}</Button>
          <Button
            type="button"
            onClick={() => {
              onToggleForm()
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
