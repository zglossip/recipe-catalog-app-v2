'use client';

import './baseCard.css'

import BaseButton from "@/app/ui/wrappers/base-button/BaseButton"

export interface BaseCardProps extends React.PropsWithChildren {
  size?: 'sm' | 'md' | 'lg';
  title?: string;
  confirmText?: string
  cancelText?: string
  onConfirm?: () => void
  onCancel?: () => void
}

function Title({ title }: { title?: string }) {
  if (!title) return;

  return <p className="rc-card-title">{title}</p>
}

function CancelButton({ cancelText, onCancel, className }: { cancelText: string; onCancel?: () => void; className: string; }) {
  if (!onCancel) return;

  return <BaseButton
    className={className}
    label={cancelText}
    variant="secondary"
    onClick={onCancel} />
}

function ConfirmButton({ confirmText, onConfirm, className }: { confirmText: string; onConfirm?: () => void; className: string; }) {
  if (!onConfirm) return;

  return <BaseButton
    className={className}
    label={confirmText}
    onClick={onConfirm} />
}

export default function BaseCard({
  size = 'md',
  title,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  children
}: BaseCardProps) {
  return (
    <div className={`rc-card rc-card--size-${size}`}>
      <Title title={title} />
      <div className={`rc-card-body rc-card-body--size-${size}`}>
        {children}
      </div>
      <div className="rc-card-footer">
        <CancelButton className="rc-card-footer-element" cancelText={cancelText} onCancel={onCancel} />
        <ConfirmButton className="rc-card-footer-element" confirmText={confirmText} onConfirm={onConfirm} />
      </div>
    </div>
  )
}