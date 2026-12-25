import { Image } from "@unpic/react"

export function Diagram({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string
  alt: string
  caption?: string
  width: number
  height: number
}) {
  return (
    <figure className="my-8">
      <div
        className="rounded-sm border border-border bg-background p-2 sm:p-4 overflow-x-auto"
        tabIndex={0}
        role="region"
        aria-label={caption ?? "Architecture diagram"}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          layout="constrained"
          className="min-w-[44rem] sm:min-w-0"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-center font-mono text-xs text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
