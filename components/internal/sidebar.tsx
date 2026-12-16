"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import type { User, UserRole } from "@/lib/auth"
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
} from "lucide-react"

type NavItem = { href: string; label: string; icon: React.ElementType }
type NavGroup = { group: string; items: NavItem[] }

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
  const navItems = isSppdMode ? getSppdNavItems() : getNavItems(role)

  return (
    <aside className="w-64 shrink-0 bg-hijau h-full flex-1 flex flex-col shadow-xl lg:shadow-none">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/10">
        <Link href={isSppdMode ? "/internal/sppd" : "/internal/portal"} className="flex items-center gap-2.5">
          <div className="h-10 shrink-0 flex items-center justify-center">
            <img src="/logo-lingga.png" alt="Logo Lingga" className="h-full w-auto object-contain" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-none">POPMI KTP</p>
            <p className="text-white/50 text-xs mt-0.5">
              {isSppdMode ? "Modul SPPD · e-TEPI" : "Internal Kecamatan"}
            </p>
          </div>
        </Link>
      </div>

      {/* User Info */}
      {user && (
        <Link
          href="/internal/profil"
          className="px-4 py-3 border-b border-white/10 flex items-center gap-2.5 hover:bg-white/5 transition-colors group"
          title="Lihat Profil Saya"
        >
          <div className="w-8 h-8 rounded-full bg-kuning flex items-center justify-center text-teks text-xs font-bold shrink-0 overflow-hidden border border-white/20">
            {user.foto_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.foto_url} alt={user.nama} className="w-full h-full object-cover" />
            ) : (
              <span>{user.nama.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()}</span>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-semibold truncate leading-tight group-hover:text-kuning transition-colors">{user.nama}</p>
            <p className="text-white/50 text-[10px] mt-0.5">{ROLE_LABELS[role]}</p>
          </div>
        </Link>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {navItems.map((group) => (
          <div key={group.group} className={isSppdMode ? "mb-3.5" : "mb-5"}>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest px-2 mb-1">
              {group.group}
            </p>
            {group.items.map((item) => {
              const isActive = (() => {
                if (pathname === item.href) return true
                if (item.href === "/internal/sppd") return false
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
                    "flex items-center gap-2.5 px-2.5 rounded-lg font-medium mb-0.5 transition-all duration-200",
                    isSppdMode ? "py-1.5 text-[13px]" : "py-2 text-sm",
                    isActive
                      ? "bg-kuning text-teks shadow-xs"
                      : "text-white/75 hover:bg-white/10 hover:text-white hover:translate-x-0.5"
                  )}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto shrink-0" />}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-white/10">
        <Link
          href="/internal/login"
          className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium text-white/60 hover:bg-white/10 hover:text-white transition-colors w-full"
        >
          <LogOut className="w-4 h-4" />
          Keluar
        </Link>
      </div>
    </aside>
  )
}
