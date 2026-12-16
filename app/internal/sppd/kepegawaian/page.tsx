"use client"

import { useState, useEffect } from "react"
import { StorageService } from "@/lib/sppd/storage"
import { Pegawai, PEGAWAI_DEFAULT } from "@/lib/sppd/pegawai"
import { Instansi } from "@/lib/sppd/instansi"
import { Building2, Users, Plus, Edit2, Trash2, Save, RotateCcw, CheckCircle2 } from "lucide-react"

export default function KepegawaianPage() {
  const [activeTab, setActiveTab] = useState<"pegawai" | "instansi">("pegawai")
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>([])
  const [instansi, setInstansi] = useState<Instansi>(StorageService.getInstansi())

  // Modal / Form state for Pegawai
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [formPegawai, setFormPegawai] = useState<Pegawai>({
    nama: "",
    nip: "",
    jabatan: "",
    pangkat: "",
    gol: "",
  })
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [notif, setNotif] = useState<string | null>(null)

  useEffect(() => {
    setPegawaiList(StorageService.getPegawai())
    setInstansi(StorageService.getInstansi())
  }, [])

  const showNotif = (msg: string) => {
    setNotif(msg)
    setTimeout(() => setNotif(null), 3000)
  }

  // --- Pegawai Operations ---
  const handleOpenAdd = () => {
    setEditingIndex(null)
    setFormPegawai({ nama: "", nip: "", jabatan: "", pangkat: "Penata Muda", gol: "III.a" })
    setIsFormOpen(true)
  }

  const handleOpenEdit = (index: number) => {
    setEditingIndex(index)
    setFormPegawai(pegawaiList[index])
    setIsFormOpen(true)
  }

  const handleSavePegawai = (e: React.FormEvent) => {
    e.preventDefault()
    let updated: Pegawai[]
    if (editingIndex !== null) {
      updated = [...pegawaiList]
      updated[editingIndex] = formPegawai
    } else {
      updated = [...pegawaiList, formPegawai]
    }
    setPegawaiList(updated)
    StorageService.savePegawai(updated)
    setIsFormOpen(false)
    showNotif(editingIndex !== null ? "Data pegawai berhasil diperbarui!" : "Pegawai baru berhasil ditambahkan!")
  }

  const handleDeletePegawai = (index: number) => {
    if (!confirm(`Hapus data pegawai ${pegawaiList[index].nama}?`)) return
    const updated = pegawaiList.filter((_, i) => i !== index)
    setPegawaiList(updated)
    StorageService.savePegawai(updated)
    showNotif("Pegawai berhasil dihapus.")
  }

  const handleResetPegawai = () => {
    if (!confirm("Kembalikan data pegawai ke daftar standar default?")) return
    setPegawaiList(PEGAWAI_DEFAULT)
    StorageService.savePegawai(PEGAWAI_DEFAULT)
    showNotif("Data pegawai dikembalikan ke default.")
  }

  // --- Instansi Operations ---
  const handleSaveInstansi = (e: React.FormEvent) => {
    e.preventDefault()
    StorageService.saveInstansi(instansi)
    showNotif("Profil instansi dan tanda tangan Camat berhasil disimpan!")
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-serif font-bold text-hijau">
            Data Kepegawaian & Instansi
          </h1>
          <p className="text-xs text-teks/60">
            Kelola master data pegawai kecamatan dan konfigurasi profil kop naskah dinas
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex p-1 bg-white border border-kuning-muda rounded-xl shadow-2xs">
          <button
            onClick={() => setActiveTab("pegawai")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "pegawai"
                ? "bg-hijau text-white shadow-xs"
                : "text-teks/70 hover:text-hijau"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Daftar Pegawai ({pegawaiList.length})</span>
          </button>
          <button
            onClick={() => setActiveTab("instansi")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "instansi"
                ? "bg-hijau text-white shadow-xs"
                : "text-teks/70 hover:text-hijau"
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Profil Instansi & Camat</span>
          </button>
        </div>
      </div>

      {notif && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notif}</span>
        </div>
      )}

      {/* Tab 1: Pegawai */}
      {activeTab === "pegawai" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-hijau hover:bg-hijau/90 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4 text-kuning" />
              <span>Tambah Pegawai</span>
            </button>
            <button
              onClick={handleResetPegawai}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-stone-200 text-stone-600 hover:text-red-600 text-xs rounded-xl transition-colors"
              title="Reset ke daftar default"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Default</span>
            </button>
          </div>

          {/* Table Pegawai */}
          <div className="bg-white rounded-2xl border border-kuning-muda shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-krem text-teks/70 uppercase tracking-wider font-semibold border-b border-kuning-muda">
                  <tr>
                    <th className="py-3 px-4 w-12 text-center">No.</th>
                    <th className="py-3 px-4">Nama Lengkap & NIP</th>
                    <th className="py-3 px-4">Jabatan</th>
                    <th className="py-3 px-4">Pangkat / Golongan</th>
                    <th className="py-3 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-kuning-muda/60">
                  {pegawaiList.map((p, idx) => (
                    <tr key={p.nip + idx} className="hover:bg-krem/30 transition-colors">
                      <td className="py-3 px-4 text-center font-medium text-teks/50">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-teks text-sm">{p.nama}</div>
                        <div className="text-teks/60 text-[11px]">NIP. {p.nip || "-"}</div>
                      </td>
                      <td className="py-3 px-4 text-teks/80 font-medium">
                        {p.jabatan}
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 bg-kuning/20 border border-kuning/40 rounded-md text-[11px] font-semibold text-teks">
                          {p.pangkat} ({p.gol})
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <button
                          onClick={() => handleOpenEdit(idx)}
                          className="p-1.5 text-hijau hover:bg-hijau/10 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeletePegawai(idx)}
                          className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Modal Form Tambah / Edit */}
          {isFormOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
              <div className="bg-white rounded-2xl shadow-xl w-full max-w-md border border-kuning-muda overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                <div className="px-5 py-4 bg-hijau text-white flex items-center justify-between">
                  <h3 className="font-serif font-bold text-base">
                    {editingIndex !== null ? "Edit Data Pegawai" : "Tambah Pegawai Baru"}
                  </h3>
                  <button
                    onClick={() => setIsFormOpen(false)}
                    className="text-white/70 hover:text-white text-lg font-bold"
                  >
                    ×
                  </button>
                </div>
                <form onSubmit={handleSavePegawai} className="p-5 space-y-3.5 text-xs">
                  <div>
                    <label className="block font-semibold text-teks/70 mb-1">Nama Lengkap & Gelar</label>
                    <input
                      type="text"
                      required
                      value={formPegawai.nama}
                      onChange={(e) => setFormPegawai({ ...formPegawai, nama: e.target.value })}
                      placeholder="Contoh: HENDRA, S.STP"
                      className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-teks/70 mb-1">NIP (18 Digit)</label>
                    <input
                      type="text"
                      value={formPegawai.nip}
                      onChange={(e) => setFormPegawai({ ...formPegawai, nip: e.target.value })}
                      placeholder="Contoh: 198507122006021001"
                      className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-teks/70 mb-1">Jabatan</label>
                    <input
                      type="text"
                      required
                      value={formPegawai.jabatan}
                      onChange={(e) => setFormPegawai({ ...formPegawai, jabatan: e.target.value })}
                      placeholder="Contoh: Camat Temiang Pesisir / Staf..."
                      className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-teks/70 mb-1">Pangkat</label>
                      <input
                        type="text"
                        value={formPegawai.pangkat}
                        onChange={(e) => setFormPegawai({ ...formPegawai, pangkat: e.target.value })}
                        placeholder="Penata TK.I"
                        className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-teks/70 mb-1">Golongan Ruang</label>
                      <input
                        type="text"
                        value={formPegawai.gol}
                        onChange={(e) => setFormPegawai({ ...formPegawai, gol: e.target.value })}
                        placeholder="III.d / IX"
                        className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
                      />
                    </div>
                  </div>

                  <div className="pt-3 border-t border-kuning-muda flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="px-3.5 py-1.5 bg-stone-200 text-stone-700 rounded-lg hover:bg-stone-300"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-hijau text-white font-semibold rounded-lg hover:bg-hijau/90 shadow-xs"
                    >
                      Simpan Pegawai
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Instansi & Camat */}
      {activeTab === "instansi" && (
        <form onSubmit={handleSaveInstansi} className="bg-white rounded-2xl border border-kuning-muda p-5 md:p-7 shadow-xs space-y-5 text-xs">
          <div>
            <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
              1. Identitas Kantor Instansi (Kop Surat)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-teks/70 mb-1">Pemerintah Kabupaten</label>
                <input
                  type="text"
                  value={instansi.pemerintah}
                  onChange={(e) => setInstansi({ ...instansi, pemerintah: e.target.value })}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl focus:outline-none focus:border-hijau"
                />
              </div>
              <div>
                <label className="block font-semibold text-teks/70 mb-1">Kecamatan</label>
                <input
                  type="text"
                  value={instansi.kecamatan}
                  onChange={(e) => setInstansi({ ...instansi, kecamatan: e.target.value })}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl focus:outline-none focus:border-hijau font-bold"
                />
              </div>
            </div>
            <div className="mt-3">
              <label className="block font-semibold text-teks/70 mb-1">Alamat Kantor Kecamatan</label>
              <input
                type="text"
                value={instansi.alamat}
                onChange={(e) => setInstansi({ ...instansi, alamat: e.target.value })}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl focus:outline-none focus:border-hijau"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
              <div>
                <label className="block font-semibold text-teks/70 mb-1">Pos-el (Email)</label>
                <input
                  type="email"
                  value={instansi.email}
                  onChange={(e) => setInstansi({ ...instansi, email: e.target.value })}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl focus:outline-none focus:border-hijau"
                />
              </div>
              <div>
                <label className="block font-semibold text-teks/70 mb-1">Laman (Website)</label>
                <input
                  type="text"
                  value={instansi.website}
                  onChange={(e) => setInstansi({ ...instansi, website: e.target.value })}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl focus:outline-none focus:border-hijau"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
              2. Pejabat Camat Temiang Pesisir
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-semibold text-teks/70 mb-1">Nama Lengkap Camat</label>
                <input
                  type="text"
                  value={instansi.camat}
                  onChange={(e) => setInstansi({ ...instansi, camat: e.target.value })}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl focus:outline-none focus:border-hijau font-bold"
                />
              </div>
              <div>
                <label className="block font-semibold text-teks/70 mb-1">NIP Camat</label>
                <input
                  type="text"
                  value={instansi.nipCamat}
                  onChange={(e) => setInstansi({ ...instansi, nipCamat: e.target.value })}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl focus:outline-none focus:border-hijau"
                />
              </div>
              <div>
                <label className="block font-semibold text-teks/70 mb-1">Pangkat / Golongan Camat</label>
                <input
                  type="text"
                  value={instansi.pangkatCamat}
                  onChange={(e) => setInstansi({ ...instansi, pangkatCamat: e.target.value })}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl focus:outline-none focus:border-hijau"
                />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-kuning-muda flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-hijau hover:bg-hijau/90 text-white font-semibold rounded-xl shadow-xs transition-colors text-xs"
            >
              <Save className="w-4 h-4 text-kuning" />
              <span>Simpan Profil Instansi</span>
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
