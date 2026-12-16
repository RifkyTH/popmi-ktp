"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { StorageService } from "@/lib/sppd/storage"
import { Pegawai } from "@/lib/sppd/pegawai"
import { getTodayInput } from "@/lib/sppd/format"
import { renderNotaDinas } from "@/lib/sppd/templates/nota-dinas"
import { PrintModal } from "@/components/sppd/print-modal"
import { Printer, Save, Trash2, ArrowLeft, CheckCircle2 } from "lucide-react"

export default function NotaDinasPage() {
  const router = useRouter()
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>([])
  const [instansi, setInstansi] = useState(StorageService.getInstansi())

  const [kepada, setKepada] = useState("CAMAT TEMIANG PESISIR")
  const [dari, setDari] = useState("Sekretaris Camat")
  const [tembusan, setTembusan] = useState("-")
  const [tanggal, setTanggal] = useState(getTodayInput())
  const [nomor, setNomor] = useState("01")
  const [bulanRomawi, setBulanRomawi] = useState("I")
  const [tahunAnggaran, setTahunAnggaran] = useState(new Date().getFullYear())
  const [sifat, setSifat] = useState("Biasa")
  const [lampiran, setLampiran] = useState("-")
  const [hal, setHal] = useState("Permohonan Perjalanan Dinas Koordinasi Teknis")

  const [kegiatan, setKegiatan] = useState("Konsultasi dan Koordinasi Pelaksanaan Kegiatan Pemerintahan")
  const [tanggalMulai, setTanggalMulai] = useState(getTodayInput())
  const [tanggalSelesai, setTanggalSelesai] = useState(getTodayInput())

  const [selectedPersonil, setSelectedPersonil] = useState<Pegawai[]>([])
  const [sekretarisNip, setSekretarisNip] = useState("")

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [printHtml, setPrintHtml] = useState("")
  const [savedSuccess, setSavedSuccess] = useState(false)

  useEffect(() => {
    const list = StorageService.getPegawai()
    setPegawaiList(list)
    setInstansi(StorageService.getInstansi())
    if (list.length > 0) {
      setSelectedPersonil([list[1] || list[0]])
      const sekcam = list.find((p) => p.jabatan.toLowerCase().includes("sekretaris"))
      setSekretarisNip(sekcam ? sekcam.nip : list[1]?.nip || list[0].nip)
    }
  }, [])

  const sekretaris = pegawaiList.find((p) => p.nip === sekretarisNip)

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
    kepada,
    dari,
    tembusan,
    tanggal,
    nomor,
    bulanRomawi,
    tahunAnggaran,
    sifat,
    lampiran,
    hal,
    kegiatan,
    tanggalMulai,
    tanggalSelesai,
    personil: selectedPersonil,
    sekretarisNama: sekretaris?.nama || "JUBIR, S.Pd.SD",
    sekretarisNip: sekretaris?.nip || "196902021999091001",
  })

  const handlePreview = () => {
    const data = getFormData()
    const html = renderNotaDinas(data, instansi)
    setPrintHtml(html)
    setIsModalOpen(true)
  }

  const handleSave = async () => {
    const data = getFormData()
    const label = `Nota Dinas No. 800/ND/.../${nomor} - ${hal}`
    await StorageService.saveDocument({
      type: "nota-dinas",
      label,
      data,
      createdBy: "Sekretaris",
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
              Nota Dinas Internal
            </h1>
            <p className="text-xs text-teks/60">Usulan telaah dinas dan permohonan pelaksanaan kegiatan</p>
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
          <span>Nota Dinas berhasil disimpan ke arsip!</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-kuning-muda p-5 md:p-7 shadow-xs space-y-6">
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            1. Kepala Nota Dinas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Kepada (Yth.)</label>
              <input
                type="text"
                value={kepada}
                onChange={(e) => setKepada(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Dari</label>
              <input
                type="text"
                value={dari}
                onChange={(e) => setDari(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-3">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">No. ND</label>
              <input
                type="text"
                value={nomor}
                onChange={(e) => setNomor(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Bulan Romawi</label>
              <input
                type="text"
                value={bulanRomawi}
                onChange={(e) => setBulanRomawi(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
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
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal</label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Sifat</label>
              <input
                type="text"
                value={sifat}
                onChange={(e) => setSifat(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Lampiran</label>
              <input
                type="text"
                value={lampiran}
                onChange={(e) => setLampiran(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tembusan</label>
              <input
                type="text"
                value={tembusan}
                onChange={(e) => setTembusan(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>

          <div className="mt-3">
            <label className="block text-xs font-semibold text-teks/70 mb-1">Perihal (Hal)</label>
            <input
              type="text"
              value={hal}
              onChange={(e) => setHal(e.target.value)}
              className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau font-semibold"
            />
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            2. Uraian & Tanggal Kegiatan
          </h2>
          <div>
            <label className="block text-xs font-semibold text-teks/70 mb-1">Deskripsi Kegiatan</label>
            <textarea
              rows={2}
              value={kegiatan}
              onChange={(e) => setKegiatan(e.target.value)}
              className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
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
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal Selesai</label>
              <input
                type="date"
                value={tanggalSelesai}
                onChange={(e) => setTanggalSelesai(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3 pb-1 border-b border-kuning-muda">
            <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider">
              3. Pegawai yang Diajukan
            </h2>
            <span className="text-xs text-teks/50">{selectedPersonil.length} Pegawai</span>
          </div>

          <div className="mb-3">
            <select
              className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) {
                  handleAddPersonil(e.target.value)
                  e.target.value = ""
                }
              }}
            >
              <option value="">-- Tambah Pegawai ke Nota Dinas --</option>
              {pegawaiList.map((p) => (
                <option key={p.nip} value={p.nip}>
                  {p.nama} ({p.jabatan})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            {selectedPersonil.map((p, idx) => (
              <div
                key={p.nip}
                className="p-3 bg-krem/50 rounded-xl border border-kuning-muda/80 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <span className="font-bold text-teks">{idx + 1}. {p.nama}</span>
                  <div className="text-teks/60 text-[11px]">NIP. {p.nip} · {p.jabatan}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemovePersonil(p.nip)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            4. Penandatangan (Sekretaris Camat)
          </h2>
          <div>
            <select
              value={sekretarisNip}
              onChange={(e) => setSekretarisNip(e.target.value)}
              className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
            >
              {pegawaiList.map((p) => (
                <option key={p.nip} value={p.nip}>
                  {p.nama} — {p.jabatan}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <PrintModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        html={printHtml}
        title="Cetak Nota Dinas"
      />
    </div>
  )
}
