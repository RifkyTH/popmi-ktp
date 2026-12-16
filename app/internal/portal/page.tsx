import Link from "next/link"
import Image from "next/image"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { AUTH_COOKIE_NAME, getSessionFromCookie, UserRole } from "@/lib/auth"
import { createServiceClient } from "@/lib/supabase/server"
import {
  LayoutDashboard,
  FileText,
  FilePlus,
  Archive,
  MessageSquareWarning,
  Newspaper,
  BarChart3,
  Users,
  Settings,
  BookOpen,
  User as UserIcon,
  BriefcaseBusiness,
  ArrowRight,
  LogOut,
  ExternalLink,
  MapPin,
  Clock,
} from "lucide-react"
import {
  PapanCantikRibbon,
  SongketBackdrop,
  TampukManggisMark,
  SelembayungDivider,
  OmbakPesisir,
} from "@/components/ui/melayu-ornaments"
import { cn } from "@/lib/utils"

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

type ModuleCard = {
  id: string
  href: string
  title: string
  description: string
  category: string
  icon: React.ElementType
  accent: "emerald" | "gold" | "dark" | "muted"
  badge?: string
  comingSoon?: boolean
  roles: UserRole[] | "all"
}

const ALL_KASI: UserRole[] = [
  "kasi",
  "kasi_pem",
  "kasi_ekbang",
  "kasi_kesos",
  "kasi_ekobang",
  "kasi_kessos",
]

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

  const modules: ModuleCard[] = [
    {
      id: "beranda",
      href: "/internal/beranda",
      title: "Beranda Ringkasan",
      description: "Pantau aktivitas surat terbaru, antrean verifikasi, & ringkasan kerja.",
      category: "Utama",
      icon: LayoutDashboard,
      accent: "dark",
      roles: "all",
    },
    {
      id: "daftar-surat",
      href: "/internal/surat",
      title: "Administrasi Surat",
      description: "Kelola surat rekomendasi, verifikasi berjenjang, & TTD digital Camat.",
      category: "Persuratan",
      icon: FileText,
      accent: "emerald",
      badge: `${totalSurat ?? 0} Surat`,
      roles: ["super_admin", "admin", "camat", "sekretaris", ...ALL_KASI, "staf"],
    },
    {
      id: "buat-surat",
      href: "/internal/surat/baru",
      title: "Buat Surat Baru",
      description: "Input permohonan surat baru & cetak draf template resmi kecamatan.",
      category: "Persuratan",
      icon: FilePlus,
      accent: "gold",
      roles: ["super_admin", "admin", "sekretaris", ...ALL_KASI, "staf"],
    },
    {
      id: "arsip",
      href: "/internal/arsip",
      title: "Arsip Digital",
      description: "Dokumen surat yang telah terbit, terkirim, & register nomor resmi.",
      category: "Persuratan",
      icon: Archive,
      accent: "emerald",
      roles: ["super_admin", "admin", "camat", "sekretaris", ...ALL_KASI],
    },
    {
      id: "aduan",
      href: "/internal/aduan",
      title: "Posko Pengaduan",
      description: "Disposisi, verifikasi lapangan, & tanggapan resmi laporan masyarakat.",
      category: "Pelayanan",
      icon: MessageSquareWarning,
      accent: "gold",
      badge: aduanMenunggu ? `${aduanMenunggu} Baru` : undefined,
      roles: ["super_admin", "admin", "sekretaris", ...ALL_KASI, "petugas"],
    },
    {
      id: "sppd",
      href: "#",
      title: "SPPD & Dinas Luar",
      description: "Surat Perintah Perjalanan Dinas, surat tugas, & rekap biaya perjalanan.",
      category: "Modul Khusus",
      icon: BriefcaseBusiness,
      accent: "muted",
      badge: "Segera Hadir",
      comingSoon: true,
      roles: ["super_admin", "admin", "camat", "sekretaris", ...ALL_KASI, "staf"],
    },
    {
      id: "informasi",
      href: "/internal/informasi",
      title: "Publikasi & Berita",
      description: "Kelola artikel berita, pengumuman, & sorotan kegiatan kecamatan.",
      category: "Publikasi",
      icon: Newspaper,
      accent: "emerald",
      roles: "all",
    },
    {
      id: "rekap",
      href: "/internal/rekap",
      title: "Rekap & Statistik",
      description: "Analisis capaian pelayanan surat & pengaduan per desa binaan.",
      category: "Laporan",
      icon: BarChart3,
      accent: "emerald",
      roles: ["super_admin", "admin", "camat", "sekretaris", ...ALL_KASI],
    },
    {
      id: "pengguna",
      href: "/internal/pengguna",
      title: "Manajemen User",
      description: "Kelola akun aparatur, hak akses role, & impersonasi akun.",
      category: "Sistem",
      icon: Users,
      accent: "dark",
      roles: ["super_admin"],
    },
    {
      id: "pengaturan",
      href: "/internal/pengaturan",
      title: "Pengaturan Sistem",
      description: "Konfigurasi tampilan portal publik & pemantauan log audit sistem.",
      category: "Sistem",
      icon: Settings,
      accent: "emerald",
      roles: ["super_admin", "admin"],
    },
    {
      id: "panduan",
      href: "/internal/panduan",
      title: "Panduan Sistem",
      description: "Petunjuk alur kerja konseptor, verifikator, dan penandatanganan.",
      category: "Bantuan",
      icon: BookOpen,
      accent: "emerald",
      roles: "all",
    },
    {
      id: "profil",
      href: "/internal/profil",
      title: "Profil & TTD Saya",
      description: "Perbarui foto profil, spesimen tanda tangan, & informasi akun Anda.",
      category: "Akun",
      icon: UserIcon,
      accent: "gold",
      roles: "all",
    },
  ]

  const visibleModules = modules.filter(
    (m) => m.roles === "all" || m.roles.includes(user.role)
  )

  const initials = user.nama
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase()

  return (
    <div className="min-h-screen bg-[#FAF6EC] text-[#221A12] flex flex-col justify-between relative overflow-x-clip">
      {/* Tekstur Songket Melayu & Cahaya Hangat */}
      <SongketBackdrop className="absolute inset-0 opacity-90" />
      <div
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,rgba(217,164,0,0.10),transparent_50%),radial-gradient(ellipse_at_bottom_right,rgba(47,74,60,0.09),transparent_55%)]"
        aria-hidden="true"
      />

      {/* Top Navigation & Papan Cantik Melayu */}
      <header className="relative z-20">
        <div className="bg-[#15281E] text-white px-4 sm:px-6 lg:px-8 py-2.5 border-b border-[#D9A400]/25">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            {/* Brand */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-white/95 p-1 flex items-center justify-center shrink-0 border border-[#D9A400]/40">
                <Image
                  src="/logo-lingga.png"
                  alt="Logo Lingga"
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
                  Portal Modul Internal · Temiang Pesisir
                </p>
              </div>
            </div>

            {/* User & Quick Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <Link
                href="/publik"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 text-[11px] font-semibold text-white/90 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#E8C252]" />
                Portal Publik
              </Link>

              <Link
                href="/internal/profil"
                className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                title="Profil Saya"
              >
                <div className="w-6 h-6 rounded-full bg-[#D9A400] text-[#15281E] text-[10px] font-bold flex items-center justify-center overflow-hidden shrink-0">
                  {user.foto_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.foto_url} alt={user.nama} className="w-full h-full object-cover" />
                  ) : (
                    <span>{initials}</span>
                  )}
                </div>
                <div className="hidden md:flex items-center gap-1.5 text-xs">
                  <span className="font-semibold text-white max-w-[130px] truncate">{user.nama}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#D9A400]/20 text-[#F6EACB] font-semibold">
                    {ROLE_LABELS[user.role] || user.role}
                  </span>
                </div>
              </Link>

              <Link
                href="/internal/login"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-red-500/20 hover:border-red-300/40 border border-white/15 text-[11px] font-semibold text-white/90 transition-colors"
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

      {/* Main Portal Content */}
      <main className="relative z-10 flex-1 py-7 sm:py-9 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Compact Melayu Welcome Header */}
          <div className="animate-fade-up flex flex-col lg:flex-row lg:items-end justify-between gap-4 bg-white/80 backdrop-blur-xs border border-[#D9A400]/35 rounded-2xl p-5 shadow-xs relative overflow-hidden">
            <TampukManggisMark className="w-24 h-24 text-[#D9A400]/10 absolute -right-4 -top-4 pointer-events-none" />

            <div className="space-y-1.5 relative">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E6506]">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#D9A400]" />
                <span>Selamat Bertugas, {user.nama}</span>
                <span className="text-[#2F4A3C]/40">·</span>
                <span className="text-[#2F4A3C]">{user.jabatan || ROLE_LABELS[user.role]}</span>
              </div>
              <h1 className="font-serif font-bold text-2xl sm:text-3xl text-[#15281E] tracking-tight">
                Pilih Modul Kerja Kecamatan
              </h1>
              <SelembayungDivider className="max-w-xs py-0.5" />
              <p className="text-xs text-[#4C4033]/80 italic font-serif">
                &ldquo;Satu Sistem, Surat Tertib, Aduan Terpantau.&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 relative">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FAF6EC] text-[#2F4A3C] border border-[#D9A400]/30">
                <MapPin className="w-3 h-3 text-[#D9A400]" />
                Tajur Biru · Temiang · Pulau Batang
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#15281E] text-[#F6EACB]">
                {visibleModules.filter((m) => !m.comingSoon).length} Modul Aktif
              </span>
            </div>
          </div>

          {/* Compact 3-4 Column Module Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {visibleModules.map((mod, idx) => {
              const Icon = mod.icon
              const isDark = mod.accent === "dark"
              const isGold = mod.accent === "gold"
              const isMuted = mod.comingSoon

              const cardBody = (
                <div
                  style={{ animationDelay: `${Math.min(idx * 45, 420)}ms` }}
                  className={cn(
                    "animate-fade-up group relative h-full rounded-2xl p-4 transition-all duration-300 flex flex-col justify-between overflow-hidden border",
                    isMuted
                      ? "bg-white/55 border-dashed border-[#2F4A3C]/25 text-[#221A12]/70 cursor-default"
                      : isDark
                      ? "bg-gradient-to-br from-[#162D22] via-[#1C382A] to-[#112219] text-white border-[#D9A400]/35 hover:border-[#D9A400]/80 shadow-sm hover:shadow-lg hover:-translate-y-1"
                      : isGold
                      ? "bg-white border-[#D9A400]/45 hover:border-[#D9A400] shadow-xs hover:shadow-md hover:-translate-y-1"
                      : "bg-white border-[#2F4A3C]/18 hover:border-[#D9A400] shadow-xs hover:shadow-md hover:-translate-y-1"
                  )}
                >
                  {/* Top gold sweep on gold cards */}
                  {isGold && !isMuted && (
                    <div className="absolute inset-x-0 top-0 h-0.5 bg-[#D9A400]/20 overflow-hidden">
                      <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#D9A400] to-transparent animate-gold-sweep" />
                    </div>
                  )}

                  {/* Corner Tampuk Manggis Ornament */}
                  <TampukManggisMark
                    className={cn(
                      "w-14 h-14 absolute -right-3 -bottom-3 transition-transform duration-500",
                      !isMuted && "group-hover:rotate-45 group-hover:scale-110",
                      isDark ? "text-[#D9A400]/12" : "text-[#D9A400]/15"
                    )}
                  />

                  <div className="relative space-y-2.5">
                    {/* Icon + Badge row */}
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={cn(
                          "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300",
                          !isMuted && "group-hover:scale-105",
                          isDark
                            ? "bg-white/10 text-[#E8C252] border border-[#D9A400]/30"
                            : isMuted
                            ? "bg-[#2F4A3C]/8 text-[#2F4A3C]/50"
                            : isGold
                            ? "bg-[#FAF6EC] text-[#9A6E05] border border-[#D9A400]/35"
                            : "bg-[#2F4A3C]/10 text-[#2F4A3C] border border-[#2F4A3C]/15"
                        )}
                      >
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="flex items-center gap-1.5">
                        {mod.badge ? (
                          <span
                            className={cn(
                              "text-[10px] font-bold px-2 py-0.5 rounded-full border",
                              isMuted
                                ? "bg-amber-50/80 text-amber-800 border-amber-200/80 inline-flex items-center gap-1"
                                : isDark
                                ? "bg-[#D9A400]/20 text-[#F6EACB] border-[#D9A400]/40"
                                : "bg-[#FAF6EC] text-[#8E6506] border-[#D9A400]/40"
                            )}
                          >
                            {isMuted && <Clock className="w-2.5 h-2.5" />}
                            {mod.badge}
                          </span>
                        ) : (
                          <span
                            className={cn(
                              "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
                              isDark
                                ? "bg-white/10 text-white/75"
                                : "bg-slate-100/80 text-[#2F4A3C]/65"
                            )}
                          >
                            {mod.category}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h2
                        className={cn(
                          "font-serif font-bold text-[15px] leading-snug transition-colors",
                          isDark
                            ? "text-white"
                            : isMuted
                            ? "text-[#15281E]/75"
                            : "text-[#15281E] group-hover:text-[#2F4A3C]"
                        )}
                      >
                        {mod.title}
                      </h2>
                      <p
                        className={cn(
                          "text-[11.5px] leading-snug mt-1 line-clamp-2",
                          isDark ? "text-white/75" : "text-[#4C4033]/75"
                        )}
                      >
                        {mod.description}
                      </p>
                    </div>
                  </div>

                  {/* Compact Footer Action */}
                  <div
                    className={cn(
                      "relative mt-3.5 pt-2.5 border-t flex items-center justify-between text-[11px] font-bold uppercase tracking-wider",
                      isDark
                        ? "border-white/12 text-[#E8C252]"
                        : isMuted
                        ? "border-[#2F4A3C]/10 text-[#2F4A3C]/45"
                        : "border-[#D9A400]/20 text-[#2F4A3C] group-hover:text-[#8E6506]"
                    )}
                  >
                    <span>{isMuted ? "Dalam Pengembangan" : "Buka Modul"}</span>
                    {!isMuted && (
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    )}
                  </div>
                </div>
              )

              if (mod.comingSoon) {
                return (
                  <div key={mod.id} aria-disabled="true">
                    {cardBody}
                  </div>
                )
              }

              return (
                <Link
                  key={mod.id}
                  href={mod.href}
                  className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A400]"
                >
                  {cardBody}
                </Link>
              )
            })}
          </div>
        </div>
      </main>

      {/* Ombak Pesisir & Footer */}
      <div className="relative z-10 mt-4">
        <OmbakPesisir />
        <footer className="bg-[#15281E] text-white/75 py-4 px-4 sm:px-8 border-t border-[#D9A400]/20">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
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
