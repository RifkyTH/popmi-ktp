"use client"

import { usePathname } from "next/navigation"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { SongketBackdrop } from "@/components/ui/melayu-ornaments"

export function LayoutWrapper({
  sidebar,
  topbar,
  banner,
  children,
}: {
  sidebar: React.ReactNode
  topbar: React.ReactNode
  banner?: React.ReactNode
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isAuthOrPrint = pathname === "/internal/login" || pathname.endsWith("/cetak")
  const isPortalLauncher = pathname === "/internal/portal"
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Auto close mobile menu when pathname changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  if (isAuthOrPrint) {
    return <>{children}</>
  }

  if (isPortalLauncher) {
    return (
      <div className="min-h-screen flex flex-col">
        {banner}
        <div className="flex-1 flex flex-col">{children}</div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#FAF6EC] relative">
      {/* Tekstur Songket halus di seluruh halaman internal */}
      <SongketBackdrop className="fixed inset-0 z-0 opacity-40 pointer-events-none" />

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/55 z-40 lg:hidden transition-opacity backdrop-blur-xs"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div
        className={`fixed inset-y-0 left-0 z-50 lg:z-20 flex flex-col transform transition-transform duration-300 ease-out lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {sidebar}
        {/* Close Button on Mobile */}
        {isMobileMenuOpen && (
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="lg:hidden absolute top-4 -right-14 w-10 h-10 text-white/90 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="flex-1 flex flex-col min-w-0 w-full overflow-x-clip relative">
        {banner}
        {/* Topbar Wrapper for Mobile Menu Button */}
        <div className="relative">
          {topbar}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden absolute left-3 top-1/2 -translate-y-1/2 z-40 p-1.5 text-[#13261C] hover:bg-[#13261C]/10 rounded-lg transition-colors"
            aria-label="Buka Menu Navigasi"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

