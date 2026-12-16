"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { StorageService } from "@/lib/sppd/storage"
import { Pegawai } from "@/lib/sppd/pegawai"
import { getTodayInput, formatRp, toTerbilang } from "@/lib/sppd/format"
import { renderKuitansi } from "@/lib/sppd/templates/kuitansi"
import { PrintModal } from "@/components/sppd/print-modal"
import { Printer, Save, ArrowLeft, CheckCircle2, Calculator } from "lucide-react"

export default function KuitansiPage() {
  const router = useRouter()
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>([])
  const [instansi, setInstansi] = useState(StorageService.getInstansi())

  const [tahunAnggaran, setTahunAnggaran] = useState(new Date().getFullYear())
  const [noKuitansi, setNoKuitansi] = useState("001/KU/KTP/" + new Date().getFullYear())
  const [tanggal, setTanggal] = useState(getTodayInput())
  const [kegiatanNama, setKegiatanNama] = useState("Konsultasi dan Koordinasi Pelaksanaan Tugas Kedinasan")

  // Biaya items
  const [uangHarian, setUangHarian] = useState(700000)
  const [biayaTransportasi, setBiayaTransportasi] = useState(500000)
  const [biayaPenginapan, setBiayaPenginapan] = useState(600000)
  const [uangRepresentasi, setUangRepresentasi] = useState(0)
  const [biayaTaksi, setBiayaTaksi] = useState(0)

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
      setPaNip(list[0].nip) // Camat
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
    noKuitansi,
    tanggal,
    kegiatanNama,
    uangHarian,
    biayaTransportasi,
    biayaPenginapan,
    uangRepresentasi,
    biayaTaksi,
    jumlahTotal,
    penerimaNama: penerima?.nama || "",
    penerimaNip: penerima?.nip || "",
    paNama: pa?.nama || instansi.camat,
    paNip: pa?.nip || instansi.nipCamat,
    bendaharaNama: bendahara?.nama || "KAHARUDDIN",
    bendaharaNip: bendahara?.nip || "196907082007011028",
  })

  const handlePreview = () => {
    const data = getFormData()
    const html = renderKuitansi(data, instansi)
    setPrintHtml(html)
    setIsModalOpen(true)
  }

  const handleSave = async () => {
    const data = getFormData()
    const label = `Kuitansi: Rp. ${formatRp(jumlahTotal)} - ${penerima?.nama || "Penerima"}`
    await StorageService.saveDocument({
      type: "kuitansi",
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
              Kuitansi Perjalanan Dinas
            </h1>
            <p className="text-xs text-teks/60">Formulir bukti pembayaran perjalanan dinas dan perhitungan terbilang</p>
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
          <span>Kuitansi perjalanan dinas berhasil disimpan ke dalam riwayat!</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-kuning-muda p-5 md:p-7 shadow-xs space-y-6">
        {/* Identitas Kuitansi */}
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            1. Identitas Kuitansi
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
              <label className="block text-xs font-semibold text-teks/70 mb-1">Nomor Kuitansi</label>
              <input
                type="text"
                value={noKuitansi}
                onChange={(e) => setNoKuitansi(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal Kuitansi</label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>
          <div className="mt-3">
            <label className="block text-xs font-semibold text-teks/70 mb-1">Uraian / Kegiatan</label>
            <input
              type="text"
              value={kegiatanNama}
              onChange={(e) => setKegiatanNama(e.target.value)}
              placeholder="Contoh: Konsultasi dan Koordinasi..."
              className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
            />
          </div>
        </div>

        {/* Rincian Komponen Biaya */}
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda flex items-center justify-between">
            <span>2. Rincian Biaya (Rp)</span>
            <span className="text-xs text-hijau font-semibold flex items-center gap-1">
              <Calculator className="w-3.5 h-3.5" />
              Kalkulasi Otomatis
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              <label className="block text-xs font-semibold text-teks/70 mb-1">2. Biaya Transportasi (Rp)</label>
              <input
                type="number"
                value={biayaTransportasi}
                onChange={(e) => setBiayaTransportasi(Number(e.target.value))}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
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

          {/* Banner Total & Terbilang */}
          <div className="mt-4 p-4 bg-hijau/10 border border-hijau/30 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs text-hijau font-semibold uppercase tracking-wider">Total Pembayaran</div>
              <div className="text-2xl font-serif font-bold text-hijau">
                Rp. {formatRp(jumlahTotal)}
              </div>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-[11px] text-teks/50 font-medium">Terbilang :</div>
              <div className="text-xs font-semibold text-teks italic">
                {toTerbilang(jumlahTotal)}
              </div>
            </div>
          </div>
        </div>

        {/* Pejabat & Penerima */}
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            3. Penandatangan Dokumen
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Penerima Biaya</label>
              <select
                value={penerimaNip}
                onChange={(e) => setPenerimaNip(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
              >
                {pegawaiList.map((p) => (
                  <option key={p.nip} value={p.nip}>
                    {p.nama} ({p.jabatan})
                  </option>
                ))}
              </select>
              <div className="text-[11px] text-teks/50 mt-1">NIP: {penerimaNip || "-"}</div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Pengguna Anggaran (PA/Camat)</label>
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
              <div className="text-[11px] text-teks/50 mt-1">NIP: {paNip || "-"}</div>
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
                    {p.nama} ({p.jabatan})
                  </option>
                ))}
              </select>
              <div className="text-[11px] text-teks/50 mt-1">NIP: {bendaharaNip || "-"}</div>
            </div>
          </div>
        </div>
      </div>

      <PrintModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        html={printHtml}
        title="Cetak Kuitansi Perjalanan Dinas"
      />
    </div>
  )
}
