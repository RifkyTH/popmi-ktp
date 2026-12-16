"use client"

import { useState, useEffect, useMemo } from "react"
import {
  KepegawaianStorage,
  PegawaiDetail,
  PengajuanCuti,
  JenisCuti,
  StatusCuti,
} from "@/lib/kepegawaian/storage"
import { renderSuratIzinCuti } from "@/lib/kepegawaian/templates"
import { formatTanggal, getTodayInput } from "@/lib/sppd/format"
import { getCurrentSppdOperatorName } from "@/lib/sppd/storage"
import { EditorialHeader } from "@/components/internal/editorial-header"
import { PrintModal } from "@/components/sppd/print-modal"
import {
  CalendarClock,
  Plus,
  Check,
  X,
  Printer,
  Trash2,
  CheckCircle2,
  Search,
} from "lucide-react"
import { cn } from "@/lib/utils"

const STATUS_CUTI_STYLE: Record<StatusCuti, string> = {
  Menunggu: "bg-amber-50 text-amber-800 border-amber-200",
  Disetujui: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Ditolak: "bg-red-50 text-red-700 border-red-200",
}

function calcDays(start: string, end: string): number {
  if (!start || !end) return 1
  const s = new Date(start)
  const e = new Date(end)
  if (isNaN(s.getTime()) || isNaN(e.getTime()) || e < s) return 1
  return Math.floor((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) + 1
}

export default function CutiPage() {
  const [pegawaiList, setPegawaiList] = useState<PegawaiDetail[]>([])
  const [cutiList, setCutiList] = useState<PengajuanCuti[]>([])
  const [activeTab, setActiveTab] = useState<string>("semua")
  const [search, setSearch] = useState("")
  const [notif, setNotif] = useState<string | null>(null)
  const [printHtml, setPrintHtml] = useState<{ html: string; title: string } | null>(null)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPegawaiId, setSelectedPegawaiId] = useState("")
  const [jenisCuti, setJenisCuti] = useState<JenisCuti>("Cuti Tahunan")
  const [tanggalMulai, setTanggalMulai] = useState(getTodayInput())
  const [tanggalSelesai, setTanggalSelesai] = useState(getTodayInput())
  const [alasan, setAlasan] = useState("")
  const [alamat, setAlamat] = useState("Desa Tajur Biru, Kec. Temiang Pesisir")

  useEffect(() => {
    const pList = KepegawaianStorage.getActivePegawaiList()
    setPegawaiList(pList)
    if (pList.length > 0) setSelectedPegawaiId(pList[0].id)
    setCutiList(KepegawaianStorage.getCutiList())
  }, [])

  const showNotif = (msg: string) => {
    setNotif(msg)
    setTimeout(() => setNotif(null), 3500)
  }

  const counts = useMemo(() => {
    return {
      total: cutiList.length,
      menunggu: cutiList.filter((c) => c.status === "Menunggu").length,
      disetujui: cutiList.filter((c) => c.status === "Disetujui").length,
      ditolak: cutiList.filter((c) => c.status === "Ditolak").length,
    }
  }, [cutiList])

  const filtered = useMemo(() => {
    return cutiList.filter((c) => {
      if (activeTab !== "semua" && c.status !== activeTab) return false
      const q = search.toLowerCase().trim()
      if (!q) return true
      return (
        c.namaPegawai.toLowerCase().includes(q) ||
        c.jenisCuti.toLowerCase().includes(q) ||
        c.alasan.toLowerCase().includes(q)
      )
    })
  }, [cutiList, activeTab, search])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const peg = pegawaiList.find((p) => p.id === selectedPegawaiId)
    if (!peg) return

    const days = calcDays(tanggalMulai, tanggalSelesai)
    const entry: PengajuanCuti = {
      id: `cuti_${Date.now()}`,
      pegawaiId: peg.id,
      namaPegawai: peg.nama,
      nip: peg.nip,
      jabatan: peg.jabatan,
      pangkatGol: `${peg.pangkat} / ${peg.gol}`,
      jenisCuti,
      tanggalMulai,
      tanggalSelesai,
      jumlahHari: days,
      alasan: alasan || "Keperluan keluarga / pribadi",
      alamatSelamaCuti: alamat,
      status: "Menunggu",
      createdAt: new Date().toISOString(),
    }

    const updated = [entry, ...cutiList]
    setCutiList(updated)
    KepegawaianStorage.saveCutiList(updated)
    setIsModalOpen(false)
    setAlasan("")
    showNotif(`Pengajuan ${jenisCuti} atas nama ${peg.nama} telah dicatat.`)
  }

  const handleApprove = (item: PengajuanCuti, approve: boolean) => {
    const operator = getCurrentSppdOperatorName()
    const updated = cutiList.map((c) =>
      c.id === item.id
        ? {
            ...c,
            status: (approve ? "Disetujui" : "Ditolak") as StatusCuti,
            disetujuiOleh: operator,
          }
        : c
    )
    setCutiList(updated)
    KepegawaianStorage.saveCutiList(updated)

    if (approve && item.jenisCuti === "Cuti Tahunan") {
      const fullMaster = KepegawaianStorage.getPegawaiList()
      const updatedMaster = fullMaster.map((p) =>
        p.id === item.pegawaiId
          ? {
              ...p,
              sisaCuti: Math.max(0, p.sisaCuti - item.jumlahHari),
              statusAktif: "Cuti" as const,
            }
          : p
      )
      KepegawaianStorage.savePegawaiList(updatedMaster)
      setPegawaiList(KepegawaianStorage.getActivePegawaiList())
    }

    showNotif(
      approve
        ? `Pengajuan cuti ${item.namaPegawai} disetujui.`
        : `Pengajuan cuti ${item.namaPegawai} ditolak.`
    )
  }

  const handleDelete = (item: PengajuanCuti) => {
    if (!confirm(`Hapus riwayat pengajuan cuti ${item.namaPegawai}?`)) return
    const updated = cutiList.filter((c) => c.id !== item.id)
    setCutiList(updated)
    KepegawaianStorage.saveCutiList(updated)
  }

  const handlePrint = (item: PengajuanCuti) => {
    const inst = KepegawaianStorage.getInstansi()
    setPrintHtml({
      html: renderSuratIzinCuti(item, inst),
      title: `Surat Izin ${item.jenisCuti} - ${item.namaPegawai}`,
    })
  }

  return (
    <div className="space-y-6 pb-12">
      <EditorialHeader
        eyebrow="Manajemen Izin & Cuti Pegawai · Kecamatan Temiang Pesisir"
        title="Pengajuan & Surat Izin Cuti"
        subtitle="Catat permohonan cuti tahunan, sakit, atau izin dinas, kelola persetujuan pimpinan, dan cetak surat izin A4."
        actions={
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="group relative overflow-hidden inline-flex items-center gap-2 bg-[#D9A400] hover:bg-[#E8C252] text-[#13261C] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <span className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-gold-sweep pointer-events-none" />
            <Plus className="w-4 h-4 relative" />
            <span className="relative">Ajukan Cuti / Izin</span>
          </button>
        }
        metrics={[
          { label: "Total Pengajuan", value: counts.total, hint: "riwayat cuti/izin", accent: "white" },
          { label: "Menunggu Tinjauan", value: counts.menunggu, hint: "perlu persetujuan", accent: "gold" },
          { label: "Disetujui", value: counts.disetujui, hint: "siap cetak surat izin", accent: "emerald" },
          { label: "Ditolak", value: counts.ditolak, hint: "tidak disetujui", accent: "amber" },
        ]}
      />

      {notif && (
        <div className="animate-fade-up p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notif}</span>
        </div>
      )}

      <div
        className="animate-fade-up bg-white/95 rounded-2xl border border-[#13261C]/12 shadow-[0_14px_40px_-24px_rgba(19,38,28,0.22)] overflow-hidden"
        style={{ animationDelay: "90ms" }}
      >
        <div className="px-4 py-3 border-b border-[#13261C]/10 bg-[#FAF6EC]/60 flex flex-wrap items-center gap-1.5">
          {[
            { key: "semua", label: `Semua (${counts.total})` },
            { key: "Menunggu", label: `Menunggu (${counts.menunggu})` },
            { key: "Disetujui", label: `Disetujui (${counts.disetujui})` },
            { key: "Ditolak", label: `Ditolak (${counts.ditolak})` },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                activeTab === tab.key
                  ? "bg-[#13261C] text-white shadow-xs"
                  : "text-teks/70 hover:bg-white hover:text-[#13261C]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-4 border-b border-[#13261C]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-teks/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama pegawai, jenis cuti, atau alasan..."
              className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 bg-[#FAF6EC]/60 border border-[#13261C]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C] transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF6EC] text-left text-[11px] uppercase tracking-wider text-teks/60 border-b border-[#D9A400]/25">
              <tr>
                <th className="px-6 py-3.5 font-bold">Pegawai</th>
                <th className="px-6 py-3.5 font-bold">Jenis &amp; Alasan</th>
                <th className="px-6 py-3.5 font-bold">Periode Tanggal</th>
                <th className="px-6 py-3.5 font-bold">Status</th>
                <th className="px-6 py-3.5 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#FAF6EC]/65 transition-colors">
                  <td className="px-6 py-3.5 text-xs">
                    <p className="font-semibold text-[#13261C]">{item.namaPegawai}</p>
                    <p className="text-[11px] text-teks/55">{item.jabatan}</p>
                  </td>
                  <td className="px-6 py-3.5 text-xs max-w-xs">
                    <p className="font-semibold text-[#13261C]">{item.jenisCuti}</p>
                    <p className="text-[11px] text-teks/65 truncate">{item.alasan}</p>
                  </td>
                  <td className="px-6 py-3.5 text-xs">
                    <p className="font-medium text-[#13261C]">
                      {formatTanggal(item.tanggalMulai)} – {formatTanggal(item.tanggalSelesai)}
                    </p>
                    <p className="text-[11px] text-[#8E6506] font-semibold">
                      {item.jumlahHari} hari kerja
                    </p>
                  </td>
                  <td className="px-6 py-3.5">
                    <span
                      className={cn(
                        "text-[11px] px-2.5 py-0.5 rounded-full font-bold border",
                        STATUS_CUTI_STYLE[item.status]
                      )}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      {item.status === "Menunggu" && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleApprove(item, true)}
                            title="Setujui Cuti"
                            className="p-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApprove(item, false)}
                            title="Tolak Cuti"
                            className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => handlePrint(item)}
                        className="px-2.5 py-1 rounded-lg bg-[#13261C]/8 text-[#13261C] hover:bg-[#13261C] hover:text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Printer className="w-3 h-3" />
                        <span>Surat Izin</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        title="Hapus"
                        className="p-1.5 rounded-lg border border-gray-200 text-teks/60 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <CalendarClock className="w-10 h-10 mx-auto text-teks/25 mb-2" />
                    <p className="text-sm font-semibold text-[#13261C]">Belum ada pengajuan cuti</p>
                    <p className="text-xs text-teks/55 mt-0.5">
                      Klik tombol &ldquo;Ajukan Cuti / Izin&rdquo; untuk membuat permohonan baru.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Ajukan Cuti */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto border border-[#D9A400]/30">
            <div className="px-6 py-4 bg-[#13261C] text-white flex items-center justify-between">
              <h3 className="font-serif font-bold text-base">Form Pengajuan Cuti / Izin</h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                  Pilih Pegawai *
                </label>
                <select
                  value={selectedPegawaiId}
                  onChange={(e) => setSelectedPegawaiId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                >
                  {pegawaiList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nama} ({p.statusKepegawaian} · Sisa cuti: {p.sisaCuti} hr)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                  Jenis Cuti / Izin *
                </label>
                <select
                  value={jenisCuti}
                  onChange={(e) => setJenisCuti(e.target.value as JenisCuti)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                >
                  <option value="Cuti Tahunan">Cuti Tahunan</option>
                  <option value="Cuti Sakit">Cuti Sakit</option>
                  <option value="Cuti Melahirkan">Cuti Melahirkan</option>
                  <option value="Cuti Alasan Penting">Cuti Alasan Penting</option>
                  <option value="Izin Dinas">Izin Dinas</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Tanggal Mulai *
                  </label>
                  <input
                    type="date"
                    required
                    value={tanggalMulai}
                    onChange={(e) => setTanggalMulai(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Tanggal Selesai *
                  </label>
                  <input
                    type="date"
                    required
                    value={tanggalSelesai}
                    onChange={(e) => setTanggalSelesai(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                  Alasan / Keperluan *
                </label>
                <textarea
                  rows={2}
                  required
                  value={alasan}
                  onChange={(e) => setAlasan(e.target.value)}
                  placeholder="cth. Keperluan keluarga di Tanjungpinang"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                  Alamat Selama Cuti
                </label>
                <input
                  type="text"
                  value={alamat}
                  onChange={(e) => setAlamat(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                />
              </div>

              <div className="pt-3 flex items-center justify-between border-t border-gray-100">
                <span className="text-xs font-semibold text-[#8E6506]">
                  Durasi: {calcDays(tanggalMulai, tanggalSelesai)} hari kerja
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-teks hover:bg-gray-50 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#13261C] hover:bg-[#1E3B2B] text-white text-xs font-bold cursor-pointer"
                  >
                    Ajukan Cuti
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {printHtml && (
        <PrintModal
          isOpen={Boolean(printHtml)}
          onClose={() => setPrintHtml(null)}
          html={printHtml.html}
          title={printHtml.title}
        />
      )}
    </div>
  )
}
