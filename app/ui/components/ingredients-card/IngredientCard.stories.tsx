//TODO Create alias
import preview from '../../../../.storybook/preview'

import testRecipes from '@/test/test-recipes'

import IngredientsCard from './IngredientsCard'

const meta = preview.meta({
  title: 'Components/Ingredients Card',
  component: IngredientsCard,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    ingredients: testRecipes[0].ingredients
  }
})

export const Default = meta.story()