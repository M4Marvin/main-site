import { getAllPosts } from "@/lib/blog"
import { createFileRoute, Link } from "@tanstack/react-router"

export const Route = createFileRoute("/blog/")({
  component: BlogIndex,
})

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

function BlogIndex() {
  const posts = getAllPosts()

  return (
    <main id="main" tabIndex={-1} className="pb-8">
      <header className="pb-10">
        <h1 className="text-[1.65rem] font-medium tracking-[-0.02em] text-foreground sm:text-[1.85rem]">
          Writing
        </h1>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">
          Engineering notes on Linux recovery, hardware bring-up, and the systems on this site.
        </p>
      </header>

      <ul>
        {posts.map((post) => (
          <li key={post.slug} className="border-t border-border py-6">
            <Link to="/blog/$slug" params={{ slug: post.slug }} className="group block">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="text-[1.05rem] font-medium tracking-[-0.015em] text-foreground underline decoration-transparent underline-offset-[0.18em] transition-[text-decoration-color] duration-200 ease-out group-hover:decoration-current">
                  {post.title}
                </h2>
                <time dateTime={post.date} className="font-mono text-xs text-muted-foreground">
                  {formatDate(post.date)}
                </time>
              </div>
              <p className="mt-2 max-w-[36em] text-[0.95rem] leading-relaxed text-muted-foreground">
                {post.description}
              </p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                {post.tags.join(" · ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
