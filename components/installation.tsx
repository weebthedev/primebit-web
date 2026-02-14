"use client"

import { Copy, Check } from "lucide-react"
import { useState } from "react"

export function Installation() {
  const [copiedNpm, setCopiedNpm] = useState(false)

  const handleCopy = (text: string, setter: (v: boolean) => void) => {
    navigator.clipboard.writeText(text)
    setter(true)
    setTimeout(() => setter(false), 2000)
  }

  return (
    <section id="installation" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Installation</p>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-5xl">
            Get started in seconds
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            One command is all it takes. Install primebit.js and start logging beautifully.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-destructive/60" />
              <span className="h-3 w-3 rounded-full bg-[hsl(45,90%,55%)]/60" />
              <span className="h-3 w-3 rounded-full bg-primary/60" />
              <span className="ml-4 text-xs text-muted-foreground">Terminal</span>
            </div>
            <div className="flex items-center justify-between px-6 py-5">
              <code className="font-mono text-sm text-foreground">
                <span className="text-primary">$</span>{" "}
                npm install primebit.js
              </code>
              <button
                onClick={() => handleCopy("npm install primebit.js", setCopiedNpm)}
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                aria-label="Copy install command"
              >
                {copiedNpm ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
