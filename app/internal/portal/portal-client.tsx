"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Clock, Lock, Settings, Users, X } from "lucide-react"
import type { UserRole } from "@/lib/auth"
import {
  canAccessInternalRoute,
  canAccessModule,
  MODULE_ALLOWED_SUMMARY,
  PortalModuleId,
  getRouteAccessRequirement,
} from "@/lib/roles"
import { TampukManggisMark, SelembayungDivider } from "@/components/ui/melayu-ornaments"
import { AccessDeniedModal } from "@/components/internal/access-denied-modal"
import { cn } from "@/lib/utils"

export type CoreModule = {
  num: string
  id: PortalModuleId
  title: string
  subtitle: string
  href?: string
  statusText: string
  highlights: string[]
  available: boolean
}

export function PortalHeaderUtility({
  userRole,
  userRoleLabel,
}: {
  userRole: UserRole
  userRoleLabel: string
}) {
  const [deniedMenu, setDeniedMenu] = useState<{ title: string; allowed: string } | null>(null)

  const utilityItems = [
    { href: "/internal/pengguna", label: "Pengguna", icon: Users },
    { href: "/internal/pengaturan", label: "Pengaturan", icon: Settings },
  ]

  return (
    <>
      {utilityItems.map((item) => {
        const hasAccess = canAccessInternalRoute(userRole, item.href)
        const Icon = item.icon

        if (hasAccess) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Icon className="w-3.5 h-3.5 text-[#E8C252]" />
              <span>{item.label}</span>
            </Link>
          )
        }

        return (
          <button
            key={item.href}
            type="button"
            onClick={() =>
              setDeniedMenu({
                title: `Menu ${item.label}`,
                allowed: getRouteAccessRequirement(item.href),
              })
            }
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-white/45 hover:text-white/75 hover:bg-white/5 transition-colors cursor-pointer"
            title={`${item.label} (Akses Terbatas)`}
          >
            <Icon className="w-3.5 h-3.5 text-white/40" />
            <span>{item.label}</span>
            <Lock className="w-3 h-3 text-[#E8C252]/65" />
          </button>
        )
      })}

      <AccessDeniedModal
        open={deniedMenu !== null}
        onClose={() => setDeniedMenu(null)}
        menuTitle={deniedMenu?.title ?? ""}
        userRoleLabel={userRoleLabel}
        allowedRolesText={deniedMenu?.allowed ?? ""}
      />
    </>
  )
}

export function PortalClient({
  userName,
  userJabatan,
  userRoleLabel,
  userRole,
  totalSurat,
  aduanMenunggu,
}: {
  userName: string
  userJabatan: string
  userRoleLabel: string
  userRole: UserRole
  totalSurat: number
  aduanMenunggu: number
}) {
  const [upcomingNotice, setUpcomingNotice] = useState<CoreModule | null>(null)
  const [deniedModule, setDeniedModule] = useState<CoreModule | null>(null)

  const firstName = userName.split(" ")[0] || userName

  const modules: CoreModule[] = [
    {
      num: "01",
      id: "pelayanan",
      title: "Pelayanan & Persuratan",
      subtitle:
        "Surat rekomendasi desa, verifikasi berjenjang, TTD Camat, & arsip digital.",
      href: "/internal/beranda",
      statusText: `${totalSurat} Dokumen`,
      highlights: ["Surat", "Arsip", "Publikasi"],
      available: true,
    },
    {
      num: "02",
      id: "pengaduan",
      title: "Posko Pengaduan",
      subtitle:
        "Aspirasi warga pesisir, verifikasi foto & GPS, disposisi, serta tindak lanjut.",
      href: "/internal/aduan",
      statusText: aduanMenunggu > 0 ? `${aduanMenunggu} Menunggu` : "Terpantau",
      highlights: ["Tiket Aduan", "Disposisi", "Respon"],
      available: true,
    },
    {
      num: "03",
      id: "keuangan",
      title: "Keuangan Kecamatan",
      subtitle:
        "Penatausahaan anggaran, verifikasi SPJ belanja kegiatan, & realisasi kas.",
      statusText: "Tahap Pengembangan",
      highlights: ["RKA", "SPJ", "Realisasi"],
      available: false,
    },
    {
      num: "04",
      id: "sppd",
      title: "SPPD & Surat Tugas",
      subtitle:
        "Penerbitan SPT, Surat Tugas, Nota Dinas, Kuitansi, Rincian Biaya, & Verifikasi.",
      href: "/internal/sppd",
      statusText: "8 Naskah SPPD",
      highlights: ["SPT & Tugas", "Kuitansi", "Rincian Biaya"],
      available: true,
    },
    {
      num: "05",
      id: "disposisi",
      title: "Disposisi & Agenda",
      subtitle:
        "Buku agenda surat masuk/keluar umum, lembar disposisi pimpinan, & undangan.",
      statusText: "Tahap Pengembangan",
      highlights: ["Surat Masuk", "Disposisi", "Agenda"],
      available: false,
    },
    {
      num: "06",
      id: "pemerintahan_desa",
      title: "Pemerintahan Desa",
      subtitle:
        "Data perangkat desa & BPD Tajur Biru, Temiang, Pulau Batang, serta DD/ADD.",
      statusText: "Tahap Pengembangan",
      highlights: ["Perangkat Desa", "BPD", "DD / ADD"],
      available: false,
    },
    {
      num: "07",
      id: "kepegawaian",
      title: "Kepegawaian & Cuti",
      subtitle:
        "Direktori ASN/PPPK/honorer kecamatan, pengajuan izin cuti, dan jadwal KGB.",
      href: "/internal/kepegawaian",
      statusText: "ASN, Cuti & KGB",
      highlights: ["Data ASN", "Izin Cuti", "KGB"],
      available: true,
    },
    {
      num: "08",
      id: "aset",
      title: "Aset & Inventaris",
      subtitle:
        "Pendataan Barang Milik Daerah (BMD), kendaraan dinas, & pemeliharaan.",
      statusText: "Tahap Pengembangan",
      highlights: ["BMD", "Armada", "Perawatan"],
      available: false,
    },
  ]

  const accessibleCount = modules.filter((m) => canAccessModule(userRole, m.id)).length

  return (
    <div className="max-w-6xl mx-auto w-full space-y-7">
      {/* Masthead Tipografi Melayu */}
      <div className="animate-fade-up flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-[#13261C]/15">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8E6506]">
            <span>Balai Kerja Digital · Temiang Pesisir</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#13261C] tracking-tight leading-[1.1]">
            Selamat bertugas, {firstName}.
          </h1>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#4A3E31]/80">
            <span className="font-semibold text-[#13261C]">
              {userJabatan || userRoleLabel}
            </span>
            <span className="text-[#D9A400]">•</span>
            <span className="italic font-serif">
              &ldquo;Satu Sistem, Surat Tertib, Aduan Terpantau.&rdquo;
            </span>
          </div>
        </div>

        {/* Ringkasan Angka Minimalis */}
        <div className="flex items-center gap-6 shrink-0 pt-1 md:pt-0">
          {canAccessModule(userRole, "pelayanan") && (
            <>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4A3E31]/55">
                  Total Surat
                </p>
                <p className="font-serif text-2xl font-bold text-[#13261C] tabular-nums">
                  {totalSurat}
                </p>
              </div>
              <div className="h-8 w-px bg-[#13261C]/15" />
            </>
          )}
          {canAccessModule(userRole, "pengaduan") && (
            <>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4A3E31]/55">
                  Aduan Aktif
                </p>
                <p className="font-serif text-2xl font-bold text-[#8E6506] tabular-nums">
                  {aduanMenunggu}
                </p>
              </div>
              <div className="h-8 w-px bg-[#13261C]/15 hidden sm:block" />
            </>
          )}
          <div className="hidden sm:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4A3E31]/55">
              Akses Modul
            </p>
            <p className="font-serif text-2xl font-bold text-[#13261C]">
              {accessibleCount}{" "}
              <span className="text-sm font-normal text-[#4A3E31]/50">
                / {modules.length}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Notifikasi Modul Segera Hadir */}
      {upcomingNotice && (
        <div className="animate-fade-up bg-[#13261C] text-white rounded-xl px-4 py-3 flex items-center justify-between gap-4 border border-[#D9A400]/40 shadow-sm">
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <Clock className="w-4 h-4 text-[#E8C252] shrink-0" />
            <span>
              Modul <strong className="text-[#E8C252]">{upcomingNotice.title}</strong> ({upcomingNotice.highlights.join(", ")}) disiapkan untuk tahap pengembangan berikutnya.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setUpcomingNotice(null)}
            className="p-1 text-white/60 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label="Tutup pemberitahuan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Matriks 8 Modul Inti (Bento Modern & Akses Berdasarkan Role) */}
      <div
        className="animate-fade-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
        style={{ animationDelay: "120ms" }}
      >
        {modules.map((mod) => {
          const hasAccess = canAccessModule(userRole, mod.id)
          const isOpenActive = hasAccess && mod.available

          const innerContent = (
            <div
              className={cn(
                "group relative h-full min-h-[178px] p-5 rounded-2xl flex flex-col justify-between transition-all duration-300 overflow-hidden",
                !hasAccess
                  ? "bg-white/55 backdrop-blur-md border border-[#13261C]/[0.08] hover:bg-white/80 hover:border-[#13261C]/15 text-[#13261C]/60 shadow-[0_2px_10px_-6px_rgba(19,38,28,0.06)] cursor-pointer"
                  : isOpenActive
                  ? "bg-white/95 backdrop-blur-md border border-[#13261C]/10 hover:border-[#13261C] hover:bg-[#13261C] text-[#13261C] hover:text-white shadow-[0_4px_20px_-10px_rgba(19,38,28,0.14)] hover:shadow-[0_22px_40px_-16px_rgba(19,38,28,0.35)] hover:-translate-y-0.5 cursor-pointer"
                  : "bg-[#FFFCF5]/90 backdrop-blur-md border border-[#D9A400]/22 hover:border-[#D9A400]/45 hover:bg-[#FAF3E1] text-[#13261C]/85 shadow-[0_2px_12px_-6px_rgba(19,38,28,0.08)] cursor-pointer"
              )}
            >
              {/* Garis emas tipis di atas yang memanjang saat hover */}
              <div
                className={cn(
                  "absolute top-0 left-0 h-[2.5px] w-0 transition-all duration-500 ease-out group-hover:w-full",
                  !hasAccess
                    ? "bg-[#13261C]/20"
                    : isOpenActive
                    ? "bg-[#D9A400]"
                    : "bg-[#D9A400]/50"
                )}
              />

              {/* Ornamen Tampuk Manggis samar di sudut kanan atas saat hover */}
              <TampukManggisMark
                className={cn(
                  "w-20 h-20 absolute -right-4 -top-4 transition-all duration-700 pointer-events-none",
                  isOpenActive
                    ? "text-[#D9A400]/10 group-hover:text-[#D9A400]/20 group-hover:rotate-45 group-hover:scale-110"
                    : "text-[#13261C]/[0.035] group-hover:rotate-12"
                )}
              />

              {/* Bagian Atas: Nomor Melayu + Status / Akses */}
              <div className="relative space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-serif text-xs font-bold tracking-widest transition-colors duration-300",
                      isOpenActive
                        ? "text-[#9A6E05] group-hover:text-[#E8C252]"
                        : "text-[#13261C]/35"
                    )}
                  >
                    {mod.num}
                  </span>

                  {!hasAccess ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#13261C]/[0.05] text-[10px] font-semibold tracking-wide text-[#4A3E31]/65">
                      <Lock className="w-2.5 h-2.5 text-[#8E6506]/75 shrink-0" />
                      <span>Terkunci</span>
                    </span>
                  ) : (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-wide transition-colors duration-300",
                        isOpenActive
                          ? "text-[#2F4A3C]/75 group-hover:text-[#F6EACB]"
                          : "text-[#8E6506]/80"
                      )}
                    >
                      <span
                        className={cn(
                          "w-1.5 h-1.5 rounded-full shrink-0",
                          mod.available ? "bg-emerald-500" : "bg-[#D9A400]"
                        )}
                      />
                      {mod.statusText}
                    </span>
                  )}
                </div>

                <div className="space-y-1 pt-0.5">
                  <h2 className="font-serif text-lg font-bold tracking-tight leading-snug">
                    {mod.title}
                  </h2>
                  <p
                    className={cn(
                      "text-[11.5px] leading-relaxed transition-colors duration-300 line-clamp-3",
                      !hasAccess
                        ? "text-[#4A3E31]/55"
                        : isOpenActive
                        ? "text-[#4A3E31]/80 group-hover:text-white/75"
                        : "text-[#4A3E31]/65"
                    )}
                  >
                    {mod.subtitle}
                  </p>
                </div>
              </div>

              {/* Bagian Bawah: Ruang Lingkup + Aksi */}
              <div
                className={cn(
                  "relative mt-4 pt-3 border-t flex items-center justify-between gap-2 transition-colors duration-300",
                  isOpenActive
                    ? "border-[#13261C]/[0.08] group-hover:border-white/15"
                    : "border-[#13261C]/[0.07]"
                )}
              >
                <span
                  className={cn(
                    "text-[10.5px] font-medium truncate transition-colors duration-300",
                    isOpenActive
                      ? "text-[#4A3E31]/65 group-hover:text-white/65"
                      : "text-[#4A3E31]/50"
                  )}
                >
                  {mod.highlights.join(" · ")}
                </span>

                {!hasAccess ? (
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold tracking-wide shrink-0 text-[#4A3E31]/60 group-hover:text-[#13261C]/80 transition-colors">
                    <Lock className="w-3 h-3" />
                    <span>Terbatas</span>
                  </span>
                ) : (
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 text-[11px] font-bold uppercase tracking-wider shrink-0 transition-all duration-300",
                      isOpenActive
                        ? "text-[#13261C] group-hover:text-[#E8C252]"
                        : "text-[#8E6506]"
                    )}
                  >
                    <span>{mod.available ? "Masuk" : "Info"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                )}
              </div>
            </div>
          )

          if (hasAccess && mod.available && mod.href) {
            return (
              <Link
                key={mod.id}
                href={mod.href}
                className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A400]"
              >
                {innerContent}
              </Link>
            )
          }

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => {
                if (!hasAccess) {
                  setDeniedModule(mod)
                } else {
                  setUpcomingNotice(mod)
                }
              }}
              className="block w-full text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A400]"
            >
              {innerContent}
            </button>
          )
        })}
      </div>

      {/* Garis Selembayung & Desa Binaan */}
      <div
        className="animate-fade-up flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#4A3E31]/65 pt-1"
        style={{ animationDelay: "220ms" }}
      >
        <SelembayungDivider className="w-full sm:w-44" />
        <span className="text-center font-medium tracking-wide">
          Melayani Desa Tajur Biru · Desa Temiang · Desa Pulau Batang
        </span>
        <SelembayungDivider className="w-full sm:w-44 hidden sm:flex" />
      </div>

      {/* Modal Informasi Tidak Mempunyai Akses */}
      <AccessDeniedModal
        open={deniedModule !== null}
        onClose={() => setDeniedModule(null)}
        menuTitle={deniedModule ? `Modul ${deniedModule.title}` : ""}
        userRoleLabel={userRoleLabel}
        allowedRolesText={deniedModule ? MODULE_ALLOWED_SUMMARY[deniedModule.id] : ""}
      />
    </div>
  )
}
