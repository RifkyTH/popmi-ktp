"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import type { User, UserRole } from "@/lib/auth"
import { impersonatePengguna, stopImpersonation } from "@/app/internal/pengguna/actions"
import {
  UserCheck,
  ArrowLeftRight,
  LogOut,
  ChevronDown,
  Search,
  Loader2,
  Check,
  AlertTriangle,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type ImpersonatableAccount = {
  id: string
  nama: string
  username: string
  role: UserRole
  jabatan: string
  aktif: boolean
}

const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  camat: "Camat",
  sekretaris: "Sekretaris",
  kasi_pem: "Kasi Pem",
  kasi_ekbang: "Kasi Ekbang",
  kasi_kesos: "Kasi Kesos",
  kasi: "Kasi Pem",
  kasi_ekobang: "Kasi Ekbang",
  kasi_kessos: "Kasi Kesos",
  staf: "Staf",
  petugas: "Petugas",
}

export function ImpersonationBanner({
  currentUser,
  impersonator,
  accounts,
}: {
  currentUser: User
  impersonator: User
  accounts: ImpersonatableAccount[]
}) {
  const router = useRouter()
  const [loadingAction, setLoadingAction] = useState<string | null>(null)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [error, setError] = useState("")
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentAccount = accounts.find((a) => a.id === currentUser.id)
  const isTargetInactive = currentAccount ? !currentAccount.aktif : false

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [dropdownOpen])

  const filteredAccounts = accounts.filter((acc) => {
    const q = query.toLowerCase().trim()
    if (!q) return true
    const roleLabel = (ROLE_LABELS[acc.role] || acc.role).toLowerCase()
    return (
      acc.nama.toLowerCase().includes(q) ||
      acc.username.toLowerCase().includes(q) ||
      acc.jabatan.toLowerCase().includes(q) ||
      roleLabel.includes(q)
    )
  })

  async function handleStop() {
    setError("")
    setLoadingAction("stop")
    try {
      await stopImpersonation()
      router.push("/internal/pengguna")
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gagal kembali ke Super Admin.")
      setLoadingAction(null)
    }
  }

  async function handleSwitch(accountId: string) {
    setError("")
    setLoadingAction(accountId)
    try {
      const res = await impersonatePengguna(accountId)
      setDropdownOpen(false)
      setQuery("")
      if (res.restored) {
        router.push("/internal/pengguna")
      } else {
        router.push("/internal/beranda")
      }
      router.refresh()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gagal berpindah akun.")
    } finally {
      setLoadingAction(null)
    }
  }

  return (
    <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-purple-900 text-white px-4 py-2.5 shadow-sm border-b border-purple-700/60 relative z-30">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Left info */}
        <div className="flex items-center gap-2.5 min-w-0 text-xs">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/15 border border-white/20 font-bold uppercase tracking-wider text-[10px] shrink-0">
            <UserCheck className="w-3.5 h-3.5 text-kuning" />
            Mode Impersonasi
          </span>

          <div className="min-w-0 flex flex-wrap items-center gap-1.5">
            <span className="text-white/80">Masuk sebagai</span>
            <strong className="font-semibold text-white truncate max-w-[180px] sm:max-w-none">
              {currentUser.nama}
            </strong>
            <span className="text-white/70 font-mono text-[11px]">@{currentUser.username}</span>
            <span className="px-2 py-0.5 rounded-full bg-kuning text-teks font-bold text-[10px] shrink-0">
              {ROLE_LABELS[currentUser.role] || currentUser.role}
            </span>
            {isTargetInactive && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/25 border border-red-300/40 text-red-100 font-semibold text-[10px] shrink-0">
                <AlertTriangle className="w-3 h-3" />
                Akun Nonaktif
              </span>
            )}
            <span className="hidden lg:inline text-white/60 ml-1">
              · Akun asli: {impersonator.nama}
            </span>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          {error && <span className="text-[11px] text-red-200">{error}</span>}

          {/* Quick Account Switcher */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              disabled={loadingAction !== null}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Ganti Akun</span>
              <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", dropdownOpen && "rotate-180")} />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white text-teks rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50">
                <div className="p-2.5 border-b border-gray-100 bg-gray-50">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-teks/40" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Cari nama, username, role..."
                      className="w-full text-xs pl-8 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500"
                      autoFocus
                    />
                  </div>
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-gray-100">
                  {filteredAccounts.map((acc) => {
                    const isCurrent = acc.id === currentUser.id
                    const isSelfAdmin = acc.id === impersonator.id
                    const isSwitching = loadingAction === acc.id

                    return (
                      <button
                        key={acc.id}
                        type="button"
                        disabled={isCurrent || loadingAction !== null}
                        onClick={() => handleSwitch(acc.id)}
                        className={cn(
                          "w-full text-left px-3 py-2.5 flex items-center justify-between gap-2 transition-colors text-xs",
                          isCurrent
                            ? "bg-purple-50/80 cursor-default"
                            : "hover:bg-gray-50 cursor-pointer disabled:opacity-50"
                        )}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-teks truncate">{acc.nama}</span>
                            {isSelfAdmin && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-100 text-purple-700 font-semibold shrink-0">
                                Akun Asli
                              </span>
                            )}
                            {!acc.aktif && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-100 text-red-700 font-semibold shrink-0">
                                Nonaktif
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-teks/55 truncate mt-0.5">
                            @{acc.username} · {ROLE_LABELS[acc.role] || acc.role}
                          </p>
                        </div>

                        <div className="shrink-0">
                          {isSwitching ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-600" />
                          ) : isCurrent ? (
                            <Check className="w-3.5 h-3.5 text-purple-600" />
                          ) : null}
                        </div>
                      </button>
                    )
                  })}

                  {filteredAccounts.length === 0 && (
                    <div className="px-3 py-6 text-center text-xs text-teks/50">
                      Tidak ada akun yang cocok.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Return to Super Admin */}
          <button
            type="button"
            onClick={handleStop}
            disabled={loadingAction !== null}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-kuning hover:bg-kuning/90 text-teks text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            {loadingAction === "stop" ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <LogOut className="w-3.5 h-3.5" />
            )}
            <span>{loadingAction === "stop" ? "Mengembalikan..." : "Kembali ke Super Admin"}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
