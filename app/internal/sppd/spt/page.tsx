"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { StorageService } from "@/lib/sppd/storage"
import { Pegawai } from "@/lib/sppd/pegawai"
import { getTodayInput } from "@/lib/sppd/format"
import { renderSPT } from "@/lib/sppd/templates/spt"
import { PrintModal } from "@/components/sppd/print-modal"
import { Printer, Save, Plus, Trash2, ArrowLeft, CheckCircle2 } from "lucide-react"

export default function SptPage() {
  const router = useRouter()
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>([])
  const [instansi, setInstansi] = useState(StorageService.getInstansi())

  const [tahunAnggaran, setTahunAnggaran] = useState(new Date().getFullYear())
  const [tanggal, setTanggal] = useState(getTodayInput())
  const [nomor, setNomor] = useState("090")
  const [tanggalDPPA, setTanggalDPPA] = useState("06 Januari 2025")
  const [nomorND, setNomorND] = useState("01")
  const [bulanRomawi, setBulanRomawi] = useState("I")
  const [tanggalND, setTanggalND] = useState(getTodayInput())

  const [tugasNama, setTugasNama] = useState("Melaksanakan Perjalanan Dinas dalam rangka konsultasi dan koordinasi")
  const [tanggalMulai, setTanggalMulai] = useState(getTodayInput())
  const [tanggalSelesai, setTanggalSelesai] = useState(getTodayInput())
  const [tujuan, setTujuan] = useState("Daik Lingga")

  // Selected personil
  const [selectedPersonil, setSelectedPersonil] = useState<Pegawai[]>([])

  // Modal preview
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [printHtml, setPrintHtml] = useState("")
  const [savedSuccess, setSavedSuccess] = useState(false)

  useEffect(() => {
    const list = StorageService.getPegawai()
    setPegawaiList(list)
    setInstansi(StorageService.getInstansi())
    if (list.length > 0) {
      setSelectedPersonil([list[0]])
    }
  }, [])

  const handleAddPersonil = (nip: string) => {
    const p = pegawaiList.find((item) => item.nip === nip)
    if (!p) return
    if (selectedPersonil.some((item) => item.nip === nip)) return
    setSelectedPersonil([...selectedPersonil, p])
  }

  const handleRemovePersonil = (nip: string) => {
    setSelectedPersonil(selectedPersonil.filter((p) => p.nip !== nip))
  }

  const getFormData = () => ({
    tahunAnggaran,
    tanggal,
    nomor,
    tanggalDPPA,
    nomorND,
    bulanRomawi,
    tanggalND,
    personil: selectedPersonil,
    tugasNama,
    tanggalMulai,
    tanggalSelesai,
    tujuan,
  })

  const handlePreview = () => {
    const data = getFormData()
    const html = renderSPT(data, instansi, false)
    setPrintHtml(html)
    setIsModalOpen(true)
  }

  const handleSave = async () => {
    const data = getFormData()
    const label = `SPT No. ${nomor}/SPT/${tahunAnggaran} - ${selectedPersonil[0]?.nama || "Pegawai"}`
    await StorageService.saveDocument({
      type: "spt",
      label,
      data,
      createdBy: "Staf",
    })
    setSavedSuccess(true)
    setTimeout(() => setSavedSuccess(false), 3000)
  }

  const handleSaveAndPrint = async () => {
    await handleSave()
    handlePreview()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 bg-white hover:bg-kuning-muda text-teks border border-kuning-muda rounded-xl transition-colors"
            title="Kembali"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl md:text-2xl font-serif font-bold text-hijau">
              Surat Perintah Tugas (SPT)
            </h1>
            <p className="text-xs text-teks/60">Formulir resmi penugasan perjalanan dinas personil kecamatan</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 bg-white border border-hijau/30 hover:border-hijau text-hijau font-semibold rounded-xl text-xs md:text-sm flex items-center gap-1.5 shadow-2xs transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Simpan</span>
          </button>
          <button
            type="button"
            onClick={handleSaveAndPrint}
            className="px-4 py-2 bg-hijau hover:bg-hijau/90 text-white font-semibold rounded-xl text-xs md:text-sm flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Printer className="w-4 h-4 text-kuning" />
            <span>Cetak A4</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Surat Perintah Tugas berhasil disimpan ke dalam arsip dokumen!</span>
        </div>
      )}

      {/* Form Content */}
      <div className="bg-white rounded-2xl border border-kuning-muda p-5 md:p-7 shadow-xs space-y-6">
        {/* Nomor & Tanggal */}
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            1. Nomor & Tanggal Surat
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tahun Anggaran</label>
              <input
                type="number"
                value={tahunAnggaran}
                onChange={(e) => setTahunAnggaran(Number(e.target.value))}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Nomor SPT</label>
              <input
                type="text"
                value={nomor}
                onChange={(e) => setNomor(e.target.value)}
                placeholder="Contoh: 090"
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal Penetapan</label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>
        </div>

        {/* Dasar Hukum */}
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            2. Dasar Hukum & Nota Dinas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal DPPA</label>
              <input
                type="text"
                value={tanggalDPPA}
                onChange={(e) => setTanggalDPPA(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-teks/70 mb-1">Bulan Romawi</label>
                <input
                  type="text"
                  value={bulanRomawi}
                  onChange={(e) => setBulanRomawi(e.target.value)}
                  placeholder="I / II / III"
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-teks/70 mb-1">No. ND</label>
                <input
                  type="text"
                  value={nomorND}
                  onChange={(e) => setNomorND(e.target.value)}
                  placeholder="01"
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal ND</label>
                <input
                  type="date"
                  value={tanggalND}
                  onChange={(e) => setTanggalND(e.target.value)}
                  className="w-full px-2 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Personil Yang Ditugaskan */}
        <div>
          <div className="flex items-center justify-between mb-3 pb-1 border-b border-kuning-muda">
            <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider">
              3. Pegawai yang Ditugaskan
            </h2>
            <span className="text-xs text-teks/50">{selectedPersonil.length} Pegawai Terpilih</span>
          </div>

          {/* Add Pegawai Picker */}
          <div className="mb-4 flex gap-2">
            <select
              id="select-pegawai"
              className="flex-1 px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-hijau"
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) {
                  handleAddPersonil(e.target.value)
                  e.target.value = ""
                }
              }}
            >
              <option value="">-- Tambah Pegawai ke SPT --</option>
              {pegawaiList.map((p) => (
                <option key={p.nip} value={p.nip}>
                  {p.nama} — {p.jabatan} ({p.nip})
                </option>
              ))}
            </select>
          </div>

          {/* List Selected Pegawai */}
          <div className="space-y-2">
            {selectedPersonil.map((p, idx) => (
              <div
                key={p.nip}
                className="p-3 bg-krem/50 rounded-xl border border-kuning-muda/80 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-hijau text-white text-[10px] font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <div>
                    <span className="font-bold text-teks">{p.nama}</span>
                    <div className="text-teks/60 text-[11px]">
                      NIP. {p.nip} &nbsp;|&nbsp; {p.pangkat} ({p.gol}) &nbsp;|&nbsp; {p.jabatan}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemovePersonil(p.nip)}
                  className="text-red-500 hover:text-red-700 p-1"
                  title="Hapus Pegawai"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Detail Tugas & Tujuan */}
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            4. Uraian Tugas, Tanggal, & Tujuan
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Maksud / Uraian Tugas</label>
              <textarea
                rows={2}
                value={tugasNama}
                onChange={(e) => setTugasNama(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal Mulai</label>
                <input
                  type="date"
                  value={tanggalMulai}
                  onChange={(e) => setTanggalMulai(e.target.value)}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">s/d Tanggal Selesai</label>
                <input
                  type="date"
                  value={tanggalSelesai}
                  onChange={(e) => setTanggalSelesai(e.target.value)}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">Tempat Tujuan</label>
                <input
                  type="text"
                  value={tujuan}
                  onChange={(e) => setTujuan(e.target.value)}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Print Preview Modal */}
      <PrintModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        html={printHtml}
        title="Cetak Surat Perintah Tugas (SPT)"
      />
    </div>
  )
}
