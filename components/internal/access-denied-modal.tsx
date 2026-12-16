"use client"

import { useEffect } from "react"
import { createPortal } from "react-dom"
import { Lock, ShieldAlert, X } from "lucide-react"
import { PapanCantikRibbon } from "@/components/ui/melayu-ornaments"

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

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0B1711]/65 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-denied-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF6EC] rounded-2xl border border-[#D9A400]/45 shadow-2xl overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#13261C] text-white px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-[#D9A400]/45 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-[#E8C252]" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E8C252]">
                Pembatasan Hak Akses
              </p>
              <h3 id="access-denied-title" className="font-serif font-bold text-base leading-tight">
                Tidak Mempunyai Akses
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            aria-label="Tutup pemberitahuan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <PapanCantikRibbon className="opacity-80" />

        <div className="p-5 space-y-4 text-[#221A12]">
          <p className="text-sm leading-relaxed text-[#4A3E31]">
            Maaf, akun Anda dengan peran{" "}
            <span className="font-bold text-[#13261C]">{userRoleLabel}</span>{" "}
            tidak mempunyai akses untuk membuka{" "}
            <span className="font-bold text-[#13261C]">{menuTitle}</span>.
          </p>

          <div className="rounded-xl bg-white border border-[#13261C]/12 p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8E6506]">
              <Lock className="w-3.5 h-3.5" />
              <span>Wewenang Akses</span>
            </div>
            <p className="text-xs text-[#4A3E31] leading-relaxed">
              Menu ini hanya dapat diakses oleh: <strong className="text-[#13261C]">{allowedRolesText}</strong>.
            </p>
          </div>

          <p className="text-[11.5px] text-[#4A3E31]/75 leading-relaxed">
            Jika Anda membutuhkan kewenangan tambahan sesuai penugasan kantor, silakan hubungi{" "}
            <strong className="text-[#13261C]">Super Admin</strong>.
          </p>

          <div className="pt-1 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#13261C] hover:bg-[#1C3829] text-white text-xs font-semibold border border-[#D9A400]/35 transition-colors cursor-pointer"
            >
              Mengerti
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
