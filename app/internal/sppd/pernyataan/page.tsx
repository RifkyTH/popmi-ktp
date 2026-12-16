"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { StorageService } from "@/lib/sppd/storage"
import { Pegawai } from "@/lib/sppd/pegawai"
import { getTodayInput, formatRp, toTerbilang } from "@/lib/sppd/format"
import { renderPernyataanTidakMenginap } from "@/lib/sppd/templates/pernyataan"
import { PrintModal } from "@/components/sppd/print-modal"
import { Printer, Save, ArrowLeft, CheckCircle2, Calculator } from "lucide-react"

export default function PernyataanPage() {
  const router = useRouter()
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>([])
  const [instansi, setInstansi] = useState(StorageService.getInstansi())

  const [tahunAnggaran, setTahunAnggaran] = useState(new Date().getFullYear())
  const [nomor, setNomor] = useState("01")
  const [tanggal, setTanggal] = useState(getTodayInput())
  const [noSpt, setNoSpt] = useState("090/SPT/" + new Date().getFullYear())
  const [tanggalSpt, setTanggalSpt] = useState(getTodayInput())
  const [tujuan, setTujuan] = useState("Daik Lingga")

  const [pelaksanaNip, setPelaksanaNip] = useState("")
  const [paNip, setPaNip] = useState("")

  const [tarifHotel, setTarifHotel] = useState(600000)
  const [jumlahMalam, setJumlahMalam] = useState(2)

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

  const total30 = Math.round(0.3 * Number(tarifHotel || 0) * Number(jumlahMalam || 0))

  const getFormData = () => ({
    tahunAnggaran,
    nomor,
    tanggal,
    noSpt,
    tanggalSpt,
    tujuan,
    pelaksanaNama: pelaksana?.nama || "",
    pelaksanaNip: pelaksana?.nip || "",
    pelaksanaPangkat: pelaksana?.pangkat || "",
    pelaksanaGol: pelaksana?.gol || "",
    pelaksanaJabatan: pelaksana?.jabatan || "",
    paNama: pa?.nama || instansi.camat,
    paNip: pa?.nip || instansi.nipCamat,
    tarifHotel,
    jumlahMalam,
    total30,
  })

  const handlePreview = () => {
    const data = getFormData()
    const html = renderPernyataanTidakMenginap(data, instansi)
    setPrintHtml(html)
    setIsModalOpen(true)
  }

  const handleSave = async () => {
    const data = getFormData()
    const label = `Pernyataan Tidak Menginap - ${pelaksana?.nama || "Pelaksana"}`
    await StorageService.saveDocument({
      type: "pernyataan-tidak-menginap",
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
              Surat Pernyataan Tidak Menginap
            </h1>
            <p className="text-xs text-teks/60">Pengajuan klaim 30% biaya hotel standar jika menginap mandiri</p>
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
          <span>Surat Pernyataan berhasil disimpan ke arsip!</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-kuning-muda p-5 md:p-7 shadow-xs space-y-6">
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            1. Identitas Surat & Pelaksana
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
              <label className="block text-xs font-semibold text-teks/70 mb-1">Nomor Surat</label>
              <input
                type="text"
                value={nomor}
                onChange={(e) => setNomor(e.target.value)}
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

          <div className="mt-3">
            <label className="block text-xs font-semibold text-teks/70 mb-1">Pegawai Yang Menyatakan</label>
            <select
              value={pelaksanaNip}
              onChange={(e) => setPelaksanaNip(e.target.value)}
              className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-hijau"
            >
              {pegawaiList.map((p) => (
                <option key={p.nip} value={p.nip}>
                  {p.nama} — {p.jabatan} ({p.nip})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Nomor Rujukan SPT</label>
              <input
                type="text"
                value={noSpt}
                onChange={(e) => setNoSpt(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal SPT</label>
              <input
                type="date"
                value={tanggalSpt}
                onChange={(e) => setTanggalSpt(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Lokasi Tujuan</label>
              <input
                type="text"
                value={tujuan}
                onChange={(e) => setTujuan(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda flex items-center justify-between">
            <span>2. Perhitungan Hak Bayar 30%</span>
            <span className="text-xs text-hijau font-semibold flex items-center gap-1">
              <Calculator className="w-3.5 h-3.5" />
              Otomatis
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tarif Hotel Standar (Rp/Malam)</label>
              <input
                type="number"
                value={tarifHotel}
                onChange={(e) => setTarifHotel(Number(e.target.value))}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Jumlah Malam</label>
              <input
                type="number"
                value={jumlahMalam}
                onChange={(e) => setJumlahMalam(Number(e.target.value))}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>

          <div className="mt-4 p-4 bg-hijau/10 border border-hijau/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs text-hijau font-semibold uppercase tracking-wider">Hak Bayar Penginapan 30%</div>
              <div className="text-2xl font-serif font-bold text-hijau">
                Rp. {formatRp(total30)}
              </div>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-[11px] text-teks/50">Terbilang :</div>
              <div className="text-xs font-semibold text-teks italic">
                {toTerbilang(total30)}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            3. Pengguna Anggaran (PA/KPA Mengetahui)
          </h2>
          <div>
            <select
              value={paNip}
              onChange={(e) => setPaNip(e.target.value)}
              className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-hijau"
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
        title="Cetak Surat Pernyataan Tidak Menginap"
      />
    </div>
  )
}
