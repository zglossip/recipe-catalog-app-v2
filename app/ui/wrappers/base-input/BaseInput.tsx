'use client';

import './baseInput.css'

export interface BaseInputProps {
  value?: string;
  label?: string;
  onInput: (v: string) => void;
}

const id = crypto.randomUUID()

function Label({ label }: { label?: string }) {
  if (!label) return;
  return <label htmlFor={`rc-input-${id}`}>{label}</label>
}

export default function BaseInput({ value, label, onInput }: BaseInputProps) {
  return (
    <div className="rc-input-container">
      <Label label={label} />
      <input name={`rc-input-${id}`} className="rc-input" type="text" value={value} onInput={e => onInput(e.currentTarget.value)} />
    </div>
  )
}