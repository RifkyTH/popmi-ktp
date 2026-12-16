"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Clock, X } from "lucide-react"
import type { UserRole } from "@/lib/auth"
import { TampukManggisMark, SelembayungDivider } from "@/components/ui/melayu-ornaments"
import { cn } from "@/lib/utils"

export type CoreModule = {
  num: string
  id:
    | "pelayanan"
    | "pengaduan"
    | "keuangan"
    | "sppd"
    | "disposisi"
    | "pemerintahan_desa"
    | "kepegawaian"
    | "aset"
  title: string
  subtitle: string
  href?: string
  statusText: string
  highlights: string[]
  available: boolean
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

  const firstName = userName.split(" ")[0] || userName

  const canAccessPelayanan = userRole !== "petugas"
  const canAccessPengaduan = userRole !== "camat" && userRole !== "staf"

  const modules: CoreModule[] = [
    {
      num: "01",
      id: "pelayanan",
      title: "Pelayanan & Persuratan",
      subtitle:
        "Surat rekomendasi desa, verifikasi berjenjang, TTD Camat, & arsip digital.",
      href: canAccessPelayanan ? "/internal/beranda" : "/internal/informasi",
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
      href: canAccessPengaduan ? "/internal/aduan" : "/internal/beranda",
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
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4A3E31]/55">
              Total Surat
            </p>
            <p className="font-serif text-2xl font-bold text-[#13261C] tabular-nums">
              {totalSurat}
            </p>
          </div>
          <div className="h-8 w-px bg-[#13261C]/15" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4A3E31]/55">
              Aduan Aktif
            </p>
            <p className="font-serif text-2xl font-bold text-[#8E6506] tabular-nums">
              {aduanMenunggu}
            </p>
          </div>
          <div className="h-8 w-px bg-[#13261C]/15 hidden sm:block" />
          <div className="hidden sm:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4A3E31]/55">
              Modul
            </p>
            <p className="font-serif text-2xl font-bold text-[#13261C]">
              4 <span className="text-sm font-normal text-[#4A3E31]/50">/ 8</span>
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

      {/* 8 Pilar Modul Kecamatan — Matriks Arsitektural 1px Hairline (2 baris x 4 kolom) */}
      <div
        className="animate-fade-up grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#13261C]/15 border border-[#13261C]/20 rounded-2xl overflow-hidden shadow-[0_24px_60px_-28px_rgba(19,38,28,0.28)]"
        style={{ animationDelay: "120ms" }}
      >
        {modules.map((mod) => {
          const innerContent = (
            <div
              className={cn(
                "group relative h-full min-h-[178px] p-5 flex flex-col justify-between transition-colors duration-300 overflow-hidden",
                mod.available
                  ? "bg-white/95 hover:bg-[#13261C] text-[#13261C] hover:text-white cursor-pointer"
                  : "bg-[#FBF8F0] hover:bg-[#F4EEDD] text-[#13261C]/80 cursor-pointer"
              )}
            >
              {/* Garis emas tipis di atas yang memanjang saat hover */}
              <div
                className={cn(
                  "absolute top-0 left-0 h-[3px] w-0 transition-all duration-500 ease-out group-hover:w-full",
                  mod.available ? "bg-[#D9A400]" : "bg-[#D9A400]/50"
                )}
              />

              {/* Ornamen Tampuk Manggis samar di sudut kanan atas saat hover */}
              <TampukManggisMark
                className={cn(
                  "w-20 h-20 absolute -right-4 -top-4 transition-all duration-700 pointer-events-none",
                  mod.available
                    ? "text-[#D9A400]/10 group-hover:text-[#D9A400]/20 group-hover:rotate-45 group-hover:scale-110"
                    : "text-[#13261C]/[0.04] group-hover:rotate-12"
                )}
              />

              {/* Bagian Atas: Nomor Melayu + Status */}
              <div className="relative space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-serif text-xs font-bold tracking-widest transition-colors duration-300",
                      mod.available
                        ? "text-[#9A6E05] group-hover:text-[#E8C252]"
                        : "text-[#13261C]/40"
                    )}
                  >
                    {mod.num}
                  </span>

                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-wide transition-colors duration-300",
                      mod.available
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
                </div>

                <div className="space-y-1 pt-0.5">
                  <h2 className="font-serif text-lg font-bold tracking-tight leading-snug">
                    {mod.title}
                  </h2>
                  <p
                    className={cn(
                      "text-[11.5px] leading-relaxed transition-colors duration-300 line-clamp-3",
                      mod.available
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
                  mod.available
                    ? "border-[#13261C]/10 group-hover:border-white/15"
                    : "border-[#13261C]/10"
                )}
              >
                <span
                  className={cn(
                    "text-[10.5px] font-medium truncate transition-colors duration-300",
                    mod.available
                      ? "text-[#4A3E31]/65 group-hover:text-white/65"
                      : "text-[#4A3E31]/55"
                  )}
                >
                  {mod.highlights.join(" · ")}
                </span>

                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 text-[11px] font-bold uppercase tracking-wider shrink-0 transition-all duration-300",
                    mod.available
                      ? "text-[#13261C] group-hover:text-[#E8C252]"
                      : "text-[#8E6506]"
                  )}
                >
                  <span>{mod.available ? "Masuk" : "Info"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          )

          if (mod.available && mod.href) {
            return (
              <Link
                key={mod.id}
                href={mod.href}
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D9A400]"
              >
                {innerContent}
              </Link>
            )
          }

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setUpcomingNotice(mod)}
              className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D9A400]"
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
    </div>
  )
}
