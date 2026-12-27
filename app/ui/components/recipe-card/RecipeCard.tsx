import { Ingredient, Recipe } from "@/app/lib/definitions";
import formatIngredient from "@/app/lib/formatIngredient";
import BaseCard from "@/app/ui/wrappers/base-card/BaseCard";

import './recipeCard.css'

export interface RecipeCardProps {
  recipe: Recipe;
  full?: boolean;
}

function Tags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return;

  return <li><strong>Tags:</strong> {tags.reduce((a, b) => a ? a + ", " + b : b, "")}</li>
}

function Source({ source }: { source?: string }) {
  if (!source) return;

  return <li><strong>Source:</strong> {source}</li>
}

function IngredientList({ ingredients }: { ingredients: Ingredient[] }) {
  return ingredients.map(i => (
    <li>{formatIngredient(i)}</li>
  ))
}

function IngredientContainer({ full, ingredients }: { full: boolean, ingredients: Ingredient[] }) {
  if (!full || ingredients.length === 0) return;

  return (
    <div>
      <hr className="rc-divider" />
      <ul>
        <li><strong>Ingredients:</strong></li>
        <IngredientList ingredients={ingredients} />
      </ul>
    </div>
  )
}

function InstructionList({ instructions }: { instructions: string[] }) {
  return instructions.map((i, x) => (
    <li>{x + 1}. {i}</li>
  ))
}

function InstructionContainer({ full, instructions }: { full: boolean, instructions: string[] }) {
  if (!full || instructions.length === 0) return;

  return (
    <div>
      <hr className="rc-divider" />
      <ul>
        <li><strong>Instructions:</strong></li>
        <InstructionList instructions={instructions} />
      </ul>
    </div>
  )
}

export default function RecipeCard({ recipe, full = false }: RecipeCardProps) {
  return (
    <BaseCard title={recipe.name + " (ID: " + recipe.id + ")"}>
      <ul>
        <li><strong>Name:</strong> {recipe.name}</li>
        <li><strong>Created:</strong> {recipe.created.toLocaleDateString()}</li>
        <Tags tags={recipe.tags} />
        <Source source={recipe.source} />
      </ul>
      <IngredientContainer full={full} ingredients={recipe.ingredients} />
      <InstructionContainer full={full} instructions={recipe.instructions} />
    </BaseCard>
  )
}