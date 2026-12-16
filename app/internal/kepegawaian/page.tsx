"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import {
  KepegawaianStorage,
  PegawaiDetail,
  StatusKepegawaian,
  StatusAktifPegawai,
  isPegawaiNonaktif,
} from "@/lib/kepegawaian/storage"
import { renderDaftarNominatifPegawai } from "@/lib/kepegawaian/templates"
import { EditorialHeader } from "@/components/internal/editorial-header"
import { PrintModal } from "@/components/sppd/print-modal"
import {
  Users,
  Plus,
  Search,
  Pencil,
  Trash2,
  Printer,
  RotateCcw,
  CheckCircle2,
  X,
  CalendarClock,
} from "lucide-react"
import { cn } from "@/lib/utils"

const STATUS_BADGE: Record<StatusKepegawaian, string> = {
  PNS: "bg-emerald-50 text-emerald-800 border-emerald-200",
  CPNS: "bg-sky-50 text-sky-800 border-sky-200",
  PPPK: "bg-amber-50 text-amber-800 border-amber-200",
  Honorer: "bg-gray-100 text-gray-700 border-gray-200",
}

const EMPTY_FORM: PegawaiDetail = {
  id: "",
  nama: "",
  nip: "",
  jabatan: "Staf Kecamatan Temiang Pesisir",
  pangkat: "Penata Muda",
  gol: "III.a",
  statusKepegawaian: "PNS",
  unitKerja: "Pelayanan & Staf",
  noHp: "",
  tmtPangkat: "",
  kgbBerikutnya: "",
  sisaCuti: 12,
  statusAktif: "Aktif",
}

export default function KepegawaianDirectoryPage() {
  const [pegawaiList, setPegawaiList] = useState<PegawaiDetail[]>([])
  const [activeTab, setActiveTab] = useState<string>("semua")
  const [search, setSearch] = useState("")
  const [notif, setNotif] = useState<string | null>(null)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [form, setForm] = useState<PegawaiDetail>(EMPTY_FORM)

  const [printHtml, setPrintHtml] = useState<string | null>(null)

  useEffect(() => {
    setPegawaiList(KepegawaianStorage.getPegawaiList())
  }, [])

  const showNotif = (msg: string) => {
    setNotif(msg)
    setTimeout(() => setNotif(null), 3500)
  }

  const counts = useMemo(() => {
    const active = pegawaiList.filter((p) => !isPegawaiNonaktif(p))
    const retired = pegawaiList.filter((p) => isPegawaiNonaktif(p))
    return {
      totalAktif: active.length,
      pnsCpns: active.filter(
        (p) => p.statusKepegawaian === "PNS" || p.statusKepegawaian === "CPNS"
      ).length,
      pppk: active.filter((p) => p.statusKepegawaian === "PPPK").length,
      honorer: active.filter((p) => p.statusKepegawaian === "Honorer").length,
      pensiunMutasi: retired.length,
    }
  }, [pegawaiList])

  const filtered = useMemo(() => {
    return pegawaiList.filter((p) => {
      if (activeTab === "nonaktif") {
        if (!isPegawaiNonaktif(p)) return false
      } else {
        if (isPegawaiNonaktif(p)) return false
        if (activeTab !== "semua" && p.statusKepegawaian !== activeTab) return false
      }

      const q = search.toLowerCase().trim()
      if (!q) return true
      return (
        p.nama.toLowerCase().includes(q) ||
        p.nip.toLowerCase().includes(q) ||
        p.jabatan.toLowerCase().includes(q) ||
        p.unitKerja.toLowerCase().includes(q) ||
        p.pangkat.toLowerCase().includes(q)
      )
    })
  }, [pegawaiList, activeTab, search])

  const openAdd = () => {
    setEditingIndex(null)
    setForm({
      ...EMPTY_FORM,
      id: `peg_${Date.now()}`,
      tmtPangkat: `${new Date().getFullYear()}-04-01`,
      kgbBerikutnya: `${new Date().getFullYear() + 1}-04-01`,
    })
    setIsModalOpen(true)
  }

  const openEdit = (peg: PegawaiDetail) => {
    const realIdx = pegawaiList.findIndex((item) => item.id === peg.id)
    setEditingIndex(realIdx)
    setForm({ ...peg })
    setIsModalOpen(true)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    const updated = [...pegawaiList]
    if (editingIndex !== null && editingIndex >= 0) {
      updated[editingIndex] = form
    } else {
      updated.push({ ...form, id: form.id || `peg_${Date.now()}` })
    }
    setPegawaiList(updated)
    KepegawaianStorage.savePegawaiList(updated)
    setIsModalOpen(false)
    showNotif(
      editingIndex !== null
        ? `Data ${form.nama} berhasil diperbarui (tersinkron ke SPPD).`
        : `Pegawai baru ${form.nama} berhasil ditambahkan.`
    )
  }

  const handleDelete = (peg: PegawaiDetail) => {
    if (!confirm(`Hapus data pegawai ${peg.nama} dari direktori?`)) return
    const updated = pegawaiList.filter((item) => item.id !== peg.id)
    setPegawaiList(updated)
    KepegawaianStorage.savePegawaiList(updated)
    showNotif(`Data ${peg.nama} telah dihapus.`)
  }

  const handleReset = () => {
    if (!confirm("Kembalikan daftar pegawai ke data standar Kecamatan Temiang Pesisir?")) return
    const reset = KepegawaianStorage.resetPegawaiDefault()
    setPegawaiList(reset)
    showNotif("Direktori pegawai dikembalikan ke daftar default.")
  }

  const handlePrintNominatif = () => {
    const inst = KepegawaianStorage.getInstansi()
    setPrintHtml(renderDaftarNominatifPegawai(filtered, inst))
  }

  return (
    <div className="space-y-6 pb-12">
      <EditorialHeader
        eyebrow="Manajemen SDM Aparatur · Kecamatan Temiang Pesisir"
        title="Direktori Kepegawaian & Aparatur"
        subtitle="Kelola data PNS, CPNS, PPPK, dan honorer kecamatan. Data otomatis tersinkron ke modul SPPD."
        actions={
          <>
            <Link
              href="/internal/kepegawaian/cuti"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition-colors"
            >
              <CalendarClock className="w-3.5 h-3.5 text-[#E8C252]" />
              <span>Izin Cuti</span>
            </Link>
            <button
              type="button"
              onClick={handlePrintNominatif}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#E8C252]" />
              <span>Cetak Nominatif</span>
            </button>
            <button
              type="button"
              onClick={openAdd}
              className="group relative overflow-hidden inline-flex items-center gap-2 bg-[#D9A400] hover:bg-[#E8C252] text-[#13261C] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-gold-sweep pointer-events-none" />
              <Plus className="w-4 h-4 relative" />
              <span className="relative">Tambah Pegawai</span>
            </button>
          </>
        }
        metrics={[
          { label: "Pegawai Aktif", value: counts.totalAktif, hint: "bertugas saat ini", accent: "white" },
          { label: "PNS & CPNS", value: counts.pnsCpns, hint: "ASN aktif", accent: "emerald" },
          { label: "PPPK", value: counts.pppk, hint: "pegawai kontrak", accent: "gold" },
          { label: "Pensiun / Mutasi", value: counts.pensiunMutasi, hint: "arsip purna tugas", accent: "sky" },
        ]}
      />

      {notif && (
        <div className="animate-fade-up p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notif}</span>
        </div>
      )}

      {/* Unified Architectural Ledger */}
      <div
        className="animate-fade-up bg-white/95 rounded-2xl border border-[#13261C]/12 shadow-[0_14px_40px_-24px_rgba(19,38,28,0.22)] overflow-hidden"
        style={{ animationDelay: "90ms" }}
      >
        {/* Status Tabs */}
        <div className="px-4 py-3 border-b border-[#13261C]/10 bg-[#FAF6EC]/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "semua", label: `Semua Aktif (${counts.totalAktif})` },
              {
                key: "PNS",
                label: `PNS (${pegawaiList.filter((p) => !isPegawaiNonaktif(p) && p.statusKepegawaian === "PNS").length})`,
              },
              {
                key: "CPNS",
                label: `CPNS (${pegawaiList.filter((p) => !isPegawaiNonaktif(p) && p.statusKepegawaian === "CPNS").length})`,
              },
              { key: "PPPK", label: `PPPK (${counts.pppk})` },
              { key: "Honorer", label: `Honorer (${counts.honorer})` },
              { key: "nonaktif", label: `Pensiun / Mutasi (${counts.pensiunMutasi})` },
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

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-teks/60 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
            title="Kembalikan daftar default"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-[#13261C]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-teks/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama pegawai, NIP, pangkat, atau jabatan..."
              className="w-full text-xs sm:text-sm pl-9 pr-4 py-2 bg-[#FAF6EC]/60 border border-[#13261C]/15 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C] transition-all"
            />
          </div>
          <p className="text-xs text-teks/60">
            Menampilkan <strong className="text-[#13261C]">{filtered.length}</strong> pegawai
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF6EC] text-left text-[11px] uppercase tracking-wider text-teks/60 border-b border-[#D9A400]/25">
              <tr>
                <th className="px-6 py-3.5 font-bold">Pegawai / NIP</th>
                <th className="px-6 py-3.5 font-bold">Pangkat / Golongan</th>
                <th className="px-6 py-3.5 font-bold">Jabatan &amp; Unit</th>
                <th className="px-6 py-3.5 font-bold">Status</th>
                <th className="px-6 py-3.5 font-bold text-center">Sisa Cuti</th>
                <th className="px-6 py-3.5 font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((p) => {
                const initials = p.nama
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .substring(0, 2)
                  .toUpperCase()

                return (
                  <tr key={p.id} className="hover:bg-[#FAF6EC]/65 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#13261C]/10 text-[#13261C] border border-[#13261C]/15 flex items-center justify-center text-xs font-bold shrink-0">
                          {initials}
                        </div>
                        <div>
                          <p className="font-semibold text-[#13261C] text-xs sm:text-sm">{p.nama}</p>
                          <p className="text-[11px] font-mono text-teks/55">NIP. {p.nip || "-"}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-xs">
                      <p className="font-medium text-[#13261C]">{p.pangkat || "-"}</p>
                      <p className="text-[11px] text-teks/55">Gol. {p.gol || "-"}</p>
                    </td>
                    <td className="px-6 py-3.5 text-xs">
                      <p className="font-medium text-[#13261C]">{p.jabatan}</p>
                      <p className="text-[11px] text-teks/55">{p.unitKerja}</p>
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={cn(
                            "text-[10.5px] px-2.5 py-0.5 rounded-full font-bold border",
                            STATUS_BADGE[p.statusKepegawaian]
                          )}
                        >
                          {p.statusKepegawaian}
                        </span>
                        {p.statusAktif !== "Aktif" && (
                          <span
                            className={cn(
                              "text-[10px] px-2 py-0.5 rounded-full font-semibold border",
                              isPegawaiNonaktif(p)
                                ? "bg-slate-100 text-slate-700 border-slate-300"
                                : "bg-amber-100 text-amber-800 border-amber-200"
                            )}
                          >
                            {p.statusAktif}
                          </span>
                        )}
                      </div>
                      {isPegawaiNonaktif(p) && p.tmtNonaktif && (
                        <p className="text-[10.5px] text-teks/55 mt-1">
                          TMT: {p.tmtNonaktif}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-3.5 text-center text-xs font-bold text-[#13261C] tabular-nums">
                      {p.sisaCuti} hari
                    </td>
                    <td className="px-6 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          title="Edit Data Pegawai"
                          className="p-1.5 rounded-lg border border-gray-200 text-teks/65 hover:text-[#13261C] hover:bg-[#FAF6EC] transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(p)}
                          title="Hapus Pegawai"
                          className="p-1.5 rounded-lg border border-gray-200 text-teks/65 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <Users className="w-10 h-10 mx-auto text-teks/25 mb-2" />
                    <p className="text-sm font-semibold text-[#13261C]">Tidak ada data pegawai</p>
                    <p className="text-xs text-teks/55 mt-0.5">Ubah kata kunci pencarian atau tambah pegawai baru.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah/Edit Pegawai */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto border border-[#D9A400]/30">
            <div className="px-6 py-4 bg-[#13261C] text-white flex items-center justify-between">
              <h3 className="font-serif font-bold text-base">
                {editingIndex !== null ? "Edit Data Pegawai" : "Tambah Pegawai Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Nama Lengkap &amp; Gelar *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    NIP / NI PPPK
                  </label>
                  <input
                    type="text"
                    value={form.nip}
                    onChange={(e) => setForm({ ...form, nip: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Status Kepegawaian *
                  </label>
                  <select
                    value={form.statusKepegawaian}
                    onChange={(e) =>
                      setForm({ ...form, statusKepegawaian: e.target.value as StatusKepegawaian })
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  >
                    <option value="PNS">PNS</option>
                    <option value="CPNS">CPNS</option>
                    <option value="PPPK">PPPK</option>
                    <option value="Honorer">Honorer / THL</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Pangkat
                  </label>
                  <input
                    type="text"
                    value={form.pangkat}
                    onChange={(e) => setForm({ ...form, pangkat: e.target.value })}
                    placeholder="cth. Penata TK.I"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Golongan / Ruang
                  </label>
                  <input
                    type="text"
                    value={form.gol}
                    onChange={(e) => setForm({ ...form, gol: e.target.value })}
                    placeholder="cth. III.d"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Jabatan *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.jabatan}
                    onChange={(e) => setForm({ ...form, jabatan: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Unit / Seksi
                  </label>
                  <select
                    value={form.unitKerja}
                    onChange={(e) => setForm({ ...form, unitKerja: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  >
                    <option value="Pimpinan Kecamatan">Pimpinan Kecamatan</option>
                    <option value="Sekretariat & Keuangan">Sekretariat &amp; Keuangan</option>
                    <option value="Seksi Pemerintahan">Seksi Pemerintahan</option>
                    <option value="Seksi Ekbang">Seksi Ekbang</option>
                    <option value="Seksi Kesos">Seksi Kesos</option>
                    <option value="Pelayanan & Staf">Pelayanan &amp; Staf</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Sisa Cuti Tahunan (Hari)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={24}
                    value={form.sisaCuti}
                    onChange={(e) => setForm({ ...form, sisaCuti: Number(e.target.value) || 0 })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                    Status Keaktifan
                  </label>
                  <select
                    value={form.statusAktif}
                    onChange={(e) =>
                      setForm({ ...form, statusAktif: e.target.value as StatusAktifPegawai })
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                  >
                    <option value="Aktif">Aktif Bertugas</option>
                    <option value="Cuti">Sedang Cuti</option>
                    <option value="Tugas Belajar">Tugas Belajar</option>
                    <option value="Pensiun">Pensiun / Purna Tugas (Otomatis nonaktif di form)</option>
                    <option value="Mutasi">Mutasi Keluar (Otomatis nonaktif di form)</option>
                  </select>
                </div>

                {(form.statusAktif === "Pensiun" || form.statusAktif === "Mutasi") && (
                  <>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                        TMT {form.statusAktif}
                      </label>
                      <input
                        type="date"
                        value={form.tmtNonaktif || ""}
                        onChange={(e) => setForm({ ...form, tmtNonaktif: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-teks/60 mb-1">
                        Keterangan / SK
                      </label>
                      <input
                        type="text"
                        value={form.keteranganNonaktif || ""}
                        onChange={(e) => setForm({ ...form, keteranganNonaktif: e.target.value })}
                        placeholder="cth. SK Pensiun BKN / Pindah OPD"
                        className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D9A400]/40 focus:border-[#13261C]"
                      />
                    </div>
                  </>
                )}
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
                  Simpan Data Pegawai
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
          title="Daftar Nominatif Pegawai Kecamatan Temiang Pesisir"
        />
      )}
    </div>
  )
}
