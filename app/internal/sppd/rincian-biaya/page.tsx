"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { StorageService } from "@/lib/sppd/storage"
import { Pegawai } from "@/lib/sppd/pegawai"
import { getTodayInput, formatRp, toTerbilang } from "@/lib/sppd/format"
import { renderRincianBiaya } from "@/lib/sppd/templates/rincian-biaya"
import { PrintModal } from "@/components/sppd/print-modal"
import { Printer, Save, ArrowLeft, CheckCircle2 } from "lucide-react"

export default function RincianBiayaPage() {
  const router = useRouter()
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>([])
  const [instansi, setInstansi] = useState(StorageService.getInstansi())

  const [tahunAnggaran, setTahunAnggaran] = useState(new Date().getFullYear())
  const [noSpd, setNoSpd] = useState("090")
  const [tanggal, setTanggal] = useState(getTodayInput())

  const [uangHarian, setUangHarian] = useState(700000)
  const [ketHarian, setKetHarian] = useState("2 Hari")

  const [biayaTransportasi, setBiayaTransportasi] = useState(500000)
  const [ketTransportasi, setKetTransportasi] = useState("Ada Bukti")

  const [biayaPenginapan, setBiayaPenginapan] = useState(600000)
  const [ketPenginapan, setKetPenginapan] = useState("Ada Bukti")

  const [uangRepresentasi, setUangRepresentasi] = useState(0)
  const [biayaTaksi, setBiayaTaksi] = useState(0)

  const [sudahDibayar, setSudahDibayar] = useState(1800000)

  // Penandatangan
  const [penerimaNip, setPenerimaNip] = useState("")
  const [paNip, setPaNip] = useState("")
  const [bendaharaNip, setBendaharaNip] = useState("")

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [printHtml, setPrintHtml] = useState("")
  const [savedSuccess, setSavedSuccess] = useState(false)

  useEffect(() => {
    const list = StorageService.getPegawai()
    setPegawaiList(list)
    setInstansi(StorageService.getInstansi())
    if (list.length > 0) {
      setPenerimaNip(list[1]?.nip || list[0].nip)
      setPaNip(list[0].nip)
      const bdr = list.find((p) => p.jabatan.toLowerCase().includes("bendahara"))
      setBendaharaNip(bdr ? bdr.nip : list[list.length - 1].nip)
    }
  }, [])

  const jumlahTotal = Number(uangHarian || 0) + Number(biayaTransportasi || 0) + Number(biayaPenginapan || 0) + Number(uangRepresentasi || 0) + Number(biayaTaksi || 0)

  const penerima = pegawaiList.find((p) => p.nip === penerimaNip)
  const pa = pegawaiList.find((p) => p.nip === paNip)
  const bendahara = pegawaiList.find((p) => p.nip === bendaharaNip)

  const getFormData = () => ({
    tahunAnggaran,
    noSpd,
    tanggal,
    uangHarian,
    ketHarian,
    biayaTransportasi,
    ketTransportasi,
    biayaPenginapan,
    ketPenginapan,
    uangRepresentasi,
    biayaTaksi,
    sudahDibayar,
    penerimaNama: penerima?.nama || "",
    penerimaNip: penerima?.nip || "",
    paNama: pa?.nama || instansi.camat,
    paNip: pa?.nip || instansi.nipCamat,
    bendaharaNama: bendahara?.nama || "KAHARUDDIN",
    bendaharaNip: bendahara?.nip || "196907082007011028",
  })

  const handlePreview = () => {
    const data = getFormData()
    const html = renderRincianBiaya(data, instansi)
    setPrintHtml(html)
    setIsModalOpen(true)
  }

  const handleSave = async () => {
    const data = getFormData()
    const label = `Rincian Biaya SPD No. ${noSpd} - ${penerima?.nama || "Penerima"}`
    await StorageService.saveDocument({
      type: "rincian-biaya",
      label,
      data,
      createdBy: "Bendahara",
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
              Rincian Biaya Perjalanan Dinas
            </h1>
            <p className="text-xs text-teks/60">Perhitungan lampiran SPD dan rekapitulasi SPD rampung</p>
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
          <span>Rincian Biaya berhasil disimpan ke arsip dokumen!</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-kuning-muda p-5 md:p-7 shadow-xs space-y-6">
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            1. Rujukan SPD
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
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            2. Item Perincian Biaya & Keterangan
          </h2>
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">1. Uang Harian (Rp)</label>
                <input
                  type="number"
                  value={uangHarian}
                  onChange={(e) => setUangHarian(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">Keterangan Uang Harian</label>
                <input
                  type="text"
                  value={ketHarian}
                  onChange={(e) => setKetHarian(e.target.value)}
                  placeholder="Misal: 2 Hari"
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">2. Biaya Transportasi (Rp)</label>
                <input
                  type="number"
                  value={biayaTransportasi}
                  onChange={(e) => setBiayaTransportasi(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">Keterangan Transportasi</label>
                <input
                  type="text"
                  value={ketTransportasi}
                  onChange={(e) => setKetTransportasi(e.target.value)}
                  placeholder="Ada Bukti"
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">3. Biaya Penginapan (Rp)</label>
                <input
                  type="number"
                  value={biayaPenginapan}
                  onChange={(e) => setBiayaPenginapan(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">Keterangan Penginapan</label>
                <input
                  type="text"
                  value={ketPenginapan}
                  onChange={(e) => setKetPenginapan(e.target.value)}
                  placeholder="Ada Bukti / Tidak Menginap"
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">4. Uang Representasi (Rp)</label>
                <input
                  type="number"
                  value={uangRepresentasi}
                  onChange={(e) => setUangRepresentasi(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-teks/70 mb-1">5. Biaya Taksi (Rp)</label>
                <input
                  type="number"
                  value={biayaTaksi}
                  onChange={(e) => setBiayaTaksi(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-kuning-muda">
              <label className="block text-xs font-semibold text-teks/70 mb-1">Yang Telah Dibayarkan Sebelumnya (Rp)</label>
              <input
                type="number"
                value={sudahDibayar}
                onChange={(e) => setSudahDibayar(Number(e.target.value))}
                className="w-full sm:w-1/2 px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>

          <div className="mt-4 p-4 bg-hijau/10 border border-hijau/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs text-hijau font-semibold uppercase tracking-wider">Total Biaya Ditetapkan</div>
              <div className="text-2xl font-serif font-bold text-hijau">
                Rp. {formatRp(jumlahTotal)}
              </div>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-[11px] text-teks/50">Terbilang :</div>
              <div className="text-xs font-semibold text-teks italic">
                {toTerbilang(jumlahTotal)}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            3. Penandatangan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Yang Menerima</label>
              <select
                value={penerimaNip}
                onChange={(e) => setPenerimaNip(e.target.value)}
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
              <label className="block text-xs font-semibold text-teks/70 mb-1">Bendahara Pengeluaran</label>
              <select
                value={bendaharaNip}
                onChange={(e) => setBendaharaNip(e.target.value)}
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
              <label className="block text-xs font-semibold text-teks/70 mb-1">Mengetahui (PA / KPA)</label>
              <select
                value={paNip}
                onChange={(e) => setPaNip(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
              >
                {pegawaiList.map((p) => (
                  <option key={p.nip} value={p.nip}>
                    {p.nama}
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
        title="Cetak Rincian Biaya Perjalanan Dinas"
      />
    </div>
  )
}
