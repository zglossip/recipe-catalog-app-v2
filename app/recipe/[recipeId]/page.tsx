import { Suspense } from 'react';

export default function RecipePage({ params }: PageProps<'/recipe/[recipeId]'>) {
  return (
    <article>
      <Suspense fallback={<div>Loading...</div>}>
        {params.then(({ recipeId }) => (
          <div>{recipeId}</div>
        ))}
      </Suspense>
    </article>
  )
}