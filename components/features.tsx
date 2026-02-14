import { Terminal, AlertTriangle, CheckCircle2, XCircle, Paintbrush, Zap } from "lucide-react"

const features = [
  {
    icon: Terminal,
    title: "Log",
    description: "Default log type for standard console messages with clean formatting and timestamps.",
    color: "text-foreground",
    bgColor: "bg-foreground/10",
  },
  {
    icon: XCircle,
    title: "Error",
    description: "Clearly highlight errors in your application with distinct red-styled output.",
    color: "text-destructive",
    bgColor: "bg-destructive/10",
  },
  {
    icon: AlertTriangle,
    title: "Warning",
    description: "Draw attention to potential issues with amber-styled warning messages.",
    color: "text-[hsl(45,90%,55%)]",
    bgColor: "bg-[hsl(45,90%,55%)]/10",
  },
  {
    icon: CheckCircle2,
    title: "Success",
    description: "Celebrate successful operations with green-styled confirmation messages.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Paintbrush,
    title: "Filled Option",
    description: "Enable the filled option to add full background color to your log output for maximum visibility.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Zap,
    title: "Lightweight",
    description: "Zero dependencies and minimal footprint. Just install and start logging beautifully.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
]

export function Features() {
  return (
    <section id="features" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Features</p>
          <h2 className="text-balance text-3xl font-bold text-foreground md:text-5xl">
            Everything you need to log better
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            Four distinct log types and customization options to make your console output
            informative and visually clear.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/30"
            >
              <div className={`mb-4 inline-flex rounded-lg p-2.5 ${feature.bgColor}`}>
                <feature.icon className={`h-5 w-5 ${feature.color}`} />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
