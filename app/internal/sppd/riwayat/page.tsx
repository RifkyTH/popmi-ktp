"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { StorageService, AppDocument, DOC_TYPE_META, DocumentType } from "@/lib/sppd/storage"
import { getPrintHtml } from "@/lib/sppd/templates"
import { PrintModal } from "@/components/sppd/print-modal"
import { Search, Filter, Eye, Trash2, Printer, Calendar, FileText, Plus } from "lucide-react"

export default function RiwayatPage() {
  const [documents, setDocuments] = useState<AppDocument[]>([])
  const [search, setSearch] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [previewDoc, setPreviewDoc] = useState<{ html: string; title: string } | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    setDocuments(StorageService.getDocuments())
  }, [])

  const filteredDocs = documents.filter((doc) => {
    const matchType = filterType === "all" || doc.type === filterType
    const matchSearch =
      (doc.label || "").toLowerCase().includes(search.toLowerCase()) ||
      (doc.createdBy || "").toLowerCase().includes(search.toLowerCase()) ||
      (DOC_TYPE_META[doc.type]?.title || "").toLowerCase().includes(search.toLowerCase())
    return matchType && matchSearch
  })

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
    if (!confirm("Apakah Anda yakin ingin menghapus dokumen ini dari riwayat?")) return
    await StorageService.deleteDocument(id)
    setDocuments(StorageService.getDocuments())
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-serif font-bold text-hijau">
            Riwayat & Arsip Dokumen SPPD
          </h1>
          <p className="text-xs text-teks/60">
            Daftar seluruh dokumen perjalanan dinas yang telah dibuat, disimpan, dan siap dicetak
          </p>
        </div>
        <Link
          href="/internal/sppd"
          className="inline-flex items-center gap-1.5 bg-hijau hover:bg-hijau/90 text-white font-semibold text-xs px-3.5 py-2 rounded-xl transition-colors shrink-0 shadow-xs"
        >
          <Plus className="w-4 h-4 text-kuning" />
          <span>Buat Dokumen Baru</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-kuning-muda p-4 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-teks/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama pegawai, nomor surat..."
            className="w-full pl-9 pr-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-hijau"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-teks/50 shrink-0 hidden sm:block" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full sm:w-auto px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-hijau"
          >
            <option value="all">Semua Jenis Dokumen ({documents.length})</option>
            <option value="spt">Surat Perintah Tugas (SPT)</option>
            <option value="surat-tugas">Surat Tugas</option>
            <option value="kuitansi">Kuitansi</option>
            <option value="rincian-biaya">Rincian Biaya</option>
            <option value="daftar-pengeluaran">Pengeluaran Riil</option>
            <option value="nota-dinas">Nota Dinas</option>
            <option value="pernyataan-tidak-menginap">Pernyataan Tidak Menginap</option>
            <option value="lembar-verifikasi">Lembar Verifikasi</option>
          </select>
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-white rounded-2xl border border-kuning-muda shadow-xs overflow-hidden">
        {filteredDocs.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-krem mx-auto flex items-center justify-center text-teks/40 mb-3">
              <FileText className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-teks/80">Tidak ada dokumen ditemukan</p>
            <p className="text-xs text-teks/50 mt-1">
              {search || filterType !== "all"
                ? "Coba ubah filter atau kata kunci pencarian Anda."
                : "Belum ada dokumen yang disimpan. Silakan buat dokumen baru dari beranda."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-krem text-teks/70 uppercase tracking-wider font-semibold border-b border-kuning-muda">
                <tr>
                  <th className="py-3 px-4 w-12 text-center">No.</th>
                  <th className="py-3 px-4">Jenis Dokumen</th>
                  <th className="py-3 px-4">Nomor / Keterangan Dokumen</th>
                  <th className="py-3 px-4">Tanggal Buat</th>
                  <th className="py-3 px-4">Pembuat</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-kuning-muda/60">
                {filteredDocs.map((doc, idx) => {
                  const meta = DOC_TYPE_META[doc.type] || {
                    title: doc.type,
                    badgeColor: "bg-gray-100 text-gray-800",
                  }
                  const dateStr = new Date(doc.createdAt).toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })

                  return (
                    <tr key={doc.id} className="hover:bg-krem/40 transition-colors">
                      <td className="py-3 px-4 text-center text-teks/50 font-medium">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${meta.badgeColor}`}>
                          {meta.title}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-teks">
                        {doc.label || "-"}
                      </td>
                      <td className="py-3 px-4 text-teks/60 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-teks/40" />
                        <span>{dateStr}</span>
                      </td>
                      <td className="py-3 px-4 text-teks/60">
                        {doc.createdBy || "Staf"}
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => handlePreview(doc)}
                          className="px-2.5 py-1 bg-hijau/10 text-hijau hover:bg-hijau hover:text-white font-medium rounded-lg transition-colors inline-flex items-center gap-1"
                          title="Pratinjau & Cetak A4"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Cetak</span>
                        </button>
                        <button
                          onClick={() => handleDelete(doc.id)}
                          className="px-2 py-1 bg-red-50 text-red-600 hover:bg-red-100 font-medium rounded-lg transition-colors inline-flex items-center"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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
