import Link from "next/link"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { ArrowLeft, LayoutGrid, LockKeyhole, ShieldCheck, UserCheck } from "lucide-react"
import { AUTH_COOKIE_NAME, getSessionFromCookie } from "@/lib/auth"
import { getRouteAccessRequirement, ROLE_LABELS } from "@/lib/roles"
import { TampukManggisMark } from "@/components/ui/melayu-ornaments"

export const revalidate = 0

function parseAllowedRoles(allowedRolesText: string): string[] {
  return allowedRolesText
    .replace(/\s*&\s*/g, ", ")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
}

export default async function AksesDitolakPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>
}) {
  const cookieStore = await cookies()
  const user = getSessionFromCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value)

  if (!user) {
    redirect("/internal/login")
  }

  const { from } = await searchParams
  const targetPath = from && from.startsWith("/internal") ? from : "/internal"
  const roleLabel = ROLE_LABELS[user.role] || user.role
  const allowedRoles = parseAllowedRoles(getRouteAccessRequirement(targetPath))

  return (
    <div className="min-h-[72vh] flex items-center justify-center p-4">
      <div className="relative w-full max-w-md rounded-3xl bg-[#FFFEFA]/95 backdrop-blur-2xl border border-[#13261C]/10 shadow-[0_32px_80px_-22px_rgba(19,38,28,0.28)] overflow-hidden animate-modal-pop">
        <div
          className="h-[2.5px] w-full bg-gradient-to-r from-[#13261C]/15 via-[#D9A400] to-[#13261C]/15"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-20 -left-16 w-48 h-48 rounded-full bg-[#D9A400]/12 blur-2xl"
          aria-hidden="true"
        />
        <TampukManggisMark className="w-36 h-36 text-[#13261C]/[0.035] absolute -right-8 -bottom-8 pointer-events-none" />

        <div className="relative p-7 space-y-5 text-[#221A12]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F6EACB] to-[#EFE2BB] border border-[#D9A400]/35 flex items-center justify-center shadow-xs shrink-0">
              <LockKeyhole className="w-5 h-5 text-[#8E6506]" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A6E05]">
                Akses Terbatas
              </p>
              <p className="text-xs text-[#4A3E31]/70 font-mono mt-0.5">{targetPath}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <h1 className="font-serif text-2xl font-bold text-[#13261C] tracking-tight leading-snug">
              Anda tidak mempunyai akses
            </h1>
            <p className="text-[13px] text-[#4A3E31]/80 leading-relaxed">
              Halo <span className="font-semibold text-[#13261C]">{user.nama}</span>, halaman yang Anda tuju hanya diperuntukkan bagi pejabat atau pengelola berwenang.
            </p>
          </div>

          <div className="rounded-2xl bg-[#13261C]/[0.03] p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#4A3E31]/65">
                <UserCheck className="w-3.5 h-3.5 text-[#4A3E31]/50" />
                Peran Anda
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white text-[#13261C] shadow-2xs">
                {roleLabel}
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
                    className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/85 text-[#13261C]"
                  >
                    {roleName}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
            <Link
              href="/internal/portal"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#13261C] hover:bg-[#1A3527] text-white text-xs font-semibold shadow-[0_8px_20px_-8px_rgba(19,38,28,0.55)] transition-all"
            >
              <LayoutGrid className="w-4 h-4 text-[#E8C252]" />
              <span>Menu Modul</span>
            </Link>
            <Link
              href="/internal/beranda"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#13261C]/[0.05] hover:bg-[#13261C]/[0.1] text-[#13261C] text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Beranda</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
