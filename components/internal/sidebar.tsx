"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import type { User } from "@/lib/auth"
import { canAccessInternalRoute, getRouteAccessRequirement, ROLE_LABELS } from "@/lib/roles"
import { AccessDeniedModal } from "@/components/internal/access-denied-modal"
import { PapanCantikRibbon, TampukManggisMark } from "@/components/ui/melayu-ornaments"
import {
  LayoutDashboard,
  LayoutGrid,
  FileText,
  FilePlus,
  Archive,
  BarChart3,
  Settings,
  LogOut,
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
  Lock,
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

function getNavItems(): NavGroup[] {
  const portal: NavItem = { href: "/internal/portal", label: "Menu Modul", icon: LayoutGrid }
  const beranda: NavItem = { href: "/internal/beranda", label: "Beranda", icon: LayoutDashboard }
  const daftarSurat: NavItem = { href: "/internal/surat", label: "Daftar Surat", icon: FileText }
  const buatSurat: NavItem = { href: "/internal/surat/baru", label: "Buat Surat Baru", icon: FilePlus }
  const arsip: NavItem = { href: "/internal/arsip", label: "Arsip Surat", icon: Archive }
  const aduan: NavItem = { href: "/internal/aduan", label: "Aduan Masyarakat", icon: MessageSquareWarning }
  const informasi: NavItem = { href: "/internal/informasi", label: "Publikasi & Berita", icon: Newspaper }
  const rekap: NavItem = { href: "/internal/rekap", label: "Rekap & Statistik", icon: BarChart3 }
  const pengaturan: NavItem = { href: "/internal/pengaturan", label: "Pengaturan", icon: Settings }
  const pengguna: NavItem = { href: "/internal/pengguna", label: "Manajemen User", icon: Users }
  const panduan: NavItem = { href: "/internal/panduan", label: "Panduan Sistem", icon: BookOpen }
  const profil: NavItem = { href: "/internal/profil", label: "Profil Saya", icon: UserIcon }

  return [
    { group: "Utama", items: [portal, beranda] },
    { group: "Surat & Rekomendasi", items: [daftarSurat, buatSurat, arsip] },
    { group: "Pelayanan & Publikasi", items: [informasi, aduan, rekap] },
    { group: "Sistem", items: [pengguna, pengaturan] },
    { group: "Bantuan & Akun", items: [panduan, profil] },
  ]
}

export function Sidebar({ user }: { user: User | null }) {
  const pathname = usePathname()
  const [deniedItem, setDeniedItem] = useState<NavItem | null>(null)
  const role = user?.role ?? "staf"
  const isSppdMode = pathname.startsWith("/internal/sppd")
  const isKepegawaianMode = pathname.startsWith("/internal/kepegawaian")
  const isCompactMode = isSppdMode || isKepegawaianMode
  const navItems = isSppdMode
    ? getSppdNavItems()
    : isKepegawaianMode
    ? getKepegawaianNavItems()
    : getNavItems()

  return (
    <aside className="w-64 shrink-0 bg-gradient-to-b from-[#13261C] via-[#102018] to-[#0B1711] border-r border-[#D9A400]/20 h-full flex-1 flex flex-col shadow-2xl lg:shadow-none relative overflow-hidden">
      {/* Ornamen lisplang Papan Cantik */}
      <PapanCantikRibbon className="opacity-85 shrink-0" />

      {/* Logo */}
      <div className="px-4 py-4 border-b border-white/[0.07]">
        <Link
          href={isSppdMode ? "/internal/sppd" : isKepegawaianMode ? "/internal/kepegawaian" : "/internal/portal"}
          className="flex items-center gap-3 group"
        >
          <div className="w-9 h-9 rounded-xl bg-white/95 p-1 flex items-center justify-center shrink-0 ring-1 ring-[#D9A400]/40 shadow-sm transition-transform duration-300 group-hover:scale-105">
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
            className="px-2.5 py-2 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] flex items-center gap-2.5 transition-all duration-200 group"
            title="Lihat Profil Saya"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F0CB5A] to-[#C69200] flex items-center justify-center text-[#13261C] text-xs font-bold shrink-0 overflow-hidden ring-2 ring-[#D9A400]/25">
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
              <p className="text-white/55 text-[10px] font-medium mt-0.5 truncate flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span className="truncate">{ROLE_LABELS[role]}</span>
              </p>
            </div>
          </Link>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {navItems.map((group) => (
          <div key={group.group} className={isCompactMode ? "mb-4" : "mb-5"}>
            <p className="text-white/35 text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 mb-1.5">
              {group.group}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const hasAccess = canAccessInternalRoute(role, item.href)
                const isActive = (() => {
                  if (!hasAccess) return false
                  if (pathname === item.href) return true
                  if (item.href === "/internal/sppd" || item.href === "/internal/kepegawaian") return false
                  if (item.href === "/internal/surat") {
                    return pathname.startsWith("/internal/surat/") && !pathname.startsWith("/internal/surat/baru")
                  }
                  return pathname.startsWith(item.href + "/")
                })()

                if (!hasAccess) {
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => setDeniedItem(item)}
                      title={`${item.label} (Tidak Mempunyai Akses)`}
                      className={cn(
                        "group relative flex items-center gap-2.5 px-2.5 rounded-xl font-medium transition-all duration-200 w-full text-left cursor-pointer",
                        isCompactMode ? "py-1.5 text-[13px]" : "py-2 text-[13px]",
                        "text-white/35 hover:text-white/70 hover:bg-white/[0.035]"
                      )}
                    >
                      <item.icon className="w-4 h-4 shrink-0 text-white/30 group-hover:text-white/55 transition-colors" />
                      <span className="truncate">{item.label}</span>
                      <Lock className="w-3 h-3 ml-auto shrink-0 text-white/25 group-hover:text-[#E8C252]/75 transition-colors" />
                    </button>
                  )
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group relative flex items-center gap-2.5 px-2.5 rounded-xl font-medium transition-all duration-200",
                      isCompactMode ? "py-1.5 text-[13px]" : "py-2 text-[13px]",
                      isActive
                        ? "bg-gradient-to-r from-[#D9A400]/18 via-white/[0.07] to-transparent text-white font-semibold"
                        : "text-white/65 hover:bg-white/[0.045] hover:text-white"
                    )}
                  >
                    {isActive && (
                      <span
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r-full bg-gradient-to-b from-[#F6EACB] to-[#D9A400] shadow-[0_0_10px_rgba(232,194,82,0.75)]"
                        aria-hidden="true"
                      />
                    )}
                    <item.icon
                      className={cn(
                        "w-4 h-4 shrink-0 transition-all duration-200",
                        isActive
                          ? "text-[#E8C252]"
                          : "text-white/50 group-hover:text-white/85 group-hover:scale-105"
                      )}
                    />
                    <span className="truncate transition-transform duration-200 group-hover:translate-x-0.5">
                      {item.label}
                    </span>
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#E8C252] ml-auto shrink-0 shadow-[0_0_8px_#E8C252]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="relative px-3 py-3 border-t border-white/[0.07] overflow-hidden">
        <TampukManggisMark className="w-16 h-16 text-[#D9A400]/10 absolute -right-4 -bottom-4 pointer-events-none" />
        <Link
          href="/internal/login"
          className="relative flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-white/60 hover:bg-red-500/12 hover:text-red-200 transition-all w-full"
        >
          <LogOut className="w-4 h-4" />
          Keluar Sistem
        </Link>
      </div>

      {/* Modal Informasi Tidak Mempunyai Akses */}
      <AccessDeniedModal
        open={deniedItem !== null}
        onClose={() => setDeniedItem(null)}
        menuTitle={`Menu ${deniedItem?.label ?? ""}`}
        userRoleLabel={ROLE_LABELS[role] ?? role}
        allowedRolesText={deniedItem ? getRouteAccessRequirement(deniedItem.href) : ""}
      />
    </aside>
  )
}
