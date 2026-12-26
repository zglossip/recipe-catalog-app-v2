import './baseButton.css'

export interface BaseButtonProps {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  label: string;
  onClick?: () => void;
}

export default function BaseButton({
  variant = 'primary',
  size = 'md',
  label,
  ...props
}: BaseButtonProps) {
  return (
    <button className={`rc-button--${variant} rc-button--size-${size}`}>
      {label}
    </button>
  )
}