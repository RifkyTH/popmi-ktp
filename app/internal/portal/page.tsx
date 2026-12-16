import Link from "next/link"
import Image from "next/image"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { AUTH_COOKIE_NAME, getSessionFromCookie, UserRole } from "@/lib/auth"
import { createServiceClient } from "@/lib/supabase/server"
import { LogOut, ExternalLink, Users, Settings } from "lucide-react"
import {
  PapanCantikRibbon,
  SongketBackdrop,
  OmbakPesisir,
} from "@/components/ui/melayu-ornaments"
import { PortalClient } from "./portal-client"

export const revalidate = 0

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

export default async function InternalPortalPage() {
  const cookieStore = await cookies()
  const user = getSessionFromCookie(cookieStore.get(AUTH_COOKIE_NAME)?.value)

  if (!user) {
    redirect("/internal/login")
  }

  const supabase = await createServiceClient()

  const [{ count: totalSurat }, { count: aduanMenunggu }] = await Promise.all([
    supabase.from("surat").select("*", { count: "exact", head: true }),
    supabase
      .from("pengaduan")
      .select("*", { count: "exact", head: true })
      .in("status", ["masuk", "verifikasi"]),
  ])

  const initials = user.nama
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase()

  return (
    <div className="min-h-screen bg-[#FAF6EC] text-[#221A12] flex flex-col justify-between relative overflow-x-clip">
      {/* Latar Tenun Songket halus */}
      <SongketBackdrop className="absolute inset-0 opacity-75" />
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,rgba(217,164,0,0.09),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(19,38,28,0.08),transparent_55%)]"
        aria-hidden="true"
      />

      {/* Top Institutional Bar & Papan Cantik */}
      <header className="relative z-20">
        <div className="bg-[#13261C] text-white px-4 sm:px-6 lg:px-8 py-2.5 border-b border-[#D9A400]/25">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            {/* Brand */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-white/95 p-1 flex items-center justify-center shrink-0 border border-[#D9A400]/40">
                <Image
                  src="/logo-lingga.png"
                  alt="Logo Kabupaten Lingga"
                  width={28}
                  height={28}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="min-w-0">
                <p className="font-serif font-bold text-sm sm:text-base leading-none text-white truncate">
                  POPMI KTP
                </p>
                <p className="text-[10px] text-[#E8C252] uppercase tracking-[0.14em] font-semibold mt-0.5 truncate">
                  Kecamatan Temiang Pesisir
                </p>
              </div>
            </div>

            {/* Minimalist Utility Links */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              {user.role === "super_admin" && (
                <Link
                  href="/internal/pengguna"
                  className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Users className="w-3.5 h-3.5 text-[#E8C252]" />
                  <span>Pengguna</span>
                </Link>
              )}

              {(user.role === "super_admin" || user.role === "admin") && (
                <Link
                  href="/internal/pengaturan"
                  className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <Settings className="w-3.5 h-3.5 text-[#E8C252]" />
                  <span>Pengaturan</span>
                </Link>
              )}

              <Link
                href="/publik"
                className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-white/60" />
                <span>Portal Publik</span>
              </Link>

              <div className="hidden sm:block h-4 w-px bg-white/15" />

              <Link
                href="/internal/profil"
                className="inline-flex items-center gap-2 px-2 py-1 rounded-full hover:bg-white/10 transition-colors"
                title="Profil Saya"
              >
                <div className="w-6 h-6 rounded-full bg-[#D9A400] text-[#13261C] text-[10px] font-bold flex items-center justify-center overflow-hidden shrink-0">
                  {user.foto_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.foto_url} alt={user.nama} className="w-full h-full object-cover" />
                  ) : (
                    <span>{initials}</span>
                  )}
                </div>
                <span className="hidden sm:inline text-xs font-semibold text-white max-w-[120px] truncate">
                  {user.nama}
                </span>
              </Link>

              <Link
                href="/internal/login"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/8 hover:bg-red-500/20 border border-white/15 text-[11px] font-semibold text-white/85 transition-colors"
                title="Keluar"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Keluar</span>
              </Link>
            </div>
          </div>
        </div>
        <PapanCantikRibbon />
      </header>

      {/* Center Portal Content */}
      <main className="relative z-10 flex-1 flex items-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <PortalClient
          userName={user.nama}
          userJabatan={user.jabatan}
          userRoleLabel={ROLE_LABELS[user.role] || user.role}
          userRole={user.role}
          totalSurat={totalSurat ?? 0}
          aduanMenunggu={aduanMenunggu ?? 0}
        />
      </main>

      {/* Ombak Pesisir & Footer */}
      <div className="relative z-10 mt-4">
        <OmbakPesisir />
        <footer className="bg-[#13261C] text-white/75 py-4 px-4 sm:px-8 border-t border-[#D9A400]/20">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
            <span>
              Kantor Camat Temiang Pesisir · Desa Tajur Biru, Kabupaten Lingga
            </span>
            <span className="text-[#E8C252]/90 font-medium">
              © {new Date().getFullYear()} POPMI KTP Lingga
            </span>
          </div>
        </footer>
      </div>
    </div>
  )
}
