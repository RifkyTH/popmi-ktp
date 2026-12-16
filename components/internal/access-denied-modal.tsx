"use client"

import { useEffect } from "react"
import { createPortal } from "react-dom"
import { LockKeyhole, ShieldCheck, UserCheck, X } from "lucide-react"
import { TampukManggisMark } from "@/components/ui/melayu-ornaments"

function parseAllowedRoles(allowedRolesText: string): string[] {
  return allowedRolesText
    .replace(/\s*&\s*/g, ", ")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
}

export function AccessDeniedModal({
  open,
  onClose,
  menuTitle,
  userRoleLabel,
  allowedRolesText,
}: {
  open: boolean
  onClose: () => void
  menuTitle: string
  userRoleLabel: string
  allowedRolesText: string
}) {
  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, onClose])

  if (!open || typeof document === "undefined") return null

  const allowedRoles = parseAllowedRoles(allowedRolesText)

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0B1711]/55 backdrop-blur-md animate-backdrop-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-denied-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[430px] rounded-3xl bg-[#FFFEFA]/98 backdrop-blur-2xl border border-[#13261C]/12 shadow-[0_32px_80px_-20px_rgba(11,23,17,0.45)] overflow-hidden animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Garis aksen emas tipis di sisi paling atas */}
        <div
          className="h-[2.5px] w-full bg-gradient-to-r from-[#13261C]/20 via-[#D9A400] to-[#13261C]/20"
          aria-hidden="true"
        />

        {/* Pendar cahaya & ornamen halus */}
        <div
          className="pointer-events-none absolute -top-20 -left-16 w-48 h-48 rounded-full bg-[#D9A400]/12 blur-2xl"
          aria-hidden="true"
        />
        <TampukManggisMark
          className="w-32 h-32 text-[#13261C]/[0.035] absolute -right-7 -bottom-7 pointer-events-none"
        />

        <div className="relative p-6 sm:p-7 space-y-5">
          {/* Baris Atas: Emblem & Tombol Tutup */}
          <div className="flex items-start justify-between gap-4">
            <div className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F6EACB] to-[#EFE2BB] border border-[#D9A400]/35 flex items-center justify-center shadow-xs">
                <LockKeyhole className="w-[18px] h-[18px] text-[#8E6506]" />
              </div>
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A6E05]">
                  Akses Terbatas
                </span>
                <p className="text-xs font-medium text-[#4A3E31]/70 leading-tight mt-0.5 truncate max-w-[230px]">
                  {menuTitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#4A3E31]/45 hover:text-[#13261C] hover:bg-[#13261C]/[0.06] transition-colors cursor-pointer shrink-0"
              aria-label="Tutup pemberitahuan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Judul & Penjelasan Singkat */}
          <div className="space-y-1.5">
            <h3
              id="access-denied-title"
              className="font-serif text-[22px] font-bold text-[#13261C] tracking-tight leading-snug"
            >
              Anda tidak mempunyai akses
            </h3>
            <p className="text-[13px] text-[#4A3E31]/80 leading-relaxed">
              Menu <span className="font-semibold text-[#13261C]">{menuTitle}</span> dikhususkan bagi pejabat atau pengelola yang berwenang.
            </p>
          </div>

          {/* Perbandingan Role Modern */}
          <div className="rounded-2xl bg-[#13261C]/[0.03] p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#4A3E31]/65">
                <UserCheck className="w-3.5 h-3.5 text-[#4A3E31]/50" />
                Peran Anda
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white text-[#13261C] shadow-2xs">
                {userRoleLabel}
              </span>
            </div>

            <div className="h-px bg-[#13261C]/[0.06]" />

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#8E6506]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Wewenang yang Diizinkan
              </span>
              <div className="flex flex-wrap gap-1.5">
                {allowedRoles.map((roleName) => (
                  <span
                    key={roleName}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/90 text-[#13261C]"
                  >
                    {roleName}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Tombol Modern */}
          <div className="pt-0.5 space-y-2.5">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-xl bg-[#13261C] hover:bg-[#1A3527] active:scale-[0.99] text-white text-[13px] font-semibold shadow-[0_8px_20px_-8px_rgba(19,38,28,0.6)] transition-all cursor-pointer"
            >
              Kembali
            </button>
            <p className="text-center text-[11px] text-[#4A3E31]/55">
              Hubungi <span className="font-semibold text-[#4A3E31]/80">Super Admin</span> bila membutuhkan penyesuaian akses.
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
