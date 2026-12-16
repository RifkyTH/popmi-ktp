import * as React from "react"
import { cn } from "@/lib/utils"
import { SelembayungDivider } from "@/components/ui/melayu-ornaments"

interface PageHeaderProps {
  title: string
  subtitle?: string
  children?: React.ReactNode
  className?: string
  ornament?: boolean
}

export function PageHeader({ title, subtitle, children, className, ornament = true }: PageHeaderProps) {
  return (
    <div className={cn("animate-fade-up mb-6 pb-5 border-b border-[#13261C]/12", className)}>
      {ornament && <SelembayungDivider className="max-w-[180px] mb-2.5" />}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-serif text-[#13261C] leading-tight tracking-tight">
            {title}
          </h1>
          {subtitle && <p className="text-xs sm:text-sm text-teks/60 mt-1">{subtitle}</p>}
        </div>
        {children && <div className="flex flex-wrap gap-2 shrink-0">{children}</div>}
      </div>
    </div>
  )
}
