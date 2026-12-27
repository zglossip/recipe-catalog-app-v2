import { Ingredient } from "@/app/lib/definitions";
import formatIngredient from "@/app/lib/formatIngredient";
import BaseCard from "@/app/ui/wrappers/base-card/BaseCard";

export interface IngredientsCardProps {
  ingredients: Ingredient[]
}

function IngredientNote({ note }: { note?: string }) {
  if (!note) return;

  return <li style={{ fontStyle: "italic", textIndent: "1rem" }}>{note}</li>
}

function IngredientListElements({ ingredients }: { ingredients: Ingredient[] }) {
  return ingredients.map(i => (
    <li>
      <ul>
        <li>{formatIngredient(i)}</li>
        <IngredientNote note={i.note} />
      </ul>
    </li>
  ))
}

export default function IngredientsCard({ ingredients }: IngredientsCardProps) {
  return (
    <BaseCard title="Ingredients">
      <ul>
        <IngredientListElements ingredients={ingredients} />
      </ul>
    </BaseCard>
  )
}