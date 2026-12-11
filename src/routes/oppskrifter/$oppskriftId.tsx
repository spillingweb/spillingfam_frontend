import RecipeDetails from '#/features/recipes/components/RecipeDetails'
import { recipeQueryOptions } from '#/features/recipes/hooks/data-fetching'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/oppskrifter/$oppskriftId')({
  component: RouteComponent,
  loader: ({ context: { queryClient }, params: { oppskriftId } }) => {
    return queryClient.query(recipeQueryOptions(oppskriftId))
  },
})

function RouteComponent() {
  const { data } = Route.useLoaderData()

  return <RecipeDetails recipe={data} />
}
