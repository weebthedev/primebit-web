"use client"

import { useState } from "react"

const examples = [
  {
    label: "Basic",
    code: `const p = require("primebit.js");

p.log("Hello World!");`,
  },
  {
    label: "Filled",
    code: `const p = require("primebit.js");

p.log("Hello World!", {
  options: {
    filled: true
  }
});`,
  },
  {
    label: "Error",
    code: `const p = require("primebit.js");

p.error("Something went wrong!");`,
  },
  {
    label: "Warning",
    code: `const p = require("primebit.js");

p.warning("Deprecated function used.");`,
  },
  {
    label: "Success",
    code: `const p = require("primebit.js");

p.success("Build completed!");`,
  },
]

export function CodeExample() {
  return (
    <section id="usage" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Usage</p>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-5xl">
            Simple, expressive API
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            Just require the package and start logging. Choose from different log types
            and customize the output with options.
          </p>
        </div>

        <CodeTabs />
      </div>
    </section>
  )
}

function CodeTabs() {
  const [activeTab, setActiveTab] = useState(0)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(examples[activeTab].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-border bg-card">
      {/* Tab bar */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-border px-2 py-2">
        {examples.map((example, index) => (
          <button
            key={example.label}
            onClick={() => setActiveTab(index)}
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              activeTab === index
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {example.label}
          </button>
        ))}

        <div className="flex-1" />

        <button
          onClick={handleCopy}
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          aria-label="Copy code"
        >
          {copied ? (
            <CheckIcon className="h-4 w-4 text-primary" />
          ) : (
            <CopyIcon className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Code content */}
      <div className="p-6">
        <pre className="font-mono text-sm leading-relaxed">
          <code>
            {examples[activeTab].code.split("\n").map((line, i) => (
              <div key={i} className="flex">
                <span className="mr-6 inline-block w-5 select-none text-right text-muted-foreground/40">
                  {i + 1}
                </span>
                <HighlightedLine line={line} />
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function HighlightedLine({ line }: { line: string }) {
  // Simple syntax highlighting
  const highlighted = line
    .replace(/(const|require|true|false)/g, '<kw>$1</kw>')
    .replace(/(".*?")/g, '<str>$1</str>')
    .replace(/(\/\/.*$)/g, '<cmt>$1</cmt>')

  const parts = highlighted.split(/(<kw>.*?<\/kw>|<str>.*?<\/str>|<cmt>.*?<\/cmt>)/)

  return (
    <span>
      {parts.map((part, i) => {
        if (part.startsWith("<kw>")) {
          return (
            <span key={i} className="text-primary">
              {part.replace(/<\/?kw>/g, "")}
            </span>
          )
        }
        if (part.startsWith("<str>")) {
          return (
            <span key={i} className="text-[hsl(30,80%,65%)]">
              {part.replace(/<\/?str>/g, "")}
            </span>
          )
        }
        if (part.startsWith("<cmt>")) {
          return (
            <span key={i} className="text-muted-foreground">
              {part.replace(/<\/?cmt>/g, "")}
            </span>
          )
        }
        return <span key={i} className="text-foreground">{part}</span>
      })}
    </span>
  )
}
