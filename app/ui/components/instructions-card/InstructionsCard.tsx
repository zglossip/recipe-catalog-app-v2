import BaseCard from "@/app/ui/wrappers/base-card/BaseCard"

export interface InstructionsCardProps {
  instructions: string[]
}

function InstructionsList({ instructions }: { instructions: string[] }) {
  return instructions.map((i, p) => (
    <li className="rc-list-element">{(p + 1) + ". " + i}</li>
  ))
}

export default function InstructionsCard({ instructions }: InstructionsCardProps) {
  return (
    <BaseCard title="Instructions">
      <ol className="rc-list">
        <InstructionsList instructions={instructions} />
      </ol>
    </BaseCard>
  )
}