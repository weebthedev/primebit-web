"use client"

import { Copy, Check } from "lucide-react"
import { useState } from "react"

export function Hero() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText("npm install primebit.js")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20">
      {/* Glow effect */}
      <div className="pointer-events-none absolute top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="text-xs font-medium text-muted-foreground">Open Source Logging Utility</span>
        </div>

        <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl">
          Clean logging for{" "}
          <span className="text-primary">Node.js</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
          A simple, elegant logging utility that gives your Node.js applications
          beautiful, customizable console output with multiple log types.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#usage"
            className="rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get Started
          </a>

          <button
            onClick={handleCopy}
            className="group flex items-center gap-3 rounded-lg border border-border bg-secondary px-5 py-3 font-mono text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <span className="text-primary">$</span>
            npm install primebit.js
            {copied ? (
              <Check className="h-4 w-4 text-primary" />
            ) : (
              <Copy className="h-4 w-4 opacity-50 transition-opacity group-hover:opacity-100" />
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
