"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { StorageService, AppDocument, DOC_TYPE_META, DocumentType } from "@/lib/sppd/storage"
import { getPrintHtml } from "@/lib/sppd/templates"
import { PrintModal } from "@/components/sppd/print-modal"
import { TampukManggisMark, SelembayungDivider } from "@/components/ui/melayu-ornaments"
import {
  FileText,
  Receipt,
  ClipboardList,
  Calculator,
  ListChecks,
  Mail,
  Home,
  CheckCircle2,
  PlusCircle,
  Archive,
  Users,
  Eye,
  Trash2,
  Calendar,
  ArrowUpRight,
  ArrowLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"

const SPPD_FORMS: {
  num: string
  type: DocumentType
  label: string
  desc: string
  icon: React.ElementType
}[] = [
  {
    num: "01",
    type: "spt",
    label: "Surat Perintah Tugas (SPT)",
    desc: "Penugasan perjalanan dinas multi-personil kecamatan.",
    icon: FileText,
  },
  {
    num: "02",
    type: "surat-tugas",
    label: "Surat Tugas",
    desc: "Surat tugas kedinasan umum lokal maupun luar daerah.",
    icon: ClipboardList,
  },
  {
    num: "03",
    type: "nota-dinas",
    label: "Nota Dinas",
    desc: "Nota dinas usulan perjalanan dinas antar seksi.",
    icon: Mail,
  },
  {
    num: "04",
    type: "kuitansi",
    label: "Kuitansi Pembayaran",
    desc: "Kuitansi resmi SPPD dengan terbilang otomatis.",
    icon: Receipt,
  },
  {
    num: "05",
    type: "rincian-biaya",
    label: "Rincian Biaya",
    desc: "Uang harian, transportasi, penginapan, & representasi.",
    icon: Calculator,
  },
  {
    num: "06",
    type: "daftar-pengeluaran",
    label: "Pengeluaran Riil",
    desc: "Daftar pengeluaran riil tanpa bukti kuitansi resmi.",
    icon: ListChecks,
  },
  {
    num: "07",
    type: "pernyataan-tidak-menginap",
    label: "Pernyataan Tdk Menginap",
    desc: "Surat pernyataan klaim biaya penginapan 30%.",
    icon: Home,
  },
  {
    num: "08",
    type: "lembar-verifikasi",
    label: "Lembar Verifikasi",
    desc: "Checklist kelengkapan berkas pertanggungjawaban SPPD.",
    icon: CheckCircle2,
  },
]

export default function SppdDashboardPage() {
  const [documents, setDocuments] = useState<AppDocument[]>([])
  const [previewDoc, setPreviewDoc] = useState<{ html: string; title: string } | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    setDocuments(StorageService.getDocuments())
  }, [])

  const totalDocs = documents.length
  const totalKuitansi = documents.filter((d) => d.type === "kuitansi").length
  const totalSpt = documents.filter((d) => d.type === "spt" || d.type === "surat-tugas").length
  const totalVerifikasi = documents.filter((d) => d.type === "lembar-verifikasi").length

  const handlePreview = (doc: AppDocument) => {
    const inst = StorageService.getInstansi()
    const html = getPrintHtml(doc.type, doc.data, inst)
    setPreviewDoc({
      html,
      title: doc.label || DOC_TYPE_META[doc.type]?.title || "Dokumen SPPD",
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus dokumen ini dari riwayat?")) return
    await StorageService.deleteDocument(id)
    setDocuments(StorageService.getDocuments())
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {/* Header Melayu Lingga */}
      <div className="animate-fade-up bg-white/95 border border-[#D9A400]/35 rounded-2xl p-5 md:p-6 shadow-xs relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <TampukManggisMark className="w-28 h-28 text-[#D9A400]/10 absolute -right-5 -top-5 pointer-events-none" />

        <div className="relative space-y-1.5">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8E6506]">
            <Link
              href="/internal/portal"
              className="inline-flex items-center gap-1 hover:text-[#13261C] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Menu Modul
            </Link>
            <span className="text-[#D9A400]">•</span>
            <span>Modul SPPD &amp; Surat Tugas (e-TEPI)</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-[#13261C] tracking-tight">
            Administrasi SPPD &amp; Perjalanan Dinas
          </h1>
          <SelembayungDivider className="max-w-xs py-0.5" />
          <p className="text-xs sm:text-sm text-teks/65 max-w-2xl">
            Kelola 8 naskah resmi perjalanan dinas Kecamatan Temiang Pesisir dalam format cetak A4 siap tanda tangan.
          </p>
        </div>

        <div className="relative flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/internal/sppd/spt"
            className="inline-flex items-center gap-2 bg-[#13261C] hover:bg-[#1E3B2B] text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors"
          >
            <PlusCircle className="w-4 h-4 text-[#D9A400]" />
            <span>Buat SPT Baru</span>
          </Link>
          <Link
            href="/internal/sppd/riwayat"
            className="inline-flex items-center gap-2 bg-[#FAF6EC] hover:bg-[#F3ECD8] text-[#13261C] font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-colors border border-[#D9A400]/35"
          >
            <Archive className="w-4 h-4 text-[#8E6506]" />
            <span>Riwayat ({totalDocs})</span>
          </Link>
          <Link
            href="/internal/sppd/kepegawaian"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-[#13261C] font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-colors border border-gray-200"
          >
            <Users className="w-4 h-4 text-[#2F4A3C]" />
            <span>Pegawai &amp; Kop</span>
          </Link>
        </div>
      </div>

      {/* Ringkasan Angka Minimalis */}
      <div
        className="animate-fade-up bg-white rounded-2xl border border-[#13261C]/12 px-5 py-4 flex flex-wrap items-center justify-between gap-4 shadow-2xs"
        style={{ animationDelay: "60ms" }}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teks/50">
              Total Naskah
            </p>
            <p className="font-serif text-2xl font-bold text-[#13261C] tabular-nums mt-0.5">
              {totalDocs}
            </p>
          </div>
          <div className="sm:border-l sm:border-[#13261C]/10 sm:pl-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teks/50">
              SPT &amp; Surat Tugas
            </p>
            <p className="font-serif text-2xl font-bold text-[#2F4A3C] tabular-nums mt-0.5">
              {totalSpt}
            </p>
          </div>
          <div className="sm:border-l sm:border-[#13261C]/10 sm:pl-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teks/50">
              Kuitansi SPPD
            </p>
            <p className="font-serif text-2xl font-bold text-[#8E6506] tabular-nums mt-0.5">
              {totalKuitansi}
            </p>
          </div>
          <div className="sm:border-l sm:border-[#13261C]/10 sm:pl-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-teks/50">
              Lembar Verifikasi
            </p>
            <p className="font-serif text-2xl font-bold text-[#13261C] tabular-nums mt-0.5">
              {totalVerifikasi}
            </p>
          </div>
        </div>
      </div>

      {/* Matriks 8 Formulir Tata Naskah SPPD */}
      <div className="animate-fade-up space-y-3" style={{ animationDelay: "120ms" }}>
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-serif font-bold text-[#13261C]">
            Formulir Tata Naskah Dinas SPPD
          </h2>
          <span className="text-xs text-teks/55">8 Naskah Standar A4</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#13261C]/15 border border-[#13261C]/20 rounded-2xl overflow-hidden shadow-xs">
          {SPPD_FORMS.map((form) => {
            const meta = DOC_TYPE_META[form.type]
            const count = documents.filter((d) => d.type === form.type).length
            const Icon = form.icon

            return (
              <Link
                key={form.type}
                href={meta.path}
                className="group relative bg-white hover:bg-[#13261C] text-[#13261C] hover:text-white p-5 flex flex-col justify-between min-h-[164px] transition-colors duration-300 overflow-hidden"
              >
                <div className="absolute top-0 left-0 h-[3px] w-0 bg-[#D9A400] transition-all duration-500 group-hover:w-full" />
                <TampukManggisMark className="w-16 h-16 text-[#D9A400]/10 group-hover:text-[#D9A400]/20 absolute -right-4 -top-4 transition-all duration-700 group-hover:rotate-45 pointer-events-none" />

                <div className="relative space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-xs font-bold tracking-widest text-[#8E6506] group-hover:text-[#E8C252] transition-colors">
                      {form.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#2F4A3C]/70 group-hover:text-[#E8C252] transition-colors" />
                  </div>
                  <h3 className="font-serif font-bold text-[15px] leading-snug">
                    {form.label}
                  </h3>
                  <p className="text-[11.5px] leading-relaxed text-teks/65 group-hover:text-white/75 transition-colors line-clamp-2">
                    {form.desc}
                  </p>
                </div>

                <div className="relative mt-4 pt-3 border-t border-[#13261C]/10 group-hover:border-white/15 flex items-center justify-between text-[11px]">
                  <span className="text-teks/55 group-hover:text-white/65 font-medium">
                    {count} tersimpan
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-bold uppercase tracking-wider text-[#13261C] group-hover:text-[#E8C252]">
                    Buat
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Tabel Dokumen Terakhir */}
      <div
        className="animate-fade-up bg-white rounded-2xl border border-[#13261C]/15 shadow-xs overflow-hidden"
        style={{ animationDelay: "180ms" }}
      >
        <div className="p-4 md:p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-serif font-bold text-[#13261C]">
              Dokumen SPPD Terakhir Dibuat
            </h2>
            <p className="text-xs text-teks/55 mt-0.5">
              Daftar naskah perjalanan dinas yang tersimpan dan siap dicetak
            </p>
          </div>
          <Link
            href="/internal/sppd/riwayat"
            className="text-xs text-[#2F4A3C] font-semibold hover:text-[#8E6506] transition-colors"
          >
            Lihat Semua →
          </Link>
        </div>

        {documents.length === 0 ? (
          <div className="p-10 text-center">
            <div className="w-12 h-12 rounded-full bg-[#FAF6EC] mx-auto flex items-center justify-center text-[#8E6506] mb-2 border border-[#D9A400]/30">
              <Archive className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-[#13261C]">Belum ada dokumen SPPD</p>
            <p className="text-xs text-teks/55 mt-1">
              Pilih salah satu dari 8 formulir di atas untuk mulai membuat dokumen perjalanan dinas.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF6EC] text-teks/70 uppercase tracking-wider font-semibold border-b border-[#D9A400]/25">
                <tr>
                  <th className="py-3 px-4">Jenis Dokumen</th>
                  <th className="py-3 px-4">Nomor / Keterangan</th>
                  <th className="py-3 px-4">Tanggal Dibuat</th>
                  <th className="py-3 px-4">Pembuat</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {documents.slice(0, 6).map((doc) => {
                  const meta = DOC_TYPE_META[doc.type] || {
                    title: doc.type,
                    badgeColor: "bg-gray-100 text-gray-800 border-gray-200",
                  }
                  const dateStr = new Date(doc.createdAt).toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })

                  return (
                    <tr key={doc.id} className="hover:bg-[#FAF6EC]/60 transition-colors">
                      <td className="py-3 px-4">
                        <span className={cn("px-2.5 py-0.5 rounded-full border text-[10px] font-bold", meta.badgeColor)}>
                          {meta.title}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#13261C]">
                        {doc.label || "-"}
                      </td>
                      <td className="py-3 px-4 text-teks/60">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-teks/40" />
                          {dateStr}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-teks/65">{doc.createdBy || "Staf"}</td>
                      <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                        <button
                          onClick={() => handlePreview(doc)}
                          className="px-2.5 py-1 bg-[#13261C]/8 text-[#13261C] hover:bg-[#13261C] hover:text-white font-semibold rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Cetak</span>
                        </button>
                        <button
                          onClick={() => handleDelete(doc.id)}
                          className="px-2 py-1 bg-red-50 text-red-600 hover:bg-red-100 font-medium rounded-lg transition-colors inline-flex items-center cursor-pointer"
                          title="Hapus Dokumen"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Print Preview Modal */}
      {previewDoc && (
        <PrintModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          html={previewDoc.html}
          title={previewDoc.title}
        />
      )}
    </div>
  )
}
