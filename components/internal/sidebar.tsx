"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import type { User, UserRole } from "@/lib/auth"
import { PapanCantikRibbon, TampukManggisMark } from "@/components/ui/melayu-ornaments"
import {
  LayoutDashboard,
  LayoutGrid,
  FileText,
  FilePlus,
  Archive,
  BarChart3,
  Settings,
  Building2,
  LogOut,
  ChevronRight,
  Users,
  MessageSquareWarning,
  User as UserIcon,
  Newspaper,
  BookOpen,
  Receipt,
  Calculator,
  ListChecks,
  Mail,
  Home,
  CheckCircle2,
  ClipboardList,
  BriefcaseBusiness,
  CalendarClock,
  Award,
} from "lucide-react"

type NavItem = { href: string; label: string; icon: React.ElementType }
type NavGroup = { group: string; items: NavItem[] }

function getKepegawaianNavItems(): NavGroup[] {
  return [
    {
      group: "Navigasi",
      items: [
        { href: "/internal/portal", label: "Menu Modul", icon: LayoutGrid },
      ],
    },
    {
      group: "SDM & Kepegawaian",
      items: [
        { href: "/internal/kepegawaian", label: "Direktori Pegawai", icon: Users },
        { href: "/internal/kepegawaian/cuti", label: "Pengajuan & Izin Cuti", icon: CalendarClock },
        { href: "/internal/kepegawaian/kgb", label: "Kenaikan Pangkat & KGB", icon: Award },
      ],
    },
    {
      group: "Integrasi",
      items: [
        { href: "/internal/sppd", label: "Modul SPPD & SPT", icon: BriefcaseBusiness },
      ],
    },
  ]
}

function getSppdNavItems(): NavGroup[] {
  return [
    {
      group: "Navigasi",
      items: [
        { href: "/internal/portal", label: "Menu Modul", icon: LayoutGrid },
        { href: "/internal/sppd", label: "Beranda SPPD", icon: BriefcaseBusiness },
        { href: "/internal/sppd/riwayat", label: "Riwayat & Arsip", icon: Archive },
        { href: "/internal/sppd/kepegawaian", label: "Pegawai & Kop", icon: Users },
      ],
    },
    {
      group: "Naskah Dinas SPPD",
      items: [
        { href: "/internal/sppd/spt", label: "Surat Perintah Tugas", icon: FileText },
        { href: "/internal/sppd/surat-tugas", label: "Surat Tugas", icon: ClipboardList },
        { href: "/internal/sppd/nota-dinas", label: "Nota Dinas", icon: Mail },
        { href: "/internal/sppd/kuitansi", label: "Kuitansi Pembayaran", icon: Receipt },
        { href: "/internal/sppd/rincian-biaya", label: "Rincian Biaya", icon: Calculator },
        { href: "/internal/sppd/daftar-pengeluaran", label: "Pengeluaran Riil", icon: ListChecks },
        { href: "/internal/sppd/pernyataan", label: "Pernyataan Tdk Menginap", icon: Home },
        { href: "/internal/sppd/verifikasi", label: "Lembar Verifikasi", icon: CheckCircle2 },
      ],
    },
  ]
}

function getNavItems(role: UserRole): NavGroup[] {
  const portal: NavItem = { href: "/internal/portal", label: "Menu Modul", icon: LayoutGrid }
  const beranda: NavItem = { href: "/internal/beranda", label: "Beranda", icon: LayoutDashboard }
  const daftarSurat: NavItem = { href: "/internal/surat", label: "Daftar Surat", icon: FileText }
  const buatSurat: NavItem = { href: "/internal/surat/baru", label: "Buat Surat Baru", icon: FilePlus }
  const arsip: NavItem = { href: "/internal/arsip", label: "Arsip Surat", icon: Archive }
  const pengajuanDesa: NavItem = { href: "/internal/pengajuan-desa", label: "Pengajuan Desa", icon: Building2 }
  const aduan: NavItem = { href: "/internal/aduan", label: "Aduan Masyarakat", icon: MessageSquareWarning }
  const informasi: NavItem = { href: "/internal/informasi", label: "Publikasi & Berita", icon: Newspaper }
  const rekap: NavItem = { href: "/internal/rekap", label: "Rekap & Statistik", icon: BarChart3 }
  const pengaturan: NavItem = { href: "/internal/pengaturan", label: "Pengaturan", icon: Settings }
  const pengguna: NavItem = { href: "/internal/pengguna", label: "Manajemen User", icon: Users }
  const panduan: NavItem = { href: "/internal/panduan", label: "Panduan Sistem", icon: BookOpen }
  const profil: NavItem = { href: "/internal/profil", label: "Profil Saya", icon: UserIcon }

  switch (role) {
    case "super_admin":
      return [
        { group: "Utama", items: [portal, beranda] },
        { group: "Surat & Rekomendasi", items: [daftarSurat, buatSurat, arsip] },
        { group: "Pelayanan & Publikasi", items: [informasi, aduan, rekap] },
        { group: "Sistem", items: [pengguna, pengaturan] },
        { group: "Bantuan & Akun", items: [panduan, profil] },
      ]

    case "admin":
      return [
        { group: "Utama", items: [portal, beranda] },
        { group: "Surat & Rekomendasi", items: [daftarSurat, buatSurat, arsip] },
        { group: "Pelayanan & Publikasi", items: [informasi, aduan, rekap] },
        { group: "Sistem", items: [pengaturan] },
        { group: "Bantuan & Akun", items: [panduan, profil] },
      ]

    case "camat":
      return [
        { group: "Utama", items: [portal, beranda] },
        { group: "Surat & Rekomendasi", items: [daftarSurat, arsip] },
        { group: "Laporan & Publikasi", items: [informasi, rekap] },
        { group: "Bantuan & Akun", items: [panduan, profil] },
      ]

    case "sekretaris":
      return [
        { group: "Utama", items: [portal, beranda] },
        { group: "Surat & Rekomendasi", items: [daftarSurat, buatSurat, arsip] },
        { group: "Pelayanan & Publikasi", items: [informasi, aduan, rekap] },
        { group: "Bantuan & Akun", items: [panduan, profil] },
      ]

    case "kasi":
    case "kasi_pem":
    case "kasi_ekbang":
    case "kasi_kesos":
    case "kasi_ekobang":
    case "kasi_kessos":
      return [
        { group: "Utama", items: [portal, beranda] },
        { group: "Surat & Rekomendasi", items: [daftarSurat, buatSurat, arsip] },
        { group: "Pelayanan & Publikasi", items: [informasi, aduan, rekap] },
        { group: "Bantuan & Akun", items: [panduan, profil] },
      ]

    case "staf":
      return [
        { group: "Utama", items: [portal, beranda] },
        { group: "Surat & Rekomendasi", items: [buatSurat, daftarSurat] },
        { group: "Publikasi Informasi", items: [informasi] },
        { group: "Bantuan & Akun", items: [panduan, profil] },
      ]

    case "petugas":
      return [
        { group: "Utama", items: [portal, beranda] },
        { group: "Pengaduan & Berita", items: [aduan, informasi] },
        { group: "Bantuan & Akun", items: [panduan, profil] },
      ]

    default:
      return [{ group: "Utama", items: [portal, beranda] }, { group: "Bantuan & Akun", items: [panduan, profil] }]
  }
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

export function Sidebar({ user }: { user: User | null }) {
  const pathname = usePathname()
  const role = user?.role ?? "staf"
  const isSppdMode = pathname.startsWith("/internal/sppd")
  const isKepegawaianMode = pathname.startsWith("/internal/kepegawaian")
  const isCompactMode = isSppdMode || isKepegawaianMode
  const navItems = isSppdMode
    ? getSppdNavItems()
    : isKepegawaianMode
    ? getKepegawaianNavItems()
    : getNavItems(role)

  return (
    <aside className="w-64 shrink-0 bg-gradient-to-b from-[#13261C] via-[#102018] to-[#0B1711] border-r border-[#D9A400]/20 h-full flex-1 flex flex-col shadow-2xl lg:shadow-none relative overflow-hidden">
      {/* Ornamen lisplang Papan Cantik */}
      <PapanCantikRibbon className="opacity-85 shrink-0" />

      {/* Logo */}
      <div className="px-4 py-4 border-b border-white/10">
        <Link
          href={isSppdMode ? "/internal/sppd" : isKepegawaianMode ? "/internal/kepegawaian" : "/internal/portal"}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 rounded-xl bg-white/95 p-1 flex items-center justify-center shrink-0 border border-[#D9A400]/45 shadow-xs transition-transform duration-300 group-hover:scale-105">
            <img src="/logo-lingga.png" alt="Logo Lingga" className="h-full w-auto object-contain" />
          </div>
          <div className="min-w-0">
            <p className="text-white font-serif font-bold text-sm leading-none tracking-tight">
              POPMI KTP
            </p>
            <p className="text-[#E8C252] text-[10px] font-semibold uppercase tracking-[0.14em] mt-1 truncate">
              {isSppdMode
                ? "Modul SPPD · e-TEPI"
                : isKepegawaianMode
                ? "Modul Kepegawaian"
                : "Temiang Pesisir"}
            </p>
          </div>
        </Link>
      </div>

      {/* User Info */}
      {user && (
        <div className="px-3 pt-3 pb-1">
          <Link
            href="/internal/profil"
            className="px-3 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 flex items-center gap-2.5 transition-all group"
            title="Lihat Profil Saya"
          >
            <div className="w-8 h-8 rounded-full bg-[#D9A400] flex items-center justify-center text-[#13261C] text-xs font-bold shrink-0 overflow-hidden ring-2 ring-[#D9A400]/30">
              {user.foto_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.foto_url} alt={user.nama} className="w-full h-full object-cover" />
              ) : (
                <span>{user.nama.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-white text-xs font-semibold truncate leading-tight group-hover:text-[#E8C252] transition-colors">
                {user.nama}
              </p>
              <p className="text-[#E8C252]/80 text-[10px] font-medium mt-0.5 truncate">
                {ROLE_LABELS[role]}
              </p>
            </div>
          </Link>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {navItems.map((group) => (
          <div key={group.group} className={isCompactMode ? "mb-3.5" : "mb-4"}>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.16em] px-2.5 mb-1.5">
              {group.group}
            </p>
            {group.items.map((item) => {
              const isActive = (() => {
                if (pathname === item.href) return true
                if (item.href === "/internal/sppd" || item.href === "/internal/kepegawaian") return false
                if (item.href === "/internal/surat") {
                  return pathname.startsWith("/internal/surat/") && !pathname.startsWith("/internal/surat/baru")
                }
                return pathname.startsWith(item.href + "/")
              })()

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-2.5 px-2.5 rounded-xl font-medium mb-0.5 transition-all duration-200",
                    isCompactMode ? "py-1.5 text-[13px]" : "py-2 text-[13.5px]",
                    isActive
                      ? "bg-white/[0.13] text-white border border-[#D9A400]/45 shadow-[0_8px_20px_-12px_rgba(217,164,0,0.65)]"
                      : "text-white/65 border border-transparent hover:bg-white/[0.06] hover:text-white hover:translate-x-1"
                  )}
                >
                  {isActive && (
                    <span
                      className="w-1 h-4 rounded-full bg-[#D9A400] shrink-0 -ml-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <item.icon
                    className={cn(
                      "w-4 h-4 shrink-0 transition-colors",
                      isActive ? "text-[#E8C252]" : "text-white/60"
                    )}
                  />
                  <span className="truncate">{item.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto shrink-0 text-[#E8C252]" />}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="relative px-3 py-3 border-t border-white/10 overflow-hidden">
        <TampukManggisMark className="w-16 h-16 text-[#D9A400]/10 absolute -right-4 -bottom-4 pointer-events-none" />
        <Link
          href="/internal/login"
          className="relative flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-white/70 hover:bg-red-500/15 hover:text-red-200 border border-transparent hover:border-red-400/25 transition-all w-full"
        >
          <LogOut className="w-4 h-4" />
          Keluar Sistem
        </Link>
      </div>
    </aside>
  )
}
