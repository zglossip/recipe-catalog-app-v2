//TODO Create alias
import preview from '../../../../.storybook/preview'

import testRecipes from '@/test/test-recipes'

import RecipeCard from './RecipeCard'

const meta = preview.meta({
  title: 'Components/Recipe Card',
  component: RecipeCard,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    recipe: testRecipes[0]
  }
})

export const Default = meta.story()

export const Full = meta.story({
  args: {
    full: true
  }
})