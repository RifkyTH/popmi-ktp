"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutGrid, ExternalLink, ChevronRight } from "lucide-react"
import type { User } from "@/lib/auth"

function getBreadcrumb(pathname: string): { section: string; page: string } {
  if (pathname.startsWith("/internal/sppd")) {
    const map: Record<string, string> = {
      "/internal/sppd": "Beranda SPPD",
      "/internal/sppd/spt": "Surat Perintah Tugas",
      "/internal/sppd/surat-tugas": "Surat Tugas",
      "/internal/sppd/nota-dinas": "Nota Dinas",
      "/internal/sppd/kuitansi": "Kuitansi Pembayaran",
      "/internal/sppd/rincian-biaya": "Rincian Biaya",
      "/internal/sppd/daftar-pengeluaran": "Pengeluaran Riil",
      "/internal/sppd/pernyataan": "Pernyataan Tdk Menginap",
      "/internal/sppd/verifikasi": "Lembar Verifikasi",
      "/internal/sppd/riwayat": "Riwayat & Arsip SPPD",
      "/internal/sppd/kepegawaian": "Data Pegawai & Kop",
    }
    return { section: "SPPD & Surat Tugas", page: map[pathname] || "Dokumen SPPD" }
  }

  if (pathname.startsWith("/internal/kepegawaian/cuti")) {
    return { section: "Kepegawaian", page: "Pengajuan & Izin Cuti" }
  }
  if (pathname.startsWith("/internal/kepegawaian/kgb")) {
    return { section: "Kepegawaian", page: "Kenaikan Pangkat & KGB" }
  }
  if (pathname.startsWith("/internal/kepegawaian")) {
    return { section: "Kepegawaian", page: "Direktori Pegawai" }
  }

  if (pathname.startsWith("/internal/surat/baru")) {
    return { section: "Pelayanan Surat", page: "Buat Surat Baru" }
  }
  if (pathname.includes("/edit")) {
    return { section: "Pelayanan Surat", page: "Edit Surat" }
  }
  if (pathname.startsWith("/internal/surat/")) {
    return { section: "Pelayanan Surat", page: "Detail & Disposisi Surat" }
  }
  if (pathname.startsWith("/internal/surat")) {
    return { section: "Pelayanan Surat", page: "Daftar Surat" }
  }
  if (pathname.startsWith("/internal/arsip")) {
    return { section: "Pelayanan Surat", page: "Arsip Digital" }
  }
  if (pathname.startsWith("/internal/aduan/")) {
    return { section: "Posko Pengaduan", page: "Detail Aduan" }
  }
  if (pathname.startsWith("/internal/aduan")) {
    return { section: "Posko Pengaduan", page: "Daftar Aduan Warga" }
  }
  if (pathname.startsWith("/internal/informasi")) {
    return { section: "Publikasi", page: "Berita & Informasi" }
  }
  if (pathname.startsWith("/internal/rekap")) {
    return { section: "Laporan", page: "Rekap & Statistik" }
  }
  if (pathname.startsWith("/internal/pengguna")) {
    return { section: "Sistem", page: "Manajemen Pengguna" }
  }
  if (pathname.startsWith("/internal/pengaturan")) {
    return { section: "Sistem", page: "Pengaturan & Audit" }
  }
  if (pathname.startsWith("/internal/panduan")) {
    return { section: "Bantuan", page: "Panduan Sistem" }
  }
  if (pathname.startsWith("/internal/profil")) {
    return { section: "Akun", page: "Profil & TTD Saya" }
  }
  return { section: "Pelayanan", page: "Beranda Ringkasan" }
}

export function TopBarClient({ user }: { user: User | null }) {
  const pathname = usePathname()
  const { section, page } = getBreadcrumb(pathname)

  const nama = user?.nama || "Aparatur Kecamatan"
  const role = user?.role || "staf"
  const fotoUrl = user?.foto_url
  const inisial = nama
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase()

  return (
    <header className="sticky top-0 z-30 bg-[#FAF6EC]/85 backdrop-blur-md border-b border-[#13261C]/10 pl-12 lg:pl-6 pr-4 sm:pr-6 py-2.5 flex items-center justify-between gap-3">
      {/* Left Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs min-w-0">
        <Link
          href="/internal/portal"
          className="hidden sm:inline-flex items-center gap-1 font-semibold text-[#8E6506] hover:text-[#13261C] transition-colors shrink-0"
        >
          POPMI KTP
        </Link>
        <ChevronRight className="hidden sm:block w-3.5 h-3.5 text-[#13261C]/30 shrink-0" />
        <span className="hidden md:inline text-teks/55 font-medium truncate">
          {section}
        </span>
        <ChevronRight className="hidden md:block w-3.5 h-3.5 text-[#13261C]/30 shrink-0" />
        <span className="font-semibold text-[#13261C] truncate">{page}</span>
      </div>

      {/* Right Actions & Profile */}
      <div className="flex items-center gap-2 shrink-0">
        <Link
          href="/internal/portal"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/80 hover:bg-[#13261C] text-[#13261C] hover:text-white border border-[#13261C]/15 text-[11px] font-semibold transition-all duration-200 shadow-2xs"
          title="Kembali ke Menu Modul"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#D9A400]" />
          <span className="hidden sm:inline">Menu Modul</span>
        </Link>

        <Link
          href="/publik"
          className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/70 hover:bg-white text-teks/70 hover:text-[#13261C] border border-[#13261C]/10 text-[11px] font-medium transition-colors"
          title="Lihat Portal Publik"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Publik</span>
        </Link>

        <Link
          href="/internal/profil"
          className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-white/90 hover:bg-white border border-[#13261C]/12 shadow-2xs transition-all group"
          title="Lihat Profil Saya"
        >
          <div className="w-6 h-6 rounded-full bg-[#13261C] flex items-center justify-center text-[#E8C252] text-[10px] font-bold overflow-hidden shrink-0">
            {fotoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={fotoUrl} alt={nama} className="w-full h-full object-cover" />
            ) : (
              <span>{inisial}</span>
            )}
          </div>
          <span className="text-xs font-semibold text-[#13261C] group-hover:text-[#8E6506] transition-colors hidden sm:block max-w-[140px] truncate">
            {nama}
          </span>
          <span className="text-[10px] bg-[#FAF6EC] border border-[#D9A400]/35 text-[#8E6506] px-2 py-0.5 rounded-full font-bold hidden sm:block capitalize">
            {role.replace("_", " ")}
          </span>
        </Link>
      </div>
    </header>
  )
}
