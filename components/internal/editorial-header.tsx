import React from "react"
import { PapanCantikRibbon, TampukManggisMark } from "@/components/ui/melayu-ornaments"
import { cn } from "@/lib/utils"

export interface EditorialMetric {
  label: string
  value: string | number
  hint?: string
  accent?: "white" | "gold" | "emerald" | "sky" | "amber"
}

const ACCENT_MAP: Record<NonNullable<EditorialMetric["accent"]>, string> = {
  white: "text-white",
  gold: "text-[#E8C252]",
  emerald: "text-emerald-300",
  sky: "text-sky-300",
  amber: "text-amber-300",
}

export function EditorialHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  metrics,
  className,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  actions?: React.ReactNode
  metrics?: EditorialMetric[]
  className?: string
}) {
  return (
    <section
      className={cn(
        "animate-fade-up relative rounded-3xl bg-gradient-to-br from-[#13261C] via-[#1B3527] to-[#0E1E16] text-white border border-[#D9A400]/35 shadow-[0_20px_50px_-24px_rgba(19,38,28,0.55)] overflow-hidden",
        className
      )}
    >
      <PapanCantikRibbon className="opacity-85" />

      {/* Motif Tampuk Manggis mengambang halus */}
      <div className="absolute right-5 top-8 pointer-events-none animate-float-slow opacity-15">
        <TampukManggisMark className="w-28 h-28 text-[#D9A400]" />
      </div>

      <div className="relative z-10 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#E8C252]">
              <span className="w-1.5 h-1.5 rotate-45 bg-[#D9A400]" />
              <span>{eyebrow}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {actions && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {actions}
            </div>
          )}
        </div>

        {metrics && metrics.length > 0 && (
          <div
            className={cn(
              "pt-4 border-t border-white/12 grid gap-2.5",
              metrics.length === 3
                ? "grid-cols-1 sm:grid-cols-3"
                : "grid-cols-2 lg:grid-cols-4"
            )}
          >
            {metrics.map((m) => (
              <div
                key={m.label}
                className="bg-white/[0.07] hover:bg-white/[0.11] backdrop-blur-xs border border-white/10 rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/60 truncate">
                    {m.label}
                  </p>
                  {m.hint && (
                    <p className="text-[11px] text-white/45 truncate mt-0.5">{m.hint}</p>
                  )}
                </div>
                <span
                  className={cn(
                    "font-serif text-xl sm:text-2xl font-bold tabular-nums shrink-0",
                    ACCENT_MAP[m.accent || "white"]
                  )}
                >
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
