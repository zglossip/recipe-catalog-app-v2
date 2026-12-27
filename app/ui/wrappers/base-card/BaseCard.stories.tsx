//TODO Create alias
import preview from '../../../../.storybook/preview'

import { fn } from 'storybook/test';

import BaseCard from './BaseCard';

const meta = preview.meta({
  title: 'Wrappers/BaseCard',
  component: BaseCard,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs']
})

export const Small = meta.story({
  args: {
    size: 'sm',
    children: (
      <svg width="200" height="150">
        <rect x="0" y="0" width="200" height="150" stroke="grey" fill="none" stroke-width="3" stroke-dasharray="8, 8" />
        <line x1="0" x2="200" y1="0" y2="150" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
        <line x1="200" x2="0" y1="0" y2="150" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
      </svg>
    ),
  },
})

export const Medium = meta.story({
  args: {
    size: 'md',
    children: (
      <svg width="400" height="300">
        <rect x="0" y="0" width="400" height="300" stroke="grey" fill="none" stroke-width="3" stroke-dasharray="8, 8" />
        <line x1="0" x2="400" y1="0" y2="300" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
        <line x1="400" x2="0" y1="0" y2="300" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
      </svg>
    ),
  },
})

export const Large = meta.story({
  args: {
    size: 'lg', children: (
      <svg width="600" height="450">
        <rect x="0" y="0" width="600" height="450" stroke="grey" fill="none" stroke-width="3" stroke-dasharray="8, 8" />
        <line x1="0" x2="600" y1="0" y2="400" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
        <line x1="600" x2="0" y1="0" y2="400" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
      </svg>
    )
  },
})

export const Buttons = meta.story({
  args: {
    children: (
      <svg width="400" height="300">
        <rect x="0" y="0" width="400" height="300" stroke="grey" fill="none" stroke-width="3" stroke-dasharray="8, 8" />
        <line x1="0" x2="400" y1="0" y2="300" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
        <line x1="400" x2="0" y1="0" y2="300" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
      </svg>
    ),
    onConfirm: fn(),
    onCancel: fn()
  },
})

export const Title = meta.story({
  args: {
    children: (
      <svg width="400" height="300">
        <rect x="0" y="0" width="400" height="300" stroke="grey" fill="none" stroke-width="3" stroke-dasharray="8, 8" />
        <line x1="0" x2="400" y1="0" y2="300" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
        <line x1="400" x2="0" y1="0" y2="300" stroke="grey" stroke-width="1" stroke-dasharray="8, 8" />
      </svg>
    ),
    title: "Test Title"
  }
})