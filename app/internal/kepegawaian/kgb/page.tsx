"use client"

import { useState, useEffect, useMemo } from "react"
import {
  KepegawaianStorage,
  PegawaiDetail,
  CatatanKgb,
} from "@/lib/kepegawaian/storage"
import { renderRekapKgb } from "@/lib/kepegawaian/templates"
import { formatTanggal, getTodayInput } from "@/lib/sppd/format"
import { EditorialHeader } from "@/components/internal/editorial-header"
import { PrintModal } from "@/components/sppd/print-modal"
import {
  Award,
  Plus,
  Printer,
  Trash2,
  CheckCircle2,
  Search,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const STATUS_KGB_STYLE: Record<CatatanKgb["status"], string> = {
  Terjadwal: "bg-sky-50 text-sky-800 border-sky-200",
  "Proses Usulan": "bg-amber-50 text-amber-800 border-amber-200",
  Selesai: "bg-emerald-50 text-emerald-800 border-emerald-200",
}

export default function KgbPage() {
  const [pegawaiList, setPegawaiList] = useState<PegawaiDetail[]>([])
  const [kgbList, setKgbList] = useState<CatatanKgb[]>([])
  const [activeTab, setActiveTab] = useState<string>("semua")
  const [search, setSearch] = useState("")
  const [notif, setNotif] = useState<string | null>(null)
  const [printHtml, setPrintHtml] = useState<string | null>(null)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPegawaiId, setSelectedPegawaiId] = useState("")
  const [jenis, setJenis] = useState<"KGB" | "Kenaikan Pangkat">("KGB")
  const [golonganBaru, setGolonganBaru] = useState("")
  const [tmtBerlaku, setTmtBerlaku] = useState(getTodayInput())
  const [jadwalBerikutnya, setJadwalBerikutnya] = useState(getTodayInput())
  const [nomorSk, setNomorSk] = useState("")

  useEffect(() => {
    const pList = KepegawaianStorage.getActivePegawaiList()
    setPegawaiList(pList)
    if (pList.length > 0) setSelectedPegawaiId(pList[0].id)
    setKgbList(KepegawaianStorage.getKgbList())
  }, [])

  const showNotif = (msg: string) => {
    setNotif(msg)
    setTimeout(() => setNotif(null), 3500)
  }

  const counts = useMemo(() => {
    return {
      total: kgbList.length,
      kgb: kgbList.filter((k) => k.jenis === "KGB").length,
      pangkat: kgbList.filter((k) => k.jenis === "Kenaikan Pangkat").length,
      proses: kgbList.filter((k) => k.status === "Proses Usulan").length,
    }
  }, [kgbList])

  const filtered = useMemo(() => {
    return kgbList.filter((k) => {
      if (activeTab === "KGB" && k.jenis !== "KGB") return false
      if (activeTab === "Kenaikan Pangkat" && k.jenis !== "Kenaikan Pangkat") return false
      if (activeTab === "Proses Usulan" && k.status !== "Proses Usulan") return false
      const q = search.toLowerCase().trim()
      if (!q) return true
      return (
        k.namaPegawai.toLowerCase().includes(q) ||
        k.nip.toLowerCase().includes(q) ||
        k.golonganLama.toLowerCase().includes(q)
      )
    })
  }, [kgbList, activeTab, search])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const peg = pegawaiList.find((p) => p.id === selectedPegawaiId)
    if (!peg) return

    const item: CatatanKgb = {
      id: `kgb_${Date.now()}`,
      pegawaiId: peg.id,
      namaPegawai: peg.nama,
      nip: peg.nip,
      jabatan: peg.jabatan,
      jenis,
      golonganLama: `${peg.pangkat} (${peg.gol})`,
      golonganBaru: golonganBaru || `${peg.pangkat} (${peg.gol}) · Penyesuaian`,
      tmtBerlaku,
      jadwalBerikutnya,
      nomorSk,
      status: "Proses Usulan",
      createdAt: new Date().toISOString(),
    }

    const updated = [item, ...kgbList]
    setKgbList(updated)
    KepegawaianStorage.saveKgbList(updated)
    setIsModalOpen(false)
    setGolonganBaru("")
    setNomorSk("")
    showNotif(`Jadwal ${jenis} untuk ${peg.nama} berhasil ditambahkan.`)
  }

  const cycleStatus = (item: CatatanKgb) => {
    const order: CatatanKgb["status"][] = ["Terjadwal", "Proses Usulan", "Selesai"]
    const next = order[(order.indexOf(item.status) + 1) % order.length]
    const updated = kgbList.map((k) => (k.id === item.id ? { ...k, status: next } : k))
    setKgbList(updated)
    KepegawaianStorage.saveKgbList(updated)
    showNotif(`Status ${item.namaPegawai} diubah menjadi ${next}.`)
  }

  const handleDelete = (item: CatatanKgb) => {
    if (!confirm(`Hapus catatan ${item.jenis} untuk ${item.namaPegawai}?`)) return
    const updated = kgbList.filter((k) => k.id !== item.id)
    setKgbList(updated)
    KepegawaianStorage.saveKgbList(updated)
  }

  const handlePrint = () => {
    const inst = KepegawaianStorage.getInstansi()
    setPrintHtml(renderRekapKgb(filtered, inst))
  }

  return (
    <div className="space-y-6 pb-12">
      <EditorialHeader
        eyebrow="Pemantauan Karier & Berkala · Kecamatan Temiang Pesisir"
        title="Kenaikan Pangkat & Gaji Berkala (KGB)"
        subtitle="Pantau jadwal jatuh tempo KGB, usulan kenaikan pangkat ASN, dan cetak rekap pemantauan."
        actions={
          <>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#E8C252]" />
              <span>Cetak Rekap</span>
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="group relative overflow-hidden inline-flex items-center gap-2 bg-[#D9A400] hover:bg-[#E8C252] text-[#13261C] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-gold-sweep pointer-events-none" />
              <Plus className="w-4 h-4 relative" />
              <span className="relative">Tambah Catatan KGB / Pangkat</span>
            </button>
          </>
        }
        metrics={[
          { label: "Total Catatan", value: counts.total, hint: "pegawai dipantau", accent: "white" },
          { label: "Gaji Berkala (KGB)", value: counts.kgb, hint: "penyesuaian berkala", accent: "emerald" },
          { label: "Kenaikan Pangkat", value: counts.pangkat, hint: "usulan pangkat", accent: "sky" },
          { label: "Proses Usulan", value: counts.proses, hint: "sedang diajukan", accent: "gold" },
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
            { key: "KGB", label: `KGB (${counts.kgb})` },
            { key: "Kenaikan Pangkat", label: `Kenaikan Pangkat (${counts.pangkat})` },
            { key: "Proses Usulan", label: `Proses Usulan (${counts.proses})` },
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

        <div className="p-4 border-b border-[#13261C]/10">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-teks/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama pegawai, NIP, atau pangkat..."
              className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 bg-[#FAF6EC]/60 border border-[#13261C]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C] transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF6EC] text-left text-[11px] uppercase tracking-wider text-teks/60 border-b border-[#D9A400]/25">
              <tr>
                <th className="px-6 py-3.5 font-bold">Pegawai / NIP</th>
                <th className="px-6 py-3.5 font-bold">Jenis</th>
                <th className="px-6 py-3.5 font-bold">Pangkat / Golongan</th>
                <th className="px-6 py-3.5 font-bold">Jadwal TMT</th>
                <th className="px-6 py-3.5 font-bold">Status (Klik Ubah)</th>
                <th className="px-6 py-3.5 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#FAF6EC]/65 transition-colors">
                  <td className="px-6 py-3.5 text-xs">
                    <p className="font-semibold text-[#13261C]">{item.namaPegawai}</p>
                    <p className="text-[11px] font-mono text-teks/55">NIP. {item.nip || "-"}</p>
                  </td>
                  <td className="px-6 py-3.5 text-xs font-semibold text-[#13261C]">
                    {item.jenis}
                  </td>
                  <td className="px-6 py-3.5 text-xs">
                    <p className="font-medium text-[#13261C]">{item.golonganLama}</p>
                    <p className="text-[11px] text-[#8E6506]">→ {item.golonganBaru}</p>
                  </td>
                  <td className="px-6 py-3.5 text-xs">
                    <p className="font-semibold text-[#13261C]">
                      {formatTanggal(item.jadwalBerikutnya)}
                    </p>
                    {item.nomorSk && (
                      <p className="text-[11px] text-teks/55 font-mono">SK: {item.nomorSk}</p>
                    )}
                  </td>
                  <td className="px-6 py-3.5">
                    <button
                      type="button"
                      onClick={() => cycleStatus(item)}
                      title="Klik untuk ganti status"
                      className={cn(
                        "text-[11px] px-2.5 py-0.5 rounded-full font-bold border cursor-pointer transition-opacity hover:opacity-80",
                        STATUS_KGB_STYLE[item.status]
                      )}
                    >
                      {item.status}
                    </button>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      title="Hapus"
                      className="p-1.5 rounded-lg border border-gray-200 text-teks/60 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <Award className="w-10 h-10 mx-auto text-teks/25 mb-2" />
                    <p className="text-sm font-semibold text-[#13261C]">Belum ada catatan KGB</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah Catatan */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-[#D9A400]/30">
            <div className="px-6 py-4 bg-[#13261C] text-white flex items-center justify-between">
              <h3 className="font-serif font-bold text-base">Tambah Catatan KGB / Pangkat</h3>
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
                  Pegawai *
                </label>
                <select
                  value={selectedPegawaiId}
                  onChange={(e) => setSelectedPegawaiId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white"
                >
                  {pegawaiList.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nama} ({p.pangkat} / {p.gol})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                  Jenis Usulan *
                </label>
                <select
                  value={jenis}
                  onChange={(e) => setJenis(e.target.value as "KGB" | "Kenaikan Pangkat")}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white"
                >
                  <option value="KGB">Kenaikan Gaji Berkala (KGB)</option>
                  <option value="Kenaikan Pangkat">Kenaikan Pangkat</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                  Target Pangkat / Keterangan Baru
                </label>
                <input
                  type="text"
                  value={golonganBaru}
                  onChange={(e) => setGolonganBaru(e.target.value)}
                  placeholder="cth. Penata TK.I (III.d) · Masa Kerja 12 Thn"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    TMT Sebelumnya
                  </label>
                  <input
                    type="date"
                    value={tmtBerlaku}
                    onChange={(e) => setTmtBerlaku(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Jadwal TMT Berikutnya *
                  </label>
                  <input
                    type="date"
                    required
                    value={jadwalBerikutnya}
                    onChange={(e) => setJadwalBerikutnya(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                  Nomor SK (Opsional)
                </label>
                <input
                  type="text"
                  value={nomorSk}
                  onChange={(e) => setNomorSk(e.target.value)}
                  placeholder="cth. 822.3/BKPSDM/2026/012"
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl font-mono"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-gray-100">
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
                  Simpan Catatan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {printHtml && (
        <PrintModal
          isOpen={Boolean(printHtml)}
          onClose={() => setPrintHtml(null)}
          html={printHtml}
          title="Pemantauan Kenaikan Pangkat & KGB Kecamatan Temiang Pesisir"
        />
      )}
    </div>
  )
}
