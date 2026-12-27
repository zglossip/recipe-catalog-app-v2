import { expect, describe, it } from 'vitest';
import formatIngredient from '@/app/lib/formatIngredient';
import { Ingredient } from '@/app/lib/definitions';

describe('formatIngredient', () => {
  it('formats no amount', () => {
    const test: Ingredient = {
      name: 'Fish',
      amount: undefined,
      uom: 'should not display',
      note: 'should not display',
      recipeId: 1000
    }

    const expected = "Fish"

    expect(formatIngredient(test)).toBe(expected)
  })

  it('formats amount, no UOM', () => {
    const test: Ingredient = {
      name: 'Fish',
      amount: 3,
      uom: undefined,
      note: 'should not display',
      recipeId: 1000
    }

    const expected = "3 Fish"

    expect(formatIngredient(test)).toBe(expected)
  })

  it('formats amount, UOM', () => {
    const test: Ingredient = {
      name: 'Ground Fish',
      amount: 3,
      uom: "c.",
      note: 'should not display',
      recipeId: 1000
    }

    const expected = "3 c. Ground Fish"

    expect(formatIngredient(test)).toBe(expected)
  })
})