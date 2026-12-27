import { Ingredient } from "./definitions";

export default function formatIngredient(ingredient: Ingredient): string {
  if (!ingredient.amount) return ingredient.name

  if (!ingredient.uom) return ingredient.amount + " " + ingredient.name

  return ingredient.amount + " " + ingredient.uom + " " + ingredient.name;
}