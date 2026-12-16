"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { StorageService } from "@/lib/sppd/storage"
import { Pegawai } from "@/lib/sppd/pegawai"
import { getTodayInput, formatRp } from "@/lib/sppd/format"
import { renderDaftarPengeluaran } from "@/lib/sppd/templates/daftar-pengeluaran"
import { PrintModal } from "@/components/sppd/print-modal"
import { Printer, Save, Plus, Trash2, ArrowLeft, CheckCircle2 } from "lucide-react"

interface PengeluaranItem {
  uraian: string
  jumlah: number
  keterangan: string
}

export default function DaftarPengeluaranPage() {
  const router = useRouter()
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>([])
  const [instansi, setInstansi] = useState(StorageService.getInstansi())

  const [tahunAnggaran, setTahunAnggaran] = useState(new Date().getFullYear())
  const [noSpd, setNoSpd] = useState("090")
  const [tanggal, setTanggal] = useState(getTodayInput())

  const [pelaksanaNip, setPelaksanaNip] = useState("")
  const [paNip, setPaNip] = useState("")

  const [items, setItems] = useState<PengeluaranItem[]>([
    { uraian: "Biaya Transportasi Laut Pompong / Speedboat Lokal", jumlah: 250000, keterangan: "Tidak ada tanda bukti" },
    { uraian: "Biaya Ojek Pelabuhan menuju Lokasi Tugas", jumlah: 100000, keterangan: "Tidak ada tanda bukti" },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [printHtml, setPrintHtml] = useState("")
  const [savedSuccess, setSavedSuccess] = useState(false)

  useEffect(() => {
    const list = StorageService.getPegawai()
    setPegawaiList(list)
    setInstansi(StorageService.getInstansi())
    if (list.length > 0) {
      setPelaksanaNip(list[1]?.nip || list[0].nip)
      setPaNip(list[0].nip)
    }
  }, [])

  const pelaksana = pegawaiList.find((p) => p.nip === pelaksanaNip)
  const pa = pegawaiList.find((p) => p.nip === paNip)

  const addItem = () => {
    setItems([...items, { uraian: "", jumlah: 0, keterangan: "Tidak ada tanda bukti" }])
  }

  const removeItem = (idx: number) => {
    setItems(items.filter((_, i) => i !== idx))
  }

  const updateItem = (idx: number, field: keyof PengeluaranItem, val: any) => {
    const updated = [...items]
    updated[idx] = { ...updated[idx], [field]: val }
    setItems(updated)
  }

  const total = items.reduce((acc, curr) => acc + Number(curr.jumlah || 0), 0)

  const getFormData = () => ({
    tahunAnggaran,
    noSpd,
    tanggal,
    pelaksanaNama: pelaksana?.nama || "",
    pelaksanaNip: pelaksana?.nip || "",
    pelaksanaJabatan: pelaksana?.jabatan || "",
    paNama: pa?.nama || instansi.camat,
    paNip: pa?.nip || instansi.nipCamat,
    items,
  })

  const handlePreview = () => {
    const data = getFormData()
    const html = renderDaftarPengeluaran(data, instansi)
    setPrintHtml(html)
    setIsModalOpen(true)
  }

  const handleSave = async () => {
    const data = getFormData()
    const label = `Pengeluaran Riil SPD No. ${noSpd} - ${pelaksana?.nama || "Pelaksana"}`
    await StorageService.saveDocument({
      type: "daftar-pengeluaran",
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
              Daftar Pengeluaran Riil
            </h1>
            <p className="text-xs text-teks/60">Pertanggungjawaban pengeluaran tanpa bukti kuitansi resmi</p>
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
          <span>Daftar Pengeluaran Riil berhasil disimpan ke riwayat!</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-kuning-muda p-5 md:p-7 shadow-xs space-y-6">
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            1. Data Pelaksana & Rujukan SPD
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Pelaksana SPD</label>
              <select
                value={pelaksanaNip}
                onChange={(e) => setPelaksanaNip(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
              >
                {pegawaiList.map((p) => (
                  <option key={p.nip} value={p.nip}>
                    {p.nama}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Nomor SPD</label>
              <input
                type="text"
                value={noSpd}
                onChange={(e) => setNoSpd(e.target.value)}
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
        </div>

        <div>
          <div className="flex items-center justify-between mb-3 pb-1 border-b border-kuning-muda">
            <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider">
              2. Rincian Pengeluaran Riil
            </h2>
            <button
              type="button"
              onClick={addItem}
              className="text-xs bg-hijau/10 text-hijau hover:bg-hijau hover:text-white px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Baris</span>
            </button>
          </div>

          <div className="space-y-3">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="p-3 bg-krem/30 rounded-xl border border-kuning-muda grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
              >
                <div className="sm:col-span-1 text-center font-bold text-xs text-teks/50">
                  #{idx + 1}
                </div>
                <div className="sm:col-span-5">
                  <input
                    type="text"
                    value={item.uraian}
                    placeholder="Uraian pengeluaran..."
                    onChange={(e) => updateItem(idx, "uraian", e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-hijau/20 rounded-lg text-xs focus:outline-none focus:border-hijau"
                  />
                </div>
                <div className="sm:col-span-3">
                  <input
                    type="number"
                    value={item.jumlah}
                    placeholder="Jumlah (Rp)"
                    onChange={(e) => updateItem(idx, "jumlah", Number(e.target.value))}
                    className="w-full px-3 py-1.5 bg-white border border-hijau/20 rounded-lg text-xs focus:outline-none focus:border-hijau font-semibold"
                  />
                </div>
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    value={item.keterangan}
                    placeholder="Keterangan"
                    onChange={(e) => updateItem(idx, "keterangan", e.target.value)}
                    className="w-full px-2 py-1.5 bg-white border border-hijau/20 rounded-lg text-xs focus:outline-none focus:border-hijau text-[11px]"
                  />
                </div>
                <div className="sm:col-span-1 text-right">
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    className="p-1 text-red-500 hover:text-red-700"
                    title="Hapus baris"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-4 bg-hijau/10 border border-hijau/30 rounded-xl flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-hijau">Total Pengeluaran Riil</span>
            <span className="text-xl font-serif font-bold text-hijau">Rp. {formatRp(total)}</span>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            3. Penandatangan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Pelaksana SPD</label>
              <input
                type="text"
                readOnly
                value={`${pelaksana?.nama || ""} (${pelaksana?.nip || "-"})`}
                className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl text-xs text-teks/80"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Pengguna Anggaran (PA / PPK)</label>
              <select
                value={paNip}
                onChange={(e) => setPaNip(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
              >
                {pegawaiList.map((p) => (
                  <option key={p.nip} value={p.nip}>
                    {p.nama} ({p.jabatan})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <PrintModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        html={printHtml}
        title="Cetak Daftar Pengeluaran Riil"
      />
    </div>
  )
}
