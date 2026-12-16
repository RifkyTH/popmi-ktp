"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { StorageService } from "@/lib/sppd/storage"
import { Pegawai } from "@/lib/sppd/pegawai"
import { getTodayInput } from "@/lib/sppd/format"
import { renderLembarVerifikasi, VERIFIKASI_CHECKLIST_DEFAULT } from "@/lib/sppd/templates/lembar-verifikasi"
import { PrintModal } from "@/components/sppd/print-modal"
import { Printer, Save, ArrowLeft, CheckCircle2 } from "lucide-react"

interface CheckItem {
  status: "sesuai" | "tidak" | ""
  keterangan: string
}

export default function VerifikasiPage() {
  const router = useRouter()
  const [pegawaiList, setPegawaiList] = useState<Pegawai[]>([])
  const [instansi, setInstansi] = useState(StorageService.getInstansi())

  const [tahunAnggaran, setTahunAnggaran] = useState(new Date().getFullYear())
  const [noSpd, setNoSpd] = useState("090/SPD/" + new Date().getFullYear())
  const [tanggalSpd, setTanggalSpd] = useState(getTodayInput())
  const [tanggal, setTanggal] = useState(getTodayInput())

  const [pelaksanaNip, setPelaksanaNip] = useState("")
  const [ppkNip, setPpkNip] = useState("")

  const [checklist, setChecklist] = useState<CheckItem[]>(
    VERIFIKASI_CHECKLIST_DEFAULT.map(() => ({ status: "sesuai", keterangan: "Lengkap" }))
  )

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [printHtml, setPrintHtml] = useState("")
  const [savedSuccess, setSavedSuccess] = useState(false)

  useEffect(() => {
    const list = StorageService.getPegawai()
    setPegawaiList(list)
    setInstansi(StorageService.getInstansi())
    if (list.length > 0) {
      setPelaksanaNip(list[1]?.nip || list[0].nip)
      const ppk = list.find((p) => p.jabatan.toLowerCase().includes("keuangan") || p.jabatan.toLowerCase().includes("ppk"))
      setPpkNip(ppk ? ppk.nip : list[0].nip)
    }
  }, [])

  const pelaksana = pegawaiList.find((p) => p.nip === pelaksanaNip)
  const ppk = pegawaiList.find((p) => p.nip === ppkNip)

  const updateCheckItem = (index: number, status: "sesuai" | "tidak", ket?: string) => {
    const next = [...checklist]
    next[index] = {
      ...next[index],
      status,
      keterangan: ket !== undefined ? ket : next[index].keterangan,
    }
    setChecklist(next)
  }

  const updateKeterangan = (index: number, val: string) => {
    const next = [...checklist]
    next[index] = { ...next[index], keterangan: val }
    setChecklist(next)
  }

  const setAllSesuai = () => {
    setChecklist(VERIFIKASI_CHECKLIST_DEFAULT.map(() => ({ status: "sesuai", keterangan: "Lengkap" })))
  }

  const getFormData = () => ({
    tahunAnggaran,
    noSpd,
    tanggalSpd,
    tanggal,
    pelaksanaNama: pelaksana?.nama || "",
    pelaksanaNip: pelaksana?.nip || "",
    ppkNama: ppk?.nama || "SARI NASRIYANTI, AM.Keb",
    ppkNip: ppk?.nip || "198611022010012013",
    checklist,
  })

  const handlePreview = () => {
    const data = getFormData()
    const html = renderLembarVerifikasi(data, instansi)
    setPrintHtml(html)
    setIsModalOpen(true)
  }

  const handleSave = async () => {
    const data = getFormData()
    const label = `Lembar Verifikasi No. ${noSpd} - ${pelaksana?.nama || "Pelaksana"}`
    await StorageService.saveDocument({
      type: "lembar-verifikasi",
      label,
      data,
      createdBy: "PPK",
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
              Lembar Verifikasi Pertanggungjawaban
            </h1>
            <p className="text-xs text-teks/60">Checklist verifikasi kelengkapan dokumen SPPD oleh PPK-PD</p>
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
          <span>Lembar Verifikasi berhasil disimpan ke riwayat!</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-kuning-muda p-5 md:p-7 shadow-xs space-y-6">
        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            1. Rujukan SPD & Pelaksana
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
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal SPD</label>
              <input
                type="date"
                value={tanggalSpd}
                onChange={(e) => setTanggalSpd(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-sm focus:outline-none focus:border-hijau"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Pelaksana SPD</label>
              <select
                value={pelaksanaNip}
                onChange={(e) => setPelaksanaNip(e.target.value)}
                className="w-full px-3 py-2 bg-krem/40 border border-hijau/20 rounded-xl text-xs focus:outline-none focus:border-hijau"
              >
                {pegawaiList.map((p) => (
                  <option key={p.nip} value={p.nip}>
                    {p.nama} ({p.jabatan})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-teks/70 mb-1">Tanggal Verifikasi</label>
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
              2. Checklist Kelengkapan Dokumen
            </h2>
            <button
              type="button"
              onClick={setAllSesuai}
              className="text-xs bg-hijau/10 text-hijau hover:bg-hijau hover:text-white px-2.5 py-1 rounded-lg font-semibold transition-colors"
            >
              Semua Sesuai (✓)
            </button>
          </div>

          <div className="border border-kuning-muda rounded-xl overflow-hidden shadow-2xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-krem text-teks/70 uppercase tracking-wider font-semibold border-b border-kuning-muda">
                <tr>
                  <th className="py-2.5 px-3 w-10 text-center">No.</th>
                  <th className="py-2.5 px-3">Kelengkapan Perjalanan Dinas</th>
                  <th className="py-2.5 px-3 w-20 text-center">Sesuai</th>
                  <th className="py-2.5 px-3 w-24 text-center">Tdk Sesuai</th>
                  <th className="py-2.5 px-3 w-48">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-kuning-muda/60">
                {VERIFIKASI_CHECKLIST_DEFAULT.map((item, idx) => {
                  const check = checklist[idx] || { status: "sesuai", keterangan: "Lengkap" }
                  return (
                    <tr key={idx} className="hover:bg-krem/20">
                      <td className="py-2 px-3 text-center text-teks/60">{idx + 1}</td>
                      <td className="py-2 px-3 font-medium text-teks">{item}</td>
                      <td className="py-2 px-3 text-center">
                        <input
                          type="radio"
                          name={`check_${idx}`}
                          checked={check.status === "sesuai"}
                          onChange={() => updateCheckItem(idx, "sesuai", "Lengkap")}
                          className="accent-hijau w-4 h-4 cursor-pointer"
                        />
                      </td>
                      <td className="py-2 px-3 text-center">
                        <input
                          type="radio"
                          name={`check_${idx}`}
                          checked={check.status === "tidak"}
                          onChange={() => updateCheckItem(idx, "tidak", "Tidak Ada")}
                          className="accent-red-600 w-4 h-4 cursor-pointer"
                        />
                      </td>
                      <td className="py-2 px-3">
                        <input
                          type="text"
                          value={check.keterangan}
                          onChange={(e) => updateKeterangan(idx, e.target.value)}
                          className="w-full px-2 py-1 bg-krem/30 border border-hijau/20 rounded-md text-xs focus:outline-none focus:border-hijau"
                        />
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold font-serif text-hijau uppercase tracking-wider mb-3 pb-1 border-b border-kuning-muda">
            3. Pejabat Penatausahaan Keuangan (PPK - PD)
          </h2>
          <div>
            <select
              value={ppkNip}
              onChange={(e) => setPpkNip(e.target.value)}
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
        title="Cetak Lembar Verifikasi Pertanggungjawaban"
      />
    </div>
  )
}
