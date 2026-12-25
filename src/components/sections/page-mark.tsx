export function PageMark({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={compact ? "page-mark-clip page-mark-clip-compact" : "page-mark-clip"}
      aria-hidden="true"
    />
  )
}
