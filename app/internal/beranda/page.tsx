import Link from "next/link"
import { cookies } from "next/headers"
import { getSessionFromCookie } from "@/lib/auth"
import { createServiceClient } from "@/lib/supabase/server"
import { JENIS_SURAT_LABELS, STATUS_LABELS, StatusSurat, JenisSurat } from "@/lib/mock-data/surat"
import { Button } from "@/components/ui/button"
import {
  FilePlus,
  Clock,
  FileCheck,
  FileText,
  Send,
  ArrowRight,
  TrendingUp,
  Building2,
  BarChart3,
  Archive,
  MessageSquareWarning,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from "lucide-react"
import { cn } from "@/lib/utils"
import { EditorialHeader } from "@/components/internal/editorial-header"
import { TampukManggisMark } from "@/components/ui/melayu-ornaments"

export const revalidate = 0

const statusColors: Record<StatusSurat, string> = {
  draf: "bg-gray-100 text-gray-700 border-gray-200",
  verifikasi: "bg-blue-50 text-blue-700 border-blue-200",
  menunggu_ttd: "bg-amber-50 text-amber-700 border-amber-200",
  terbit: "bg-emerald-50 text-emerald-700 border-emerald-200",
  terkirim: "bg-teal-50 text-teal-700 border-teal-200",
}

export default async function BerandaPage() {
  const cookieStore = await cookies()
  const user = getSessionFromCookie(cookieStore.get("silat_session")?.value)
  const supabase = await createServiceClient()

  // Fetch recent 7 surat
  const { data: suratList } = await supabase
    .from("surat")
    .select("id, nomor, jenis, pemohon, desa, tanggal_buat, status, dibuat_oleh")
    .order("tanggal_buat", { ascending: false })
    .limit(7)

  // Fetch counts by status
  const currentMonth = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`

  const { count: totalSemua } = await supabase
    .from("surat")
    .select("*", { count: "exact", head: true })

  const { count: totalBulanIni } = await supabase
    .from("surat")
    .select("*", { count: "exact", head: true })
    .gte("tanggal_buat", `${currentMonth}-01`)

  const { count: draftCount } = await supabase
    .from("surat")
    .select("*", { count: "exact", head: true })
    .eq("status", "draf")

  const { count: verifikasiCount } = await supabase
    .from("surat")
    .select("*", { count: "exact", head: true })
    .eq("status", "verifikasi")

  const { count: menungguCount } = await supabase
    .from("surat")
    .select("*", { count: "exact", head: true })
    .eq("status", "menunggu_ttd")

  const { count: terbitCount } = await supabase
    .from("surat")
    .select("*", { count: "exact", head: true })
    .in("status", ["terbit", "terkirim"])

  const { count: aduanCount } = await supabase
    .from("pengaduan")
    .select("*", { count: "exact", head: true })
    .eq("status", "menunggu")

  const counts = {
    total: totalSemua ?? 0,
    bulanIni: totalBulanIni ?? 0,
    draf: draftCount ?? 0,
    verifikasi: verifikasiCount ?? 0,
    menunggu_ttd: menungguCount ?? 0,
    terbit: terbitCount ?? 0,
    aduanMenunggu: aduanCount ?? 0,
  }

  const surat = suratList || []

  const todayStr = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  })

  const rateSelesai = counts.total > 0 ? Math.round((counts.terbit / counts.total) * 100) : 0

  const shortcuts = [
    {
      num: "01",
      href: "/internal/surat/baru",
      title: "Buat Surat Baru",
      sub: "8 format layanan",
      icon: FilePlus,
    },
    {
      num: "02",
      href: "/internal/arsip",
      title: "Arsip Digital",
      sub: `${counts.terbit} dokumen sah`,
      icon: Archive,
    },
    {
      num: "03",
      href: "/internal/rekap",
      title: "Rekap & Statistik",
      sub: "Grafik & peta desa",
      icon: BarChart3,
    },
    {
      num: "04",
      href: "/internal/sppd",
      title: "Modul SPPD & SPT",
      sub: "8 naskah dinas",
      icon: Send,
    },
  ]

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Balai Melayu Command Header + Integrated Metrics */}
      <EditorialHeader
        eyebrow={`Pelayanan Administrasi Terpadu · ${todayStr}`}
        title={`Selamat Bertugas, ${user?.nama || "Aparatur Kecamatan"}`}
        subtitle={`${user?.jabatan || "Pemerintah Kecamatan Temiang Pesisir"} — Kendali persuratan, verifikasi berjenjang, dan pengesahan layanan desa.`}
        actions={
          <>
            <Link
              href="/internal/surat/baru"
              className="group relative overflow-hidden inline-flex items-center gap-2 bg-[#D9A400] hover:bg-[#E8C252] text-[#13261C] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-gold-sweep pointer-events-none" />
              <FilePlus className="w-4 h-4 relative" />
              <span className="relative">Buat Surat Baru</span>
            </Link>
            <Link
              href="/internal/rekap"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-white/15 transition-all hover:-translate-y-0.5"
            >
              <BarChart3 className="w-4 h-4 text-[#E8C252]" />
              <span>Statistik</span>
            </Link>
          </>
        }
        metrics={[
          {
            label: "Surat Bulan Ini",
            value: counts.bulanIni,
            hint: `Total ${counts.total} surat`,
            accent: "white",
          },
          {
            label: "Menunggu TTD Camat",
            value: counts.menunggu_ttd,
            hint: counts.menunggu_ttd > 0 ? "Perlu pengesahan" : "Antrean bersih",
            accent: "gold",
          },
          {
            label: "Verifikasi Kasi",
            value: counts.verifikasi,
            hint: `${counts.draf} draf awal`,
            accent: "sky",
          },
          {
            label: "Sah & Terbit",
            value: counts.terbit,
            hint: `${rateSelesai}% ketuntasan`,
            accent: "emerald",
          },
        ]}
      />

      {/* 2. Priority Alert (Jika ada antrean TTD Camat atau Verifikasi) */}
      {(counts.menunggu_ttd > 0 || counts.verifikasi > 0) && (
        <div
          className="animate-fade-up bg-white/95 border border-[#D9A400]/50 border-l-4 border-l-[#D9A400] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
          style={{ animationDelay: "70ms" }}
        >
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FAF6EC] border border-[#D9A400]/40 text-[#8E6506] flex items-center justify-center shrink-0">
              <Clock className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="font-bold text-sm text-[#13261C]">
                Antrean Berkas Perlu Tindakan Segera
              </p>
              <p className="text-xs text-teks/70 mt-0.5">
                Terdapat <strong className="font-semibold text-[#8E6506]">{counts.menunggu_ttd} berkas</strong> menunggu tanda tangan Camat dan <strong className="font-semibold text-[#13261C]">{counts.verifikasi} berkas</strong> menunggu verifikasi.
              </p>
            </div>
          </div>
          <Link href="/internal/surat">
            <Button size="sm" variant="secondary" className="text-xs whitespace-nowrap">
              Tinjau Sekarang <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      )}

      {/* 3. Pintasan Kerja — Matriks Hairline 1px */}
      <div
        className="animate-fade-up grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#13261C]/12 border border-[#13261C]/15 rounded-2xl overflow-hidden shadow-xs"
        style={{ animationDelay: "120ms" }}
      >
        {shortcuts.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group relative bg-white/95 hover:bg-[#13261C] text-[#13261C] hover:text-white p-4 flex items-center justify-between gap-3 transition-colors duration-300 overflow-hidden"
            >
              <TampukManggisMark className="w-12 h-12 text-[#D9A400]/10 group-hover:text-[#D9A400]/20 absolute -right-3 -bottom-3 transition-transform duration-500 group-hover:rotate-45 pointer-events-none" />
              <div className="flex items-center gap-3 min-w-0 relative">
                <div className="w-9 h-9 rounded-xl bg-[#FAF6EC] text-[#13261C] border border-[#D9A400]/30 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#D9A400] group-hover:scale-105">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-serif font-bold truncate">{item.title}</p>
                  <p className="text-[11px] text-teks/55 group-hover:text-white/70 truncate transition-colors">
                    {item.sub}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8E6506] group-hover:text-[#E8C252] shrink-0 transition-transform duration-300 group-hover:translate-x-1 relative" />
            </Link>
          )
        })}
      </div>

      {/* 4. Recent Surat Ledger Table */}
      <div
        className="animate-fade-up bg-white/95 rounded-2xl border border-[#13261C]/12 shadow-[0_12px_36px_-24px_rgba(19,38,28,0.25)] overflow-hidden"
        style={{ animationDelay: "180ms" }}
      >
        <div className="px-6 py-4 border-b border-[#13261C]/10 flex items-center justify-between">
          <div>
            <h2 className="font-bold font-serif text-lg text-[#13261C] tracking-tight">
              Aktivitas Pelayanan Surat Terkini
            </h2>
            <p className="text-xs text-teks/55 mt-0.5">
              Daftar transaksi berkas administrasi terbaru yang masuk ke sistem
            </p>
          </div>
          <Link
            href="/internal/surat"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#13261C] hover:text-[#8E6506] transition-colors"
          >
            Lihat semua berkas <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF6EC] text-left text-[11px] uppercase tracking-wider text-teks/60 border-b border-[#D9A400]/25">
              <tr>
                <th className="px-6 py-3 font-bold">Nomor Surat</th>
                <th className="px-6 py-3 font-bold">Jenis Layanan</th>
                <th className="px-6 py-3 font-bold">Pemohon / Desa</th>
                <th className="px-6 py-3 font-bold">Tanggal Pengajuan</th>
                <th className="px-6 py-3 font-bold text-center">Status Alur</th>
                <th className="px-6 py-3 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {surat.map((s) => (
                <tr key={s.id} className="hover:bg-[#FAF6EC]/70 transition-colors">
                  <td className="px-6 py-3.5 font-mono text-xs font-semibold text-[#13261C]">
                    {s.nomor}
                  </td>
                  <td className="px-6 py-3.5 text-xs font-medium text-teks">
                    {JENIS_SURAT_LABELS[s.jenis as JenisSurat] ?? s.jenis}
                  </td>
                  <td className="px-6 py-3.5 text-xs text-teks/80">
                    <span className="font-semibold text-[#13261C]">{s.pemohon}</span>
                    {s.desa && (
                      <span className="block text-[11px] text-teks/45">Desa {s.desa}</span>
                    )}
                  </td>
                  <td className="px-6 py-3.5 text-xs text-teks/60">
                    {s.tanggal_buat}
                  </td>
                  <td className="px-6 py-3.5 text-center">
                    <span
                      className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border",
                        statusColors[s.status as StatusSurat] ?? "bg-gray-100 text-gray-700"
                      )}
                    >
                      {STATUS_LABELS[s.status as StatusSurat] ?? s.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <Link href={`/internal/surat/${s.id}`}>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 px-3 text-[11px]"
                      >
                        Detail Disposisi
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
              {surat.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-xs text-teks/45 italic">
                    Belum ada surat yang terdaftar di database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

