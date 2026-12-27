import { Recipe } from "@/app/lib/definitions"

const allRecipes: Recipe[] = [
  {
    id: 100,
    created: new Date(2021, 0, 1),
    name: 'Fried Rice',
    subRecipes: [
      {
        id: 101,
        created: new Date(2021, 0, 1),
        name: 'Fried Rice Seasoning',
        subRecipes: [],
        instructions: [
          'Put ingredients in a small bowl',
          'Mix until everything is dissolved',
          'Let sit for 1 minute'
        ],
        ingredients: [
          {
            amount: 1,
            uom: 'Tbs',
            name: 'Light Soy Sauce',
          },
          {
            amount: 1,
            uom: 'Tbs',
            name: 'Dark Soy Sauce',
            note: 'Seasoned allowed',
          },
          {
            amount: 1,
            uom: 'tsp',
            name: 'Oyster Sauce',
          },
          {
            amount: 1,
            uom: 'pinch',
            name: 'MSG',
          }
        ],
        source: 'Myself',
        tags: ['fav']
      }
    ],
    instructions: [
      'Heat up wok until smoking',
      'Add oil',
      'Stir fry chicken until cooked through',
      'Add vegetables and stir fry until cooked',
      'Add egg and cook until about 2/3 cooked through',
      'Add rice, and stir fry everything',
      'Add seasoning sauce and stir fry until done'
    ],
    ingredients: [
      {
        amount: 1,
        uom: 'Cup',
        name: 'Cooked rice',
        note: 'Day old',
      },
      {
        amount: 1,
        name: 'Chicken breast'
      },
      {
        name: 'Seasoning Sauce',
        recipeId: 101
      }
    ],
    source: 'Myself',
    tags: ['fav', 'test']
  },
  {
    id: 101,
    created: new Date(2021, 0, 1),
    name: 'Fried Rice Seasoning',
    subRecipes: [],
    instructions: [
      'Put ingredients in a small bowl',
      'Mix until everything is dissolved',
      'Let sit for 1 minute'
    ],
    ingredients: [
      {
        amount: 1,
        uom: 'Tbs',
        name: 'Light Soy Sauce',
      },
      {
        amount: 1,
        uom: 'Tbs',
        name: 'Dark Soy Sauce',
        note: 'Seasoned allowed',
      },
      {
        amount: 1,
        uom: 'tsp',
        name: 'Oyster Sauce',
      },
      {
        amount: 1,
        uom: 'pinch',
        name: 'MSG',
      }
    ],
    source: 'Myself',
    tags: ['fav']
  },
  {
    id: 102,
    created: new Date(2026, 6, 6),
    name: 'Mug Cookie',
    subRecipes: [],
    instructions: [
      'Mix all ingredients in a mug',
      'Microwave at 80% power for 1:30',
      'Let cool for 2 minutes'
    ],
    ingredients: [
      {
        amount: 2,
        uom: 'Tsb',
        name: 'Unsalted butter'
      },
      {
        amount: 2,
        uom: 'Tsb',
        name: 'Flour'
      },
      {
        amount: 3,
        uom: 'Tsb',
        name: 'Brown sugar'
      },
      {
        amount: 2,
        uom: 'Tsb',
        name: 'Chocolate Chips'
      },
      {
        name: 'Egg yolk'
      }
    ],
    tags: []
  }
]

export default allRecipes;
// function generateIngredient(opt: Partial<Ingredient>): Ingredient {
//   return {
//     amount: .25,
//     uom: 'Tsp',
//     name: 'Salt',
//     note: 'Kosher',
//     recipeId: undefined,
//     ...opt
//   }
// }