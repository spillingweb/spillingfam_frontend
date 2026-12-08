import { createFileRoute } from '@tanstack/react-router'
import RecipesPage from '#/features/recipes/components/RecipesPage'
import { useRecipes } from '#/features/recipes/hooks/data-fetching';

export const Route = createFileRoute('/oppskrifter/')({
  component: () => {
    const params = Route.useSearch();

    const {data, error, isLoading} = useRecipes(params);

    return <RecipesPage responseData={data} isLoading={isLoading} error={error} />;
  },
})
