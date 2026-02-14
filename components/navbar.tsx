"use client"

import { useState } from "react"
import { Terminal, Menu, X } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Terminal className="h-5 w-5 text-primary" />
          <span className="text-lg font-bold text-foreground">
            primebit<span className="text-primary">.js</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex ml-auto">
          <Link href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Features
          </Link>
          <Link href="#installation" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Installation
          </Link>
          <Link href="#usage" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Usage
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button
            className="text-muted-foreground md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="#features"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Features
            </Link>
            <Link
              href="#installation"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Installation
            </Link>
            <Link
              href="#usage"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Usage
            </Link>
            <Link
              href="https://www.npmjs.com/package/primebit.js"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              onClick={() => setMobileOpen(false)}
            >
              npm
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
