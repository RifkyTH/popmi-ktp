import Link from "next/link"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { ArrowLeft, LayoutGrid, Lock, ShieldAlert } from "lucide-react"
import { AUTH_COOKIE_NAME, getSessionFromCookie } from "@/lib/auth"
import { getRouteAccessRequirement, ROLE_LABELS } from "@/lib/roles"
import { PapanCantikRibbon } from "@/components/ui/melayu-ornaments"

export const revalidate = 0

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
  const allowedRolesText = getRouteAccessRequirement(targetPath)

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl border border-[#D9A400]/45 shadow-xl overflow-hidden animate-fade-up">
        <div className="bg-[#13261C] text-white px-6 py-5 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-500/20 border border-[#D9A400]/45 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-6 h-6 text-[#E8C252]" />
          </div>
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#E8C252]">
              Pembatasan Hak Akses
            </p>
            <h1 className="font-serif text-xl font-bold leading-snug">
              Anda Tidak Mempunyai Akses
            </h1>
          </div>
        </div>
        <PapanCantikRibbon className="opacity-85" />

        <div className="p-6 space-y-4 text-[#221A12]">
          <p className="text-sm text-[#4A3E31] leading-relaxed">
            Maaf <strong className="text-[#13261C]">{user.nama}</strong>, akun Anda dengan peran{" "}
            <strong className="text-[#13261C]">{roleLabel}</strong> tidak mempunyai hak akses untuk membuka halaman{" "}
            <code className="px-1.5 py-0.5 rounded bg-[#FAF6EC] border border-[#13261C]/15 text-xs font-mono text-[#13261C]">
              {targetPath}
            </code>
            .
          </p>

          <div className="rounded-xl bg-[#FAF6EC] border border-[#13261C]/12 p-4 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#8E6506]">
              <Lock className="w-3.5 h-3.5" />
              <span>Wewenang Akses Halaman</span>
            </div>
            <p className="text-xs text-[#4A3E31] leading-relaxed">
              Halaman ini hanya dapat diakses oleh: <strong className="text-[#13261C]">{allowedRolesText}</strong>.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <Link
              href="/internal/portal"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#13261C] hover:bg-[#1C3829] text-white text-xs font-semibold border border-[#D9A400]/35 transition-colors"
            >
              <LayoutGrid className="w-4 h-4 text-[#E8C252]" />
              <span>Kembali ke Menu Modul</span>
            </Link>
            <Link
              href="/internal/beranda"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF6EC] hover:bg-[#EFE7D4] text-[#13261C] text-xs font-semibold border border-[#13261C]/15 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Ke Beranda</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
