import { Terminal } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">
            primebit<span className="text-primary">.js</span>
          </span>
        </div>

        <p className="text-xs text-muted-foreground">
          A clean and simple logging utility for Node.js applications.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://www.npmjs.com/package/primebit.js"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            npm
          </a>
          <a
            href="https://github.com/weebthedev/primebit.js"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
