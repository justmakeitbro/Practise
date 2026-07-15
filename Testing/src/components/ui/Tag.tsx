interface TagProps {
  label: string
  size?: 'sm' | 'md'
}

export default function Tag({ label, size = 'sm' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-accent-blue/10 text-accent-blue border border-accent-blue/20 font-medium ${
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      }`}
    >
      {label}
    </span>
  )
}
