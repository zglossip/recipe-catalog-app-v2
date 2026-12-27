//TODO Create alias
import preview from '../../../../.storybook/preview'

import testRecipes from '@/test/test-recipes'

import InstructionsCard from './InstructionsCard'

const meta = preview.meta({
  title: 'Components/Instructions Card',
  component: InstructionsCard,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    instructions: testRecipes[0].instructions
  }
})

export const Default = meta.story()