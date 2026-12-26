export type Ingredient = {
  amount?: number,
  uom?: string,
  name: string,
  note?: string,
  recipeId?: number
}

export type BaseRecipe = {
  name: string,
  subRecipes: Recipe[],
  instructions: string[],
  ingredients: Ingredient[],
  source?: string,
  tags: string[]
}

export type Recipe = BaseRecipe & {
  id: number,
  created: Date
}