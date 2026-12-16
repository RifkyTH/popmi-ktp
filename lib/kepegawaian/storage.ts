import { Pegawai, PEGAWAI_DEFAULT } from "@/lib/sppd/pegawai"
import { Instansi, INSTANSI_DEFAULT } from "@/lib/sppd/instansi"

export type StatusKepegawaian = "PNS" | "CPNS" | "PPPK" | "Honorer"
export type StatusAktifPegawai = "Aktif" | "Cuti" | "Tugas Belajar" | "Pensiun" | "Mutasi"

export interface PegawaiDetail extends Pegawai {
  id: string
  statusKepegawaian: StatusKepegawaian
  unitKerja: string
  noHp?: string
  tmtPangkat?: string
  kgbBerikutnya?: string
  sisaCuti: number
  statusAktif: StatusAktifPegawai
  tmtNonaktif?: string
  keteranganNonaktif?: string
}

export type JenisCuti =
  | "Cuti Tahunan"
  | "Cuti Sakit"
  | "Cuti Melahirkan"
  | "Cuti Alasan Penting"
  | "Izin Dinas"

export type StatusCuti = "Menunggu" | "Disetujui" | "Ditolak"

export interface PengajuanCuti {
  id: string
  pegawaiId: string
  namaPegawai: string
  nip: string
  jabatan: string
  pangkatGol: string
  jenisCuti: JenisCuti
  tanggalMulai: string
  tanggalSelesai: string
  jumlahHari: number
  alasan: string
  alamatSelamaCuti: string
  status: StatusCuti
  disetujuiOleh?: string
  catatanPimpinan?: string
  createdAt: string
}

export interface CatatanKgb {
  id: string
  pegawaiId: string
  namaPegawai: string
  nip: string
  jabatan: string
  jenis: "KGB" | "Kenaikan Pangkat"
  golonganLama: string
  golonganBaru: string
  tmtBerlaku: string
  jadwalBerikutnya: string
  nomorSk?: string
  status: "Terjadwal" | "Proses Usulan" | "Selesai"
  createdAt: string
}

const KEY_PEGAWAI_SPPD = "etepi_pegawai"
const KEY_PEGAWAI_MASTER = "popmi_kepegawaian_master"
const KEY_PEGAWAI_HR = "popmi_kepegawaian_hr"
const KEY_CUTI = "popmi_kepegawaian_cuti"
const KEY_KGB = "popmi_kepegawaian_kgb"
const KEY_INSTANSI = "etepi_instansi"

export function isPegawaiNonaktif(p: Pick<PegawaiDetail, "statusAktif">): boolean {
  return p.statusAktif === "Pensiun" || p.statusAktif === "Mutasi"
}

function inferStatus(pangkat: string): StatusKepegawaian {
  const lower = pangkat.toLowerCase()
  if (lower.includes("capeg")) return "CPNS"
  if (lower.includes("pppk")) return "PPPK"
  if (lower.includes("honorer") || lower.includes("thl")) return "Honorer"
  return "PNS"
}

function inferUnit(jabatan: string): string {
  const lower = jabatan.toLowerCase()
  if (lower.includes("camat") && !lower.includes("sekretaris")) return "Pimpinan Kecamatan"
  if (
    lower.includes("sekretaris") ||
    lower.includes("umum") ||
    lower.includes("keuangan") ||
    lower.includes("bendahara")
  ) {
    return "Sekretariat & Keuangan"
  }
  return "Pelayanan & Staf"
}

function defaultHrFromSppd(p: Pegawai, idx: number): PegawaiDetail {
  const year = new Date().getFullYear()
  const month = String(((idx * 2) % 12) + 1).padStart(2, "0")
  return {
    ...p,
    id: `peg_${p.nip || idx}`,
    statusKepegawaian: inferStatus(p.pangkat),
    unitKerja: inferUnit(p.jabatan),
    noHp: "",
    tmtPangkat: `${year - 2}-04-01`,
    kgbBerikutnya: `${year}-${month}-01`,
    sisaCuti: 12,
    statusAktif: "Aktif",
  }
}

export const KepegawaianStorage = {
  getInstansi(): Instansi {
    if (typeof window === "undefined") return INSTANSI_DEFAULT
    try {
      const stored = localStorage.getItem(KEY_INSTANSI)
      return stored ? { ...INSTANSI_DEFAULT, ...JSON.parse(stored) } : INSTANSI_DEFAULT
    } catch {
      return INSTANSI_DEFAULT
    }
  },

  getPegawaiList(): PegawaiDetail[] {
    if (typeof window === "undefined") {
      return PEGAWAI_DEFAULT.map(defaultHrFromSppd)
    }
    try {
      const rawMaster = localStorage.getItem(KEY_PEGAWAI_MASTER)
      if (rawMaster) {
        return JSON.parse(rawMaster) as PegawaiDetail[]
      }

      // Migrate from etepi_pegawai + popmi_kepegawaian_hr
      const rawSppd = localStorage.getItem(KEY_PEGAWAI_SPPD)
      const sppdList: Pegawai[] = rawSppd ? JSON.parse(rawSppd) : PEGAWAI_DEFAULT
      if (!rawSppd) {
        localStorage.setItem(KEY_PEGAWAI_SPPD, JSON.stringify(PEGAWAI_DEFAULT))
      }

      const rawHr = localStorage.getItem(KEY_PEGAWAI_HR)
      const hrMap: Record<string, Partial<PegawaiDetail>> = rawHr ? JSON.parse(rawHr) : {}

      const merged = sppdList.map((p, idx) => {
        const key = p.nip || p.nama
        const base = defaultHrFromSppd(p, idx)
        const extra = hrMap[key] || {}
        return {
          ...base,
          ...extra,
          nama: p.nama,
          nip: p.nip,
          jabatan: p.jabatan,
          pangkat: p.pangkat,
          gol: p.gol,
        }
      })

      localStorage.setItem(KEY_PEGAWAI_MASTER, JSON.stringify(merged))
      return merged
    } catch {
      return PEGAWAI_DEFAULT.map(defaultHrFromSppd)
    }
  },

  getActivePegawaiList(): PegawaiDetail[] {
    return this.getPegawaiList().filter((p) => !isPegawaiNonaktif(p))
  },

  savePegawaiList(list: PegawaiDetail[]) {
    if (typeof window === "undefined") return
    localStorage.setItem(KEY_PEGAWAI_MASTER, JSON.stringify(list))

    // Sync ONLY non-retired/non-mutated employees to SPPD master dropdowns
    const activeForSppd: Pegawai[] = list
      .filter((p) => !isPegawaiNonaktif(p))
      .map((p) => ({
        nama: p.nama,
        nip: p.nip,
        jabatan: p.jabatan,
        pangkat: p.pangkat,
        gol: p.gol,
      }))
    localStorage.setItem(KEY_PEGAWAI_SPPD, JSON.stringify(activeForSppd))
  },

  resetPegawaiDefault(): PegawaiDetail[] {
    const defaults = PEGAWAI_DEFAULT.map(defaultHrFromSppd)
    if (typeof window !== "undefined") {
      localStorage.setItem(KEY_PEGAWAI_MASTER, JSON.stringify(defaults))
      localStorage.setItem(KEY_PEGAWAI_SPPD, JSON.stringify(PEGAWAI_DEFAULT))
      localStorage.removeItem(KEY_PEGAWAI_HR)
    }
    return defaults
  },

  // --- Cuti ---
  getCutiList(): PengajuanCuti[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem(KEY_CUTI)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  },

  saveCutiList(list: PengajuanCuti[]) {
    if (typeof window === "undefined") return
    localStorage.setItem(KEY_CUTI, JSON.stringify(list))
  },

  // --- KGB & Pangkat ---
  getKgbList(): CatatanKgb[] {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem(KEY_KGB)
      if (raw) return JSON.parse(raw)

      const pegawai = this.getActivePegawaiList()
      const seeded: CatatanKgb[] = pegawai
        .filter((p) => p.statusKepegawaian === "PNS")
        .slice(0, 6)
        .map((p, idx) => ({
          id: `kgb_seed_${idx + 1}`,
          pegawaiId: p.id,
          namaPegawai: p.nama,
          nip: p.nip,
          jabatan: p.jabatan,
          jenis: idx % 2 === 0 ? "KGB" : "Kenaikan Pangkat",
          golonganLama: `${p.pangkat} (${p.gol})`,
          golonganBaru:
            idx % 2 === 0 ? `${p.pangkat} (${p.gol}) · Berkala` : "Penyesuaian Golongan Berikutnya",
          tmtBerlaku: p.tmtPangkat || `${new Date().getFullYear() - 2}-04-01`,
          jadwalBerikutnya: p.kgbBerikutnya || `${new Date().getFullYear()}-10-01`,
          status: idx === 0 ? "Proses Usulan" : "Terjadwal",
          createdAt: new Date().toISOString(),
        }))
      localStorage.setItem(KEY_KGB, JSON.stringify(seeded))
      return seeded
    } catch {
      return []
    }
  },

  saveKgbList(list: CatatanKgb[]) {
    if (typeof window === "undefined") return
    localStorage.setItem(KEY_KGB, JSON.stringify(list))
  },
}
