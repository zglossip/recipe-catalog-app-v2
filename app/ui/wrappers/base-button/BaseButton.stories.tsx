//TODO Create alias
import preview from '../../../../.storybook/preview'

import { fn } from 'storybook/test';

import BaseButton from './BaseButton';

const meta = preview.meta({
  title: 'Wrappers/BaseButton',
  component: BaseButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onClick: fn() }
})

export const Primary = meta.story({
  args: {
    variant: 'primary',
    label: 'Button'
  }
})

export const Secondary = meta.story({
  args: {
    variant: 'secondary',
    label: 'Button'
  }
})

export const Danger = meta.story({
  args: {
    variant: 'danger',
    label: 'Button'
  }
})

export const Small = meta.story({
  args: {
    size: 'sm',
    label: 'Button'
  }
})

export const Medium = meta.story({
  args: {
    size: 'md',
    label: 'Button'
  }
})

export const Large = meta.story({
  args: {
    size: 'lg',
    label: 'Button'
  }
})