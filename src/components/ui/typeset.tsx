import { cn } from "@/lib/utils"

export function Typeset({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "prose max-w-none prose-zinc dark:prose-invert",
        "prose-headings:scroll-mt-6 prose-headings:font-medium prose-headings:tracking-[-0.02em] prose-headings:text-foreground",
        "prose-h1:text-[1.75rem] prose-h1:leading-[1.18] prose-h1:tracking-[-0.03em] sm:prose-h1:text-[2.35rem]",
        "prose-h2:mt-12 prose-h2:border-t prose-h2:border-border prose-h2:pt-8 prose-h2:text-lg sm:prose-h2:text-xl",
        "prose-h3:text-base sm:prose-h3:text-lg",
        "prose-p:max-w-[42rem] prose-p:text-[0.98rem] prose-p:leading-relaxed prose-p:text-chart-2",
        "prose-a:font-normal prose-a:text-foreground prose-a:underline prose-a:decoration-chart-4 prose-a:underline-offset-[0.18em] hover:prose-a:decoration-current",
        "prose-strong:font-medium prose-strong:text-foreground",
        "prose-li:max-w-[42rem] prose-li:text-chart-2 prose-li:marker:text-muted-foreground",
        "prose-img:rounded-sm prose-img:border prose-img:border-border prose-img:bg-surface",
        "prose-hr:border-border",
        "prose-figcaption:text-center prose-figcaption:font-mono prose-figcaption:text-xs prose-figcaption:text-muted-foreground",
        "prose-table:font-mono prose-table:text-xs prose-th:border prose-th:border-border prose-th:text-foreground prose-td:border prose-td:border-border prose-td:text-chart-2",
        "prose-code:border prose-code:border-border/70 prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.85em] prose-code:text-foreground prose-code:before:content-none prose-code:after:content-none",
        className,
      )}
    >
      {children}
    </div>
  )
}
