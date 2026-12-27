//TODO Create alias
import preview from '../../../../.storybook/preview'

import { fn } from 'storybook/test';

import BaseInput from './BaseInput';

const meta = preview.meta({
  title: "Wrappers/Input",
  component: BaseInput,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: { onInput: fn() }
})

export const Basic = meta.story();

export const Label = meta.story({
  args: {
    label: "Test Label"
  }
})