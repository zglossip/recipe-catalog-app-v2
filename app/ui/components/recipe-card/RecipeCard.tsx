'use client';

import { Recipe } from "@/app/lib/definitions";
import BaseCard from "@/app/ui/wrappers/base-card/BaseCard";

export interface RecipeCardProps {
  recipe: Recipe;
}

function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return;

  return <li>Tags: {tags.reduce((a, b) => a ? a + ", " + b : b, "")}</li>
}

function Source({ source }: { source?: string }) {
  if (!source) return;

  return <li>Source: {source}</li>
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <BaseCard title={recipe.name + " (ID: " + recipe.id + ")"}>
      <ul>
        <li>Name: {recipe.name}</li>
        <li>Created: {recipe.created.toLocaleDateString()}</li>
        <Tags tags={recipe.tags} />
        <Source source={recipe.source} />
      </ul>
    </BaseCard>
  )
}