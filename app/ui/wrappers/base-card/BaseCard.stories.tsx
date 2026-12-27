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
    size: 'sm', children: (<div style={{
      backgroundColor: "aqua",
      height: "150px",
      width: "200px"
    }} ></div>)
  },
})

export const Medium = meta.story({
  args: {
    size: 'md', children: (<div style={{
      backgroundColor: "aqua",
      height: "300px",
      width: "400px"
    }}></div>)
  },
})

export const Large = meta.story({
  args: {
    size: 'lg', children: (<div style={{
      backgroundColor: "aqua",
      height: "450px",
      width: "600px"
    }} ></div>)
  },
})

export const Buttons = meta.story({
  args: {
    children: (<div style={{
      backgroundColor: "aqua",
      height: "300px",
      width: "400px"
    }}></div>),
    onConfirm: fn(),
    onCancel: fn()
  },
})