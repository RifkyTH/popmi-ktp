import Link from "next/link"
import { createServiceClient } from "@/lib/supabase/server"
import { formatDistanceToNow } from "date-fns"
import { id as localeId } from "date-fns/locale"
import { Button } from "@/components/ui/button"
import {
  Settings,
  Users,
  ShieldCheck,
  Server,
  BellRing,
  Database,
  ArrowRight,
  Clock,
  FileText,
  MessageSquare,
  Building2,
  Lock,
  Radio,
  ExternalLink,
  ChevronRight
} from "lucide-react"
import { cn } from "@/lib/utils"
import { getHeroBackgroundSettings } from "@/lib/data/hero-settings"
import { HeroBackgroundSettingsManager } from "@/components/internal/hero-background-settings"
import { EditorialHeader } from "@/components/internal/editorial-header"

export const revalidate = 0

export default async function PengaturanPage() {
  const heroSettings = getHeroBackgroundSettings()
  const supabase = await createServiceClient()

  // Fetch counts
  const { count: totalUser } = await supabase.from("pengguna").select("*", { count: "exact", head: true })
  const { count: totalSurat } = await supabase.from("surat").select("*", { count: "exact", head: true })
  const { count: totalPengaduan } = await supabase.from("pengaduan").select("*", { count: "exact", head: true })
  const { count: totalLog } = await supabase.from("log_sistem").select("*", { count: "exact", head: true })

  // Fetch latest activities from surat
  const { data: riwayatSurat } = await supabase
    .from("surat_riwayat")
    .select("status, oleh, tanggal, surat:surat_id(judul)")
    .order("tanggal", { ascending: false })
    .limit(6)

  // Fetch latest activities from pengaduan
  const { data: riwayatPengaduan } = await supabase
    .from("pengaduan_riwayat")
    .select("status, oleh, tanggal, pengaduan:pengaduan_id(judul)")
    .order("tanggal", { ascending: false })
    .limit(6)

  // Fetch latest activities from sistem
  const { data: riwayatSistem } = await supabase
    .from("log_sistem")
    .select("aksi, keterangan, oleh, tanggal")
    .order("tanggal", { ascending: false })
    .limit(6)

  // Format and merge logs
  const suratLogs = (riwayatSurat || []).map((s) => {
    const suratObj = (s as any).surat
    return {
      type: "surat",
      status: s.status,
      oleh: s.oleh,
      tanggal: s.tanggal,
      title: Array.isArray(suratObj) ? suratObj[0]?.judul : suratObj?.judul,
    }
  })

  const pengaduanLogs = (riwayatPengaduan || []).map((p) => {
    const pengaduanObj = (p as any).pengaduan
    return {
      type: "pengaduan",
      status: p.status,
      oleh: p.oleh,
      tanggal: p.tanggal,
      title: Array.isArray(pengaduanObj) ? pengaduanObj[0]?.judul : pengaduanObj?.judul,
    }
  })

  const sistemLogs = (riwayatSistem || []).map((l) => ({
    type: "sistem",
    status: l.aksi,
    oleh: l.oleh,
    tanggal: l.tanggal,
    title: l.keterangan,
  }))

  const combinedLogs = [...suratLogs, ...pengaduanLogs, ...sistemLogs]
    .sort((a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime())
    .slice(0, 8)

  return (
    <div className="space-y-6 pb-12">
      {/* Header Balai Melayu + Status Sistem Terpadu */}
      <EditorialHeader
        eyebrow="Konfigurasi & Jejak Audit · Kecamatan Temiang Pesisir"
        title="Pengaturan & Pemeliharaan Sistem"
        subtitle="Konfigurasi parameter operasional, tampilan portal publik, dan jejak audit aktivitas aparatur."
        actions={
          <Link
            href="/internal/pengguna"
            className="inline-flex items-center gap-2 bg-[#D9A400] hover:bg-[#E8C252] text-[#13261C] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all hover:-translate-y-0.5"
          >
            <Users className="w-4 h-4" />
            <span>Kelola Pengguna ({totalUser || 0})</span>
          </Link>
        }
        metrics={[
          { label: "Database Cloud", value: "Online", hint: "Supabase PostgreSQL", accent: "emerald" },
          { label: "Log Audit Tercatat", value: (totalLog || 0) + (combinedLogs.length || 0), hint: "rekam jejak aparatur", accent: "sky" },
          { label: "Protokol Sesi", value: "RBAC Aktif", hint: "enkripsi autentikasi", accent: "gold" },
        ]}
      />

      {/* Modul Kustomisasi Background Animasi Hero Portal Publik (Superadmin & Admin) */}
      <HeroBackgroundSettingsManager initialSettings={heroSettings} />

      {/* Grid Konfigurasi & Integrasi (1px hairline matrix) */}
      <div className="animate-fade-up grid grid-cols-1 md:grid-cols-2 gap-px bg-[#13261C]/15 border border-[#13261C]/15 rounded-2xl overflow-hidden shadow-xs" style={{ animationDelay: "100ms" }}>
        {/* Modul Akses & Pengguna */}
        <div className="bg-white/95 p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#FAF6EC] border border-[#D9A400]/30 text-[#13261C] flex items-center justify-center mb-3">
                <Users className="w-5 h-5" />
              </div>
              <h2 className="font-bold font-serif text-lg text-[#13261C]">Manajemen Hak Akses & Pengguna</h2>
              <p className="text-xs text-teks/60 mt-0.5">
                Konfigurasi akun pejabat, kasi penandatangan berita acara, staf, dan admin sistem.
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FAF6EC] text-[#8E6506] border border-[#D9A400]/40">
              {totalUser || 0} Akun
            </span>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF6EC]/70 border border-[#13261C]/10 text-xs text-teks/75 space-y-2">
            <p className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Role terpisah: Super Admin, Admin, Camat, Sekretaris, Kasi, dan Staf Pelayanan.
            </p>
            <p className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Spesimen tanda tangan digital (TTD) tersinkron otomatis ke berkas PDF sah.
            </p>
          </div>

          <Link href="/internal/pengguna" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#13261C] hover:text-[#8E6506] transition-colors">
            Buka Modul Manajemen Pengguna &rarr;
          </Link>
        </div>

        {/* Notifikasi & Integrasi Warga */}
        <div className="bg-white/95 p-6 space-y-4">
          <div>
            <div className="w-10 h-10 rounded-xl bg-[#FAF6EC] border border-[#D9A400]/30 text-[#13261C] flex items-center justify-center mb-3">
              <BellRing className="w-5 h-5" />
            </div>
            <h2 className="font-bold font-serif text-lg text-[#13261C]">Kanal Integrasi & Notifikasi</h2>
            <p className="text-xs text-teks/60 mt-0.5">
              Status pengiriman pemberitahuan otomatis tindak lanjut pengaduan kepada warga.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF6EC]/70 border border-[#13261C]/10">
              <div>
                <p className="text-xs font-semibold text-[#13261C]">WhatsApp Gateway API</p>
                <p className="text-[11px] text-teks/55">Kirim status pengaduan via nomor WhatsApp pelapor</p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                Siap Diintegrasi
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF6EC]/70 border border-[#13261C]/10">
              <div>
                <p className="text-xs font-semibold text-[#13261C]">Notifikasi Surat Sah (QR Code)</p>
                <p className="text-[11px] text-teks/55">Verifikasi barcode otentikasi digital Camat</p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Aktif
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Audit Log / Jejak Aktivitas */}
      <div className="animate-fade-up bg-white/95 rounded-2xl border border-[#13261C]/12 shadow-[0_14px_40px_-24px_rgba(19,38,28,0.22)] overflow-hidden" style={{ animationDelay: "160ms" }}>
        <div className="px-6 py-4 border-b border-[#13261C]/10 flex items-center justify-between">
          <div>
            <h2 className="font-bold font-serif text-lg text-[#13261C] tracking-tight">
              Jejak Audit Aktivitas Sistem (Audit Trail)
            </h2>
            <p className="text-xs text-teks/50 mt-0.5">
              Rekam jejak riil perubahan surat, disposisi, pengaduan, dan aksi pengguna terbaru
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/internal/surat">
              <Button variant="outline" size="sm" className="text-xs h-8 cursor-pointer">
                <FileText className="w-3.5 h-3.5 mr-1" />
                Semua Surat
              </Button>
            </Link>
            <Link href="/internal/aduan">
              <Button variant="outline" size="sm" className="text-xs h-8 cursor-pointer">
                <MessageSquare className="w-3.5 h-3.5 mr-1" />
                Semua Aduan
              </Button>
            </Link>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {combinedLogs.length > 0 ? (
            combinedLogs.map((log, idx) => {
              let actionTitle = ""
              let tagColor = "bg-gray-100 text-gray-700 border-gray-200"

              if (log.type === "surat") {
                tagColor = "bg-emerald-50 text-emerald-700 border-emerald-200"
                actionTitle =
                  log.status === "draf"
                    ? "Membuat draf surat"
                    : log.status === "verifikasi"
                    ? "Memverifikasi berkas surat"
                    : log.status === "terbit"
                    ? "Menerbitkan surat sah (TTD Camat)"
                    : log.status === "menunggu_ttd"
                    ? "Meneruskan surat ke Camat"
                    : "Pembaruan dokumen surat"
              } else if (log.type === "pengaduan") {
                tagColor = "bg-amber-50 text-amber-700 border-amber-200"
                actionTitle =
                  log.status === "masuk"
                    ? "Menerima pengaduan baru"
                    : log.status === "verifikasi"
                    ? "Memverifikasi pengaduan"
                    : log.status === "proses"
                    ? "Memproses tindak lanjut aduan"
                    : log.status === "selesai"
                    ? "Menyelesaikan aduan warga"
                    : log.status === "ditolak"
                    ? "Menolak aduan warga"
                    : "Pembaruan status pengaduan"
              } else {
                tagColor = "bg-sky-50 text-sky-700 border-sky-200"
                actionTitle =
                  log.status === "tambah_pengguna"
                    ? "Menambah akun pengguna"
                    : log.status === "edit_pengguna"
                    ? "Mengubah data pengguna"
                    : log.status === "hapus_pengguna"
                    ? "Menghapus akun pengguna"
                    : log.status === "status_pengguna"
                    ? "Mengubah status aktif pengguna"
                    : log.status === "hapus_surat"
                    ? "Menghapus berkas surat"
                    : log.status === "hapus_semua_surat"
                    ? "Menghapus seluruh surat"
                    : log.status === "Tambah Pengaduan"
                    ? "Menambahkan pengaduan warga"
                    : log.status === "Edit Pengaduan"
                    ? "Mengubah pengaduan warga"
                    : log.status === "Hapus Pengaduan"
                    ? "Menghapus pengaduan warga"
                    : "Aktivitas Keamanan Sistem"
              }

              const title = log.title || (log.type === "surat" ? "Surat Pelayanan" : "Pengaduan Masyarakat")

              return (
                <div key={idx} className="px-6 py-3.5 hover:bg-gray-50/50 transition-colors flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 mt-0.5 uppercase tracking-wide", tagColor)}>
                      {log.type}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-teks truncate">
                        {actionTitle}: <span className="text-hijau">{title}</span>
                      </p>
                      <p className="text-[11px] text-teks/50 mt-0.5">
                        Diproses oleh: <span className="font-medium text-teks/70">{log.oleh}</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[11px] text-teks/40 flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3 text-teks/30" />
                      {formatDistanceToNow(new Date(log.tanggal), { addSuffix: true, locale: localeId })}
                    </span>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="px-6 py-12 text-center text-xs text-teks/40 italic">
              Belum ada aktivitas tercatat dalam sistem audit.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

