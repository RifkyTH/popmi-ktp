"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { StorageService, AppDocument, DOC_TYPE_META, DocumentType } from "@/lib/sppd/storage"
import { getPrintHtml } from "@/lib/sppd/templates"
import { PrintModal } from "@/components/sppd/print-modal"
import {
  PapanCantikRibbon,
  TampukManggisMark,
  SongketBackdrop,
} from "@/components/ui/melayu-ornaments"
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
  ChevronRight,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"

type FormPhase = "all" | "penugasan" | "keuangan" | "pengesahan"

const SPPD_FORMS: {
  num: string
  type: DocumentType
  phase: Exclude<FormPhase, "all">
  phaseLabel: string
  label: string
  desc: string
  icon: React.ElementType
}[] = [
  {
    num: "01",
    type: "spt",
    phase: "penugasan",
    phaseLabel: "Penugasan",
    label: "Surat Perintah Tugas (SPT)",
    desc: "Penugasan perjalanan dinas multi-personil kecamatan.",
    icon: FileText,
  },
  {
    num: "02",
    type: "surat-tugas",
    phase: "penugasan",
    phaseLabel: "Penugasan",
    label: "Surat Tugas",
    desc: "Surat tugas kedinasan umum lokal maupun luar daerah.",
    icon: ClipboardList,
  },
  {
    num: "03",
    type: "nota-dinas",
    phase: "penugasan",
    phaseLabel: "Penugasan",
    label: "Nota Dinas",
    desc: "Nota dinas usulan perjalanan dinas antar seksi.",
    icon: Mail,
  },
  {
    num: "04",
    type: "kuitansi",
    phase: "keuangan",
    phaseLabel: "Keuangan",
    label: "Kuitansi Pembayaran",
    desc: "Kuitansi resmi SPPD dengan terbilang otomatis.",
    icon: Receipt,
  },
  {
    num: "05",
    type: "rincian-biaya",
    phase: "keuangan",
    phaseLabel: "Keuangan",
    label: "Rincian Biaya",
    desc: "Uang harian, transportasi, penginapan, & representasi.",
    icon: Calculator,
  },
  {
    num: "06",
    type: "daftar-pengeluaran",
    phase: "keuangan",
    phaseLabel: "Keuangan",
    label: "Pengeluaran Riil",
    desc: "Daftar pengeluaran riil tanpa bukti kuitansi resmi.",
    icon: ListChecks,
  },
  {
    num: "07",
    type: "pernyataan-tidak-menginap",
    phase: "pengesahan",
    phaseLabel: "Pengesahan",
    label: "Pernyataan Tdk Menginap",
    desc: "Surat pernyataan klaim biaya penginapan 30%.",
    icon: Home,
  },
  {
    num: "08",
    type: "lembar-verifikasi",
    phase: "pengesahan",
    phaseLabel: "Pengesahan",
    label: "Lembar Verifikasi",
    desc: "Checklist kelengkapan berkas pertanggungjawaban SPPD.",
    icon: CheckCircle2,
  },
]

const PHASE_TABS: { key: FormPhase; label: string; count: number }[] = [
  { key: "all", label: "Semua Naskah", count: 8 },
  { key: "penugasan", label: "Penugasan", count: 3 },
  { key: "keuangan", label: "Biaya & Kuitansi", count: 3 },
  { key: "pengesahan", label: "Pertanggungjawaban", count: 2 },
]

export default function SppdDashboardPage() {
  const [documents, setDocuments] = useState<AppDocument[]>([])
  const [activePhase, setActivePhase] = useState<FormPhase>("all")
  const [previewDoc, setPreviewDoc] = useState<{ html: string; title: string } | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    setDocuments(StorageService.getDocuments())
  }, [])

  const totalDocs = documents.length
  const totalKuitansi = documents.filter((d) => d.type === "kuitansi").length
  const totalSpt = documents.filter((d) => d.type === "spt" || d.type === "surat-tugas").length
  const totalVerifikasi = documents.filter((d) => d.type === "lembar-verifikasi").length

  const visibleForms =
    activePhase === "all"
      ? SPPD_FORMS
      : SPPD_FORMS.filter((f) => f.phase === activePhase)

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
    <div className="relative space-y-6 max-w-7xl mx-auto pb-12">
      {/* Latar Songket halus */}
      <SongketBackdrop className="fixed inset-0 opacity-35 pointer-events-none" />

      {/* Command Hero Banner — Balai Hijau Melayu Modern */}
      <section className="animate-fade-up relative rounded-3xl bg-gradient-to-br from-[#13261C] via-[#1B3527] to-[#0E1E16] text-white shadow-[0_24px_60px_-22px_rgba(19,38,28,0.6)] border border-[#D9A400]/35 overflow-hidden">
        <PapanCantikRibbon className="opacity-90" />

        {/* Ambient radial glow & floating Tampuk Manggis */}
        <div
          className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#D9A400]/12 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute right-6 bottom-4 pointer-events-none animate-float-slow opacity-20">
          <TampukManggisMark className="w-32 h-32 text-[#D9A400]" />
        </div>

        <div className="relative z-10 p-5 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            {/* Title & Breadcrumb */}
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <Link
                  href="/internal/portal"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[#E8C252] border border-white/15 transition-all hover:-translate-x-0.5"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Menu Modul</span>
                </Link>
                <span className="inline-flex items-center gap-1.5 text-white/75">
                  <Sparkles className="w-3.5 h-3.5 text-[#D9A400]" />
                  <span>e-TEPI · SPPD &amp; Surat Tugas</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight text-white">
                Administrasi SPPD &amp; Perjalanan Dinas
              </h1>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-xl">
                Sistem tata naskah perjalanan dinas Kecamatan Temiang Pesisir. Susun berkas
                berurutan dari Nota Dinas hingga Lembar Verifikasi siap cetak A4.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                href="/internal/sppd/spt"
                className="group relative overflow-hidden inline-flex items-center gap-2 bg-[#D9A400] hover:bg-[#E8C252] text-[#13261C] font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-gold-sweep pointer-events-none" />
                <PlusCircle className="w-4 h-4 relative" />
                <span className="relative">Buat SPT Baru</span>
              </Link>
              <Link
                href="/internal/sppd/riwayat"
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-white/15 backdrop-blur-xs transition-all hover:-translate-y-0.5"
              >
                <Archive className="w-4 h-4 text-[#E8C252]" />
                <span>Riwayat ({totalDocs})</span>
              </Link>
              <Link
                href="/internal/sppd/kepegawaian"
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl border border-white/15 backdrop-blur-xs transition-all hover:-translate-y-0.5"
              >
                <Users className="w-4 h-4 text-[#E8C252]" />
                <span>Pegawai &amp; Kop</span>
              </Link>
            </div>
          </div>

          {/* Bottom HUD Strip: Live Metrics + Interactive Workflow Steps */}
          <div className="pt-4 border-t border-white/12 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* 4 Compact Glass Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1">
              {[
                { label: "Total Naskah", value: totalDocs, accent: "text-white" },
                { label: "SPT & Tugas", value: totalSpt, accent: "text-emerald-300" },
                { label: "Kuitansi SPPD", value: totalKuitansi, accent: "text-[#E8C252]" },
                { label: "Verifikasi", value: totalVerifikasi, accent: "text-sky-300" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/8 backdrop-blur-xs border border-white/10 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors hover:bg-white/12"
                >
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-white/65">
                    {stat.label}
                  </span>
                  <span className={cn("font-serif text-xl font-bold tabular-nums", stat.accent)}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Interactive Alur Pemberkasan */}
            <div className="hidden md:flex items-center gap-1.5 bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-[11px] shrink-0">
              <span className="text-[#E8C252] font-bold uppercase tracking-wider text-[10px] mr-1">
                Alur:
              </span>
              {[
                { label: "1. Nota", href: "/internal/sppd/nota-dinas" },
                { label: "2. SPT", href: "/internal/sppd/spt" },
                { label: "3. Biaya", href: "/internal/sppd/rincian-biaya" },
                { label: "4. Kuitansi", href: "/internal/sppd/kuitansi" },
                { label: "5. Verifikasi", href: "/internal/sppd/verifikasi" },
              ].map((step, i, arr) => (
                <div key={step.href} className="flex items-center gap-1">
                  <Link
                    href={step.href}
                    className="px-2 py-1 rounded-md text-white/80 hover:text-[#13261C] hover:bg-[#E8C252] font-medium transition-colors"
                  >
                    {step.label}
                  </Link>
                  {i < arr.length - 1 && <ChevronRight className="w-3 h-3 text-white/35" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs + 8 Formulir Tata Naskah SPPD */}
      <section className="relative z-10 space-y-4">
        <div
          className="animate-fade-up flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          style={{ animationDelay: "90ms" }}
        >
          <div>
            <h2 className="text-lg font-serif font-bold text-[#13261C]">
              Formulir Tata Naskah Dinas SPPD
            </h2>
            <p className="text-xs text-teks/55">
              Pilih jenis naskah yang akan dibuat atau disusun
            </p>
          </div>

          {/* Segmented Phase Filter */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/90 border border-[#13261C]/12 shadow-2xs">
            {PHASE_TABS.map((tab) => {
              const active = activePhase === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActivePhase(tab.key)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5",
                    active
                      ? "bg-[#13261C] text-white shadow-xs"
                      : "text-teks/65 hover:text-[#13261C] hover:bg-[#FAF6EC]"
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "text-[10px] px-1.5 py-0.2 rounded-full",
                      active ? "bg-[#D9A400] text-[#13261C] font-bold" : "bg-gray-100 text-teks/60"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Matriks / Bento Grid dengan Staggered Cascade & Morphing Hover */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {visibleForms.map((form, idx) => {
            const meta = DOC_TYPE_META[form.type]
            const count = documents.filter((d) => d.type === form.type).length
            const Icon = form.icon

            return (
              <Link
                key={form.type}
                href={meta.path}
                style={{ animationDelay: `${120 + idx * 55}ms` }}
                className="animate-fade-up group relative bg-white hover:bg-[#13261C] text-[#13261C] hover:text-white rounded-2xl border border-[#13261C]/12 hover:border-[#D9A400]/70 p-4 sm:p-5 flex flex-col justify-between min-h-[154px] shadow-[0_8px_24px_-16px_rgba(19,38,28,0.2)] hover:shadow-[0_20px_40px_-16px_rgba(19,38,28,0.45)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                {/* Garis atas emas */}
                <div className="absolute top-0 left-0 h-[3px] w-0 bg-[#D9A400] transition-all duration-500 ease-out group-hover:w-full" />

                {/* Ornamen Tampuk Manggis */}
                <TampukManggisMark className="w-18 h-18 text-[#D9A400]/10 group-hover:text-[#D9A400]/20 absolute -right-4 -bottom-4 transition-all duration-700 group-hover:rotate-45 group-hover:scale-110 pointer-events-none" />

                <div className="relative space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-xl bg-[#FAF6EC] text-[#13261C] border border-[#D9A400]/30 flex items-center justify-center transition-all duration-300 group-hover:bg-[#D9A400] group-hover:text-[#13261C] group-hover:scale-110 group-hover:-rotate-3">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#13261C]/6 text-[#13261C]/70 group-hover:bg-white/10 group-hover:text-white/80 transition-colors">
                        {form.phaseLabel}
                      </span>
                      <span className="font-serif text-xs font-bold text-[#8E6506] group-hover:text-[#E8C252] transition-colors">
                        {form.num}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif font-bold text-[15px] leading-snug">
                      {form.label}
                    </h3>
                    <p className="text-[11.5px] leading-relaxed text-teks/65 group-hover:text-white/75 transition-colors line-clamp-2 mt-1">
                      {form.desc}
                    </p>
                  </div>
                </div>

                <div className="relative mt-3.5 pt-2.5 border-t border-[#13261C]/8 group-hover:border-white/15 flex items-center justify-between text-[11px]">
                  <span className="text-teks/55 group-hover:text-white/70 font-medium">
                    {count} tersimpan
                  </span>
                  <span className="inline-flex items-center gap-0.5 font-bold uppercase tracking-wider text-[#13261C] group-hover:text-[#E8C252]">
                    Buat
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Tabel Dokumen Terakhir */}
      <section
        className="animate-fade-up relative z-10 bg-white rounded-2xl border border-[#13261C]/12 shadow-xs overflow-hidden"
        style={{ animationDelay: "280ms" }}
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
              Pilih salah satu formulir di atas untuk mulai membuat dokumen perjalanan dinas.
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
                    <tr key={doc.id} className="hover:bg-[#FAF6EC]/70 transition-colors">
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
      </section>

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
