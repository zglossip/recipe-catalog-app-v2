'use client';

import './baseButton.css'

export interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  label: string;
  onClick?: () => void;
  className?: string
}

export default function BaseButton({
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: BaseButtonProps) {
  return (
    <button
      className={`rc-button rc-button--${variant} rc-button--size-${size} ` + className}
      onClick={props.onClick}
    >
      {props.label}
    </button>
  )
}